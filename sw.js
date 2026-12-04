// เปลี่ยนเลขเวอร์ชันนี้ทุกครั้งที่แก้ไฟล์ในแอป เพื่อให้เครื่องผู้ใช้ดึงไฟล์ใหม่
const CACHE='wanphra-v5';
const FILES=['./','index.html','fonts.css','manifest.webmanifest','icons/wanphra-icon-192-v2.png','icons/wanphra-icon-512-v2.png','icons/wanphra-icon-maskable-512-v2.png','icons/apple-touch-icon-180-v2.png'].concat(
  ['400','500','600','800'].flatMap(w=>['thai','latin'].map(s=>'fonts/noto-sans-thai-'+s+'-'+w+'-normal.woff2')));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(CACHE).then(ch=>ch.put(e.request,c))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
