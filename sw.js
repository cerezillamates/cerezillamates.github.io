/* La web como app. Con internet siempre se pide lo último a la red, así que lo que se publica sale sin reinstalar nada.
   Lo que se va viendo se guarda, y solo se usa cuando no hay conexión o la red tarda más de 6 segundos.
   Cada archivo se guarda una vez, sin lo que va detrás de «?»: la versión nueva sustituye a la vieja (y no se guarda ?profe=). */
var CAJA = "mates-1";
var BASE = ["/", "/1eso.html", "/2eso.html", "/3eso.html", "/4eso-a.html", "/4eso.html", "/1bach-ccss.html", "/1bach-ciencias.html", "/2bach-ccss.html", "/recuperacion.html",
  "/assets/v2/estilo.css", "/assets/v2/carpeta.css", "/assets/v2/carpeta.js", "/assets/v2/profe.js", "/assets/v2/aparato.js", "/assets/v2/mates.js", "/assets/v2/cuenta-pau.js", "/assets/logo.svg", "/assets/favicon.svg",
  "/assets/v2/fuentes/atkinson-hyperlegible-next-latin-400-normal.woff2", "/assets/v2/fuentes/schibsted-grotesk-latin-800-normal.woff2", "/assets/v2/fuentes/caveat.woff2"];
var SIN = '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sin conexión</title><body style="font:1.1rem/1.5 sans-serif;max-width:32em;margin:15vh auto;padding:0 20px;color:#1b2130"><h1>Sin conexión</h1><p>Esta página todavía no se había abierto en este aparato. Ábrela una vez con internet y después podrás verla sin conexión.</p><p><a href="/">Volver al inicio</a></p>';

self.addEventListener("install", function(ev){ self.skipWaiting();
  ev.waitUntil(caches.open(CAJA).then(function(c){ return Promise.all(BASE.map(function(u){ return c.add(u).catch(function(){}); })); })); });
self.addEventListener("activate", function(ev){ ev.waitUntil(caches.keys().then(function(L){ return Promise.all(L.map(function(k){ return k === CAJA ? null : caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });

self.addEventListener("fetch", function(ev){
  var r = ev.request, u = new URL(r.url);
  if(r.method !== "GET" || u.origin !== location.origin || r.headers.has("range") || /\.(pdf|docx?|xlsx?|zip|mp4)$/i.test(u.pathname)) return;
  var clave = u.origin + u.pathname.replace(/\/index\.html$/, "/");
  var red = fetch(r).then(function(s){
    if(s.ok && s.type === "basic" && !s.redirected){ var copia = s.clone(); ev.waitUntil(caches.open(CAJA).then(function(c){ return c.put(clave, copia); }).catch(function(){})); }
    return s; });
  var tarde = new Promise(function(si){ setTimeout(si, 6000); });
  function guardado(){ return caches.open(CAJA).then(function(c){ return c.match(clave); }); }
  ev.waitUntil(red.catch(function(){}));
  ev.respondWith(Promise.race([red, tarde]).then(function(s){ return s || guardado().then(function(g){ return g || red; }); })
    .catch(function(){ return guardado().then(function(g){ return g || (r.mode === "navigate" ? new Response(SIN, {status: 503, headers: {"Content-Type": "text/html;charset=utf-8"}}) : Response.error()); }); }));
});
