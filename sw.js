// Startet immer aus dem Gerätespeicher, Updates kommen im Hintergrund.
const C='graue-laus-3',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','titel.woff2','text400.woff2','text500.woff2','text700.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('graue-laus-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
  e.respondWith(caches.open(C).then(async c=>(e.request.mode=='navigate'&&await c.match('./'))||await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))});
// Die Seite fragt beim Öffnen: gibt es eine neue Version?
self.addEventListener('message',e=>{if(e.data!='check')return;
  e.waitUntil((async()=>{const c=await caches.open(C),r=await fetch('./',{cache:'no-cache'});if(!r.ok)return;
    const old=await c.match('./'),a=await r.clone().text(),b=old?await old.text():'';
    if(a!=b&&a.includes('Graue Laus')){await c.put('./',r);e.source.postMessage('neu')}})().catch(()=>{}))});
