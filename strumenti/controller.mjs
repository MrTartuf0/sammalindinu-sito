// Copies the controller drawing out of the game (src/15b_keys.js and src/15h_comandi.js of the game's repository).
// node strumenti/controller.mjs <folder of the game>
import fs from 'node:fs';
const G=process.argv[2],a=fs.readFileSync(G+'/src/15b_keys.js','utf8'),b=fs.readFileSync(G+'/src/15h_comandi.js','utf8');
const cut=(s,from,to)=>{const i=s.indexOf(from),j=s.indexOf(to,i);if(i<0||j<0)throw new Error('non trovato: '+from);return s.slice(i,j);};
const head=cut(a,'const GYS=','// the same action on the controller');
const body=cut(b,'const PDX=','// ---- the page ----');
const run=new Function('PAD',head+'\n'+body+';return[pdSvg("foot",true),pdSvg("foot",false)];');
const st='<style>.pdx text{font-family:"Barlow Condensed",sans-serif}.pdm{fill:#fbf4e2;font-size:20px;font-weight:600}.pds{fill:#cfd8dc;font-size:16.500px;font-weight:600}.pdk{fill:#fbf4e2;font-size:14px;font-weight:600;text-anchor:middle;dominant-baseline:central}.pdc{fill:#33414b;stroke:#fbf4e2;stroke-width:3;stroke-linejoin:round}.pdb{fill:#12181c;stroke:#93a1a8;stroke-width:1.800}.pdr{fill:none;stroke:#ffb23e;stroke-width:1.700;opacity:.85}</style>';
run({k:'ps',n:'',cur:null}).forEach((s,i)=>{const o=s.replace('>','>'+st).replace(/ data-p[bs]="\d+"/g,'').replace(/(\.\d\d)\d+/g,'$1');fs.writeFileSync(new URL(`../src/assets/controller-${i?'en':'it'}.svg`,import.meta.url),o);console.log(i?'en':'it',o.length);});
