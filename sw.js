/* منصة مختبرات العلوم – حولي: التشغيل دون إنترنت */
const V="hl-5d28494752";
const CORE=["./","index.html","manifest.webmanifest","icons/app-icon-192.png","icons/app-icon-512.png","icons/apple-touch-icon-v2.png","emergency.pdf"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=="hl-data").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;
 const u=new URL(r.url),same=u.origin===self.location.origin;
 if(r.mode==="navigate"||(same&&/\/(index\.html)?$/.test(u.pathname))){
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put("index.html",cp))}return res}).catch(()=>caches.match("index.html",{ignoreSearch:true})));return}
 if(same&&/(offline-files|news|tools)\.json$/.test(u.pathname))return;
 if(same||/(^|\.)fonts\.(googleapis|gstatic)\.com$|cdnjs\.cloudflare\.com$/.test(u.hostname)){
  const net=()=>fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const a=res.clone(),b=res.clone();caches.open(V).then(c=>c.put(r,a));if(same)caches.open("hl-data").then(c=>c.match(r,{ignoreSearch:true}).then(h=>{if(h)c.put(r,b)}))}return res});
  e.respondWith(caches.match(r,{ignoreSearch:same}).then(m=>{if(m){if(same&&/\.json$/.test(u.pathname))e.waitUntil(net().catch(()=>{}));return m}return net()}))}
});
