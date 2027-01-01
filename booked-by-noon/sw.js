// Works with no network: try the network first, use the saved copy when it fails.
const C='bbn-2',F=['app.html','app.js','maker.js','sample.js','base.css','maker.css','flow.js','paper.js','money.js','ui.js','icons.js','pay.js','style.css','epilogue.woff2','naira-400-epilogue.woff2','naira-700-epilogue.woff2','pdf-r.ttf','pdf-d.ttf','pdf-b.ttf','jspdf.js','icon.svg','qr.js','link.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
