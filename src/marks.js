/** The four marks. One drawing, used on the metal, on the page and in the logo files. */
export const SHAPES=['M12 8H88V58C88 78 70 90 50 96C30 90 12 78 12 58Z','M50 5C76 5 95 25 95 50S76 95 50 95 5 75 5 50 24 5 50 5Z','M27 7H73L97 50L73 93H27L3 50Z','M50 2L98 50L50 98L2 50Z'];
const TICK='M27 52L44 69L74 33',RIVERS='M23 27C32 44 42 38 50 55M78 25C66 40 60 40 50 55C55 67 45 74 50 86';
export const initials=n=>{const w=n.trim().split(/\s+/).filter(Boolean);return(w.length>1?w[0][0]+w.at(-1)[0]:(w[0]||'O').slice(0,2)).toUpperCase()};
export const year=()=>String(new Date().getFullYear()).slice(2);
const word=(i,n)=>i==0?initials(n):year();
export const svg=(i,n)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${SHAPES[i]}" fill="currentColor"/>${i==1||i==2?`<path d="${i==1?TICK:RIVERS}" fill="none" stroke="var(--cut,#eef0f1)" stroke-width="${i==1?13:11}"/>`:`<text x="50" y="${i?66:63}" text-anchor="middle" font-family="Quattrocento" font-weight="700" font-size="${i?44:46}" fill="var(--cut,#eef0f1)">${word(i,n).replace(/[<&]/g,'')}</text>`}</svg>`;
export function stamp(g,i,x,y,s,n,ink='#000',cut='#fff',rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s/100,s/100);g.translate(-50,-50);g.fillStyle=ink;g.fill(new Path2D(SHAPES[i]));if(i==1||i==2){g.strokeStyle=cut;g.lineWidth=i==1?13:11;g.stroke(new Path2D(i==1?TICK:RIVERS))}else{g.fillStyle=cut;g.textAlign='center';g.textBaseline='alphabetic';g.font=`700 ${i?44:46}px Quattrocento`;g.fillText(word(i,n),50,i?66:63)}g.restore()}
