// Run by build.py. Splits the content so a phone downloads only what it needs:
//   site/data.js      what every screen uses (names, dates, parallels, deep dives, gods, counts)
//   site/d/<id>.js    one mythology: the text of its documents, and its myths
//   site/d/lib.js     the Library
const fs=require('fs'),crypto=require('crypto');global.window={};(0,eval)(fs.readFileSync(process.argv[2],'utf8'));const MS=global.window.MS||global.MS;
fs.rmSync('site/d',{recursive:true,force:true});fs.mkdirSync('site/d',{recursive:true});
const CORE=['id','t','name','yr','date','flag'],byT={},all=[],seen=new Set();let t=null;
(MS.myths||'').split('\n').forEach(l=>{l=l.trim();if(!l||l.startsWith('//'))return;if(l[0]==='#'){t=l.slice(1).trim();return}const f=l.split('|');if(f.length<5||!t||seen.has(f[0]))return;seen.add(f[0]);(byT[t]=byT[t]||[]).push(l);all.push({id:f[0],t,title:f[1],sum:f[2],src:f[3].split(',').map(x=>x.trim()).filter(Boolean)})});
const X=Object.fromEntries(MS.texts.map(x=>[x.id,x]));
const put=(k,o)=>fs.writeFileSync(`site/d/${k}.js`,`MSX(${JSON.stringify(k)},${JSON.stringify(o)})`);
MS.traditions.forEach(tr=>put(tr.id,{x:MS.texts.filter(x=>x.t===tr.id).map(x=>{const o={id:x.id};Object.keys(x).forEach(k=>{if(!CORE.includes(k))o[k]=x[k]});return o}),m:'#'+tr.id+'\n'+(byT[tr.id]||[]).join('\n')}));
put('lib',{lib:MS.lib,libDoi:MS.libDoi});
const n={myths:all.length,by:{},a:0,w:0};MS.traditions.forEach(tr=>n.by[tr.id]=(byT[tr.id]||[]).length);
{const A=new Set(),W=new Set();let cur=null;(MS.lib||'').split('\n').forEach(l=>{l=l.trim();if(l[0]==='@'){cur=l.slice(1).split('|')[0];A.add(cur)}else if(l[0]==='+'){cur=l.slice(1).split('|')[0]}else if(cur&&/^\d{3,4}\|.+\|[BATRE]$/.test(l))W.add(cur+l)});n.a=A.size;n.w=W.size}
// Which mythologies to open for a myth id (by its prefix), and which others tell stories from a document
const mp={},xt={};all.forEach(m=>{const p=m.id.split('-')[0];(mp[p]=mp[p]||new Set()).add(m.t);m.src.forEach(s=>{if(X[s]&&X[s].t!==m.t)(xt[s]=xt[s]||new Set()).add(m.t)})});
const arr=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,[...v]]));
// Myth of the day: a year of short myths from every mythology, suitable for all readers
const no=/\brap(e|ed|es)\b|phall|penis|semen|\bseed\b|naked|incest|castrat|genital|\blies with|slept with|sleeps with|spend(s|ing)? a night|breast|\bsex|prostitut|whore|suicid|hangs? (her|him)self|kills? (her|him)self|cannibal|eats? (his|her) (child|son)|cooks? (his|her)|impal|flay|devour|abus|seduc|mistress|pregnan|virgin|womb|harlot|adulter|castigat|sacrific/i;
const h=s=>crypto.createHash('md5').update(s).digest('hex');let pick=[];
MS.traditions.forEach(tr=>{const L=all.filter(m=>m.t===tr.id&&m.src.some(s=>X[s]&&X[s].yr<1700)&&!/ostrac|inscription|inscribed|excavat|museum|potsherd|tablet|statue|figurine|stone\b|report|scholar|dung|head/i.test(m.title+' '+m.sum)&&m.sum.length>=110&&m.sum.length<=420&&!no.test(m.title+' '+m.sum)).sort((a,b)=>h(a.id)<h(b.id)?-1:1);pick.push(...L.slice(0,['greek','norse','egypt','roman','celtic','indian','mesopotamia','japanese','chinese'].includes(tr.id)?26:3))});
const daily=pick.sort((a,b)=>h('d'+a.id)<h('d'+b.id)?-1:1).slice(0,366).map(m=>[m.id,m.t,m.title,m.sum,m.src.find(s=>X[s]&&X[s].yr<1700)]);
const core={};Object.keys(MS).forEach(k=>{if(!['myths','lib','libDoi','texts'].includes(k))core[k]=MS[k]});
core.texts=MS.texts.map(x=>{const o={};CORE.forEach(k=>{if(x[k]!==undefined)o[k]=x[k]});return o});Object.assign(core,{n,mp:arr(mp),xt:arr(xt),daily});
core.v=crypto.createHash('md5').update(fs.readFileSync(process.argv[2])).update(fs.readFileSync(__filename)).digest('hex').slice(0,10);
const out='window.MS='+JSON.stringify(core);fs.writeFileSync('site/data.js',out);
console.log('core data',Math.round(out.length/1024)+' KB;',fs.readdirSync('site/d').length,'parts; daily',daily.length);
if(out.length>2.6e6)throw new Error('site/data.js is getting big again: move something into site/d');
