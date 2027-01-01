// Gates and window protectors: shape, pieces and how to cut them from full lengths. Millimetres.
const GATE={'Double gate':{w:3600,h:2400,mid:900,n:2},'Single gate':{w:1000,h:2100,mid:800,n:1},'Window protector':{w:1200,h:1200,mid:0,n:1}};
function iron(u){const k=GATE[u.type]||GATE['Double gate'],V=(x,d)=>{const v=parseFloat(String(x??'').replace(/,/g,''));return v>0?v:d},W=V(u.w,k.w),H=V(u.h,k.h),F=V(u.f,50),B=V(u.b,20),G=V(u.g,110),win=u.type==='Window protector',mid=win?0:Math.min(V(u.mid,k.mid),H*.6),top=win?'Flat':(u.top||'Arch'),rise=top==='Flat'?0:Math.min(V(u.rise,300),(H-mid)*.5),n=k.n,gap=win?0:10;
 const at=x=>{const t=(2*x/W-1)**2;return top==='Arch'?H-rise*t:top==='Dip'?H-rise*(1-t):H};
 const lw=(W-gap*(n+1))/n,P=[],add=(n,l,c,s,x)=>{l=Math.round(l);const e=P.find(p=>p.n===n&&p.l===l&&p.s===s);e?e.c+=c:P.push({n,l,c,s,x})},bars=[],low=[],leaves=[];
 for(let i=0;i<n;i++){const x0=gap+i*(lw+gap),x1=x0+lw;leaves.push([x0,x1]);add('Side pipe',at(x0),1,'F');add('Side pipe',at(x1),1,'F');let L=0;for(let j=0;j<60;j++){const a=x0+(x1-x0)*j/60,b=x0+(x1-x0)*(j+1)/60;L+=Math.hypot(b-a,at(b)-at(a))}add('Top pipe',L,1,'F',rise?'Bend to the curve':'');add('Bottom pipe',lw-2*F,1,'F');if(mid)add('Middle pipe',lw-2*F,1,'F');
  const inn=lw-2*F,c=Math.max(1,Math.ceil((inn+B)/(G+B))-1),s=(inn-c*B)/(c+1);for(let j=0;j<c;j++){const x=x0+F+s*(j+1)+B*j+B/2,y0=mid?mid+F:F,y1=at(x)-F;bars.push([x,y0,y1]);add('Upright bar',y1-y0,1,'B');if(mid&&u.low==='Bars'){low.push([x,F,mid]);add('Lower bar',mid-F,1,'B')}}
  if(mid&&u.low==='Cross')add('Cross bar',Math.hypot(inn,mid-F),2,'B')}
 const inn=lw-2*F,sheet=mid&&(u.low||'Sheet')==='Sheet'?{w:Math.round(lw-F),h:Math.round(mid),c:n}:null,cnt=bars.length/n,space=(inn-cnt*B)/(cnt+1);
 const rings=u.ring&&u.ring!=='None'?bars.length-n:0;
 return{W,H,F,B,mid,top,rise,at,lw,n,gap,bars,low,leaves,P,sheet,space,rings,win,hinge:win?0:n*3}}
// cut a list of lengths from full lengths, longest first
function stock(ps,S,kerf=3){const big=[],o=[];const a=ps.flatMap(p=>Array(p.c).fill(p)).sort((x,y)=>y.l-x.l);for(const p of a){if(p.l>S){big.push(p);continue}const b=o.find(b=>b.left>=p.l+(b.put.length?kerf:0));if(b){b.left-=p.l+(b.put.length?kerf:0);b.put.push(p)}else o.push({left:S-p.l,put:[p]})}return{B:o,big}}
if(typeof module!=='undefined')module.exports={iron,stock,GATE};
