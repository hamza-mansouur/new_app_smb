/* ===== NM Squad, service worker ===== */
const VERSION = "nm-squad-v5";
const FONT_CACHE = "nm-squad-fonts";
const PRECACHE = [
  "./",
  "index.html",
  "04_home.html",
  "05_catalogue.html",
  "06_prescriptions.html",
  "07_stats.html",
  "08_clients_v2.html",
  "09_paiements_v2.html",
  "10_codepromo.html",
  "11_compte.html",
  "12_notifications.html",
  "13_chat.html",
  "14_wishlist.html",
  "15_builder.html",
  "16_produit.html",
  "auth.html",
  "dark.css",
  "i18n.js",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "img/bcaa.jpg",
  "img/beta-alanine.jpg",
  "img/caseine.jpg",
  "img/collagene-2.jpg",
  "img/collagene-peptan.jpg",
  "img/creme-riz.jpg",
  "img/crispy-bar.jpg",
  "img/electrolytes.jpg",
  "img/kombucha.jpg",
  "img/lactium.jpg",
  "img/magnesium.jpg",
  "img/multivit-max.jpg",
  "img/nm-logo-white.svg",
  "img/nm-logo.svg",
  "img/nm-squad-icon.png",
  "img/overnight-oats.jpg",
  "img/pack-articulations.jpg",
  "img/pack-combat.jpg",
  "img/pack-hyrox.jpg",
  "img/pack-powerlifting.jpg",
  "img/pack-sommeil.jpg",
  "img/peptopro.jpg",
  "img/protimuscle.jpg",
  "img/s-caramel.jpg",
  "img/s-chocolat.jpg",
  "img/s-citron.jpg",
  "img/s-cookie.jpg",
  "img/s-double-choco.jpg",
  "img/s-fraise.jpg",
  "img/s-fruits-bois.jpg",
  "img/s-matcha-latte.jpg",
  "img/s-myrtille.jpg",
  "img/s-nature.jpg",
  "img/s-pasteque.jpg",
  "img/s-peche-hibiscus.jpg",
  "img/s-peche-passion.jpg",
  "img/s-vanille.jpg",
  "img/slide-1.mp4",
  "img/slide-2.mp4",
  "img/slide-3.mp4",
  "img/slide-4.mp4",
  "img/taurine.jpg",
  "img/u-acides.jpg",
  "img/u-collagenes.jpg",
  "img/u-fi-coll.jpg",
  "img/u-fi-oats.jpg",
  "img/u-fi-whey.jpg",
  "img/u-packs.jpg",
  "img/u-proteines.jpg",
  "img/u-vitamines.jpg",
  "img/vitamine-c.jpg",
  "img/whey-isolate.jpg",
  "img/zinc.jpg",
  "listview.js",
  "manifest.webmanifest",
  "presentation.html",
  "pwa.js",
  "qr.js",
  "responsive.css",
  "share.js",
  "store.js",
  "theme.js",
  "touch-fixes.css",
];

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){ return c.addAll(PRECACHE); }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== VERSION && k !== FONT_CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

/* Vidéos : réponse partielle (Range) servie depuis le cache, requise par Safari iOS */
async function rangeResponse(req){
  const cached = await caches.match(req.url, { ignoreSearch:true });
  if(!cached){ return fetch(req); }
  const buf = await cached.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") || "");
  const size = buf.byteLength;
  let start = m && m[1] ? parseInt(m[1], 10) : 0;
  let end = m && m[2] ? parseInt(m[2], 10) : size - 1;
  if(isNaN(start) || start >= size){ return new Response(null, { status:416, headers:{ "Content-Range":"bytes */" + size } }); }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), {
    status:206,
    headers:{
      "Content-Type": cached.headers.get("Content-Type") || "video/mp4",
      "Content-Range": "bytes " + start + "-" + end + "/" + size,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes"
    }
  });
}

self.addEventListener("fetch", function(e){
  const req = e.request;
  if(req.method !== "GET"){ return; }
  const url = new URL(req.url);

  /* Polices Google : cache au premier chargement */
  if(url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com"){
    e.respondWith(caches.open(FONT_CACHE).then(function(c){
      return c.match(req).then(function(hit){
        return hit || fetch(req).then(function(res){ c.put(req, res.clone()); return res; });
      });
    }));
    return;
  }
  if(url.origin !== self.location.origin){ return; }

  if(req.headers.get("range")){ e.respondWith(rangeResponse(req)); return; }

  /* Pages, scripts, styles et manifest : réseau d'abord pour toujours avoir la dernière version, cache si hors ligne */
  if(/\.(html|js|css|webmanifest)$/.test(url.pathname) || url.pathname.endsWith("/")){
    e.respondWith(
      fetch(req).then(function(res){
        if(res.ok){ const copy = res.clone(); caches.open(VERSION).then(function(c){ c.put(req, copy); }); }
        return res;
      }).catch(function(){ return caches.match(req, { ignoreSearch:true }); })
    );
    return;
  }

  /* Images et vidéos : cache d'abord */
  e.respondWith(
    caches.match(req, { ignoreSearch:true }).then(function(hit){
      return hit || fetch(req).then(function(res){
        if(res.ok){ const copy = res.clone(); caches.open(VERSION).then(function(c){ c.put(req, copy); }); }
        return res;
      });
    })
  );
});
