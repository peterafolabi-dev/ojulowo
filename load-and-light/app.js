const $=i=>document.getElementById(i),{num,nf,naira,esc}=LL;
const K='lal.v1',today=()=>new Date();let mem={};
const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return mem}};
const fresh=(d)=>({id:Date.now().toString(36),no:(d.last||0)+1,made:today().toISOString(),st:'Draft',items:[],sun:4,area:1,pw:550,batt:'li',lines:{},extra:[],off:{},stg:[60,30,10],safe:{},site:{},valid:7,inst:3});
let D=Object.assign({biz:{},book:{},qs:[],last:0},load());let Q=D.qs.find(q=>q.id===D.cur);if(!Q){Q=fresh(D)}
let R,tab='load',T,open=-1,det={};
const STG=['Deposit before we start','When the equipment reaches the site','After installation and testing'];
const SAFE=[['dc','Solar (DC) isolator'],['ac','Output (AC) breaker'],['bf','Battery fuse or breaker'],['sd','Surge protection on the solar side'],['sa','Surge protection on the house side'],['ea','Earthing for panels and inverter'],['cs','Changeover switch']];
const SITE={roof:['Aluminium or zinc','Concrete','Tiles','On the ground'],shade:['None','Some','A lot'],wire:['Good','Needs small repairs','Needs new wiring']};
const old=q=>{q.stg=q.stg||[num(q.dep)||60,Math.max(0,100-(num(q.dep)||60)),0];q.safe=q.safe||{};q.site=q.site||{}};D.qs.forEach(old);
function save(){const used=Q.items.length||Q.cn;if(used){D.cur=Q.id;if(!D.qs.includes(Q)){D.qs.unshift(Q);D.last=Math.max(D.last,Q.no)}}mem=D;try{localStorage.setItem(K,JSON.stringify(D))}catch{say('This phone did not save your work. Save a copy file from the Saved page.')}}
function say(t){$('say').textContent=t;clearTimeout(T);T=setTimeout(()=>$('say').textContent='',4200)}
const pad=n=>String(n).padStart(4,'0'),dt=d=>new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
// ---- price lines: made from the system, with the installer's remembered prices
function auto(){const r=R;if(!r.run)return[];const L=[];
 L.push(['inv',`${nf(r.k,1)} kVA ${r.v}V hybrid inverter`,1]);
 if(r.bn)L.push(['bat',r.lead?`12V ${nf(r.ah)}Ah tubular battery`:`${nf(r.unit,2)} kWh ${r.v}V lithium battery`,r.bn]);
 if(r.pn)L.push(['pan',`${nf(r.pw)}W solar panel`,r.pn],['mnt','Panel mounting rails and clamps',1]);
 L.push(['cab','Cables, breakers, surge protection and earthing',1],['lab','Installation and testing',1],['tra','Transport to site',1]);return L}
function lines(){return auto().filter(l=>!Q.off[l[0]]).map(([k,n,q])=>{const o=Q.lines[k]||{};const nm=o.n||n;return{k,n:nm,q:o.q??q,p:o.p??D.book[nm]??'',b:o.b??D.brand?.[k]??'',y:o.y??D.warr?.[k]??''}}).concat(Q.extra.map((e,i)=>({...e,k:'x'+i})))}
function money(){const L=lines(),sub=L.reduce((a,l)=>a+num(l.q)*num(l.p),0),disc=Math.min(num(Q.disc),sub),vat=(sub-disc)*num(Q.vat)/100,tot=sub-disc+vat,stg=Q.stg.map((x,i)=>[STG[i],num(x),tot*num(x)/100]).filter(x=>x[1]);const s=num(Q.fuel)*Math.min(100,Q.stop===''||Q.stop==null?80:num(Q.stop))/100;return{L,sub,disc,vat,tot,stg,ok:Math.abs(Q.stg.reduce((a,x)=>a+num(x),0)-100)<.01,save:s,months:s&&tot?Math.ceil(tot/s):0,miss:L.filter(l=>!num(l.p)).length}}
// ---- drawing the screens
const hrs=n=>`${nf(num(n),1)} ${num(n)===1?'hour':'hours'}`;
function items(){const has=Q.items.length;$('sets').hidden=has;$('lhint').textContent=has?'Tap one to change its watts or hours. Check the watts on its label.':'Start from a list that looks like the job, or add each thing yourself.';
 $('its').innerHTML=Q.items.map((i,x)=>`<div class="card it" data-x="${x}"><div class="m"><span class="tile">${ic(i.i||'plug')}</span><button class="nm" aria-expanded="${open===x}"><b>${esc(i.n)}</b><small>${nf(num(i.w))} W, ${hrs(i.hd)} a day</small></button>${UI.step('q',esc(i.q),'how many '+esc(i.n))}</div>${open===x?`<div class="ed"><label>Name<input data-f="n" value="${esc(i.n)}"></label><div class="g" style="grid-template-columns:1fr 1fr"><label>Watts of one<input data-f="w" inputmode="decimal" value="${esc(i.w)}"></label><label>Hours a day<input data-f="hd" inputmode="decimal" value="${esc(i.hd)}"></label><label class="f">Hours it must run on battery<input data-f="hb" inputmode="decimal" value="${esc(i.hb)}"></label></div><button class="del">${ic('trash-2')}Remove</button></div>`:''}</div>`).join('')}
function prices(){$('lines').innerHTML=lines().map(l=>{const eq=['inv','bat','pan','mnt'].includes(l.k),o=det[l.k];return`<div class="card pl" data-k="${l.k}" style="margin-top:10px"><div class="h"><input data-f="n" value="${esc(l.n)}" placeholder="What is it?" aria-label="Item"><button class="rd x" aria-label="Remove ${esc(l.n)}">${ic('x')}</button></div><div class="r">${UI.step('q',esc(l.q),'quantity')}<div class="p"><input data-f="p" inputmode="numeric" value="${l.p===''?'':esc(nf(num(l.p),2))}" placeholder="Price of one" aria-label="Price of one"></div></div>${o?`<div class="g" style="grid-template-columns:1fr 1fr"><label>Brand and model<input data-f="b" value="${esc(l.b)}"></label><label>Warranty<input data-f="y" value="${esc(l.y)}" placeholder="2 years"></label></div>`:''}<div class="b">${eq&&!o?`<button data-det>${ic(l.b?'check':'plus')}${esc(l.b||'Brand and warranty')}</button>`:'<span></span>'}<b class="t">${naira(num(l.q)*num(l.p))}</b></div></div>`}).join('')||'<p class="warn">Add appliances on the Load page first.</p>'}
function choices(){const S=Q.site;$('area').innerHTML=UI.pills('area',LL.AREAS.map((a,i)=>[i,a[0]]),Q.area);$('batt').innerHTML=UI.pills('batt',[['li','Lithium'],['lead','Tubular']],Q.batt);$('volt').innerHTML=UI.pills('volt',[['','We choose'],[12,'12V'],[24,'24V'],[48,'48V']],Q.volt??'');
 for(const k in SITE)$(k).innerHTML=UI.pills('site.'+k,SITE[k].map(x=>[x,x]),S[k]);
 $('safe').innerHTML=`<div class="pills">${SAFE.map(([k,t])=>`<button type="button" data-safe="${k}" aria-pressed="${!!Q.safe[k]}">${t}</button>`).join('')}</div>`;
 $('stg').innerHTML=STG.map((t,i)=>`<div class="stg">${UI.step('s'+i,esc(Q.stg[i]),t+', percent')}<span>${t}<small id="sg${i}"></small></span></div>`).join('')}
function calc(){R=LL.size(Q);const r=R,m=money(),on=r.run>0;
 $('dia').innerHTML=LL.draw(on?r:{...r,k:0,pn:0,bn:0},Q.items.filter(i=>num(i.q)).sort((a,b)=>num(b.w)*num(b.q)-num(a.w)*num(a.q)).map(i=>(num(i.q)>1?i.q+' ':'')+i.n));
 $('res').innerHTML=on?[['zap',nf(r.k,1)+' kVA','Inverter'],['battery-charging',LL.battText(r),`${nf(r.bk,1)} kWh at ${r.v}V`],['sun',`${r.pn} x ${nf(r.pw)}W`,`${nf(r.pk,2)} kW of panels`],['house-plug',nf(r.run)+' W','Running at once'],['lightbulb',nf(r.day,1)+' kWh','Used in a day'],['sun',nf(r.make,1)+' kWh','Made in a day']].map(a=>`<div>${ic(a[0])}<b>${esc(a[1])}</b><span>${a[2]}</span></div>`).join(''):'';
 const W=[];if(on){if(r.smallInv)W.push(`This inverter is too small. The load needs about ${nf(r.needK,1)} kVA.`);if(r.night&&r.cover<.98)W.push('This battery will not last the hours you asked for.');if(r.smallSun)W.push('These panels make less than the client uses in a day.');if(Q.site.shade==='A lot')W.push('You marked a lot of shade. These panels will make less than shown.');if(r.bad)W.push(`At ${r.v}V, 12V batteries must be in groups of ${r.ser}.`);W.push(`The battery cable can carry up to about ${r.amps} A${r.ctrl?`, and the charge controller needs about ${r.ctrl} A on the battery side`:''}.`)}
 $('warns').innerHTML=on?W.slice(0,-1).map(w=>`<p class="warn">${w}</p>`).join('')+`<p class="hint" style="margin-bottom:14px">${W.at(-1)}</p>`:'<p class="warn">Add appliances on the Load page first.</p>';
 $('ul').hidden=Q.batt==='lead';$('al').hidden=Q.batt!=='lead';
 $('sum').innerHTML=`<p><span>Items</span><span>${naira(m.sub)}</span></p>${m.disc?`<p><span>Discount</span><span>- ${naira(m.disc)}</span></p>`:''}${m.vat?`<p><span>VAT ${nf(num(Q.vat),2)}%</span><span>${naira(m.vat)}</span></p>`:''}<p class="tot"><span>Total</span><span>${naira(m.tot)}</span></p>`;STG.forEach((_,i)=>{if($('sg'+i))$('sg'+i).textContent=m.tot?naira(m.tot*num(Q.stg[i])/100):''});$('stw').hidden=m.ok;$('stw').textContent='These must add up to 100%.';
 $('save').textContent=m.months?`The client saves about ${naira(m.save)} a month. The system pays for itself in about ${m.months} months if fuel stays at this price.`:'';
 $('b1').textContent=on?`${nf(r.k,1)} kVA, ${r.pn} panels`:'No load yet';$('b2').textContent=m.tot?`Total ${naira(m.tot)}`:on?LL.battText(r):'Add an appliance to start';
 const g=[];if(!D.biz.bn)g.push('your business name');if(!on)g.push('appliances');if(m.miss&&on)g.push(`a price on ${m.miss} ${m.miss>1?'lines':'line'}`);if(!Q.cn)g.push("the client's name");if(!m.ok)g.push('payments that add up to 100%');$('miss').textContent=g.length?'Still missing: '+g.join(', ')+'.':'Everything is filled in.'}
function list(){$('lh').textContent=D.qs.length?'':'Your quotations will show here.';$('qs').innerHTML=D.qs.map(q=>{const k=Q;Q=q;const r=R;R=LL.size(q);const t=money().tot;Q=k;R=r;return`<div class="card q" data-id="${q.id}" style="margin-top:10px"><button class="l"><b>${esc(q.cn||'No name yet')}</b><small>${pad(q.no)}, ${naira(t)}</small></button><button class="st ${q.st}" data-a="st">${q.st}</button><button class="rd" data-a="more" aria-label="Copy or delete">${ic('settings-2')}</button></div>`}).join('')}
const QF=['sun','pw','pn','kva','unit','ah','disc','vat','fuel','stop','cn','cp','ca','valid','inst','note'],BF=['bn','bp','be','ba','bb','bw'];
function fill(){QF.forEach(f=>$(f).value=Q[f]??'');BF.forEach(f=>$(f).value=D.biz[f]??'');$('lg').innerHTML=D.biz.logo?`<img class="logo" src="${D.biz.logo}" alt="Your logo"><button class="btn soft" id="nolg" style="margin-bottom:10px">Remove logo</button>`:'';items();choices();calc();prices();plan()}
function go(t){tab=t;document.body.dataset.t=t;document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===t));document.querySelectorAll('[role=tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.go===t));if(t==='price')prices();if(t==='list')list();$('next').textContent={load:'See the system',sys:'Add prices',price:'Send it'}[t]||(t==='send'?'Send the PDF':'Back to the job');calc();scrollTo(0,0)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
$('next').onclick=()=>tab==='send'?pdf(1):go({load:'sys',sys:'price',price:'send'}[tab]||'load');
// ---- typing and tapping
$('n1').innerHTML=ic('folder');$('n2').innerHTML=ic('store');$('addb').innerHTML=ic('plus')+'Add an appliance';$('addl').innerHTML=ic('plus')+'Add another line';
$('sets').innerHTML=LL.SETS.map((s,i)=>`<button class="card" data-i="${i}"><span class="tile">${ic(s[1])}</span><span><b>${s[0]}</b><small>${s[2]}</small></span></button>`).join('');
$('sets').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;Q.items=LL.SETS[b.dataset.i][3].map(([i,q])=>({...LL.item(LL.KIT[i]),q}));items();calc();save()};
$('addb').onclick=()=>{const cats=[...new Set(LL.KIT.map(k=>k[7]))],cnt=n=>Q.items.filter(i=>i.n===n).reduce((a,i)=>a+num(i.q),0);
 const grid=f=>{const h=cats.map(c=>{const L=LL.KIT.map((k,i)=>[k,i]).filter(([k])=>k[7]===c&&k[0].toLowerCase().includes(f));return L.length?`<p class="cat">${c}</p><div class="gr">${L.map(([k,i])=>`<button data-k="${i}"${cnt(k[0])?` data-n="${cnt(k[0])}"`:''}>${ic(k[6])}${k[0]}</button>`).join('')}</div>`:''}).join('');return h+`<p class="cat">${h?'Not here?':'We do not have that one yet'}</p><button class="btn soft wide" data-own>Add ${f?'“'+esc(f)+'”':'something else'}</button>`};
 const d=UI.sheet('Add an appliance',`<div class="srch"><input id="sq" placeholder="Search, like fridge" aria-label="Search appliances" autocomplete="off"></div><div id="gw">${grid('')}</div>`,{foot:'Done',done:()=>{items();calc()}}),sq=d.querySelector('#sq'),gw=d.querySelector('#gw');sq.blur();
 sq.oninput=()=>gw.innerHTML=grid(sq.value.trim().toLowerCase());
 gw.onclick=e=>{const b=e.target.closest('[data-k]');if(b){const k=LL.KIT[b.dataset.k],h=Q.items.find(i=>i.n===k[0]);if(h)h.q=num(h.q)+1;else Q.items.push(LL.item(k));b.dataset.n=cnt(k[0]);calc();save()}else if(e.target.closest('[data-own]')){const v=sq.value.trim();Q.items.push({n:v?v[0].toUpperCase()+v.slice(1):'New appliance',w:100,d:1,s:1,hd:4,hb:2,q:1});open=Q.items.length-1;save();d.close();say('Now type its watts and hours')}}};
const bump=(b,box)=>{const i=box.querySelector(`input[data-f="${b.dataset.f}"]`);i.value=Math.max(0,num(i.value)+(+b.dataset.s)*(b.dataset.f[0]==='s'?5:1));i.dispatchEvent(new Event('input',{bubbles:true}))};
document.addEventListener('click',e=>{const b=e.target.closest('.stp [data-s]');if(b)bump(b,b.closest('.stp'));
 const p=e.target.closest('[data-p] [data-v]');if(p){const k=p.parentElement.dataset.p,v=p.dataset.v;if(k==='area'){Q.area=+v;Q.sun=LL.AREAS[v][1];$('sun').value=Q.sun;redo('sun')}else if(k.startsWith('site.')){const s=k.slice(5);Q.site[s]=Q.site[s]===v?'':v}else{Q[k]=v;redo(k)}choices();calc();save()}
 const s=e.target.closest('[data-safe]');if(s){const k=s.dataset.safe;Q.safe[k]=!Q.safe[k];s.setAttribute('aria-pressed',Q.safe[k]);save()}});
$('stg').oninput=e=>{Q.stg[+e.target.dataset.f[1]]=e.target.value;calc();save()};
$('its').oninput=e=>{const c=e.target.closest('.it'),x=c.dataset.x,f=e.target.dataset.f;if(!f)return;Q.items[x][f]=e.target.value;const i=Q.items[x];c.querySelector('.nm').innerHTML=`<b>${esc(i.n)}</b><small>${nf(num(i.w))} W, ${hrs(i.hd)} a day</small>`;calc();save()};
$('its').onclick=e=>{const c=e.target.closest('.it');if(!c)return;const x=+c.dataset.x;if(e.target.closest('.del')){Q.items.splice(x,1);open=-1;items();calc();save()}else if(e.target.closest('.nm')){open=open===x?-1:x;items()}};
const clean=v=>v.replace(/,/g,'');
$('lines').oninput=e=>{const d=e.target.closest('.pl'),k=d.dataset.k,f=e.target.dataset.f,v=f==='n'?e.target.value:clean(e.target.value);
 if(k[0]==='x')Q.extra[k.slice(1)][f]=v;else{const o=Q.lines[k]=Q.lines[k]||{};o[f]=v}
 const l=lines().find(l=>l.k===k);if(f==='p'&&num(v))D.book[l.n]=v;if(f==='b')(D.brand=D.brand||{})[k]=v;if(f==='y')(D.warr=D.warr||{})[k]=v;d.querySelector('.t').textContent=naira(num(l.q)*num(l.p));calc();save()};
$('lines').addEventListener('change',e=>{if(e.target.dataset.f==='p'&&e.target.value)e.target.value=nf(num(clean(e.target.value)),2)});
$('lines').onclick=e=>{const c=e.target.closest('.pl');if(!c)return;if(e.target.closest('[data-det]')){det[c.dataset.k]=1;prices();document.querySelector(`[data-k="${c.dataset.k}"] [data-f=b]`).focus();return}if(!e.target.closest('.x'))return;const k=c.dataset.k;if(k[0]==='x')Q.extra.splice(k.slice(1),1);else Q.off[k]=1;prices();calc();save()};
$('addl').onclick=()=>{Q.extra.push({n:'',q:1,p:''});prices();save();[...document.querySelectorAll('.pl')].at(-1).querySelector('input').focus()};
// a saved quantity or price belonged to the old size, so let the new size set it
const redo=f=>{if(['pn','pw','kva','batt','volt','unit','ah','sun'].includes(f))for(const k of['inv','bat','pan'])if(Q.lines[k]){delete Q.lines[k].q;delete Q.lines[k].n;if(f!=='sun'&&f!=='pn')delete Q.lines[k].p}};
QF.forEach(f=>$(f).oninput=e=>{Q[f]=['disc','fuel'].includes(f)?clean(e.target.value):e.target.value;redo(f);calc();save()});
BF.forEach(f=>$(f).oninput=e=>{D.biz[f]=e.target.value;calc();save();if(f==='bn')plan()});
$('bl').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image,u=URL.createObjectURL(f);im.onload=()=>{const s=Math.min(1,420/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);D.biz.logo=c.toDataURL('image/jpeg',.88);D.biz.lr=c.width/c.height;URL.revokeObjectURL(u);save();fill();say('Logo added')};im.onerror=()=>say('That file is not a picture we can open. Try a JPG or PNG.');im.src=u};
$('lg').onclick=e=>{if(e.target.id==='nolg'){delete D.biz.logo;$('bl').value='';save();fill()}};
// ---- saved quotations
$('qs').onclick=async e=>{const q=D.qs.find(q=>q.id===e.target.closest('.q')?.dataset.id);if(!q)return;let a=e.target.closest('[data-a]')?.dataset.a;
 if(a==='st'){const v=await UI.pick('How did it go?',[['Draft','Draft','Still working on it'],['Sent','Sent','The client has it'],['Won','Won','They said yes'],['Lost','Lost','They said no']],q.st);if(v){q.st=v;save();list()}return}
 if(a==='more')a=await UI.pick(esc(q.cn||'This quotation'),[['copy','Make a copy','Same system and prices for a new client'],['del','Delete','It cannot come back']]);
 if(a==='del'){if(await UI.ask('Delete this quotation?','Delete')){D.qs=D.qs.filter(x=>x!==q);if(q===Q)Q=fresh(D);save();fill();list()}}
 else if(a==='copy'){D.last++;Q={...JSON.parse(JSON.stringify(q)),id:Date.now().toString(36),no:D.last,made:today().toISOString(),st:'Draft',cn:'',cp:'',ca:''};save();fill();go('load');say('Copied. Add the new client on Send.')}
 else if(e.target.closest('.l')){Q=q;open=-1;save();fill();go('load')}};
$('newq').onclick=()=>{save();Q=fresh(D);fill();go('load')};
const dl=(b,n)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)};
$('bk').onclick=()=>dl(new Blob([JSON.stringify(D)],{type:'application/json'}),`load-and-light-copy-${today().toISOString().slice(0,10)}.json`);
$('rs').onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text());if(!Array.isArray(o.qs)||!o.biz)throw 0;if(D.qs.length&&!await UI.ask('Replace everything saved on this phone?','Replace'))return;if(o.biz.logo&&!/^data:image\/jpeg;base64,[\w+/=]+$/.test(o.biz.logo))delete o.biz.logo;o.qs.forEach(q=>{q.id=String(q.id).replace(/\W/g,'');q.st=['Draft','Sent','Won','Lost'].includes(q.st)?q.st:'Draft';q.items.forEach(i=>{if(!IC[i.i])delete i.i});old(q)});D=Object.assign({biz:{},book:{},qs:[],last:0},o);Q=D.qs.find(q=>q.id===D.cur)||fresh(D);save();fill();list();say('Your copy is back')}catch{say('That file is not a Load and Light copy.')}e.target.value=''};
// ---- the PDF
let lib;const script=s=>new Promise((y,n)=>{const e=document.createElement('script');e.src=s;e.onload=y;e.onerror=n;document.head.append(e)});
const b64=async u=>{const a=new Uint8Array(await(await fetch(u)).arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)};
async function build(){lib=lib||Promise.all([script('jspdf.js'),b64('pdf-r.ttf'),b64('pdf-b.ttf')]).catch(e=>{lib=null;throw e});const[,fr,fb]=await lib;const paid=await Pay.valid(D.biz.code,D.biz.bn);
 const d=new jspdf.jsPDF({unit:'mm',format:'a4',compress:true});d.addFileToVFS('r.ttf',fr);d.addFont('r.ttf','A','normal');d.addFileToVFS('b.ttf',fb);d.addFont('b.ttf','A','bold');
 // join accents to their letters, then drop any mark the PDF font cannot draw
 const fix=t=>Array.isArray(t)?t.map(fix):String(t).normalize('NFC').replace(/[ɓƁɗƊƙƘṅṄḿ]/g,c=>'bBdDkKnNm'['ɓƁɗƊƙƘṅṄḿ'.indexOf(c)]).replace(/[\u0300-\u036f\u200b-\u200f\ufe0f]|\p{Extended_Pictographic}/gu,''),_t=d.text.bind(d),_s=d.splitTextToSize.bind(d);d.text=(t,...a)=>_t(fix(t),...a);d.splitTextToSize=(t,...a)=>_s(fix(t),...a);
 const m=money(),r=R,B=D.biz,X=18,W=174,E=192;let y=18;
 const f=(s,b,c=[21,25,31])=>{d.setFont('A',b?'bold':'normal');d.setFontSize(s);d.setTextColor(...c)},G=[85,95,107];
 const need=h=>{if(y+h>278){d.addPage();y=20}};
 const para=(t,w=W,s=10,c)=>{f(s,0,c);for(const l of d.splitTextToSize(String(t),w)){need(5);f(s,0,c);d.text(l,X,y);y+=s*.48}};
 const head=t=>{need(22);y+=5;f(12,1);d.text(t,X,y);y+=2.5;d.setDrawColor(21,25,31);d.setLineWidth(.5);d.line(X,y,E,y);y+=5.5};
 let lx=X;if(B.logo){const h=18,w=Math.min(44,h*(B.lr||1));d.addImage(B.logo,'JPEG',X,y-4,w,w/(B.lr||1));lx=X+w+5}
 f(15,1);const bl=d.splitTextToSize(B.bn||'Your business name',108-(lx-X));d.text(bl,lx,y+1);let hy=y+1+bl.length*6;f(9,0,G);for(const t of[B.ba,[B.bp,B.be].filter(Boolean).join('   ')].filter(Boolean))for(const l of d.splitTextToSize(t,112-(lx-X))){d.text(l,lx,hy);hy+=4.3}
 f(17,1,[20,26,60]);d.text('Quotation',E,y+1,{align:'right'});f(9,0,G);d.text(['No. '+pad(Q.no),dt(today()),`Good until ${dt(Date.now()+864e5*(num(Q.valid)||7))}`],E,y+7,{align:'right',lineHeightFactor:1.35});
 y=Math.max(hy,y+22)+4;d.setFillColor(20,26,60);d.rect(X,y,W,1.4,'F');d.setFillColor(255,181,46);d.rect(X,y,26,1.4,'F');y+=9;
 f(9,0,G);d.text('Prepared for',X,y);y+=5;f(12,1);d.text(d.splitTextToSize(Q.cn||'Client',W)[0],X,y);y+=5;for(const t of[Q.ca,Q.cp].filter(Boolean))para(t,W,9.5);
 head('What you are getting');
 const cells=[[`${nf(r.k,1)} kVA`,'inverter'],[r.bn?`${nf(r.bk,1)} kWh`:'None','battery'],[`${r.pn} x ${nf(r.pw)}W`,'solar panels'],[`${nf(r.make,1)} kWh`,'made on a normal day']];cells.forEach((c,i)=>{const x=X+i*W/4;f(13,1);d.text(c[0],x,y+2);f(9,0,G);d.text(c[1],x,y+7)});y+=11;
 head('What it will run');f(9,1);d.text('Appliance',X,y);d.text('How many',122,y,{align:'right'});d.text('Hours a day',156,y,{align:'right'});d.text('On battery',E,y,{align:'right'});y+=5;
 for(const i of Q.items.filter(i=>num(i.q)&&num(i.w))){need(6);f(9.5,0);d.text(d.splitTextToSize(i.n,78)[0]||'',X,y);d.text(nf(num(i.q)),122,y,{align:'right'});d.text(nf(Math.max(num(i.hd),num(i.hb)),1),156,y,{align:'right'});d.text(num(i.hb)?nf(num(i.hb),1)+' hours':'Daytime only',E,y,{align:'right'});y+=5.2}
 y+=1;para('Running more than this at the same time, or for longer, will drain the battery sooner.',W,8.5,G);
 head('Price');f(9,1);d.text('Item',X,y);d.text('Qty',122,y,{align:'right'});d.text('Price of one',156,y,{align:'right'});d.text('Amount',E,y,{align:'right'});y+=5;
 for(const l of m.L){const t=d.splitTextToSize(l.n||'Item',88),ex=[l.b,l.y&&l.y+' warranty'].filter(Boolean).join(', ');need(t.length*4.6+6);f(9.5,0);d.text(t,X,y);if(ex){f(8.5,0,G);d.text(d.splitTextToSize(ex,88)[0],X,y+t.length*4.3);f(9.5,0)}d.text(nf(num(l.q),2),122,y,{align:'right'});d.text(naira(num(l.p)),156,y,{align:'right'});d.text(naira(num(l.q)*num(l.p)),E,y,{align:'right'});y+=t.length*4.6+1+(ex?4:0)}
 need(30);d.setDrawColor(195,203,212);d.setLineWidth(.3);d.line(110,y-1,E,y-1);y+=4;const tl=(a,b,big)=>{f(big?13:9.5,big);d.text(a,110,y);d.text(b,E,y,{align:'right'});y+=big?7:5.4};if(m.disc||m.vat)tl('Items',naira(m.sub));if(m.disc)tl('Discount','- '+naira(m.disc));if(m.vat)tl(`VAT ${nf(num(Q.vat),2)}%`,naira(m.vat));y+=1;tl('Total',naira(m.tot),1);const sf=SAFE.filter(s=>Q.safe[s[0]]).map(s=>s[1]);if(sf.length){head('Safety parts included');sf.forEach((t,i)=>{if(i%2===0)need(6);f(9.5,0);d.text(t,i%2?108:X,y);if(i%2||i===sf.length-1)y+=5.4})}if(m.stg.length>1){need(18+m.stg.length*6);head('When to pay');for(const[t,p,a]of m.stg){need(6);f(9.5,0);d.text(t,X,y);d.text(nf(p,1)+'%',156,y,{align:'right'});d.text(naira(a),E,y,{align:'right'});y+=5.6}}
 if(m.months){head('What you stop spending');para(`You told us fuel costs about ${naira(num(Q.fuel))} a month. This system should save about ${naira(m.save)} of it each month. At that rate it pays for itself in about ${m.months} months. This is an estimate, and fuel prices change.`)}
 if(B.bb){head('How to pay');para(B.bb)}
 const sv=[Q.site.roof&&`Roof: ${Q.site.roof.toLowerCase()}`,Q.site.shade&&`Shade on the roof: ${Q.site.shade.toLowerCase()}`,Q.site.wire&&`House wiring: ${Q.site.wire.toLowerCase()}`].filter(Boolean);if(sv.length){head('What we saw at your site');para(sv.join('.  ')+'.')}
 if(num(Q.inst)||Q.note||B.bw){head('Good to know');if(num(Q.inst))para(`Installation takes about ${nf(num(Q.inst))} ${num(Q.inst)===1?'day':'days'} after the deposit and delivery of the equipment.`);if(Q.note){y+=1.5;para(Q.note)}if(B.bw){y+=1.5;para(B.bw)}}
 need(24);y+=14;d.setDrawColor(21,25,31);d.setLineWidth(.3);d.line(X,y,X+70,y);d.line(E-70,y,E,y);f(8.5,0,G);d.text('Client, name and signature',X,y+4.5);d.text('For '+(B.bn||'the installer').slice(0,40),E-70,y+4.5);
 const n=d.getNumberOfPages();for(let i=1;i<=n;i++){d.setPage(i);f(8,0,G);if(!paid)d.text('Made with Load and Light, load-and-light.vercel.app',X,290);d.text(`Page ${i} of ${n}`,E,290,{align:'right'})}
 d.setProperties({title:`Quotation ${pad(Q.no)}`,author:B.bn||''});return d.output('blob')}
const fname=()=>`Quotation ${pad(Q.no)} ${(Q.cn||'').replace(/[^\p{L}\d ]/gu,'').slice(0,30)}`.trim()+'.pdf';
async function pdf(share){if(!R.run)return say('Add appliances first.');const m=money();if(!m.ok){go('price');return say('The payments must add up to 100%.')}if(m.miss&&!await UI.ask(`${m.miss} ${m.miss>1?'lines have':'line has'} no price`,'Use ₦0'))return go('price');
 say('Making the PDF');let b;try{b=await build()}catch(e){console.error(e);return say('The PDF did not load. Check your network and try again.')}
 const fl=new File([b],fname(),{type:'application/pdf'});if(Q.st==='Draft'&&share){Q.st='Sent';save()}
 if(share&&navigator.canShare?.({files:[fl]})){try{await navigator.share({files:[fl],title:fname()});return say('Done')}catch(e){if(e.name==='AbortError')return say('Not sent')}}dl(b,fname());say('Saved to your downloads')}
$('down').onclick=()=>pdf(0);
$('text').onclick=async()=>{const m=money(),r=R;if(!r.run)return say('Add appliances first.');const t=`Hello ${Q.cn||''}`.trim()+`,\n\nHere is your solar quotation from ${D.biz.bn||'us'}.\n\nInverter: ${nf(r.k,1)} kVA\nBattery: ${LL.battText(r)}\nPanels: ${r.pn} x ${nf(r.pw)}W\n\nTotal: ${naira(m.tot)}${m.stg[0]?`\nDeposit: ${naira(m.stg[0][2])}`:''}\nGood until ${dt(Date.now()+864e5*(num(Q.valid)||7))}`;try{await navigator.clipboard.writeText(t);say('Copied. Paste it in WhatsApp.')}catch{prompt('Copy this message',t)}};
// ---- plan
async function plan(){const ok=await Pay.valid(D.biz.code,D.biz.bn);$('plan').innerHTML=Pay.html(ok,D.biz.bn)}
$('plan').onclick=async e=>{if(e.target.id!=='use')return;const c=$('code').value.trim(),ok=await Pay.valid(c,D.biz.bn);if(ok){D.biz.code=c;save();plan();say('Your plan is on')}else say('That code does not match this business name, or it has ended.')};
// appliances picked on the front page
try{const s=JSON.parse(sessionStorage.getItem('lal.pick'));if(s?.length){sessionStorage.removeItem('lal.pick');save();if(Q.items.length)Q=fresh(D);Q.items=s.map(([i,q])=>({...LL.item(LL.KIT[i]),q}));save()}}catch{}
fill();go(location.hash==='#biz'?'biz':'load');
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
