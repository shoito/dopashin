// 高校受験コースの config.json（modules と include）を中1〜中3の config から作る。使い方：node scripts/juken-modules.mjs math && node scripts/juken-worlds.mjs math
import fs from 'node:fs';
const subj=process.argv[2];const Y=['chu1','chu2','chu3'];
const cfg=y=>JSON.parse(fs.readFileSync(`content/${y}/${subj}/config.json`));
const isTop=f=>/visuals\.js$|jgeo\.js$/.test(f)||(subj==='english'&&f==='chu1/english/words.js');
const top=[],mods=[];
for(const y of Y){const c=cfg(y);for(const f of c.include||[])if(isTop(f)&&!top.includes(f))top.push(f);
 if(fs.existsSync(`content/${y}/${subj}/visuals.js`)&&!top.includes(`${y}/${subj}/visuals.js`))top.push(`${y}/${subj}/visuals.js`);
 const files=[...(c.include||[]).filter(f=>!isTop(f)),`${y}/${subj}/generators.js`].filter(f=>fs.existsSync('content/'+f));
 mods.push({prefix:y.replace('chu','c'),files,banksFrom:`${y}/${subj}`,lessons:[`${y}/${subj}/lessons.js`]});}
// english words.js must precede chu1 visuals
top.sort((a,b)=>(b.endsWith('words.js'))-(a.endsWith('words.js')));
const worlds=Y.flatMap(y=>cfg(y).worlds.map(w=>({...w,id:y[3]+w.id,name:`中${y[3]} ${w.name}`,sk:w.sk.map(s=>`c${y[3]}-`+s)})));
console.log(JSON.stringify({top,mods,worlds:worlds.map(w=>[w.id,w.name,w.sk.length])},null,0));
const base=cfg('chu3');fs.mkdirSync(`content/juken/${subj}`,{recursive:true});
fs.writeFileSync(`content/juken/${subj}/config.json`,JSON.stringify({name:base.name,tagline:'TBD',background:base.background,mathSize:base.mathSize,storageKey:'jk-'+subj+'-v1',include:top,modules:mods,titles:base.titles,banks:[],worlds},null,1));
