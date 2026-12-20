
const prefix='party-'+self.registration.scope+'-'
const name=prefix+'1797780322355'
const files=["app.js","arena.js","art.js","balance.js","font-license.txt","heavy.woff2","icon192.png","icon512.png","index.html","key0.webp","key1.webp","key2.webp","key3.webp","key4.webp","key5.webp","portraits.js","roster.js","scene0.webp","scene1.webp","scene2.webp","scene3.webp","scene4.webp","scene5.webp","style.css","pages.js","app.webmanifest","licenses.txt"]
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))))
self.onfetch=e=>{
 const path=e.request.url.split('?')[0]
 const file=path===self.registration.scope?'index.html':path.slice(self.registration.scope.length)
 if(path.startsWith(self.registration.scope)&&files.includes(file))e.respondWith(caches.open(name).then(c=>c.match(file)).then(r=>r||fetch(e.request)))
}