"""Checks Library works against Crossref and writes data/lib-zz-doi.js.
A DOI is kept only when the title matches, an author/editor surname matches,
and the Crossref record type fits the work's kind (a book is not matched to a review).
Usage: python3 tools/crossref.py [max_new_checks]   (incremental; state in tools/xref-state.json)"""
import re,glob,json,time,sys,os,urllib.request,urllib.parse,urllib.error,difflib,unicodedata
import concurrent.futures as cf
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATE=os.path.join(ROOT,'tools','xref-state.json')
def norm(s):
    s=unicodedata.normalize('NFKD',s.lower());s=''.join(c for c in s if not unicodedata.combining(c))
    s=re.sub(r'\(.*?\)','',s);s=re.sub(r'[^a-z0-9 ]',' ',s);return re.sub(r'\s+',' ',s).strip()
names={};works=[]
for f in sorted(glob.glob(os.path.join(ROOT,'data','lib-*.js'))):
    cur=None
    for l in open(f,encoding='utf-8'):
        l=l.strip()
        if l.startswith('@'):
            p=l[1:].split('|');names[p[0]]=p[1];cur=p[0]
        elif l.startswith('+'): cur=l[1:].split('|')[0]
        else:
            m=re.match(r'^(\d{3,4})\|(.+)\|([BATRE])$',l)
            if m and cur: works.append((cur,int(m[1]),m[2],m[3]))
OK={'B':{'book','monograph','edited-book','reference-book','book-set'},'T':{'book','monograph','edited-book','book-set'},
    'E':{'book','edited-book','monograph','book-set'},'R':{'book','reference-book','edited-book','monograph','book-set'},
    'A':{'journal-article','book-chapter','proceedings-article'}}
st={'done':[],'doi':{}}
if os.path.exists(STATE): st=json.load(open(STATE))
done=set(st['done']);doi=st['doi']
def surnames(name):
    name=re.sub(r'\(.*?\)','',name)
    return [norm(p).split()[-1] for p in re.split(r',| and |;|&',name) if norm(p).split()]
def one(w):
    aid,yr,title,k=w;key=aid+'|'+title;aname=names.get(aid,'')
    if yr<1900: return key,None,True
    t0=re.sub(r'\s*\(.*?\)\s*',' ',title).strip()
    q=urllib.parse.urlencode({'query.bibliographic':t0,'query.author':aname[:60],'rows':5,'select':'DOI,title,author,editor,type','mailto':'chris@mythologysources.com'})
    for a in range(4):
        try:
            items=json.load(urllib.request.urlopen('https://api.crossref.org/works?'+q,timeout=40))['message']['items'];break
        except urllib.error.HTTPError as e:
            time.sleep(10*(a+1) if e.code==429 else 3)
        except Exception: time.sleep(3)
    else: return key,None,False
    sn=surnames(aname);nt=norm(t0)
    for it in items:
        if it.get('type') not in OK[k]: continue
        tt=norm((it.get('title') or [''])[0])
        if not tt: continue
        r=difflib.SequenceMatcher(None,nt,tt).ratio()
        if not(r>=0.93 or (len(tt)>15 and (nt.startswith(tt) or tt.startswith(nt)) and min(len(tt),len(nt))/max(len(tt),len(nt))>0.6)): continue
        people=[norm(p.get('family','')) for p in it.get('author',[])+it.get('editor',[])]
        if any(s and any(s==pp or s in pp.split() for pp in people) for s in sn): return key,it['DOI'],True
    return key,None,True
todo=[w for w in works if w[0]+'|'+w[2] not in done][:int(sys.argv[1]) if len(sys.argv)>1 else 10**6]
print(len(works),'works;',len(done),'already checked;',len(todo),'to check now',flush=True)
def save():
    keys={w[0]+'|'+w[2] for w in works}
    good={k:v for k,v in doi.items() if k in keys}
    json.dump({'done':sorted(done),'doi':doi},open(STATE,'w'),ensure_ascii=False,indent=0)
    open(os.path.join(ROOT,'data','lib-zz-doi.js'),'w',encoding='utf-8').write(
      '// DOIs confirmed against Crossref by tools/crossref.py (title, author and record type match)\nMS.libDoi='+json.dumps(good,ensure_ascii=False,indent=0)+';\n')
n=0
with cf.ThreadPoolExecutor(2) as ex:
    for key,d,fin in ex.map(one,todo):
        n+=1
        if fin: done.add(key)
        if d: doi[key]=d
        if n%25==0: save();print(n,len(todo),len(doi),flush=True)
save();print('DONE',len(done),'checked,',len(doi),'DOIs',flush=True)
