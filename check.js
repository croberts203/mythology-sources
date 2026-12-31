// Validates all content: node check.js  (exit 1 on any problem)
global.window={};const fs=require('fs');
const files=['data.js','data2.js','data3.js',...fs.readdirSync('data').filter(f=>/^batch-.*\.js$/.test(f)).sort().map(f=>'data/'+f),...fs.readdirSync('data').filter(f=>/^feature-.*\.js$/.test(f)).sort().map(f=>'data/'+f),...fs.readdirSync('data').filter(f=>/^myths-.*\.js$/.test(f)).sort().map(f=>'data/'+f),...fs.readdirSync('data').filter(f=>/^blog-.*\.js$/.test(f)).sort().map(f=>'data/'+f),'data/figures.js',...(fs.existsSync('data/images.js')?['data/images.js']:[])];
eval(files.map(f=>fs.readFileSync(f,'utf8')).join('\n'));
let bad=0;const err=m=>{console.log('ERROR',m);bad++};
const ids=new Set();MS.texts.forEach(t=>{if(ids.has(t.id))err('duplicate text id '+t.id);ids.add(t.id);
 ['id','t','name','yr','date','copy','lang','what','context','scholars','who'].forEach(k=>{if(t[k]===undefined||t[k]==='')err(t.id+' missing '+k)});
 if(!MS.traditions.find(x=>x.id===t.t))err(t.id+' unknown tradition '+t.t);if(t.flag&&!MS.verdicts[t.flag])err(t.id+' bad flag')});
const tids=new Set();MS.traditions.forEach(t=>{if(tids.has(t.id))err('duplicate tradition '+t.id);tids.add(t.id)});
const pids=new Set();MS.parallels.forEach(p=>{if(pids.has(p.id))err('duplicate parallel '+p.id);pids.add(p.id);
 if(!MS.verdicts[p.v])err(p.id+' bad verdict');p.texts.forEach(i=>{if(!ids.has(i))err(p.id+' unknown text '+i)})});
const names=new Map();MS.texts.forEach(t=>{const n=t.name.toLowerCase();if(names.has(n))err('duplicate text name '+t.name);names.set(n,1)});
console.log(`${MS.traditions.length} traditions, ${MS.texts.length} documents, ${MS.parallels.length} parallels`);
(MS.features||[]).forEach(f=>{if(!MS.traditions.find(x=>x.id===f.t))err('feature '+f.id+' bad tradition');f.sections.forEach(x=>(x.items||[]).forEach(i=>{const ref=x.type==='echoes'?i[3]:i[3];if(ref&&!ids.has(ref)&&!pids.has(ref))err('feature '+f.id+' bad link '+ref);if(x.type==='echoes'&&!MS.verdicts[i[0]])err('feature '+f.id+' bad verdict '+i[0])}))});
console.log((MS.features||[]).length+' deep dives');
{const tids2=new Set(MS.traditions.map(t=>t.id));let cur=null,n=0;const seen=new Set();(MS.myths||'').split('\n').forEach(l=>{l=l.trim();if(!l||l.startsWith('//'))return;if(l[0]==='#'){cur=l.slice(1).trim();if(!tids2.has(cur))err('myths: unknown tradition '+cur);return}
 const f=l.split('|');if(f.length!==5){err('myth line needs 5 fields: '+l.slice(0,60));return}if(seen.has(f[0]))err('duplicate myth '+f[0]);seen.add(f[0]);n++;
 f[3].split(',').map(x=>x.trim()).filter(Boolean).forEach(i=>{if(!ids.has(i))err('myth '+f[0]+' unknown source '+i)})});console.log(n+' myths');}
{const live=new Set();(MS.myths||'').split('\n').forEach(l=>{const f=l.trim().split('|');if(f.length===5)live.add(f[0])});Object.entries(MS.mythAlias||{}).forEach(([d,k])=>{if(live.has(d))err('merged myth id reused: '+d+' (it now redirects to '+k+'; pick another id)');if(!live.has(k))err('merged myth '+d+' points to unknown myth '+k)});console.log(Object.keys(MS.mythAlias||{}).length+' merged ids redirected');}
{const myths=new Set();(MS.myths||'').split('\n').forEach(l=>{const f=l.trim().split('|');if(f.length===5)myths.add(f[0])});const tr=new Set(MS.traditions.map(t=>t.id));const fe=new Set((MS.features||[]).map(f=>f.id));const pids2=new Set(MS.parallels.map(p=>p.id));const seenp=new Set();
 (MS.posts||[]).forEach(p=>{if(seenp.has(p.id))err('duplicate post '+p.id);seenp.add(p.id);if(!/^\d{4}-\d\d-\d\d$/.test(p.date))err('post '+p.id+' bad date');(p.tags||[]).forEach(t=>{if(!tr.has(t))err('post '+p.id+' bad tag '+t)});
  const txt=JSON.stringify(p.body)+JSON.stringify(p.sources||[]);for(const m of txt.matchAll(/\[\[(myth|text|parallel|feature|t|author|post|library):([a-z0-9-]+)\|/g)){const k=m[1],i=m[2];const ok=k==='myth'?myths.has(i):k==='text'?ids.has(i):k==='parallel'?pids2.has(i):k==='feature'?fe.has(i):k==='t'?tr.has(i):true;if(!ok)err('post '+p.id+' bad link '+k+':'+i)}
  p.body.forEach(b=>{if(b[0]==='myths')b[1].forEach(i=>{if(!myths.has(i))err('post '+p.id+' bad myth card '+i)});if(b[0]==='docs')b[1].forEach(i=>{if(!ids.has(i))err('post '+p.id+' bad doc card '+i)})})});console.log((MS.posts||[]).length+' blog posts')}
Object.keys(MS.images||{}).forEach(k=>{if(!ids.has(k))err('image for unknown text '+k)});console.log(Object.keys(MS.images||{}).length+' pictures');
// Gods, heroes and reading paths
{const my=new Set();(MS.myths||'').split('\n').forEach(l=>{const f=l.trim().split('|');if(f.length===5)my.add(f[0])});const pi=new Set(MS.parallels.map(p=>p.id)),fe=new Set(MS.features.map(f=>f.id)),go=new Set();
 MS.figures.forEach(g=>{if(go.has(g.id))err('duplicate god '+g.id);go.add(g.id);if(!MS.traditions.find(t=>t.id===g.t))err('god '+g.id+' bad mythology');g.myths.forEach(i=>my.has(i)||err('god '+g.id+' unknown myth '+i));g.docs.forEach(i=>ids.has(i)||err('god '+g.id+' unknown document '+i));g.par.forEach(i=>pi.has(i)||err('god '+g.id+' unknown parallel '+i));g.f.forEach(i=>fe.has(i)||err('god '+g.id+' unknown story '+i));g.books.forEach(i=>MS.books[i]||err('god '+g.id+' unknown book '+i));if(!MS.figPics[g.id])err('god '+g.id+' has no picture')});
 Object.keys(MS.figPics).forEach(k=>{if(k.startsWith('story-')?!fe.has(k.slice(6)):!go.has(k))err('picture for unknown '+k)});
 MS.paths.forEach(p=>p.days.forEach(d=>d[1].forEach(([k,i])=>{if(!({feature:fe,god:go,myth:my,parallel:pi})[k]?.has(i))err('path '+p.id+' unknown '+k+' '+i)})));console.log(go.size+' gods and heroes, '+MS.paths.length+' reading paths')}
// Library: no work listed twice for the same author (same title ignoring accents, punctuation and notes in brackets, or the same year with one title a longer form of the other)
{const norm=t=>t.normalize('NFD').replace(/\p{M}/gu,'').replace(/\(.*?\)/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'');const by={};let nw=0;
 fs.readdirSync('data').filter(f=>/^lib-.*\.js$/.test(f)).sort().forEach(f=>{let cur=null;fs.readFileSync('data/'+f,'utf8').split('\n').forEach(l=>{l=l.trim();if(l[0]==='@'||l[0]==='+'){cur=l.slice(1).split('|')[0];return}
  const m=l.match(/^(\d{3,4})\|(.+)\|([BATRE])$/);if(!m||!cur)return;nw++;const n=norm(m[2]),L=by[cur]=by[cur]||[];
  const hit=L.find(o=>o.n===n||(o.y===m[1]&&Math.min(o.n.length,n.length)>=8&&(o.n.startsWith(n)||n.startsWith(o.n))));
  if(hit)err('library work listed twice for '+cur+': "'+m[2]+'" in '+f+' (already in '+hit.f+')');else L.push({n,y:m[1],f})})});console.log(nw+' library works');}
process.exit(bad?1:0);
