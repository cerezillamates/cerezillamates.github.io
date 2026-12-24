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
    if(v){ var b = nuevo("button", "m-voltea", v.classList.contains("al-dorso") ? "Ver la ficha" : "Ejercicios"); b.type = "button"; b.onclick = function(){ v.click(); pinta(0); }; arriba.append(b); }
    vigila(); flujo.style.removeProperty("--letra"); hojas = t !== sel && !t.querySelector(":scope>.volteo.vuelta") ? creceHoja(flujo) : reparteHojas(flujo); hojas.pon(i === undefined ? hojas.i : i); papel.classList.toggle("m-sigue", hojas.i < hojas.n - 1); if(giro) giro.esquina(); asomaSeparador(); }
  var giro = null, vigila = vigilaHojas(function(){ return flujo; }, function(){ pinta(hojas.i); });
  nav.addEventListener("click", function(){ setTimeout(function(){ pinta(0); }, 0); });
  window.addEventListener("hashchange", function(){ pinta(0); });
  var espera = 0; window.addEventListener("resize", function(){ clearTimeout(espera); espera = setTimeout(function(){ pinta(hojas.i); }, 80); });
  /* al abrir un desplegable (un laboratorio, un ejemplo) se va a la hoja en la que queda */
  flujo.addEventListener("toggle", function(ev){ pinta(hojas.i); var c = ev.target.open && ev.target.lastElementChild; if(c && c.getClientRects().length){ var k = Math.floor((c.getBoundingClientRect().top + 2 - flujo.getBoundingClientRect().top + flujo.scrollTop) / flujo.clientHeight); if(k !== hojas.i) pinta(k); } }, true);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ pinta(hojas.i); });
  if(window.FICHAS && window.pasaHoja){ var lado = function(d){ var a = document.querySelector("nav.siguiente a" + (d > 0 ? ".sig" : ":not(.sig)")); return a ? a.getAttribute("href") : ""; };
    giro = pasaHoja({hoja: hoja, papel: function(){ return papel; }, libre: FICHAS.libre, fuera: lado, hay: function(d){ var j = hojas.i + d; return j >= 0 && j < hojas.n || FICHAS.hay(d); },
      ir: function(d){ var j = hojas.i, k = j + d, v = null; if(k >= 0 && k < hojas.n) pinta(k); else { v = FICHAS.ir(d); pinta(d > 0 ? 0 : 999); } return function(){ if(v) v(); pinta(j); }; }}); }
  pinta(0);
  dispatchEvent(new Event("resize"));
  function els(s, r){ return [].slice.call((r || document).querySelectorAll(s)); }
})();
