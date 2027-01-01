/* La versión para cada pantalla. La web elige sola y pone en <html> una clase: v-ordenador, v-tablet, v-pizarra o v-movil.
   En la portada y en la página de cada curso hay un botón para cambiarla a mano; la elección se guarda en ese aparato (mates:version).
   Una pizarra conectada a un ordenador no se distingue de un ordenador: ahí hay que elegir «Pizarra digital» una vez.
   En un aparato táctil la versión elegida cambia el ancho de la página; en un ordenador, «Tablet» y «Móvil» enseñan el código QR.
   También registra sw.js (la web como app, con lo ya visto disponible sin conexión) y ofrece instalarla.
   Sin ?. ni ?? para que funcione en el navegador antiguo de las pizarras digitales. */
(function(){
"use strict";
var K = "mates:version", d = document.documentElement, yo = document.currentScript, RAIZ = yo ? yo.src.replace(/assets\/v2\/aparato\.js.*$/, "") : "/";
var NOMBRE = {ordenador: "Ordenador", tablet: "Tablet", pizarra: "Pizarra digital", movil: "Móvil"};
var DICE = {ordenador: "Tamaño normal", tablet: "Para usarla con el dedo", pizarra: "Letra grande, a toda la pantalla", movil: "Se instala como una app"};
var ICONO = {
  ordenador: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M9 20h6M12 16v4"/>',
  tablet: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M11 18h2"/>',
  pizarra: '<rect x="2" y="4" width="20" height="13" rx="1"/><path d="M6 21l2-4M18 21l-2-4M6 12l3-3 3 2 5-4"/>',
  movil: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>'};
function mq(q){ return !!(window.matchMedia && matchMedia(q).matches); }
var corto = Math.min(screen.width, screen.height), largo = Math.max(screen.width, screen.height);
/* solo con el dedo: un portátil con pantalla táctil tiene además ratón y cuenta como ordenador */
var dedo = mq("(pointer:coarse)") && !mq("(any-pointer:fine)") || /iPhone|iPad|Android/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
var propia = !dedo ? "ordenador" : corto < 600 ? "movil" : largo >= 1600 ? "pizarra" : "tablet";
function elegida(){ var v = null; try{ v = localStorage.getItem(K); }catch(e){} return NOMBRE[v] ? v : null; }
function actual(){ return elegida() || propia; }
var app = mq("(display-mode:standalone)") || mq("(display-mode:fullscreen)") && !document.fullscreenElement || navigator.standalone === true;

function pon(){
  var v = actual(), m = document.querySelector("meta[name=viewport]"), k;
  for(k in NOMBRE) d.classList.toggle("v-" + k, k === v);
  if(!m || !dedo) return;
  var ancho = v === propia ? 0 : v === "movil" ? 430 : v === "tablet" ? 820 : 1280;
  if(v !== "movil" && v !== propia && screen.width >= ancho) ancho = 0;
  m.setAttribute("content", ancho ? "width=" + ancho : "width=device-width, initial-scale=1");
}
pon();

/* los mismos selectores en las dos versiones sin pizarra */
function SIN(){ var L = [].slice.call(arguments); return ["ordenador", "movil"].map(function(v){ return L.map(function(x){ return "html.v-" + v + " " + x; }).join(","); }).join(","); }
function sinPizarra(){ var v = actual(); return v === "ordenador" || v === "movil"; }
var st = document.createElement("style");
st.textContent =
  /* pizarra digital: se lee desde el fondo de la clase y ocupa todo el ancho */
  "html.v-pizarra{font-size:125%}" +
  "html.v-pizarra body.ancha .hoja,html.v-pizarra body.ancha .barra-in{max-width:none}" +
  "html.v-pizarra .c-portada,html.v-pizarra .cuerpo>.carpeta,html.v-pizarra body.ancha .portada-pag.c-cab,html.v-pizarra .cuerpo .c-mas{max-width:none}" +
  "html.v-pizarra .cerrada{height:calc(100vh - 330px);min-height:320px;max-height:none}html.v-pizarra .cerrada .rotulo{max-width:170px}html.v-pizarra .cerrada b{font-size:2.5rem}html.v-pizarra .cerrada small{font-size:1.15rem}" +
  "@media (min-width:981px){html.v-pizarra .cuerpo>.carpeta{max-height:none;height:calc(100vh - 175px)}html.v-pizarra .carpeta{grid-template-columns:minmax(0,1fr) 290px}html.v-pizarra .cuerpo .c-fichas{grid-auto-rows:minmax(64px,1fr)}html.v-pizarra .c-fichas b{font-size:1.3rem}html.v-pizarra .c-fichas i{font-size:2.2rem}}" +
  /* tablet: más sitio para el dedo */
  "html.v-tablet .c-pest a{min-height:48px}html.v-tablet .c-larga .c-pest a{min-height:44px}html.v-tablet .c-mas>summary,html.v-tablet .c-hist summary{padding-top:12px;padding-bottom:12px}" +
  /* móvil: los archivadores tumbados, uno debajo de otro, con el nombre en horizontal */
  "@media (max-width:680px){html.v-movil .c-portada{padding-top:12px}html.v-movil .c-portada h1{font-size:1.8rem;margin-bottom:14px}" +
  "html.v-movil .cuerpo .c-cursos{grid-template-columns:minmax(0,1fr);gap:7px;padding:0 8px}" +
  "html.v-movil .cerrada{height:auto;min-height:62px;flex-direction:row;padding:7px 12px 7px 16px;border-radius:5px;box-shadow:inset 0 5px 0 rgba(255,255,255,.13),inset 0 -5px 0 rgba(0,0,0,.22)}" +
  "html.v-movil .cerrada:hover,html.v-movil .cerrada:focus-visible{transform:none}html.v-movil .cerrada:active{transform:scale(.98)}" +
  "html.v-movil .cerrada .rotulo{writing-mode:horizontal-tb;transform:none;max-width:none;align-items:flex-start;min-height:46px;padding:5px 14px;gap:1px;text-align:left}" +
  "html.v-movil .cerrada b{font-size:1.3rem}html.v-movil .cerrada small{font-size:.88rem}html.v-movil .cerrada::after{margin:0 0 0 12px;width:28px;height:28px}}" +
  /* pizarra blanca (el lienzo y sus lápices): solo en la tablet y en la pizarra digital. En el ordenador y en el móvil el ejercicio
     se abre igual, con su enunciado y su solución, pero sin nada para escribir. pizarra-clase.js: .pzc; test-pau.js: .tpau-pizarra */
  SIN(".pzc-zona", ".pzc-g", "[data-a=amplia]", "[data-a=tapa]", ".piz-lienzo", ".piz-utiles", ".piz-tirador", ".piz-asa [data-acc=plegar]", "[data-acc=solgrande]", "[data-acc=solquita]", "[data-pizarra]", ".pau-proy", ".tc-piz", "#piz", ".t-piz", ".t-pizb") + "{display:none!important}" +
  SIN(".pzc:not(.con-sol)") + "{grid-template-rows:auto auto 1fr;background:#f5f6f8}" + SIN(".pzc:not(.con-sol) .pzc-medio") + "{display:none}" + SIN(".pzc:not(.con-sol) .pzc-cab") + "{max-height:80vh;background:#fff}" + SIN(".pzc-bot") + "{background:#fff}" +
  SIN(".pzc.con-sol .pzc-medio") + "{grid-template:minmax(0,1fr)/minmax(0,1fr)}" + SIN(".pzc-sol") + "{border:0;width:100%;max-width:1200px;margin:0 auto;box-sizing:border-box}" +
  SIN(".tpau-pizarra") + "{touch-action:auto}" + SIN(".piz-zona") + "{overflow:auto;-webkit-overflow-scrolling:touch;padding:0 0 12px}" +
  SIN(".piz-flota", ".piz-graf", ".piz-sol.piz-sol") + "{position:static!important;width:auto!important;height:auto!important;max-width:1200px!important;max-height:none!important;margin:12px auto 0;box-shadow:none;overflow:visible}" +
  SIN(".piz-flota", ".piz-graf") + "{border:0;border-radius:0}" + SIN(".piz-asa") + "{cursor:default;background:none;border:0}" + SIN(".piz-asa>span::before") + "{content:none}" + SIN(".piz-flota .piz-flota-cuerpo") + "{display:block!important;max-height:none;touch-action:auto}" +
  SIN(".piz-sol") + "{border:0;border-top:2px solid #e35b61}" + SIN(".piz-barra") + "{justify-content:center}" + SIN(".piz-nav") + "{justify-content:center}" + SIN(".piz-barra .piz-nav button") + "{min-height:44px;padding:8px 16px;font-size:1rem}" +
  "@media (max-width:480px){" + SIN(".piz-barra .piz-nav button") + "{padding:8px 11px;font-size:.95rem}}" +
  /* nada se imprime sin código: «PDF de lo escrito» saca los enunciados, así que queda para la profesora */
  "html:not(.profe) [data-acc=pdf]{display:none!important}" +
  /* el botón y su ventana */
  ".ap-b{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border:1.5px solid var(--linea,#d9dee8);border-radius:8px;background:#fff;color:var(--tinta,#1b2130);font:600 1rem/1.1 var(--f-texto,sans-serif);cursor:pointer}" +
  ".ap-b:hover{border-color:currentColor}.ap-b svg,.ap-o svg{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}" +
  ".ap-d{border:0;border-radius:12px;padding:22px;width:560px;max-width:calc(100vw - 24px);max-height:calc(100vh - 24px);overflow:auto;box-sizing:border-box;color:var(--tinta,#1b2130);background:#fff;font:400 1rem/1.4 var(--f-texto,sans-serif)}.ap-d::backdrop{background:rgba(20,26,40,.55)}" +
  ".ap-d h2{margin:0 0 14px;font:800 1.4rem/1.2 var(--f-titulo,sans-serif)}.ap-d p{margin:14px 0 0}.ap-l{display:grid;grid-template-columns:1fr 1fr;grid-gap:10px}" +
  ".ap-o{display:grid;grid-template-columns:auto 1fr;grid-gap:2px 12px;align-items:center;text-align:left;padding:12px 14px;min-height:76px;border:2px solid var(--linea,#d9dee8);border-radius:9px;background:#fff;color:inherit;font:inherit;cursor:pointer}.ap-o svg{width:32px;height:32px;grid-row:1/3}" +
  ".ap-o b{align-self:end;font-size:1.08rem}.ap-o small{align-self:start;font-size:.9rem;line-height:1.25;color:var(--tinta-2,#525b6c)}.ap-o:hover{border-color:currentColor}.ap-o[aria-pressed=true]{border-color:var(--azul,#1c3dc2);background:var(--azul-claro,#e8edfc)}" +
  ".ap-qr{display:flex;align-items:center;margin-top:16px}.ap-qr img{width:150px;height:150px;margin-right:18px;flex:none}.ap-qr p{margin:0}.ap-pie{display:flex;flex-wrap:wrap;justify-content:flex-end;margin-top:18px}.ap-pie .ap-b{margin:0 0 0 10px}" +
  ".ap-i{width:100%;justify-content:center;margin:20px 0 0;min-height:52px;background:var(--azul,#1c3dc2);border-color:transparent;color:#fff}" +
  "@media (max-width:480px){.ap-d{padding:16px}.ap-o{grid-template-columns:1fr;padding:10px 12px}.ap-o svg{grid-row:auto}.barra .ap-b{font-size:.95rem;padding:0 11px}}" +
  "@media print{.ap-b,.ap-d{display:none!important}}";
document.head.appendChild(st);

function svg(v){ return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONO[v] + "</svg>"; }
var aviso = null, boton = null, ventana = null, instala = null;
var ios = /iPhone|iPad/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;

/* cómo se instala, según lo que deje hacer el navegador */
function pasos(){ return ios ? "Para tenerla como app: pulsa <b>Compartir</b> en el navegador y después <b>Añadir a pantalla de inicio</b>."
  : "Para tenerla como app: abre el menú <b>⋮</b> del navegador y pulsa <b>Instalar aplicación</b> o <b>Añadir a pantalla de inicio</b>."; }
function qr(v){ return '<div class="ap-qr"><img src="' + RAIZ + 'assets/qr-web.svg" alt="Código QR de la web" width="150" height="150"><p>' +
  (v === "tablet" ? "Abre la web en la tablet con este código y saldrá su versión." : "Escanea este código con el móvil y saldrá su versión. Desde ahí se instala como app.") + "</p></div>"; }
function abre(texto){
  if(!ventana){ ventana = document.createElement("dialog"); ventana.className = "ap-d"; ventana.setAttribute("aria-label", "Versión de la web"); document.body.appendChild(ventana);
    ventana.addEventListener("click", function(ev){ if(ev.target === ventana) cierra(); }); }
  var h = "<h2>¿Dónde la vas a ver?</h2><div class=\"ap-l\">", k;
  for(k in NOMBRE) h += '<button type="button" class="ap-o" data-v="' + k + '" aria-pressed="' + (k === actual()) + '">' + svg(k) + "<b>" + NOMBRE[k] + "</b><small>" + DICE[k] + "</small></button>";
  h += '</div><div class="ap-mas" aria-live="polite">' + (texto || (dedo && !app ? "<p>" + pasos() + "</p>" : "")) + '</div><div class="ap-pie">' +
    (elegida() ? '<button type="button" class="ap-b" data-auto>Elegir automáticamente</button>' : "") + '<button type="button" class="ap-b" data-cierra>Cerrar</button></div>';
  ventana.innerHTML = h;
  [].forEach.call(ventana.querySelectorAll("[data-v]"), function(b){ b.onclick = function(){ var v = b.getAttribute("data-v");
    if(!dedo && (v === "movil" || v === "tablet")){ ventana.querySelector(".ap-mas").innerHTML = qr(v); return; }
    guarda(v); }; });
  var a = ventana.querySelector("[data-auto]"); if(a) a.onclick = function(){ guarda(null); };
  ventana.querySelector("[data-cierra]").onclick = cierra;
  if(ventana.showModal){ if(!ventana.open) ventana.showModal(); } else { ventana.setAttribute("open", ""); ventana.style.cssText = "display:block;position:fixed;top:12px;left:0;right:0;margin:auto;z-index:2000;box-shadow:0 0 0 2000px rgba(20,26,40,.55)"; }
}
function cierra(){ if(ventana.close) ventana.close(); else { ventana.removeAttribute("open"); ventana.style.display = "none"; } }
function guarda(v){ try{ if(v) localStorage.setItem(K, v); else localStorage.removeItem(K); }catch(e){} pon(); rotula(); cierra(); window.dispatchEvent(new Event("resize")); }
function rotula(){ if(boton){ boton.innerHTML = svg(actual()) + "<span>" + NOMBRE[actual()] + "</span>"; boton.setAttribute("aria-label", "Versión: " + NOMBRE[actual()] + ". Cambiar"); boton.title = "Cambiar la versión de la web"; } }

document.addEventListener("DOMContentLoaded", function(){
  var B = document.body, sitio = document.querySelector(".barra .acciones"), port = document.querySelector(".c-portada");
  if(sitio && (port || document.querySelector(".c-cab"))){ boton = document.createElement("button"); boton.type = "button"; boton.className = "ap-b"; boton.onclick = function(){ abre(); }; rotula(); sitio.insertBefore(boton, sitio.firstChild); }
  if(port && dedo && !app && propia !== "pizarra"){ instala = document.createElement("button"); instala.type = "button"; instala.className = "ap-b ap-i"; instala.textContent = "Instalar como app";
    instala.onclick = function(){ if(!aviso){ abre(); return; } aviso.prompt(); aviso.userChoice.then(function(){ aviso = null; }); };
    port.appendChild(instala); }
});
/* sin pizarra, la solución sale debajo del enunciado: se baja hasta ella. Y los rótulos no hablan de una pizarra que no está */
document.addEventListener("click", function(ev){ var b = ev.target.closest && ev.target.closest(".piz-nav [data-acc=ver],.tpau-versol"); if(!b || !sinPizarra()) return;
  setTimeout(function(){ var s = document.querySelector(".piz-sol"); if(s && !s.hidden) s.scrollIntoView({block: "start"}); }, 60); });
document.addEventListener("mouseover", function(ev){ var e = sinPizarra() && ev.target.closest && ev.target.closest("[title='Abrir en la pizarra']"); if(e) e.title = "Abrir el ejercicio"; });
/* las teclas P y W abren la pizarra en las fichas de la ESO: sin pizarra no hacen nada */
window.addEventListener("keydown", function(ev){ if(/^[pw]$/i.test(ev.key) && !ev.ctrlKey && !ev.metaKey && !ev.altKey && sinPizarra() && !/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) ev.stopPropagation(); }, true);
/* otra pestaña ha cambiado la versión, o se vuelve a esta página con la flecha de atrás */
window.addEventListener("storage", function(ev){ if(ev.key === K){ pon(); rotula(); } });
window.addEventListener("pageshow", function(ev){ if(ev.persisted){ pon(); rotula(); } });
window.addEventListener("beforeinstallprompt", function(ev){ if(instala){ ev.preventDefault(); aviso = ev; } });
window.addEventListener("appinstalled", function(){ if(instala){ instala.remove(); instala = null; } });
if("serviceWorker" in navigator && window.isSecureContext) window.addEventListener("load", function(){ navigator.serviceWorker.register(RAIZ + "sw.js").catch(function(){}); });
})();
