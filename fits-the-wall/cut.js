// Board and Blade: from the size of a unit to every piece, then the pieces onto boards. All sizes in mm.
const N=x=>{const n=parseFloat(String(x??'').replace(/,/g,''));return isFinite(n)&&n>0?n:0};
const TYPES={'Wardrobe':{w:1800,h:2400,d:600,sec:2,sh:4,dr:4,dw:2,pl:100},'Kitchen base':{w:900,h:850,d:560,sec:1,sh:1,dr:2,dw:0,pl:100,rail:1},'Kitchen wall':{w:900,h:700,d:320,sec:1,sh:2,dr:2,dw:0,pl:0},'TV stand':{w:1800,h:500,d:400,sec:3,sh:1,dr:2,dw:0,pl:60},'Bookshelf':{w:900,h:1800,d:300,sec:1,sh:5,dr:0,dw:0,pl:80},'Chest of drawers':{w:900,h:900,d:450,sec:1,sh:0,dr:0,dw:4,pl:80}};
function parts(u,t=18){const k=TYPES[u.type]||TYPES.Wardrobe,W=N(u.w)||k.w,H=N(u.h)||k.h,D=N(u.d)||k.d,S=Math.max(1,Math.round(N(u.sec)||1)),P=u.pl===undefined||u.pl===''?k.pl:N(u.pl),sh=Math.round(N(u.sh)),dr=Math.round(N(u.dr)),dw=Math.round(N(u.dw)),q=Math.max(1,Math.round(N(u.q)||1)),L=[],iw=W-2*t,cw=(iw-(S-1)*t)/S,body=H-P;
 const add=(n,l,w,c,b='board',e=0)=>{if(c>0&&l>0&&w>0)L.push({n,l:Math.round(l),w:Math.round(w),c:c*q,b,e:e*c*q})};
 add('Side',H,D,2,'board',H);if(k.rail){add('Top rail',iw,100,2,'board',0)}else add('Top',iw,D,1,'board',iw);add('Bottom',iw,D,1,'board',iw);add('Divider',body-t*(k.rail?1:2),D-(k.rail?0:0),S-1,'board',body-2*t);add('Shelf',cw-1,D-20,sh*S,'board',cw);if(P)add('Kick board',iw,P,1,'board',0);
 const fh=body-4,dwH=dw?Math.min(200,dr?fh*.35/Math.min(dw,3)*(Math.min(dw,3)/dw):fh/dw-3):0,dzone=dr?dw*(dwH+3):0;
 const dS=dr?1:S;// with doors, drawers sit inside the first section
 if(dw){const ow=dr?cw:W-4,f=dr?ow-6:ow;add('Drawer front',f,dwH,dw,'board',2*(f+dwH));const bh=Math.max(60,dwH-50),bd=Math.max(200,Math.floor((D-60)/50)*50),inW=(dr?cw:iw)-26;add('Drawer side',bd,bh,dw*2,'board',bd);add('Drawer end',inW-2*t,bh,dw*2,'board',inW-2*t);add('Drawer bottom',inW-2,bd-2,dw,'thin')}
 if(dr){const w=(W-4-3*(dr-1))/dr;add('Door',fh,w,dr,'board',2*(fh+w))}
 {const bl=body-4,bw=W-4;let k=1;while(Math.min(bl,bw/k)>1195||Math.max(bl,bw/k)>2415)k++;add(k>1?'Back panel':'Back',bl,bw/k,k,'thin')}
 const hinge=dr*q*(fh>1800?4:fh>1200?3:2);return{L,W,H,D,S,P,sh,dr,dw,dwH,q,hinge,slide:dw*q,handle:(dr+dw)*q,t,cw}}
// guillotine cutting: every cut goes straight across, like a table saw. kerf = blade, trim = rough edge
function nest(items,SW=2440,SH=1220,grain=true,kerf=4,trim=10){const P=[];items.forEach(p=>{for(let i=0;i<p.c;i++)P.push({n:p.n,l:p.l,w:p.w})});P.sort((a,b)=>Math.max(b.l,b.w)-Math.max(a.l,a.w)||b.l*b.w-a.l*a.w);const B=[],bad=[];const fits=(f,l,w)=>l<=f.w+.01&&w<=f.h+.01;
 for(const p of P){let best=null;const opt=grain?[[p.l,p.w,0]]:[[p.l,p.w,0],[p.w,p.l,1]];const W0=SW-2*trim,H0=SH-2*trim;const o2=opt.filter(o=>o[0]<=W0&&o[1]<=H0);if(!o2.length){bad.push(p);continue}
  B.forEach((b,bi)=>b.free.forEach((f,fi)=>o2.forEach(([l,w,r])=>{if(fits(f,l,w)){const s=Math.min(f.w-l,f.h-w),g=Math.max(f.w-l,f.h-w);if(!best||bi<best.bi||bi===best.bi&&(s<best.s||s===best.s&&g<best.g))best={bi,fi,l,w,r,s,g}}})));
  if(!best){B.push({put:[],free:[{x:trim,y:trim,w:W0,h:H0}]});const[l,w,r]=o2[0];best={bi:B.length-1,fi:0,l,w,r}}
  const b=B[best.bi],f=b.free.splice(best.fi,1)[0];b.put.push({n:p.n,x:f.x,y:f.y,w:best.l,h:best.w,r:best.r});const rw=f.w-best.l-kerf,rh=f.h-best.w-kerf;
  if(rw*f.h>=f.w*rh){if(rw>20)b.free.push({x:f.x+best.l+kerf,y:f.y,w:rw,h:f.h});if(rh>20)b.free.push({x:f.x,y:f.y+best.w+kerf,w:best.l,h:rh})}else{if(rh>20)b.free.push({x:f.x,y:f.y+best.w+kerf,w:f.w,h:rh});if(rw>20)b.free.push({x:f.x+best.l+kerf,y:f.y,w:rw,h:best.w})}}
 const used=B.reduce((a,b)=>a+b.put.reduce((c,p)=>c+p.w*p.h,0),0);return{B,bad,use:B.length?used/(B.length*SW*SH):0}}
if(typeof module!=='undefined')module.exports={parts,nest,TYPES};
