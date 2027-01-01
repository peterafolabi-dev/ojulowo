// Works with no network: try the network first, use the saved copy when it fails.
const C='bdf-1',F=['app.html','app.js','flyer.js','base.css','maker.css','money.js','ui.js','icons.js','pay.js','style.css','dancing.woff2','naira-400-spartan.woff2','naira-700-spartan.woff2','oswald.woff2','playfair.woff2','spartan.woff2','spartan-latin-ext.woff2','spartan-vietnamese.woff2','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
