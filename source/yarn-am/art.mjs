import ot from 'opentype.js';import fs from 'fs';
const b=fs.readFileSync(new URL('./bagel.ttf',import.meta.url));const F=ot.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length));
export const C={pink:'#FFB3CF',blue:'#1B2478',red:'#F0381F',yellow:'#FFC52B',white:'#FFFFFF'};
let id=0;const r=n=>Math.round(n*10)/10;
// parallel strands of thread across a box
function wind(x,y,w,h,ang,gap,col,sw,bend=.18){const R=Math.hypot(w,h)/2+gap,cx=x+w/2,cy=y+h/2;let d='';
 for(let k=-R;k<=R;k+=gap)d+=`M${r(cx-R)} ${r(cy+k)}Q${r(cx)} ${r(cy+k-R*bend)} ${r(cx+R)} ${r(cy+k)}`;
 return `<path d="${d}" transform="rotate(${ang} ${r(cx)} ${r(cy)})" fill="none" stroke="${col}" stroke-width="${sw}"/>`}
// fat letters that look wound out of thread
export function yarnText(s,x,y,width,main,line,o={}){const ang=[-32,24,-14,38,-26,16,-40,30];
 let size=100;const adv=F.getAdvanceWidth(s,size);size=o.size||size*width/adv;const W=F.getAdvanceWidth(s,size);let px=o.left?x:x-W/2,out='',i=0;
 for(const g of F.stringToGlyphs(s)){const p=g.getPath(px,y,size),d=p.toPathData(1);if(d){const q=p.getBoundingBox(),c='c'+(++id);
  out+=`<clipPath id="${c}"><path d="${d}"/></clipPath><path d="${d}" fill="${main}"/><g clip-path="url(#${c})">${wind(q.x1,q.y1,q.x2-q.x1,q.y2-q.y1,ang[i++%8],size*.062,line,size*.013)}</g>`}
  px+=g.advanceWidth*size/F.unitsPerEm}
 return out}
export function plain(s,x,y,size,col,left){const W=F.getAdvanceWidth(s,size);return `<path d="${F.getPath(s,left?x:x-W/2,y,size).toPathData(1)}" fill="${col}"/>`}
export function ball(cx,cy,R,main,line){const c='c'+(++id),e='c'+(++id),g='c'+(++id),k=R*.15,s=R*.034;
 return `<clipPath id="${c}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><clipPath id="${e}"><ellipse cx="${cx-R*.3}" cy="${cy+R*.42}" rx="${R*1.05}" ry="${R*.62}" transform="rotate(28 ${cx} ${cy})"/></clipPath><clipPath id="${g}"><ellipse cx="${cx+R*.5}" cy="${cy-R*.35}" rx="${R*.62}" ry="${R*.95}" transform="rotate(24 ${cx} ${cy})"/></clipPath>
 <circle cx="${cx}" cy="${cy}" r="${R}" fill="${main}"/><g clip-path="url(#${c})">${wind(cx-R,cy-R,2*R,2*R,-48,k,line,s,.3)}
 <g clip-path="url(#${e})"><circle cx="${cx}" cy="${cy}" r="${R}" fill="${main}"/>${wind(cx-R,cy-R,2*R,2*R,22,k,line,s,.3)}</g>
 <g clip-path="url(#${g})"><circle cx="${cx}" cy="${cy}" r="${R}" fill="${main}"/>${wind(cx-R,cy-R,2*R,2*R,82,k,line,s,.35)}</g></g>`}
const st=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// mark: a ball of yarn that is also a speech bubble
export const mark=(cx,cy,R,main,line)=>`<path d="M${cx-R*.72} ${cy+R*.45}Q${cx-R*.75} ${cy+R*1.1} ${cx-R*1.12} ${cy+R*1.22}Q${cx-R*.4} ${cy+R*1.3} ${cx-R*.05} ${cy+R*.9}Z" fill="${main}"/>`+ball(cx,cy,R,main,line);
export const svg=(w,h,s,a='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${a}>${s}</svg>`;
// the four prints, each on 1000 x 1200
export const prints={
 come:(m,l,a)=>yarnText('I DEY',500,330,860,m,l)+yarnText('COME',500,650,900,m,l)
  // open door, thread leaves through it
  +st('M560 1130V760H800V1130',a,22)+`<path d="M560 760L690 815V1175L560 1130Z" fill="${a}"/><circle cx="662" cy="985" r="13" fill="${l}"/>`
  +st('M905 640C985 720 960 745 880 735C700 715 330 690 210 770C90 850 150 960 260 930C360 900 330 790 240 830C130 885 250 1080 420 1040C480 1025 510 1010 545 1000',m,15)
  +st('M700 1000C760 990 800 985 975 985M930 940L978 985L930 1030',m,15),
 sannu:(m,l,a)=>yarnText('SANNU',500,290,900,m,l)+yarnText('SANNU',500,1165,900,m,l)
  +st('M40 800C120 770 150 850 230 815C290 790 320 812 360 812',m,15)
  +`<path d="M300 822C380 800 420 730 620 740C700 745 735 700 742 610C746 560 840 560 846 615C856 720 830 822 740 826Z" fill="${a}"/>`
  +st('M772 590C765 540 755 510 738 480M818 588C828 540 845 515 868 492',a,14)+`<circle cx="736" cy="474" r="17" fill="${a}"/><circle cx="871" cy="487" r="17" fill="${a}"/><circle cx="800" cy="622" r="10" fill="${l}"/>`+st('M812 668Q834 672 842 654',l,8)
  +ball(545,590,205,m,l),
 suuru:(m,l,a)=>'<g transform="translate(0 -150)">'+yarnText('SÙÚRÙ',500,560,960,m,l)
  +st('M95 905C40 760 190 700 260 800C330 900 200 960 190 850C180 720 420 690 470 800C520 910 390 960 385 850C380 730 610 690 665 800C700 870 640 905 612 868',m,15)
  +st('M95 905C130 1000 200 1010 262 992',m,15)
  +`<g transform="rotate(-9 560 960)"><path d="M250 960C250 930 300 925 380 930L960 958Q968 960 960 962L380 990C300 995 250 990 250 960Z" fill="${a}"/><path d="M285 960C285 950 300 948 325 949L385 953V967L325 971C300 972 285 970 285 960Z" fill="${l}"/></g>`
  +st('M225 1003C262 996 292 1004 322 996',m,15)+'</g>',
 jisie:(m,l,a)=>yarnText('JISIE',500,330,840,m,l)+yarnText('IKE',500,1170,720,m,l)
  +rope('M-20 480H330C520 480 640 520 640 600C640 680 520 720 330 720H-20',a,l)
  +rope('M1020 480H670C480 480 360 520 360 600C360 680 480 720 670 720H1020',m,l)
  +`<clipPath id="k${++id}"><rect x="380" y="430" width="220" height="125"/></clipPath><g clip-path="url(#k${id})">`+rope('M-20 480H330C520 480 640 520 640 600C640 680 520 720 330 720H-20',a,l)+'</g>'};
function rope(d,c,l){return `<path d="${d}" fill="none" stroke="${l}" stroke-width="86"/><path d="${d}" fill="none" stroke="${c}" stroke-width="70"/><path d="${d}" fill="none" stroke="${l}" stroke-width="70" stroke-dasharray="6 26"/>`}
// shirt drawing 1000 x 1080
export const tee=(col,shade,print,neck)=>`<path d="M345 60C300 75 235 95 190 125C120 175 60 330 25 430L205 500L245 415C250 620 240 820 232 1015Q500 1050 768 1015C760 820 750 620 755 415L795 500L975 430C940 330 880 175 810 125C765 95 700 75 655 60C620 150 380 150 345 60Z" fill="${col}"/>
<path d="M345 60C380 150 620 150 655 60L628 52C590 118 410 118 372 52Z" fill="${neck||shade}"/><path d="M372 52C410 118 590 118 628 52Q500 74 372 52Z" fill="${shade}"/>
<path d="M245 415C247 340 238 280 222 235M755 415C753 340 762 280 778 235M205 500L245 415M795 500L755 415" fill="none" stroke="${shade}" stroke-width="7" stroke-linecap="round"/><path d="M262 990C330 940 330 860 300 780M738 990C700 930 690 880 712 800M43 405L215 472M957 405L785 472M236 985Q500 1020 764 985" fill="none" stroke="${shade}" stroke-width="5" stroke-linecap="round"/>
<svg x="262" y="205" width="476" height="571" viewBox="0 0 1000 1200">${print}</svg>`;
export const shirts=[
 {k:'come',name:'I dey come',lang:'Pidgin',col:C.red,shade:'#C22410',p:[C.white,C.red,C.yellow]},
 {k:'sannu',name:'Sannu sannu',lang:'Hausa',col:C.yellow,shade:'#DDA10E',p:[C.blue,C.yellow,C.red]},
 {k:'suuru',name:'Sùúrù',lang:'Yoruba',col:C.blue,shade:'#111858',p:[C.pink,C.blue,C.yellow]},
 {k:'jisie',name:'Jisie ike',lang:'Igbo',col:C.white,shade:'#D5D7E6',p:[C.blue,C.white,C.red]}];
