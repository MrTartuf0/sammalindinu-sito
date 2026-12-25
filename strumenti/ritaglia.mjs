// Takes the drawings made with the game's models (a folder of PNG files), cuts the empty border and puts them in src/assets/ill.
// node strumenti/ritaglia.mjs <folder with the drawings>
import fs from 'node:fs';import path from 'node:path';import sharp from 'sharp';
const from=process.argv[2],to=new URL('../src/assets/ill/',import.meta.url).pathname.replace(/%20/g,' ');let n=0,kb=0;
for(const f of fs.readdirSync(from).filter(f=>f.endsWith('.png'))){const src=path.join(from,f),out=path.join(to,f);
 // the stickers keep their frame, so that all the heads stay at the same height
 let i=sharp(src);if(!f.startsWith('p_'))i=sharp(await i.trim({background:{r:0,g:0,b:0,alpha:0},threshold:2}).toBuffer());
 await i.png({compressionLevel:9,effort:8,palette:false}).toFile(out);n++;kb+=fs.statSync(out).size/1024;}
console.log(n,'disegni',(kb/1024).toFixed(1)+' MB');
