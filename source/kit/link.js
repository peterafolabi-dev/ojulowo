// A small page that lives inside its own link: no server and no account. The facts are packed after the #.
const Link=(()=>{const b=u=>btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),ub=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const pipe=async(u,S)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
return{async pack(o){return b(await pipe(new TextEncoder().encode(JSON.stringify(o)),new CompressionStream('deflate-raw')))},
 async open(s){const u=ub(s);if(u.length>20000)throw 0;const t=await pipe(u,new DecompressionStream('deflate-raw'));if(t.length>200000)throw 0;return JSON.parse(new TextDecoder().decode(t))},
 // draw a QR code on the paper, as few boxes as possible
 qr(p,t,x,y,s,c='#000000'){const q=qrcode(0,t.length>600?'L':'M');q.addData(t);q.make();const n=q.getModuleCount(),m=s/n;for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k)){let w=1;while(k+w<n&&q.isDark(r,k+w))w++;p.rect(x+k*m,y+r*m,w*m+.02,m+.02,c);k+=w-1}return n},
 tel:t=>{const d=String(t||'').replace(/\D/g,'');return d.startsWith('234')?d:d.startsWith('0')?'234'+d.slice(1):d},
 wa:(t,m)=>`https://wa.me/${Link.tel(t)}?text=${encodeURIComponent(m)}`}})();
