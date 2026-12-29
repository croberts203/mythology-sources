// Duplicate finder for myths. Accent-blind (ö = o, ð = d, þ = th, ā = a), so variant spellings still match.
// Usage:
//   node tools/dupcheck.js --q "Hodeken|Hutchen|bishop.*Hildesheim"   search titles, retellings and references; one regex per argument
//   node tools/dupcheck.js --file qs.txt                              the same, one regex per line
//   node tools/dupcheck.js data/myths-NEW.js                          lists existing myths sharing 2+ proper names with each new myth
//   node tools/dupcheck.js --unused [tradition]                       documents cited by 0 or 1 myths (good places to look for new stories)
global.window={};const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..'));
const N=s=>s.normalize('NFD').replace(/\p{M}/gu,'').replace(/[ðÐ]/g,'d').replace(/[þÞ]/g,'th').replace(/æ/g,'ae').replace(/[øØ]/g,'o').replace(/ł/g,'l').replace(/ı/g,'i').replace(/[ʻʼʿʾ’']/g,'');
const a=process.argv.slice(2);
const parse=t=>{const o=[];let cur;t.split('\n').forEach(l=>{l=l.trim();if(l[0]=='#'){cur=l.slice(1).trim();return}const f=l.split('|');if(f.length==5)o.push({t:cur,id:f[0],ti:f[1],src:f[3],ref:f[4],tx:N(f[1]+' '+f[2]+' '+f[4])})});return o};
const target=a[0]&&!a[0].startsWith('--')?path.basename(a[0]):null;
const files=['data.js','data2.js','data3.js',...fs.readdirSync('data').filter(f=>/^(batch|myths)-.*\.js$/.test(f)&&f!==target).sort().map(f=>'data/'+f)];
eval(files.map(f=>fs.readFileSync(f,'utf8')).join('\n'));
const M=parse(MS.myths||'');
if(a[0]==='--q'||a[0]==='--file'){
  const qs=a[0]==='--q'?a.slice(1):fs.readFileSync(a[1],'utf8').split('\n').filter(x=>x.trim());
  for(const q of qs){const re=new RegExp(N(q),'i');const h=M.filter(m=>re.test(m.tx));console.log(h.length+'\t'+q+'\t'+h.slice(0,4).map(m=>m.id+': '+m.ti.slice(0,40)).join(' ; '))}
}else if(a[0]==='--unused'){
  const c={};M.forEach(m=>m.src.split(',').forEach(i=>{i=i.trim();c[i]=(c[i]||0)+1}));
  MS.texts.filter(t=>(c[t.id]||0)<=1&&(!a[1]||t.t===a[1])).forEach(t=>console.log(t.t+'\t'+t.id+'\t'+(c[t.id]||0)+'\t'+t.name.slice(0,80)));
}else if(target){
  const stop=new Set('When Then There They This That With From After Before Saint King Queen Prince Princess Lord Lady God Gods Christ Virgin Mass Church Emperor Bishop Abbot Mother Father Brother Sister Some Others Long Once Every Each While Though Since Their Where Which Whoever Anyone Many Most People Still Only Both Even Here Down Into Upon Over Under Above Below Life Book Tales Night Rome Roman Italy England English India Indian Christian Christians Easter Lent Friday'.split(' '));
  const cap=s=>new Set((s.match(/\b[A-Z][a-z]{3,}\b/g)||[]).filter(w=>!stop.has(w)));
  const old=M.map(o=>({...o,c:cap(o.tx)}));
  const mine=parse(fs.readFileSync(a[0],'utf8'));let n=0;
  for(const m of mine){const c=cap(m.tx);const hits=[];if((MS.mythAlias||{})[m.id])hits.push([99,'MERGED ID '+m.id+' (now redirects to '+MS.mythAlias[m.id]+')']);for(const o of old){if(o.id===m.id){hits.push([99,'SAME ID '+o.id+': '+o.ti]);continue}let k=0;for(const w of c)if(o.c.has(w))k++;if(k>=2)hits.push([k,o.id+': '+o.ti.slice(0,45)])}
    hits.sort((x,y)=>y[0]-x[0]);if(hits.length){n++;console.log(m.id+' ('+m.ti.slice(0,40)+')\n   '+hits.slice(0,3).map(h=>h[0]+' '+h[1]).join('\n   '))}}
  console.log(n+' of '+mine.length+' new myths have possible matches; read each and drop true duplicates.');
}else console.log('See the usage notes at the top of tools/dupcheck.js');
