const C='dokan-v1';
const HOSTS=[location.hostname,'www.gstatic.com','cdnjs.cloudflare.com','cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// নেট থাকলে নতুন ফাইল, না থাকলে সেভ করা কপি
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!='GET'||!HOSTS.includes(u.hostname)||u.pathname.startsWith('/__/'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
