// Seven house plans. Metres, y goes down the page, and the road is at the bottom.
// room: [name, x, y, wide, deep, kind]  kind: o open to the air, s stairs, p passage, w wet room
// door: [x, y, width, 'h' or 'v' wall, swing 1 or -1, opens 1 or -1]   gap: the same place with no door
const STAIR=(x,y,w,d)=>['Stairs',x,y,w,d,'s'];
const PLANS=[
{id:'mini',n:'One bedroom flat',t:'For one person or a couple, or to rent out',W:9,H:6,beds:1,f:[{n:'Floor plan',
 R:[['Kitchen',0,0,2.8,2],['Bath',2.8,0,2.2,2,'w'],['Living room',0,2,5,4],['Bedroom',5,0,4,3.8],['Porch',5,3.8,4,2.2,'o']],
 D:[[.4,0,.9,'h',-1,1],[1,2,.8,'h',1,1],[3.5,2,.75,'h',-1,1],[5,2.5,.85,'v',1,1],[5,4.5,1,'v',-1,1]],G:[]}]},
{id:'twin',n:'Two flats to rent',t:'Two one bedroom flats side by side',W:9,H:11.4,beds:2,mirror:4.5,f:[{n:'Floor plan',
 R:[['Bedroom',0,0,4.5,3.2],['Bath',0,3.2,3.4,1.5,'w'],['Kitchen',0,4.7,3.4,1.9],['',3.4,3.2,1.1,3.4,'p'],['Living room',0,6.6,4.5,3.6],['Porch',0,10.2,4.5,1.2,'o']],
 D:[[3.55,3.2,.8,'h',-1,1],[3.4,3.6,.75,'v',-1,1],[3.4,5.1,.8,'v',-1,1],[.5,10.2,1,'h',-1,1]],G:[[3.5,6.6,.9,'h']]}]},
{id:'long',n:'Two bedroom, long and narrow',t:'For a thin plot between two houses',W:5.2,H:15.4,beds:2,f:[{n:'Floor plan',
 R:[['Bedroom 1',0,0,5.2,3.2],['Bedroom 2',0,3.2,4,3],['Store',0,6.2,1.6,1.6],['Bath',1.6,6.2,2.4,1.6,'w'],['Kitchen',0,7.8,4,2.4],['',4,3.2,1.2,7,'p'],['Living room',0,10.2,5.2,4],['Porch',0,14.2,5.2,1.2,'o']],
 D:[[4.15,3.2,.85,'h',-1,1],[4,4.8,.85,'v',-1,1],[4,6.6,.75,'v',-1,1],[.4,7.8,.75,'h',-1,1],[4,8.9,.85,'v',-1,1],[.6,14.2,1,'h',-1,1]],G:[[4.1,10.2,1,'h']]}]},
{id:'bung2',n:'Two bedroom bungalow',t:'A small family house on one floor',W:9,H:9,beds:2,f:[{n:'Floor plan',
 R:[['Kitchen',0,0,3,3.2],['Bath 1',3,0,2.2,1.6,'w'],['Bath 2',3,1.6,2.2,1.6,'w'],['Dining',0,3.2,3,2],['',3,3.2,2.2,2,'p'],['Bedroom 1',5.2,0,3.8,4.2],['Bedroom 2',5.2,4.2,3.8,3.2],['Living room',0,5.2,5.2,3.8],['Porch',5.2,7.4,3.8,1.6,'o']],
 D:[[.5,0,.9,'h',-1,1],[5.2,.4,.75,'v',-1,1],[3.3,3.2,.75,'h',-1,1],[5.2,3.28,.8,'v',1,1],[5.2,4.32,.8,'v',1,-1],[1.9,3.2,.85,'h',-1,1],[5.2,7.7,1,'v',-1,1]],G:[[.5,5.2,2,'h'],[3.4,5.2,1.3,'h'],[3,3.7,1,'v']]}]},
{id:'bung3',n:'Three bedroom bungalow',t:'The family house people ask for most',W:9,H:12,beds:3,f:[{n:'Floor plan',
 R:[['Store',0,0,2.8,1.6],['Kitchen',0,1.6,2.8,3.8],['Bath 1',2.8,0,2.4,1.6,'w'],['Bath 2',2.8,1.6,2.4,1.6,'w'],['WC',2.8,3.2,1.2,2.2,'w'],['',4,3.2,1.2,5.2,'p'],['Dining',0,5.4,4,3],['Bedroom 1',5.2,0,3.8,4.2],['Bedroom 2',5.2,4.2,3.8,3.2],['Bedroom 3',5.2,7.4,3.8,3.2],['Living room',0,8.4,5.2,3.6],['Porch',5.2,10.6,3.8,1.4,'o']],
 D:[[.4,1.6,.75,'h',-1,1],[0,2.2,.9,'v',1,1],[5.2,.4,.75,'v',-1,1],[4.2,3.2,.75,'h',-1,1],[4,4.3,.7,'v',-1,1],[5.2,3.3,.8,'v',1,1],[5.2,4.35,.8,'v',1,-1],[5.2,7.5,.8,'v',1,-1],[1.6,5.4,.85,'h',-1,1],[5.2,10.8,1,'v',-1,1]],G:[[.8,8.4,2.4,'h'],[4.1,8.4,1,'h'],[4,6.4,1,'v']]}]},
{id:'dup2',n:'Two bedroom duplex',t:'Two floors, for the smallest plots',W:9,H:6,beds:2,f:[{n:'Ground floor',
 R:[['Kitchen',0,0,3,2.4],['WC',3,0,2.2,1.2,'w'],['',3,1.2,2.2,1.2,'p'],STAIR(5.2,0,3.8,2.4),['Living room',0,2.4,5.2,3.6],['Dining',5.2,2.4,3.8,2.2],['Porch',5.2,4.6,3.8,1.4,'o']],
 D:[[.5,0,.9,'h',-1,1],[3,1.4,.8,'v',-1,1],[3.3,1.2,.7,'h',-1,1],[3.6,6,1,'h',-1,-1]],G:[[5.2,1.3,1,'v'],[3.5,2.4,1.3,'h'],[5.2,2.8,1.5,'v']]},{n:'Upper floor',
 R:[['Bath 1',0,0,2,2.4,'w'],['Bath 2',2,0,1.5,2.4,'w'],['',3.5,0,1.7,2.4,'p'],STAIR(5.2,0,3.8,2.4),['Bedroom 1',0,2.4,4.35,3.6],['Bedroom 2',4.35,2.4,4.65,3.6]],
 D:[[.6,2.4,.75,'h',-1,1],[3.5,.4,.7,'v',-1,1],[3.55,2.4,.72,'h',1,1],[4.42,2.4,.72,'h',1,-1]],G:[[5.2,.1,1,'v']]}]},
{id:'dup4',n:'Four bedroom duplex',t:'Two floors, with a visitor room below',W:9,H:8.4,beds:4,f:[{n:'Ground floor',
 R:[['Kitchen',0,0,3.4,3],['Visitor bath',3.4,0,1.8,1.3,'w'],['',3.4,1.3,1.8,1.7,'p'],STAIR(5.2,0,3.8,2.4),['Living and dining',0,3,5.2,5.4],['Visitor bedroom',5.2,2.4,3.8,4.2],['Porch',5.2,6.6,3.8,1.8,'o']],
 D:[[.5,0,.9,'h',-1,1],[3.4,1.7,.85,'v',-1,1],[3.6,1.3,.7,'h',-1,1],[5.2,3.4,.85,'v',1,1],[5.2,7,1,'v',-1,1]],G:[[5.2,1.35,1,'v'],[3.6,3,1.4,'h']]},{n:'Upper floor',
 R:[['Bedroom 2',0,0,3.5,2.9],['Bath 2',0,2.9,3.5,1.5,'w'],['',3.5,0,1.7,4.4,'p'],STAIR(5.2,0,3.8,2.4),['Bedroom 3',5.2,2.4,3.8,3.6],['Bedroom 1',0,4.4,5.2,4],['Bath 1',5.2,6,2.2,2.4,'w'],['Balcony',7.4,6,1.6,2.4,'o']],
 D:[[3.5,1.7,.85,'v',-1,1],[3.5,3.2,.75,'v',-1,1],[5.2,2.7,.85,'v',1,1],[3.9,4.4,.85,'h',1,1],[5.2,6.8,.75,'v',1,1],[7.7,6,.9,'h',-1,1]],G:[[5.2,.1,1,'v']]}]}
];
// the second flat is the first one turned over
for(const p of PLANS)if(p.mirror)for(const f of p.f){const m=p.W;f.R=f.R.concat(f.R.map(([n,x,y,w,h,k])=>[n,m-x-w,y,w,h,k]));f.D=f.D.concat(f.D.map(([x,y,w,o,a,b])=>o==='h'?[m-x-w,y,w,o,a,-b]:[m-x,y,w,o,-a,b]));f.G=f.G.concat(f.G.map(([x,y,w,o])=>o==='h'?[m-x-w,y,w,o]:[m-x,y,w,o]))}
const EXT=.225,INT=.15,eq=(a,b)=>Math.abs(a-b)<.011;
// every wall once, as straight pieces: {o,c,a,b,ext}. The edge of a porch is not a wall unless a room shares it.
function walls(f){const E=[];for(const[,x,y,w,h,k]of f.R)for(const s of[['h',y,x,x+w,1],['h',y+h,x,x+w,-1],['v',x,y,y+h,1],['v',x+w,y,y+h,-1]])E.push({o:s[0],c:s[1],a:s[2],b:s[3],side:s[4],open:k==='o'});
 const out=[];for(const o of['h','v'])for(const c of[...new Set(E.filter(e=>e.o===o).map(e=>e.c.toFixed(2)))]){const L=E.filter(e=>e.o===o&&eq(e.c,+c)),cut=[...new Set(L.flatMap(e=>[e.a,e.b]).map(v=>v.toFixed(3)))].map(Number).sort((a,b)=>a-b);for(let i=0;i<cut.length-1;i++){const a=cut[i],b=cut[i+1],m=(a+b)/2,H=L.filter(e=>e.a<m&&e.b>m),R=H.filter(e=>!e.open);if(!H.length)continue;const t=!R.length?'open':new Set(R.map(e=>e.side)).size===2?'int':'ext',q=out[out.length-1];if(q&&q.o===o&&eq(q.c,+c)&&eq(q.b,a)&&q.t===t)q.b=b;else out.push({o,c:+c,a,b,t})}}return out}
// a window on each outside edge that is long enough
function windows(f,p){const out=[];for(const[n,x,y,w,h,k]of f.R){if(k==='o'||k==='p')continue;const ww=k==='w'?.6:n==='Kitchen'||n==='Store'?1:k==='s'?1:1.5;for(const[o,c,a,b]of[['h',y,x,x+w],['h',y+h,x,x+w],['v',x,y,y+h],['v',x+w,y,y+h]]){if(!(eq(c,0)||eq(c,o==='h'?p.H:p.W)))continue;const D=f.D.filter(d=>d[3]===o&&eq(o==='h'?d[1]:d[0],c)).map(d=>o==='h'?[d[0],d[0]+d[2]]:[d[1],d[1]+d[2]]).filter(d=>d[1]>a&&d[0]<b);let s=a+.35,e=b-.35;for(const[u,v]of D){if(u-s>e-v)e=u-.3;else s=v+.3}const L=Math.min(ww,e-s);if(L>=.5)out.push([o,c,(s+e)/2-L/2,L])}}return out}
const wallLen=p=>p.f.reduce((a,f)=>{for(const w of walls(f))if(w.t!=='open')a[w.t]+=w.b-w.a;return a},{ext:0,int:0});
// 450 by 225 mm blocks with joints come to about 10 on a square metre. Openings take about 15%, breakage adds 5%.
function blocks(p){const L=wallLen(p),q=m=>Math.ceil(m*3*.85*10*1.05/50)*50;return{nine:q(L.ext),six:q(L.int),L}}
const area=p=>p.W*p.H*p.f.length;
if(typeof module!=='undefined')module.exports={PLANS,walls,windows,blocks,area};
