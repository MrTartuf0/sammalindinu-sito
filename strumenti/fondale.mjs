// The backdrop of the cover: the real profile of the mountains seen from the middle of Terni,
// computed from the game's terrain (panorama.json), plus the star of Miranda and the roofs of the town.
import fs from 'node:fs';
const D=JSON.parse(fs.readFileSync(new URL('./panorama.json',import.meta.url),'utf8'));
const W=2200,H=1200,HOR=560,A0=100,A1=200,KX=W/(A1-A0),KY=66,X=a=>(a-A0)*KX,Y=e=>HOR-e*KY;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
// Douglas–Peucker, so that a ridge weighs a few hundred bytes
const slim=(P,t)=>{if(P.length<3)return P;let m=0,k=0;const[a,b]=[P[0],P[P.length-1]],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;for(let i=1;i<P.length-1;i++){const d=Math.abs((b[0]-a[0])*(a[1]-P[i][1])-(a[0]-P[i][0])*(b[1]-a[1]))/L;if(d>m){m=d;k=i;}}return m<=t?[a,b]:[...slim(P.slice(0,k+1),t).slice(0,-1),...slim(P.slice(k),t)];};
const f=v=>+v.toFixed(1),path=P=>'M'+P.map(p=>f(p[0])+' '+f(p[1])).join('L');
const line=(L,t,lift=0)=>slim(L.map((e,i)=>[X(D.A0+i*D.st),Y(Math.max(e,-1.2)+lift)]).filter(p=>p[0]>=-30&&p[0]<=W+30),t);
const area=(L,t,lift)=>path([...line(L,t,lift),[W+30,H],[-30,H]])+'Z';
const O=D.out,ridge=[O[3].map((v,i)=>Math.max(v,O[4][i]>-9?O[4][i]:-9)),O[2],O[1]];
// little trees on the crest of the nearest wooded hill
let trees='';{const L=line(O[1],.6);for(let i=1;i<L.length;i++){const[a,b]=[L[i-1],L[i]],n=Math.max(1,Math.round((b[0]-a[0])/15));for(let k=0;k<n;k++){const t=(k+rnd()*.8)/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t+3,r=5+rnd()*6;trees+=`M${f(x-r)} ${f(y)}a${f(r)} ${f(r*1.15)} 0 0 1 ${f(r*2)} 0z`;}}}
// the star: forty lamps on ten sides, then the tail, as in the game
const S=[],cx=X(131.1),cy=Y(3.15),k=1.16;{const P=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2+Math.PI/2,q=i&1?31.5:77;P.push([Math.cos(a)*q,Math.sin(a)*q]);}for(let i=0;i<10;i++){const a=P[i],b=P[(i+1)%10];for(let j=0;j<4;j++)S.push([a[0]+(b[0]-a[0])*j/4,a[1]+(b[1]-a[1])*j/4,0]);}for(let i=0;i<14;i++)for(const q of[-1,0,1]){if(!q&&!(i&1)&&i<3)continue;const s=(i+(q?0:.5))/13;S.push([-50-s*400,34+58*(1-(1-s)*(1-s))-s*s*s*16+q*(6+s*20),1+s]);}}
const lamps=S.map(([u,h,g],i)=>`<circle cx="${f(cx+u*k)}" cy="${f(cy-h*k)}" r="${g?2.6:3.6}" style="--i:${i}"/>`).join('');
// the roofs, with a few lit windows
let roofs='',win='';{const L=D.sky.map((v,i)=>[X(D.A0+i*D.st),v]).filter(p=>p[0]>=-30&&p[0]<=W+30);const P=[];let i=0;while(i<L.length){let j=i,m=-9;const w=2+Math.floor(rnd()*4);for(;j<L.length&&j<i+w;j++)m=Math.max(m,L[j][1]);const a=L[i][0],b=j<L.length?L[j][0]:W+30,e=Math.max(m,-1.5-rnd()*.5),y=HOR+34-(e+1.6)*KY*.62;if(rnd()<.45){P.push([a,y+7],[(a+b)/2,y-7],[b,y+7]);}else P.push([a,y],[b,y]);const rows=Math.floor((H-y)/26);for(let r=0;r<Math.min(rows,5);r++)for(let c=a+7;c<b-9;c+=15)if(rnd()<.26)win+=`M${f(c)} ${f(y+18+r*24)}h6v9h-6z`;i=j;}roofs=path([[-30,H],...P,[W+30,H]])+'Z';}
const tower=(x,w,h,top)=>`M${x} ${H}V${HOR+40-h}${top}H${x+w}V${H}z`;
const town=tower(214,40,168,`l20 -46l20 46`)+tower(1010,34,196,`v-8h34v8`)+`M1006 ${HOR-164}h42v-10h-42z`+tower(1480,30,128,`l15 -34l15 34`);
// the chimneys of the steelworks, with their bands
let ch='',bd='';for(const[x,h,w]of[[1716,330,34],[1802,392,38],[1896,300,32],[2030,356,36]]){ch+=`M${x} ${H}L${x+4} ${HOR+30-h}h${w-8}L${x+w} ${H}z`;for(let q=0;q<3;q++)bd+=`M${f(x+4.4+q*.3)} ${HOR+42-h+q*34}h${f(w-8.8-q*.4)}v15h-${f(w-8.8-q*.4)}z`;}
const shed=`M1560 ${H}V${HOR-26}l52 -30v30l52 -30v30l52 -30v30l52 -30v30l52 -30v30l52 -30v30l52 -30v30l52 -30v30l52 -30v30l52 -30v30H2240V${H}z`;
const out=`---
// Written by strumenti/fondale.mjs: the profile of the mountains is the real one, from the game's terrain. Do not edit by hand.
---
<svg class="fondale" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
<g class="m0"><path d="${area(ridge[0],1.6)}"/></g>
<g class="m1"><path d="${area(ridge[1],1.4)}"/></g>
<g class="stella">${lamps}</g>
<g class="m2"><path d="${area(ridge[2],1.2)}"/><path d="${trees}"/></g>
<g class="acc"><path class="ca" d="${shed}"/><path class="cc" d="${ch}"/><path class="cb" d="${bd}"/></g>
<g class="tet"><path d="${town}"/><path d="${roofs}"/><path class="fin" d="${win}"/></g>
</svg>
`;
fs.writeFileSync(new URL('../src/components/Fondale.astro',import.meta.url),out);console.log('Fondale.astro',(out.length/1024).toFixed(1)+' KB','lampade',S.length);
