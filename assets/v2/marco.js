/* Mete la página de un apartado de Bachillerato dentro de la carpeta de papel (marco.css).
   Va después de fichas.js o test-pau.js, en páginas con <body class="marco" data-volver="…" data-tema="…">.
   Los separadores son los mismos enlaces de .tarjetas-nav, así que pasar de ficha funciona igual que antes. */
(function(){
  var B = document.body, teo = document.getElementById("teoria"), nav = teo && teo.querySelector(".tarjetas-nav");
  if(!B.classList.contains("por-pantallas") || !nav){ B.classList.remove("marco"); return; }
  function nuevo(et, cl, html){ var e = document.createElement(et); if(cl) e.className = cl; if(html) e.innerHTML = html; return e; }
  /* arriba: salir, el nombre del apartado y lo demás recogido en «Más» */
  B.style.setProperty("--tema", COLOR_TEMA("2bach-ccss", +(/tema-(\d+)/.exec(B.dataset.volver) || [0, 1])[1]));
  var cab = nuevo("header", "m-cab"), sal = nuevo("a", "m-volver", B.dataset.tema); sal.title = "Volver a " + B.dataset.tema; sal.href = B.dataset.volver;
  var tit = document.createElement("h1"); tit.textContent = document.querySelector(".portada-pag h1").textContent;
  cab.append(sal, tit, nuevo("span", "m-hueco"));
  var ojo = document.getElementById("fallos");
  if(ojo){ var d = nuevo("dialog", "m-dialogo"), b = nuevo("button", "", "Ojo y truco"), c = nuevo("button", "cerrar", "Cerrar"); b.type = c.type = "button";
    d.append(ojo, c); B.append(d); ojo.classList.remove("plegado"); els("button, .pin-aviso", ojo).forEach(function(x){ x.remove(); });
    b.onclick = function(){ d.showModal(); }; c.onclick = function(){ d.close(); }; d.addEventListener("click", function(e){ if(e.target === d) d.close(); }); B._ojo = b; }
  var mas = nuevo("details", "m-mas", "<summary title=\"Más\">Más</summary>"), menu = nuevo("div", "m-menu"), ac = document.querySelector(".barra .acciones"), vista = nav.querySelector(".vista-boton");
  if(B._ojo) menu.append(B._ojo);
  if(ac && ac.children.length) menu.append(ac); if(vista){ vista.className = ""; menu.append(vista); }
  mas.append(menu); cab.append(mas); document.addEventListener("click", function(e){ if(mas.open && !mas.contains(e.target)) mas.open = false; });
  /* la carpeta */
  var car = nuevo("div", "m-carpeta"), hoja = nuevo("div", "m-hoja"), papel = nuevo("div", "m-papel"); car.append(nuevo("div", "m-tapas"), hoja); hoja.append(papel); var arriba = nuevo("div", "m-fila"), flujo = nuevo("div", "m-flujo"), hojas = {n: 1, i: 0}; papel.append(arriba, flujo);
  teo.parentNode.insertBefore(car, teo); flujo.append(teo); var sel = document.getElementById("selectividad"); if(sel) flujo.append(sel);
  nav.className = "m-seps"; car.append(nav); etiquetaSeparadores(nav); els(".ficha-selec", nav).forEach(function(a){ a.classList.add("m-todo"); });
  B.insertBefore(cab, B.firstChild);
  els(".recuadro>.tit", teo).forEach(function(t){ if(/^\s*Ejemplo/.test(t.textContent)) t.dataset.ej = ""; });
  /* ①②③, dibujados a boli y cada paso de su color */
  var W = document.createTreeWalker(teo, NodeFilter.SHOW_TEXT), N = [], x; while((x = W.nextNode())) if(/[①-⑨]/.test(x.data) && !x.parentNode.closest(".dorso,.katex-mathml,svg")) N.push(x);
  N.forEach(function(t){ var f = document.createDocumentFragment(); t.data.split(/([①-⑨])/).forEach(function(p){ if(/^[①-⑨]$/.test(p)){ var n = p.charCodeAt(0) - 9311; f.append(nuevo("span", "m-n n" + n, String(n))); } else if(p) f.append(p); }); t.replaceWith(f); });
  /* el título y el botón de dar la vuelta, en todas las hojas de la ficha; debajo, lo escrito repartido en hojas */
  function ficha(){ return els("#teoria>.tarjeta-tipo, #teoria>details, #selectividad", flujo).filter(function(t){ return !t.classList.contains("oculta-pant"); })[0]; }
  function pinta(i){ var t = ficha(); if(!t) return; var h = t.querySelector("h3,h2,summary"), v = t.querySelector(":scope>.titulo-volteo>.voltea");
    arriba.innerHTML = '<h2 class="m-tit"><span>' + (t === sel ? "Selectividad" : h.innerHTML) + "</span></h2>"; els("[id]", arriba).forEach(function(x){ x.removeAttribute("id"); });
    /* el vídeo de la ficha (data-video), sin quitarle sitio a lo escrito */
    if(t.dataset.video && !alDorso(t)){ var y = nuevo("a", "m-video", "Vídeo<span> de Profesor10demates</span>"); y.href = "https://www.youtube.com/watch?v=" + t.dataset.video; y.target = "_blank"; y.rel = "noopener"; y.title = t.dataset.videoDe + " (Profesor10demates)"; arriba.append(y); }
    if(v){ var b = nuevo("button", "m-voltea", v.classList.contains("al-dorso") ? "Ver la ficha" : "Ejercicios"); b.type = "button"; b.onclick = function(){ vistas[clave()] = hojas.i; v.click(); pinta(vistas[clave()] || 0); anota(); }; arriba.append(b); }
    if(i !== undefined) meta = i; vigila(); flujo.style.removeProperty("--letra"); hojas = t !== sel && !t.querySelector(":scope>.volteo.vuelta") ? creceHoja(flujo) : reparteHojas(flujo); hojas.pon(meta); papel.classList.toggle("m-sigue", hojas.i < hojas.n - 1); if(giro) giro.esquina(); asomaSeparador(); }
  /* volver atrás (atras.js): en el historial se apuntan la ficha, el lado y la hoja, y al volver se enseñan los mismos */
  if("scrollRestoration" in history) history.scrollRestoration = "manual";   /* la hoja la pone repon() */
  function clave(){ var t = ficha(); return t.id + (alDorso(t) ? "/d" : ""); }
  function alDorso(t){ return !!t.querySelector(":scope>.volteo.vuelta"); }
  function anota(){ var t = ficha(); meta = hojas.i; ATRAS.anota("#" + t.id, {h: hojas.i, v: alDorso(t) ? 1 : 0}, tit.textContent); }
  function repon(s){ var id = decodeURIComponent(location.hash.slice(1)); FICHAS.ve(id); var t = ficha(), v = t.querySelector(":scope>.titulo-volteo>.voltea"); if(v && alDorso(t) !== !!s.v) v.click(); pinta(s.h); if(meta === s.h) insiste(s.h, 12); }
  /* los ejercicios de detrás llegan un poco después: se espera a que esté su hoja */
  function insiste(h, q){ if(hojas.i < h && q) setTimeout(function(){ if(meta === h){ pinta(); insiste(h, q - 1); } }, 300); }
  function llega(){ var id = decodeURIComponent(location.hash.slice(1)), s = ATRAS.sitio(), e = id && document.getElementById(id), t;
    if(s && window.FICHAS){ repon(s); ATRAS.anota("#" + ficha().id, {h: s.h, v: s.v}, tit.textContent); return; }
    if(id === "fin" && window.FICHAS){ FICHAS.ve(id); pinta(999); anota(); meta = 999; return; }
    pinta(0); t = ficha(); if(e && e !== t && t.contains(e) && e.getClientRects().length) pinta(hojaDe(e)); anota(); }
  function hojaDe(e){ return Math.floor((e.getBoundingClientRect().top + 2 - flujo.getBoundingClientRect().top + flujo.scrollTop) / flujo.clientHeight); }
  var giro = null, meta = 0, vistas = {}, abierto = null, hasta = 0, vigila = vigilaHojas(function(){ return flujo; }, function(){ pinta(); alAbierto(); });
  nav.addEventListener("click", function(ev){ if(ev.target.closest("a[href^='#']")) setTimeout(function(){ pinta(0); anota(); }, 0); });
  window.addEventListener("popstate", function(ev){ if(ev.state && ev.state.sitio) repon(ev.state); });
  window.addEventListener("hashchange", function(){ if(!(history.state && history.state.sitio)) llega(); });
  var espera = 0; window.addEventListener("resize", function(){ clearTimeout(espera); espera = setTimeout(function(){ pinta(); }, 80); });
  /* al abrir un desplegable (un laboratorio, un ejemplo) se va a la hoja en la que queda */
  function alAbierto(){ var c = abierto && Date.now() < hasta && abierto.open && abierto.lastElementChild; if(c && c.getClientRects().length){ var k = hojaDe(c); if(k !== hojas.i) pinta(k); } }
  flujo.addEventListener("toggle", function(ev){ abierto = ev.target; hasta = Date.now() + 1500; pinta(); alAbierto(); }, true);   /* el dibujo llega un poco después y puede mandarlo a otra hoja */
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ pinta(); });
  if(window.FICHAS && window.pasaHoja){ var lado = function(d){ var a = document.querySelector("nav.siguiente a" + (d > 0 ? ".sig" : ":not(.sig)")); var h = a ? a.getAttribute("href") : ""; return d > 0 || !h ? h : /^index\.html/.test(h) ? B.dataset.volver : h.replace(/#.*$/, "") + "#fin"; };
    giro = pasaHoja({hoja: hoja, papel: function(){ return papel; }, libre: FICHAS.libre, hecho: anota, fuera: lado, hay: function(d){ var j = hojas.i + d; return j >= 0 && j < hojas.n || FICHAS.hay(d); },
      ir: function(d){ var j = hojas.i, k = j + d, v = null; if(k >= 0 && k < hojas.n) pinta(k); else { v = FICHAS.ir(d); pinta(d > 0 ? 0 : 999); } return function(){ if(v) v(); pinta(j); }; }}); }
  llega();
  dispatchEvent(new Event("resize"));
  function els(s, r){ return [].slice.call((r || document).querySelectorAll(s)); }
})();
