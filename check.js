// Validates all content: node check.js  (exit 1 on any problem)
global.window={};const fs=require('fs');
const files=['data.js','data2.js','data3.js',...fs.readdirSync('data').filter(f=>/^batch-.*\.js$/.test(f)).sort().map(f=>'data/'+f),...fs.readdirSync('data').filter(f=>/^feature-.*\.js$/.test(f)).sort().map(f=>'data/'+f)];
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
process.exit(bad?1:0);
