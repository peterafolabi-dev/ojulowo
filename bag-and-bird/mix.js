// Bag and Bird: the cheapest mix that still meets what the birds need.
// name: [energy kcal/kg, protein, calcium, usable phosphorus, lysine, methionine (all %), most we allow in the mix %]
const FEED={'Maize':[3350,8.8,.02,.08,.25,.18,70],'Soybean meal':[2230,44,.29,.27,2.69,.62,40],'Full-fat soya':[3300,37,.25,.2,2.3,.5,25],'Groundnut cake':[2640,45,.2,.2,1.6,.45,15],'Palm kernel cake':[2175,19,.2,.15,.6,.35,10],'Wheat offal':[1870,16,.13,.3,.6,.23,20],'Fish meal, 65%':[2860,65,4.5,2.8,4.6,1.8,6],'Palm oil':[8000,0,0,0,0,0,4],'Bone meal':[0,0,28,13,0,0,4],'Limestone or oyster shell':[0,0,36,0,0,0,10],'Lysine':[3990,90,0,0,78,0,.5],'Methionine':[5020,58,0,0,0,98,.4]};
const NUT=['Energy','Protein','Calcium','Phosphorus','Lysine','Methionine'],UNIT=[' kcal',"%","%","%","%","%"];
const BIRDS={'Broiler starter':{d:'Day 1 to 4 weeks',n:[2900,22,1,.45,1.15,.5]},'Broiler finisher':{d:'4 weeks to sale',n:[3000,19.5,.9,.4,1,.4]},'Chick mash':{d:'Layers, day 1 to 8 weeks',n:[2750,19,1,.45,.9,.35]},'Grower mash':{d:'Layers, 8 to 18 weeks',n:[2550,15.5,.95,.38,.65,.27]},'Layer mash':{d:'18 weeks and above',n:[2600,16.5,3.6,.38,.75,.36]}};
// coarse feeds are limited more for young birds (most allowed in the mix, %)
const LIM={'Broiler starter':{'Wheat offal':8,'Palm kernel cake':5,'Groundnut cake':12,'Palm oil':4},'Broiler finisher':{'Wheat offal':12,'Palm kernel cake':8},'Chick mash':{'Wheat offal':12,'Palm kernel cake':5,'Groundnut cake':12},'Grower mash':{'Wheat offal':25,'Palm kernel cake':15},'Layer mash':{'Wheat offal':15}};
const FIX={'Salt':.3,'Vitamin premix':.25};
// small linear solver (two-sided rows turned into equalities, big cost for what is missing)
function solve(c,A,b){const m=A.length,n=c.length,T=A.map((r,i)=>[...r,b[i]]),B=[];for(let i=0;i<m;i++){B[i]=n-m+i}
 const z=[...c,0];for(let i=0;i<m;i++){const k=c[B[i]];for(let j=0;j<=n;j++)z[j]-=k*T[i][j]}
 for(let it=0;it<5000;it++){let e=-1;for(let j=0;j<n;j++)if(z[j]<-1e-7){e=j;break}if(e<0)break;let l=-1,mn=1/0;for(let i=0;i<m;i++)if(T[i][e]>1e-9){const q=T[i][n]/T[i][e];if(q<mn-1e-12||Math.abs(q-mn)<1e-12&&B[i]<B[l]){mn=q;l=i}}if(l<0)return null;const p=T[l][e];for(let j=0;j<=n;j++)T[l][j]/=p;for(let i=0;i<m;i++)if(i!==l&&Math.abs(T[i][e])>1e-12){const f=T[i][e];for(let j=0;j<=n;j++)T[i][j]-=f*T[l][j]}const f=z[e];for(let j=0;j<=n;j++)z[j]-=f*T[l][j];B[l]=e}
 const x=Array(n).fill(0);B.forEach((k,i)=>x[k]=T[i][n]);return x}
// have: [{n, p (price per kg), max?}]
function mix(bird,have){const need=BIRDS[bird].n,F=have.filter(h=>FEED[h.n]),k=F.length,fix=Object.values(FIX).reduce((a,b)=>a+b,0),tot=100-fix;const rows=[],rhs=[],S=[];
 // rows are a.x + slack parts = rhs, rhs >= 0
 const add=(a,t,r,w)=>{rows.push(a);rhs.push(r);S.push([t,w])};add(F.map(()=>1),'=',tot,1e5);
 need.forEach((v,i)=>{const s=i?1:100;add(F.map(f=>FEED[f.n][i]/100/s),'>',v/s,i?1e5:1e5)});add(F.map(f=>FEED[f.n][2]/100),'<',need[2]*1.15);add(F.map(f=>FEED[f.n][1]/100),'<',need[1]+2.5);add(F.map(f=>FEED[f.n][0]/1e4),'<',(need[0]+250)/100);
 F.forEach((f,j)=>add(F.map((_,i)=>+(i===j)),'<',LIM[bird]?.[f.n]??FEED[f.n][6]));
 const m=rows.length,ns=S.filter(s=>s[0]!=='=').length,n=k+ns+m,c=Array(n).fill(0);F.forEach((f,j)=>c[j]=Number(f.p)||0);let si=k;const A=rows.map((r,i)=>{const a=[...r,...Array(ns+m).fill(0)];if(S[i][0]==='>')a[si++]=-1;if(S[i][0]==='<')a[si++]=1;a[k+ns+i]=1;c[k+ns+i]=S[i][0]==='<'?1e7:S[i][1];return a});
 const x=solve(c,A,rhs);if(!x)return null;const q=F.map((f,i)=>({n:f.n,q:x[i]<.005?0:x[i],p:Number(f.p)||0})).filter(f=>f.q);Object.entries(FIX).forEach(([n,v])=>q.push({n,q:v,p:Number(have.find(h=>h.n===n)?.p)||0}));const got=need.map((_,i)=>q.reduce((a,f)=>a+(FEED[f.n]?FEED[f.n][i]*f.q/100:0),0)),sum=q.reduce((a,f)=>a+f.q,0);return{q,got,need,sum,cost:q.reduce((a,f)=>a+f.q*f.p,0)/sum,short:need.map((v,i)=>got[i]<v*.985?i:-1).filter(i=>i>=0),gap:sum<99.9}}
if(typeof module!=='undefined')module.exports={mix,FEED,BIRDS,NUT,FIX};
