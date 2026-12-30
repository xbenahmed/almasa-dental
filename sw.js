// Change this name on every release.
const C='almasa-v11';
const CORE=['./','index.html','manifest.webmanifest','assets/css/style.css?v=11','assets/js/data.js?v=11','assets/js/brand.js?v=11','assets/js/qrcode.js?v=11','assets/js/app.js?v=11','assets/js/pwa.js?v=11','assets/fonts/ibm-plex-sans-arabic-400-arabic.woff2','assets/fonts/ibm-plex-sans-arabic-600-arabic.woff2','assets/img/icon.svg','assets/img/wordmark.svg','assets/img/logo-horizontal.svg','assets/icons/icon-192.png','assets/icons/favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('almasa-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if((e.data||{}).type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const put=async res=>{if(res.ok){const c=await caches.open(C);await c.put(e.request,res.clone())}return res};
// Pictures and fonts: saved copy first.
if(/\.(webp|png|jpg|jpeg|svg|woff2)$/i.test(u.pathname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(put)));return}
// Pages and code: network first; the saved copy when offline or after 4 seconds.
e.respondWith((async()=>{const old=await caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'})||(e.request.mode==='navigate'?await caches.match('index.html'):undefined);
const net=fetch(e.request,{cache:'no-cache'}).then(put);
if(!old)return net;
net.catch(()=>{});
return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),4000))])})())});
