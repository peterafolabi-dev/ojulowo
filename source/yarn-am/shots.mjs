import * as A from './art.mjs';import fs from 'fs';import {createRequire} from 'module';const p=createRequire('/tmp/f/x.js')('puppeteer-core');const {C}=A;
const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});const g=await b.newPage();g.on('pageerror',e=>console.log('ERR',e.message));
const go=async(w,h,f)=>{await g.setViewport({width:w,height:h,deviceScaleFactor:1});await g.goto('file:///home/claude/yarnam/dist/index.html');await g.evaluate(()=>document.fonts.ready);console.log(w,await g.evaluate(()=>document.documentElement.scrollWidth));await g.screenshot({path:f,fullPage:true})};
await go(1280,800,'d.png');await go(390,844,'m.png');
await g.click('#suuru .btn');await g.type('#who','Ada');console.log(await g.evaluate(()=>document.getElementById('msg').textContent));
// print files: black and white renders, turned into transparent PNGs
fs.mkdirSync('print',{recursive:true});await g.setViewport({width:1000,height:1200,deviceScaleFactor:4.5});
for(const t of A.shirts)for(const k of ['#000000','#FFFFFF']){let [m,,a]=t.p;await g.setContent(`<body style="margin:0;background:${k}">${A.svg(1000,1200,(t.k=='suuru'?'<g transform="translate(0 120)">':'<g>')+A.prints[t.k](m,k,a)+'</g>','style="display:block"')}`);await g.screenshot({path:`print/${t.k}${k[1]}.png`})}
await g.setViewport({width:1000,height:1000,deviceScaleFactor:2});await g.setContent(`<body style="margin:0;background:${C.pink}">${A.svg(1000,1000,A.mark(530,455,300,C.red,C.pink),'style="display:block"')}`);await g.screenshot({path:'out-logo.png'});
const T=A.shirts.map((t,i)=>`<svg x="${i%2?558:62}" y="${i<2?300:818}" width="460" height="497" viewBox="0 0 1000 1080">${A.tee(t.col,t.shade,A.prints[t.k](...t.p))}</svg>`).join('');
await g.setViewport({width:1080,height:1350,deviceScaleFactor:1});await g.setContent(`<body style="margin:0;background:${C.pink}">${A.svg(1080,1350,A.mark(170,140,100,C.red,C.pink)+A.yarnText('yarn am',310,195,690,C.blue,C.pink,{left:1})+T,'style="display:block"')}`);await g.screenshot({path:'out-poster.png'});
await b.close();
