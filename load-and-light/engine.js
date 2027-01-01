// Load and Light: the sums. Used by the landing page and the tool.
const LL=(()=>{
// name, watts, part of each hour it really draws power, starting surge (times running watts), default hours a day, default hours on battery
const KIT=[['LED bulb',10,1,1,8,8,'lightbulb','Light and cooling'],['Ceiling fan',75,1,1.5,12,8,'fan','Light and cooling'],['Standing fan',60,1,1.5,12,8,'wind','Light and cooling'],['TV',100,1,1,8,5,'tv','Living room'],['Decoder',20,1,1,8,5,'satellite-dish','Living room'],['Laptop',65,1,1,8,4,'laptop','Work and phones'],['Phone charging',10,1,1,4,2,'smartphone-charging','Work and phones'],['Wi-Fi router',12,1,1,24,12,'router','Work and phones'],['Fridge',150,.4,3,24,12,'refrigerator','Kitchen'],['Deep freezer',200,.5,3,24,12,'snowflake','Kitchen'],['AC, 1 HP',900,.7,3,8,4,'air-vent','Light and cooling'],['AC, 1.5 HP',1300,.7,3,8,4,'air-vent','Light and cooling'],['Water pump, 1 HP',750,1,3,1,0,'droplets','Laundry and water'],['Washing machine',500,1,2,1,0,'washing-machine','Laundry and water'],['Microwave',1200,1,1,.5,.2,'microwave','Kitchen'],['Blender',400,1,2,.2,.1,'blender','Kitchen'],['Pressing iron',1000,.6,1,.5,0,'shirt','Laundry and water'],['Desktop computer',200,1,1,8,4,'monitor','Work and phones'],['Printer',400,.2,1,4,1,'printer','Work and phones'],['CCTV and recorder',40,1,1,24,12,'cctv','Security'],['Security light',30,1,1,12,12,'lamp-wall-up','Security'],['POS machine',10,1,1,10,4,'credit-card','Work and phones']];
const SIZES=[1,1.5,2,2.5,3.5,5,6,8,10,12,15,20,25,30,40,50];
// careful planning figures in full-sun hours a day, for the weaker months
const AREAS=[['South-South and Lagos coast',3.5],['South-West and South-East',4],['Middle Belt and Abuja',4.5],['North-West and North-East',5]];
const num=x=>{const n=parseFloat(x);return isFinite(n)&&n>0?n:0};
function size(s){
 const it=s.items.filter(i=>num(i.q)&&num(i.w));
 const run=it.reduce((a,i)=>a+num(i.w)*num(i.q),0);
 const start=it.reduce((a,i)=>Math.max(a,num(i.w)*(Math.max(1,num(i.s)||1)-1)),0);
 const day=it.reduce((a,i)=>a+num(i.w)*num(i.q)*Math.min(24,Math.max(num(i.hd),num(i.hb)))*(num(i.d)||1),0)/1000;
 const night=it.reduce((a,i)=>a+num(i.w)*num(i.q)*Math.min(24,num(i.hb))*(num(i.d)||1),0)/1000;
 const needW=Math.max(run*1.25,(run+start)/2), needK=needW/800;
 const k=num(s.kva)||SIZES.find(z=>z>=needK-1e-9)||Math.ceil(needK/10)*10;
 const v=num(s.volt)||(k<=1.5?12:k<=3.5?24:48);
 const lead=s.batt==='lead', dod=lead?.5:.8;
 const needB=night/.9/dod;
 let unit,ah=0,ser=1,bn;
 if(lead){ah=num(s.ah)||200;ser=v/12;unit=12*ah/1000;bn=Math.ceil(needB/(unit*ser)-1e-9)*ser}
 else{unit=num(s.unit)||(v===12?1.28:v===24?2.56:5.12);bn=Math.ceil(needB/unit-1e-9)}
 if(!run||!night)bn=0;
 const sun=num(s.sun)||4, pw=num(s.pw)||550;
 const needP=day*1000/(sun*.7);
 const pn=num(s.pn)||Math.ceil(needP/pw-1e-9);
 const bk=bn*unit;
 // hours the battery carries everything that is set to run on it, compared with what was asked
 const cover=night?bk*dod*.9/night:0;
 const make=pn*pw*sun*.7/1000;
 return{run,start:run+start,day,night,needK,k,v,lead,dod,needB,unit,ah,ser,bn,bk,sun,pw,needP,pn,pk:pn*pw/1000,cover,make,
  amps:Math.ceil(k*800/v/.9),ctrl:Math.ceil(pn*pw/v*1.25),smallInv:k<needK-1e-9,smallSun:run>0&&make<day*.98,bad:lead&&bn%ser!==0}
}
const nf=(n,d=0)=>n.toLocaleString('en-NG',{maximumFractionDigits:d});
const naira=n=>'₦'+nf(Math.round(n));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const battText=r=>r.bn?`${r.bn} x ${r.lead?`12V ${nf(r.ah)}Ah tubular`:`${nf(r.unit,2)} kWh lithium`}`:'No battery';
// one wiring picture, drawn from the real result
function draw(r,names=[]){
 const n=Math.min(r.pn,24),cols=n>12?8:n>4?Math.ceil(n/2):Math.max(n,1),rows=Math.ceil(n/cols)||1,cw=Math.min(34,200/cols),ch=Math.min(cw*1.35,rows>2?24:36);
 let p='';for(let i=0;i<n;i++){const x=16+(i%cols)*(cw+3),y=16+Math.floor(i/cols)*(ch+3);p+=`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="2" fill="var(--cell)"/><path d="M${x+cw/3} ${y}v${ch}M${x+cw*2/3} ${y}v${ch}M${x} ${y+ch/2}h${cw}" stroke="var(--bus)" stroke-width=".8"/>`}
 if(!n)p=`<text x="16" y="44" class="dt">Add something to power</text>`;
 const by=16+rows*(ch+3),bt=Math.min(r.bn,8);let b='';
 for(let i=0;i<bt;i++){const c=Math.ceil(bt/2)>1&&bt>3?2:1,pr=Math.ceil(bt/c),x=16+(i%c)*56,y=236-Math.floor(i/c)*(c===1?26:22);b+=`<rect x="${x}" y="${y}" width="${c===1?100:52}" height="${c===1?22:18}" rx="4" fill="var(--case)"/><path d="M${x+6} ${y+6}h6M${x+9} ${y+3}v6" stroke="var(--red)" stroke-width="2"/><path d="M${x+(c===1?88:40)} ${y+6}h6" stroke="var(--bus)" stroke-width="2"/>`}
 const btop=bt?236-(Math.ceil(bt/(bt>3?2:1))-1)*(bt>3?22:26):236;
 const L=names.slice(0,5);
 return `<svg viewBox="0 0 360 270" role="img" aria-label="${r.pn} panels feed a ${r.k} kVA inverter with ${battText(r)}">
 <path d="M60 ${by-3}V${Math.max(by+14,128)}H150" class="w red"/><path d="M50 ${by-3}V${Math.max(by+24,138)}H150" class="w blk"/>
 ${bt?`<path d="M66 ${btop}V158H150" class="w red"/><path d="M56 ${btop}V166H150" class="w blk"/>`:''}
 ${p}${b}
 <rect x="150" y="106" width="84" height="76" rx="14" fill="var(--box)"/><text x="192" y="142" text-anchor="middle" class="db">${nf(r.k,1)}</text><text x="192" y="160" text-anchor="middle" class="dt">kVA</text><circle cx="162" cy="118" r="3.5" fill="var(--earth)"/>
 <path d="M234 144H262" class="w ac"/><path d="M262 ${L.length?144-(L.length-1)*14:144}V${144+(L.length-1)*14}" class="w ac"/>
 ${L.map((t,i)=>{const y=144+(i-(L.length-1)/2)*28;return `<path d="M262 ${y}h10" class="w ac"/><text x="276" y="${y+4}" class="dt">${esc(t.length>14?t.slice(0,13)+'…':t)}</text>`}).join('')}
 <path d="M192 182V250" class="w ear"/><path d="M180 250h24M184 255h16M188 260h8" stroke="var(--earth)" stroke-width="2"/>
 </svg>`}
// starting lists, so the first job is never an empty page: [index in KIT, how many]
const SETS=[['Small flat','house','Lights, fans, TV and fridge',[[0,6],[2,2],[3,1],[4,1],[6,2],[8,1]]],['Family home','building-2','Adds freezer, AC and laptops',[[0,14],[1,4],[3,2],[4,1],[5,2],[7,1],[8,1],[9,1],[11,1]]],['Shop or office','store','Computers, POS, camera and fans',[[0,8],[1,3],[17,2],[18,1],[21,2],[7,1],[19,1]]]];
return{KIT,SETS,SIZES,AREAS,size,num,nf,naira,esc,battText,draw,
 item:k=>({n:k[0],w:k[1],d:k[2],s:k[3],hd:k[4],hb:k[5],i:k[6],q:1})}
})();
if(typeof module!=='undefined')module.exports=LL;
