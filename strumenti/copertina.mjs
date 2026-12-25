// Fa l'immagine che si vede quando si manda il link della pagina: public/copertina.jpg e copertina-en.jpg, 1200×630.
// È la copertina del sito stesso, senza menu e senza pulsanti. Prima serve «npm run build», e ci vuole Chrome installato.
// node strumenti/copertina.mjs          (con un altro browser: BROWSER=/percorso/del/browser node strumenti/copertina.mjs)
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import http from 'node:http';import {execFile} from 'node:child_process';import sharp from 'sharp';
const qui=path.dirname(new URL(import.meta.url).pathname.replace(/%20/g,' ')),dist=path.join(qui,'../dist');
const chrome=process.env.BROWSER||(process.platform==='darwin'?'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome':'google-chrome');
if(!fs.existsSync(path.join(dist,'index.html'))){console.error('Manca la cartella dist: prima npm run build.');process.exit(1);}
const base=(fs.readFileSync(path.join(dist,'index.html'),'utf8').match(/(?:href|src)="([^"]*?)_astro\//)||[])[1]||'/';
const tipi={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',avif:'image/avif',webp:'image/webp',png:'image/png',woff2:'font/woff2',woff:'font/woff'};
const stile=`<style>
html{overflow:hidden}.cop~*,main,footer,.cima,.tit .cta,.tit .intro,.tit .note{display:none!important}
.cop{height:630px!important;min-height:0!important}
.tit{position:absolute!important;left:52px!important;right:auto!important;bottom:40px!important;top:auto!important;width:500px!important;padding:0!important;gap:16px!important}
.sotto{font-size:29px!important}.tag{font-size:74px!important}.bollo{position:fixed!important;top:34px!important;right:44px!important;left:auto!important;width:138px!important;margin:0!important}
.marchio{scale:1.45;transform-origin:0 100%}
.cign{right:120px!important;bottom:-14px!important}.cign img{height:600px!important}.celi{right:-60px!important;bottom:20px!important}.celi img{width:330px!important}.inseg img{width:210px!important}.inseg{bottom:150px!important}
.velo{background:radial-gradient(ellipse 700px 420px at 120px 540px,#17100ff2 42%,#17100f00)!important}
*{animation:none!important;transition:none!important}</style>`;
const srv=http.createServer((q,r)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.startsWith(base))f=f.slice(base.length);if(!f||f.endsWith('/'))f+='index.html';
 const p=path.join(dist,f);if(!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.writeHead(404);return r.end();}
 let b=fs.readFileSync(p);if(p.endsWith('.html'))b=b.toString().replace('</head>',stile+'</head>');r.writeHead(200,{'content-type':tipi[f.split('.').pop()]||'application/octet-stream'});r.end(b);}).listen(0,'127.0.0.1');
await new Promise(r=>srv.once('listening',r));
for(const [sub,nome] of [['','copertina.jpg'],['en/','copertina-en.jpg']]){const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'copertina-')),png=path.join(tmp,'c.png');
 await new Promise((si,no)=>execFile(chrome,['--headless=new','--hide-scrollbars','--no-first-run','--mute-audio','--force-device-scale-factor=2','--window-size=1200,630','--virtual-time-budget=6000','--user-data-dir='+path.join(tmp,'p'),'--screenshot='+png,`http://127.0.0.1:${srv.address().port}${base}${sub}`],{timeout:60000},e=>fs.existsSync(png)?si():no(e||new Error('Chrome non ha fatto la foto'))));
 const out=path.join(qui,'../public',nome);await sharp(png).resize(1200,630).jpeg({quality:84,mozjpeg:true}).toFile(out);console.log(nome,(fs.statSync(out).size/1024).toFixed(0)+' KB');fs.rmSync(tmp,{recursive:true,force:true,maxRetries:5,retryDelay:200});}
srv.close();
