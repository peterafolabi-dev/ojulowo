// To open payment, set open to true and fill bank and whatsapp.
const PAY={product:'signed-and-stamped',name:'Signed and Stamped',open:false,price:1500,bank:'',whatsapp:''};
const PAYPUB={"kty":"EC","crv":"P-256","x":"fb7CYzY1MyT0RjEKX0wdpFDasOkoOW_lUHFya2Yypj0","y":"TCbHkC3YlH9owStei9H8scozqCHH6EkJK5DBh1CAPFQ"};


const Pay=(()=>{const un=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),norm=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
const read=c=>{try{return JSON.parse(new TextDecoder().decode(un(c.split('.')[0])))}catch{return null}};
return{read,norm,
 // a code is the business name, the product and an end date, signed with the owner's private key
 async valid(c,name){try{if(!c)return false;const[a,b]=c.split('.'),o=read(c);if(!o||o.p!==PAY.product||norm(o.b)!==norm(name)||Date.parse(o.u+'T23:59:59')<Date.now())return false;const k=await crypto.subtle.importKey('jwk',PAYPUB,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);return await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,un(b),new TextEncoder().encode(a))?o:false}catch{return false}},
 html(ok,name){const box=`<label style="margin-top:14px">Have a code?<input id="code" autocomplete="off"></label><div class="acts"><button class="btn soft" id="use">Use this code</button></div>`,p=naira(PAY.price);
  if(ok)return `<p>Your plan is on until <b>${new Date(ok.u).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}</b>. Your PDF shows only your own business.</p>`;
  if(!PAY.open)return `<p class="hint">Payment is not open yet, so every feature is free for now. Your PDF has one small line at the bottom with our name. The paid plan, planned at ${p} a month, takes that line off.</p>${box}`;
  const m=encodeURIComponent(`Hello, I have paid ${p} for ${PAY.name}. My business name is ${name||''}.`);
  return `<p class="hint">Pay ${p} for one month and the line with our name comes off your PDF.</p><p class="warn" style="white-space:pre-line">${esc(PAY.bank)}</p><div class="acts"><a class="btn" href="https://wa.me/${PAY.whatsapp}?text=${m}">I have paid</a></div>${box}`}}})();
