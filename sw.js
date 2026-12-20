const C='mgcompta-v4-121';
const F=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./img/solaire.jpg','./img/mara-gombo.jpg','./img/mara-aubergine.jpg','./img/batiment.jpg','./img/site.jpg','./img/logiciels.jpg','./img/logo-mupglobal.png','./img/avi-1.jpg','./img/avi-2.jpg','./img/avi-3.jpg','./img/avi-4.jpg','./img/avi-5.jpg','./img/avi-6.jpg','./img/avi-7.jpg','./img/login-hero.jpg','./img/logo-mg-hd.png','./img/robot.jpg','./img/carte.jpg','./img/durable.jpg','./img/durable_haut.jpg','./img/login.jpg','./img/ferme.jpg','./img/poulets.jpg','./img/chantier.jpg','./img/couture.jpg','./img/integree.jpg','./img/pisciculture.jpg','./img/mara-vue-extension.jpg','./img/pisci-7b.jpg','./img/fil-avi.jpg','./img/fil-pis.jpg','./img/fil-mara.jpg','./img/fil-elec.jpg','./img/fil-cout.jpg','./img/fil-soc.jpg','./img/pisci-1.jpg','./img/pisci-2.jpg','./img/pisci-3.jpg','./img/pisci-4.jpg','./img/pisci-5.jpg','./img/pisci-6.jpg','./img/pisci-7.jpg','./img/rejoindre.jpg'];
// Installation : copie de l'application revalidée (réponse 304 si déjà téléchargée : pas de double téléchargement)
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'no-cache'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Démarrage immédiat depuis la copie du téléphone ; internet est consulté en arrière-plan.
// Seuls version.json et le rechargement « Mettre à jour maintenant » (?u=) passent d'abord par internet.
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const u=new URL(q.url);if(u.origin!==location.origin)return;
  if(u.pathname.includes('/fecap/'))return; // Espace FECAP : application séparée, avec son propre service
  if(u.pathname.includes('/aide/'))return; // manuel et vidéo : toujours depuis internet
  const doc=q.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname);
  const key=doc?'./index.html':q;
  const net=()=>fetch(q,{cache:'no-cache'}).then(r=>{if(r&&r.ok&&r.type==='basic'){const cp=r.clone();caches.open(C).then(c=>c.put(key,cp))}return r});
  if(u.pathname.endsWith('version.json')||u.pathname.endsWith('officiel.enc')||u.searchParams.has('u')){
    e.respondWith(net().catch(()=>caches.match(key,{ignoreSearch:true})));return}
  e.respondWith(caches.match(key,{ignoreSearch:doc}).then(c=>{
    if(c){e.waitUntil(net().catch(()=>{}));return c}
    return net().catch(()=>caches.match('./index.html'))}));
});
