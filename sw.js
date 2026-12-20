// Hors connexion : tous les fichiers de l'application sont gardés sur le téléphone.
// Réseau d'abord (3 s maximum) pour recevoir les mises à jour ; sinon la copie du téléphone est utilisée.
const C='sama-boutique-v15',F=['./','index.html','style.css','fonts.css','fonts/figtree-latin.woff2','fonts/figtree-latin-ext.woff2','native.js','config.js','cloud.js','app.js','manifest.webmanifest','icon.svg','hero.webp','icons/icon-192.png','icons/icon-512.png'];
const FONTS=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
// Enregistrements wolof (audio/wo/index.json) gardés aussi pour l'usage hors connexion.
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>fetch('audio/wo/index.json').then(r=>r.json()).then(j=>c.addAll(['audio/wo/index.json',...Object.values(j).map(f=>'audio/wo/'+f)])).catch(()=>{}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(req,res)=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(req,cp))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(FONTS.test(r.url)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(r,res))));return}
 if(u.origin!==location.origin)return;
 const cached=()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'));
 e.respondWith(new Promise(ok=>{let done=false;const t=setTimeout(()=>{cached().then(m=>{if(!done&&m){done=true;ok(m)}})},3000);
  fetch(r).then(res=>{put(r,res);if(!done){done=true;clearTimeout(t);ok(res)}}).catch(()=>cached().then(m=>{if(!done){done=true;clearTimeout(t);ok(m||Response.error())}}))}))});
