/* =========================================================
   SmartWardrobe — service worker
   Кешує оболонку застосунку, щоб він відкривався без інтернету
   і міг встановлюватись на телефон як звичайний застосунок.
   Запити до AI та погоди НЕ кешуються: вони завжди йдуть у мережу.
   ========================================================= */

const CACHE="smartwardrobe-v4";
const SHELL=[
  "./","./index.html","./css/styles.css",
  "./js/config.js","./js/i18n.js","./js/store.js","./js/logic.js",
  "./js/api/gemini.js","./js/api/weather.js",
  "./js/prompts.js","./js/ui.js","./js/settings.js","./js/app.js",
  "./manifest.webmanifest",
  "./fonts/cormorant-garamond-cyrillic-600-normal.woff2","./fonts/cormorant-garamond-latin-600-normal.woff2",
  "./fonts/cormorant-garamond-cyrillic-500-normal.woff2","./fonts/cormorant-garamond-latin-500-normal.woff2",
  "./fonts/cormorant-garamond-cyrillic-700-normal.woff2","./fonts/cormorant-garamond-latin-700-normal.woff2",
  "./fonts/manrope-cyrillic-400-normal.woff2","./fonts/manrope-latin-400-normal.woff2",
  "./fonts/manrope-cyrillic-600-normal.woff2","./fonts/manrope-latin-600-normal.woff2",
  "./fonts/manrope-cyrillic-700-normal.woff2","./fonts/manrope-latin-700-normal.woff2",
  "./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"
];

self.addEventListener("install",e=>{
  // кладемо файли по одному: якщо одного не буде, встановлення не зірветься
  e.waitUntil(caches.open(CACHE)
    .then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>null))))
    .then(()=>self.skipWaiting()));
});

self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys()
    .then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});

self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;   // Google, Open-Meteo — завжди з мережі

  // Спершу мережа, причому в обхід кешу браузера (інакше він може віддати
  // стару версію файлу після оновлення), кеш — лише коли мережі немає.
  e.respondWith(
    fetch(req,{cache:"no-store"}).then(res=>{
      const copy=res.clone();
      caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{});
      return res;
    }).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match("./index.html")))
  );
});
