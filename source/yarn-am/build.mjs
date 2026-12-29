import * as A from './art.mjs';import fs from 'fs';const {C}=A;
const f64=p=>fs.readFileSync('node_modules/'+p).toString('base64');
const info={
 come:['Said by someone who is walking out of the door. Every Nigerian knows it means "I will be back", and nobody knows when.','Red shirt, white and yellow print'],
 sannu:['"Slowly, slowly." From the Hausa saying <i lang="ha">Sannu sannu ba ta hana zuwa</i>: going slowly does not stop you from arriving.','Yellow shirt, blue and red print'],
 suuru:['Patience. The word your mother says when you want it now. You cannot rush thread through a needle either.','Blue shirt, pink and yellow print'],
 jisie:['"Hold on strong." What you tell someone who is working hard or going through a hard time, so they know you see it.','White shirt, blue and red print']};
const lc={Pidgin:'pcm',Hausa:'ha',Yoruba:'yo',Igbo:'ig'};
const P=t=>A.prints[t.k](...t.p);
const peg=x=>`<rect x="${x-11}" y="6" width="22" height="78" rx="6" fill="${C.white}"/><path d="M${x-11} 34h22" stroke="${C.blue}" stroke-width="6"/>`;
const hang=A.shirts.map((t,i)=>`<a class="hang" href="#${t.k}" aria-label="${t.name}, ${t.lang} shirt">${A.svg(1000,1160,`<path d="M0 26Q500 74 1000 26" fill="none" stroke="${C.blue}" stroke-width="9"/><g class="sw"><g><svg y="30" width="1000" height="1080" viewBox="0 0 1000 1080">${A.tee(t.col,t.shade,P(t))}</svg></g>${peg(300)}${peg(700)}</g>`,'aria-hidden="true"')}<b lang="${lc[t.lang]}">${t.name}</b><span>${t.lang}</span></a>`).join('');
const bands=A.shirts.map((t,i)=>`<section id="${t.k}" class="band${i%2?' flip':''}" style="background:${t.col};color:${t.k=='come'||t.k=='suuru'?C.white:C.blue}"><div class="in"><div class="art">${A.svg(1000,t.k=='suuru'?960:1200,P(t),'aria-hidden="true"')}</div><div class="tx"><h2 lang="${lc[t.lang]}">${t.name}</h2><p class="big">${info[t.k][0]}</p><p>${t.lang}. ${info[t.k][1]}.</p><a class="btn" href="#order" data-s="${t.name}" style="background:${t.k=='come'?C.yellow:t.k=='suuru'?C.pink:C.blue};color:${t.k=='come'||t.k=='suuru'?C.blue:C.white}">Order this shirt</a></div></div></section>`).join('\n');
const logo=A.svg(700,200,A.mark(95,88,74,C.red,C.pink)+A.yarnText('yarn am',200,128,480,C.blue,C.pink,{left:1}),'role="img" aria-label="Yarn Am"');
const hot=fs.readFileSync('hot.html','utf8');
fs.mkdirSync('dist',{recursive:true});
fs.writeFileSync('dist/index.html',`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Yarn Am</title>
<meta name="claude:search" content="Online shop for Yarn Am, a Nigerian T-shirt brand with words in Pidgin, Hausa, Yoruba and Igbo drawn as thread. Shirts hang on a washing line; visitors read what each word means and write an order. Bold pink, red, yellow and blue.">
<meta name="description" content="T-shirts in Pidgin, Hausa, Yoruba and Igbo, drawn in thread."><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(A.svg(260,260,A.mark(140,118,105,C.red,C.pink)))}">
<style>
@font-face{font-family:Bagel;src:url(data:font/woff2;base64,${f64('@fontsource/bagel-fat-one/files/bagel-fat-one-latin-400-normal.woff2')})}
@font-face{font-family:Fam;font-weight:400 700;src:url(data:font/woff2;base64,${f64('@fontsource-variable/familjen-grotesk/files/familjen-grotesk-latin-wght-normal.woff2')})}
:root{--pink:${C.pink};--blue:${C.blue};--red:${C.red};--yellow:${C.yellow}}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth}
body{margin:0;background:var(--pink);color:var(--blue);color-scheme:light;font:17px/1.55 Fam,system-ui,sans-serif;overflow-x:clip}
h1,h2,.hang b{font-family:Bagel,system-ui,sans-serif;font-weight:400;line-height:1.04;margin:0;text-wrap:balance}
h2{font-size:clamp(38px,6vw,64px)}p{margin:0;max-width:46ch}svg{display:block;width:100%;height:auto}
a{color:inherit}.in{max-width:1180px;margin:auto;padding-inline:20px}
.btn{display:inline-flex;align-items:center;min-height:52px;padding:0 26px;border:0;border-radius:99px;font:700 17px Fam,system-ui,sans-serif;text-decoration:none;cursor:pointer}
.btn:active{transform:scale(.97)}:focus-visible{outline:4px solid var(--blue);outline-offset:3px}
#come :focus-visible,#suuru :focus-visible{outline-color:#fff}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}}
</style></head><body>
<style>
header .in{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-block:14px}header a.l{width:170px}
nav{display:flex;gap:6px}nav a{padding:11px 10px;font-weight:700;text-decoration:none}nav a:hover{text-decoration:underline}
.hero h1{font-size:clamp(44px,8.4vw,104px);max-width:11ch}.hero .in{padding-top:18px}
.hero .row{display:flex;flex-wrap:wrap;gap:14px 40px;align-items:end;justify-content:space-between}.hero p{padding-bottom:10px;max-width:34ch}
.line{display:grid;grid-template-columns:repeat(4,1fr);margin-top:22px;padding-bottom:44px}
.hang{text-decoration:none;text-align:center;display:block}.hang b{display:block;font-size:24px;margin-top:4px}.hang svg svg{display:inline}
.sw{transform-origin:500px 30px;transition:transform .5s cubic-bezier(.3,1.7,.5,1)}.hang:hover .sw{transform:rotate(-3deg)}.hang:nth-child(even):hover .sw{transform:rotate(3deg)}
@media(max-width:760px){.line{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.hang{flex:0 0 70vw;scroll-snap-align:center}nav a:first-child{display:none}}
</style>
<header><div class="in"><a class="l" href="#top" id="top">${logo}</a><nav aria-label="Main"><a href="#come">Shirts</a><a href="#name">The name</a><a href="#order">Order</a></nav></div></header>
<main><section class="hero"><div class="in"><div class="row"><h1>Wear the words you grew up with</h1><p>T-shirts in Pidgin, Hausa, Yoruba and Igbo. Every word is drawn as if it was wound from thread.</p></div></div>
<div class="line">${hang}</div></section>
<style>
.band .in{display:grid;grid-template-columns:1fr 1fr;gap:32px 80px;align-items:center;padding-block:72px}.band .art{max-width:460px;width:100%;margin:auto}.band.flip .art{order:2}
.tx{display:grid;gap:18px;justify-items:start}.big{font-size:21px;line-height:1.45}
@media(max-width:760px){.band .in{grid-template-columns:1fr;padding-block:52px}.band.flip .art{order:0}.band .art{max-width:330px}}
</style>
${bands}
<style>
#name{background:var(--pink)}#name .in{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:32px 72px;align-items:center;padding-block:76px}
#name dl{margin:22px 0 0;display:grid;gap:18px}dt{font-weight:700;font-size:21px}dd{margin:0;max-width:44ch}
@media(max-width:760px){#name .in{grid-template-columns:1fr}#name .m{max-width:250px}}
</style>
<section id="name"><div class="in"><div class="m">${A.svg(300,280,A.mark(168,125,115,C.red,C.pink),'aria-hidden="true"')}</div><div><h2>Why Yarn Am?</h2><dl><div><dt>Yarn is talk</dt><dd>In Pidgin, to yarn is to talk. "Yarn am" means "say it". So every shirt says something.</dd></div><div><dt>Yarn is thread</dt><dd>It is also what cloth is made from. So every word, needle, rope and snail here is drawn in thread.</dd></div></dl></div></div></section>
<style>
#order{background:var(--blue);color:#fff}#order .in{display:grid;grid-template-columns:1fr 1fr;gap:36px 72px;padding-block:76px}
form{display:grid;grid-template-columns:1fr 1fr;gap:16px}label{display:grid;gap:6px;font-weight:700}.w{grid-column:1/-1}
input,select{font:400 17px Fam,system-ui,sans-serif;height:52px;padding:0 14px;border:0;border-radius:12px;background:#fff;color:var(--blue);width:100%}
#order :focus-visible{outline-color:var(--yellow)}
.note{background:var(--pink);color:var(--blue);border-radius:28px 28px 28px 4px;padding:24px;white-space:pre-line;font-size:18px;margin-bottom:18px;overflow-wrap:anywhere}
.r{align-self:end}.r p{margin-top:14px}
@media(max-width:760px){#order .in{grid-template-columns:1fr}}
footer{background:var(--red);color:#fff}footer .in{display:flex;flex-wrap:wrap;gap:8px 32px;justify-content:space-between;padding-block:28px}
</style>
<section id="order"><div class="in"><div><h2>Order a shirt</h2><p style="margin:14px 0 24px">You choose, we print it for you, then it comes to you. We do not keep old stock.</p>
<form id="f"><label class="w">Shirt<select id="shirt">${A.shirts.map(t=>`<option>${t.name}</option>`).join('')}</select></label>
<label>Size<select id="size"><option>S</option><option>M</option><option selected>L</option><option>XL</option><option>XXL</option></select></label>
<label>How many<input id="qty" type="number" inputmode="numeric" min="1" max="50" value="1"></label>
<label>Your name<input id="who" autocomplete="given-name"></label><label>Your town<input id="town" autocomplete="address-level2"></label></form></div>
<div class="r"><div class="note" id="msg" aria-live="polite"></div><button class="btn" id="copy" type="button" style="background:var(--yellow);color:var(--blue)">Copy my order</button><p id="say">Orders are not open yet. Prices and our WhatsApp number come after the first samples are printed.</p></div></div></section></main>
<footer><div class="in"><span>Yarn Am, from Nigeria. Shirts here are drawings, not photos.</span><a href="#top">Back to the top</a></div></footer>
<script>{const $=i=>document.getElementById(i),
draw=()=>{const n=Math.min(50,Math.max(1,parseInt($('qty').value)||1)),w=$('who').value.trim(),t=$('town').value.trim();$('msg').textContent='Hello Yarn Am'+(w?', na '+w:'')+'.\\nI want '+n+' "'+$('shirt').value+'" '+(n>1?'shirts':'shirt')+', size '+$('size').value+(t?'.\\nI dey for '+t:'')+'.'};
$('f').addEventListener('input',draw);$('f').addEventListener('change',draw);$('f').addEventListener('submit',e=>e.preventDefault());
document.querySelectorAll('[data-s]').forEach(a=>a.addEventListener('click',()=>{$('shirt').value=a.dataset.s;draw()}));
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('msg').textContent);$('copy').textContent='Copied'}catch{$('copy').textContent='Press and hold the message to copy'}setTimeout(()=>$('copy').textContent='Copy my order',2500)});draw()}</script>
${hot}
</body></html>`);
