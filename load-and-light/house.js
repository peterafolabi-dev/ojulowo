// The night house: rooms and things come alive when they are chosen. Drawn from the real result.
function house(r,on){const P=Math.min(r.pn,12),B=Math.min(r.bn,4),c=k=>on.has(k)?' on':'';let p='';const per=P>6?Math.ceil(P/2):P;
 for(let i=0;i<P;i++){const w=27,x=180-per*(w+3)/2+(i%per)*(w+3),y=P>6?66+Math.floor(i/per)*29:78;p+=`<rect x="${x}" y="${y}" width="${w}" height="26" rx="2" fill="#3A5FC4"/><path d="M${x+9} ${y}v26M${x+18} ${y}v26M${x} ${y+13}h${w}" stroke="#8FABEF" stroke-width=".8"/>`}
 let b='';for(let i=0;i<B;i++)b+=`<rect x="14" y="${274-i*17}" width="34" height="14" rx="3" fill="#525E97"/><circle cx="21" cy="${281-i*17}" r="2" fill="#7BE3A0"/>`;
 const room=(x,y,w,h)=>`<rect class="rm${c('bulb')}" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/>`,lamp=(x,y)=>`<g class="lp${c('bulb')}"><path d="M${x} ${y}v8" stroke="#6C78AE"/><circle cx="${x}" cy="${y+12}" r="4.5"/></g>`;
 return `<svg viewBox="0 0 360 312" role="img" aria-label="A house at night with ${r.pn} solar panels on the roof">
 <g fill="#fff"><circle cx="36" cy="40" r="1.3"/><circle cx="92" cy="20" r="1"/><circle cx="330" cy="92" r="1.2"/><circle cx="262" cy="24" r="1"/><circle cx="20" cy="110" r="1"/></g><path d="M322 26a17 17 0 1 0 12 28 14 14 0 0 1-12-28Z" fill="#FFE3AE"/>
 <path d="M0 292q90-16 180-9t180 3v26H0Z" fill="#1E2754"/>
 <path d="M44 134 84 56H276L316 134Z" fill="#5A6398"/><rect x="58" y="132" width="244" height="160" rx="4" fill="#E8ECFA"/>${p}
 ${room(66,140,110,68)}${room(184,140,110,68)}${room(66,216,110,70)}${room(184,216,110,70)}
 ${lamp(150,140)}${lamp(212,140)}${lamp(150,216)}${lamp(212,216)}
 <g class="ob"><rect x="74" y="188" width="62" height="14" rx="4"/><rect x="74" y="180" width="18" height="10" rx="4"/><path d="M96 140v9" stroke="#6C78AE" stroke-width="2"/></g><g class="fan${c('fan')}"><ellipse cx="96" cy="150" rx="20" ry="3.4"/></g>
 <g class="acu${c('ac')}"><rect x="246" y="148" width="38" height="13" rx="3"/><path d="M251 167q3 4 0 8M264 167q3 4 0 8M277 167q3 4 0 8"/></g>
 <g class="ob"><path d="M194 190h56v3h-56zM198 192v15M246 192v15" stroke="#7782B8" stroke-width="2"/></g><g class="lt${c('lap')}"><rect x="200" y="176" width="20" height="13" rx="2"/><rect x="225" y="176" width="20" height="13" rx="2"/></g>
 <g class="tv${c('tv')}"><rect x="76" y="230" width="48" height="29" rx="3"/></g><g class="ob"><rect x="80" y="264" width="40" height="5" rx="2"/><rect x="134" y="262" width="34" height="18" rx="6"/></g>
 <g class="ob"><rect x="192" y="260" width="46" height="26" rx="3"/></g><g class="fr${c('fridge')}"><rect x="252" y="230" width="31" height="56" rx="4"/><path d="M252 250h31M258 237v7M258 256v11"/></g>
 <path d="M318 292V238M346 292V238M318 268l28-16" stroke="#6C78AE" stroke-width="2.5" fill="none"/><rect x="312" y="200" width="40" height="40" rx="8" fill="#3E7FD0"/><g class="pu${c('pump')}"><path d="M320 224q6-5 12 0t12 0" stroke="#BFE0FF" stroke-width="2.5" fill="none"/></g>
 ${r.bn?`<path d="M31 ${274-(B-1)*17}V190H58" stroke="#FFB52E" stroke-width="2.5" fill="none"/><rect x="17" y="176" width="28" height="24" rx="6" fill="#FFB52E"/><path d="M32 180l-6 9h5l-2 7 7-9h-5z" fill="#141A3C"/>`:''}${b}</svg>`}
