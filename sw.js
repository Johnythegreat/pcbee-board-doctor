const prefix='pcbee:'+self.registration.scope+':',version=prefix+'1.2.0';
const root=self.registration.scope;
const paths=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(n=>root+n);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(paths.map(url=>new Request(url,{cache:'reload'})));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys()) if(name.startsWith(prefix)&&name!==version)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url);
 u.search='';
 const url=u.href===root?paths[0]:u.href;
 if(event.request.method==='GET'&&paths.includes(url))event.respondWith((async()=>{
 const cache=await caches.open(version);
 return await cache.match(url)||fetch(event.request);
 })());
});
