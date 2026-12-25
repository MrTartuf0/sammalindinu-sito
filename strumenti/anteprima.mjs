// Una copia del sito da guardare senza server e senza metterlo online: anteprima/index.html (italiano) e anteprima/en.html (inglese).
// Dentro ogni file c'è tutto: caratteri, stile, disegni e fotografie. Si apre con un doppio clic. Prima serve «npm run build».
// node strumenti/anteprima.mjs
import fs from 'node:fs';import path from 'node:path';
const LIMITE=12*1024*1024,radice=path.join(path.dirname(new URL(import.meta.url).pathname.replace(/%20/g,' ')),'..'),dist=path.join(radice,'dist'),fuori=path.join(radice,'anteprima');
if(!fs.existsSync(path.join(dist,'index.html'))){console.error('Manca la cartella dist: prima npm run build.');process.exit(1);}
const base=fs.readFileSync(path.join(dist,'index.html'),'utf8').match(/(?:href|src)="([^"]*?)_astro\//)[1];
const tipi={avif:'image/avif',webp:'image/webp',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',woff2:'font/woff2',woff:'font/woff',css:'text/css'};
const file=u=>path.join(dist,decodeURIComponent(u.slice(base.length)));
const dati=u=>'data:'+tipi[u.split('.').pop()]+';base64,'+fs.readFileSync(file(u)).toString('base64');
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function pagina(nome,massimo){
 let h=fs.readFileSync(path.join(dist,nome),'utf8');
 // ogni disegno resta una volta sola, nella misura più grande che non passa il massimo
 h=h.replace(/<picture>([\s\S]*?)<\/picture>/g,(tutto,p)=>{const m=p.match(/<source srcset="([^"]+)"[^>]*type="image\/avif"/);if(!m)return tutto;
  const v=m[1].split(',').map(q=>q.trim().split(' ')).map(([u,w])=>[u,parseInt(w)]).sort((a,b)=>a[1]-b[1]),s=(v.filter(q=>q[1]<=massimo).pop()||v[0])[0];
  return '<picture>'+p.match(/<img[^>]*>/)[0].replace(/ srcset="[^"]*"/,'').replace(/ sizes="[^"]*"/,'').replace(/ src="[^"]*"/,()=>` src="${dati(s)}"`)+'</picture>';});
 h=h.replace(/<link rel="stylesheet" href="([^"]+)"[^>]*>/g,(_,u)=>'<style>'+fs.readFileSync(file(u),'utf8')+'</style>');
 h=h.replace(/<link rel="(?:canonical|alternate|sitemap|apple-touch-icon)"[^>]*>/g,'').replace(/<meta (?:property="og:|name="twitter:)[^>]*>/g,'').replace(/<link rel="icon" type="image\/png"[^>]*>/g,'').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,'');
 h=h.replace('</head>','<meta name="robots" content="noindex"></head>');
 h=h.replace(new RegExp(`href="${esc(base)}en/`,'g'),'href="en.html').replace(new RegExp(`href="${esc(base)}(?=["#])`,'g'),'href="index.html');
 h=h.replace(new RegExp(`url\\((["']?)(${esc(base)}[^)"']+)\\1\\)`,'g'),(_,q,u)=>`url(${dati(u)})`).replace(new RegExp(`(src|href)="(${esc(base)}[^"]+)"`,'g'),(_,a,u)=>`${a}="${dati(u)}"`);
 return h;}
fs.mkdirSync(fuori,{recursive:true});
for(const [da,a] of [['index.html','index.html'],['en/index.html','en.html']]){let h,m=1500;do h=pagina(da,m);while(Buffer.byteLength(h)>LIMITE&&(m-=200)>300);
 const resti=[...h.matchAll(/(?:src|href)="([^"#][^"]{0,80})/g)].map(q=>q[1]).filter(u=>!/^(data:|https:\/\/|index\.html|en\.html)/.test(u));
 if(Buffer.byteLength(h)>LIMITE){console.error(a+': più di 12 MB anche con i disegni piccoli');process.exitCode=1;}if(resti.length){console.error('ancora fuori dal file:',resti);process.exitCode=1;}
 fs.writeFileSync(path.join(fuori,a),h);console.log('anteprima/'+a,(Buffer.byteLength(h)/1048576).toFixed(1)+' MB, disegni fino a '+m+' punti');}
