// Works with no network: try the network first, use the saved copy when it fails.
const C='cst-1',F=['index.html','app.js','serve.js','ui.js','money.js','icons.js','base.css','style.css','icon.svg','urbanist.woff2','naira-400-urbanist.woff2','naira-700-urbanist.woff2','paper.js','jspdf.js','pdf-r.ttf','pdf-b.ttf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
