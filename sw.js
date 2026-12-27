const V='sul-a24b547153',F=["./", "index.html", "style.css", "app.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "d.bin", "m/regiao.bin", "m/serra.bin", "m/dia26.bin", "m/dia27.bin", "m/ilha.bin", "m/norte.bin", "m/sul29.bin", "m/rosa.bin", "m/sul01.bin", "m/dia02.bin", "m/surf_ilha.bin", "m/surf_sul.bin", "m/surf_bomb.bin"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||(e.request.mode==='navigate'&&await c.match('./'))||fetch(e.request)))});
