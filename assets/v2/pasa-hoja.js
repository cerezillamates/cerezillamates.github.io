/* Pasar de ficha como se pasa una hoja de la carpeta: la hoja gira por las anillas y sigue al dedo.
   Se pasa arrastrando (dedo o ratón), con dos dedos en el panel táctil, con las flechas o pulsando la esquina.
   pasaHoja({hoja, papel, hay, ir, libre, fuera}):
     hoja   el elemento con las anillas · papel  el que lleva lo escrito (se copia para la hoja que se mueve)
     hay(d) ¿hay ficha a ese lado? (d = 1 o −1) · ir(d) la pinta y devuelve la función que lo deshace
     fuera(d) dirección del apartado de al lado, o "" · libre() falso mientras se escribe en la pizarra */
window.pasaHoja = function(o){
  var hoja = o.hoja, W = 1, g = null, quieto = window.matchMedia("(prefers-reduced-motion:reduce)");
  var esq = document.createElement("button"); esq.type = "button"; esq.className = "m-esquina"; esq.setAttribute("aria-label", "Pasar la hoja"); hoja.appendChild(esq);
  function puede(d){ return o.hay(d) ? 1 : o.fuera(d) ? 2 : 0; }
  function copia(){ /* una foto de lo que se ve: sin identificadores repetidos y con los dibujos de los lienzos */
    var p = o.papel(), c = p.cloneNode(true), A = p.querySelectorAll("canvas"), C = c.querySelectorAll("canvas"), i;
    for(i = 0; i < A.length; i++){ try { C[i].width = A[i].width; C[i].height = A[i].height; C[i].getContext("2d").drawImage(A[i], 0, 0); } catch(e){} }
    [].forEach.call(c.querySelectorAll(".oculta-pant"), function(x){ x.remove(); });
    [].forEach.call(c.querySelectorAll("[id]"), function(x){ if(!x.closest("svg") && x.id !== "teoria" && x.id !== "selectividad") x.removeAttribute("id"); });
    var h = document.createElement("div"); h.className = "m-suelta"; h.setAttribute("aria-hidden", "true"); h.appendChild(c); h.appendChild(document.createElement("i")); hoja.appendChild(h); var F = c.matches("[data-x]") ? c : c.querySelector("[data-x]"); if(F) F.scrollLeft = +F.dataset.x; return h; }
  function pon(){ /* a = cuánto se ha pasado la hoja: 0 plana, 1 de canto */
    var a = Math.max(0, Math.min(1, g.a)), gr = Math.acos(1 - a) * 180 / Math.PI;
    g.el.style.transform = "rotateY(" + (-gr).toFixed(2) + "deg)"; g.el.lastChild.style.opacity = (a * .5).toFixed(3); }
  function empieza(d){
    var q = puede(d); if(!q) return false;
    W = hoja.clientWidth; g = {d: d, q: q, a: d > 0 ? 0 : 1};
    if(d > 0){ g.el = copia(); if(q === 1) g.deshaz = o.ir(1); else hoja.classList.add("m-vacia"); }
    else if(q === 1){ var bajo = copia(); bajo.classList.add("m-debajo"); g.deshaz = o.ir(-1); g.el = copia(); hoja.classList.add("m-tapada"); g.bajo = bajo; }
    else { g.el = copia(); g.el.firstChild.style.visibility = "hidden"; }
    pon(); return true; }
  function limpia(){ [].forEach.call(hoja.querySelectorAll(".m-suelta"), function(x){ x.remove(); }); hoja.classList.remove("m-tapada", "m-vacia"); g = null; }
  function acaba(pasa){ if(!g || g.fin) return; g.fin = true;
    var k = g, desde = k.a, hasta = (k.d > 0) === pasa ? 1 : 0, t0 = 0, T = Math.max(140, 380 * Math.abs(hasta - desde));
    function fin(){ if(pasa && k.q === 2){ location.href = o.fuera(k.d); return; } if(!pasa && k.deshaz) k.deshaz(); limpia(); }
    requestAnimationFrame(function paso(t){ if(!t0) t0 = t; var x = Math.min(1, (t - t0) / T), e = 1 - Math.pow(1 - x, 2.4); k.a = desde + (hasta - desde) * e; pon(); if(x < 1) requestAnimationFrame(paso); else fin(); }); }
  function pasa(d){ if(g || !o.libre()) return false; var q = puede(d); if(!q) return false;
    if(quieto.matches){ if(q === 2) location.href = o.fuera(d); else o.ir(d); return true; }
    empieza(d); acaba(true); return true; }
  function mueve(dx){ g.a = g.d > 0 ? -dx / W : 1 - dx / W; pon(); }
  /* lo que no se puede arrastrar: laboratorios, controles y lo que se desplaza de lado */
  function vale(e, tipo){ if(!o.libre() || document.querySelector("dialog[open]")) return false; if(e.closest(".lab,.tc-lab,canvas,input,select,textarea,button,video,iframe,[contenteditable]")) return false;
    for(var x = e; x && x !== hoja; x = x.parentElement) if(!x.dataset.x && x.scrollWidth > x.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(x).overflowX) && x.clientWidth && x !== o.papel()) return false;
    return tipo !== "pen"; }
  var ini = null, frena = false;
  hoja.addEventListener("pointerdown", function(ev){ if(g || ev.button > 0 || !ev.isPrimary || !vale(ev.target, ev.pointerType)) return; ini = {x: ev.clientX, y: ev.clientY, id: ev.pointerId, t: ev.timeStamp}; });
  window.addEventListener("pointermove", function(ev){ if(!ini || ev.pointerId !== ini.id) return; var dx = ev.clientX - ini.x, dy = ev.clientY - ini.y;
    if(!g){ if(Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)){ ini = null; return; } if(Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      if(quieto.matches){ var d0 = dx < 0 ? 1 : -1; if(Math.abs(dx) > 60){ ini = null; pasa(d0); } return; }
      if(!empieza(dx < 0 ? 1 : -1)){ ini = null; return; } document.documentElement.classList.add("m-arrastra"); var s = window.getSelection(); if(s) s.removeAllRanges(); }
    ini.v = (ev.clientX - (ini.ux || ini.x)) / Math.max(1, ev.timeStamp - (ini.ut || ini.t)); ini.ux = ev.clientX; ini.ut = ev.timeStamp; mueve(dx); });
  function suelta(ev){ if(!ini || ev.pointerId !== ini.id) return; var i = ini; ini = null; document.documentElement.classList.remove("m-arrastra"); if(!g) return;
    var h = g.d > 0 ? g.a : 1 - g.a, v = -(i.v || 0) * g.d; frena = true; setTimeout(function(){ frena = false; }, 60); acaba(ev.type !== "pointercancel" && (h > .28 || v > .45 && h > .04)); }
  window.addEventListener("pointerup", suelta); window.addEventListener("pointercancel", suelta);
  hoja.addEventListener("click", function(ev){ if(frena){ ev.preventDefault(); ev.stopPropagation(); } }, true);
  hoja.addEventListener("dragstart", function(ev){ ev.preventDefault(); });
  /* panel táctil: dos dedos de lado */
  var rx = 0, rt = 0, espera = false;
  hoja.addEventListener("wheel", function(ev){ if(ev.ctrlKey || Math.abs(ev.deltaX) <= Math.abs(ev.deltaY) || !vale(ev.target, "")) return; ev.preventDefault();
    clearTimeout(rt); rt = setTimeout(function(){ if(g && !espera) acaba((g.d > 0 ? g.a : 1 - g.a) > .22); rx = 0; espera = false; }, 220);
    if(espera) return; rx -= ev.deltaX; if(!g){ if(Math.abs(rx) < 8) return; if(quieto.matches){ espera = true; pasa(rx < 0 ? 1 : -1); return; } if(!empieza(rx < 0 ? 1 : -1)){ espera = true; return; } }
    if(g.fin) return; mueve(rx * 1.4); if((g.d > 0 ? g.a : 1 - g.a) > .6){ espera = true; acaba(true); } }, {passive: false});
  document.addEventListener("keydown", function(ev){ if(ev.defaultPrevented || ev.altKey || ev.ctrlKey || ev.metaKey || document.querySelector("dialog[open]") || (ev.target.closest && ev.target.closest("input,textarea,select,[contenteditable],.lab"))) return;
    var d = ev.key === "ArrowRight" || ev.key === "PageDown" ? 1 : ev.key === "ArrowLeft" || ev.key === "PageUp" ? -1 : 0; if(d && o.libre() && pasa(d)) ev.preventDefault(); });
  esq.addEventListener("click", function(){ pasa(1); });
  function esquina(){ esq.hidden = !puede(1); } esquina();
  return {pasa: pasa, esquina: esquina};
};

/* Reparte lo escrito en hojas del tamaño de la pantalla: nunca se baja, lo que no cabe sigue en la hoja siguiente.
   Se hace con columnas: cada columna es una hoja. No se parte una fórmula, un dibujo ni un enunciado, salvo que solo él
   ya sea más alto que la hoja. Devuelve {n: cuántas hojas, i: la que se ve, pon(i)}. */
window.reparteHojas = function(f){
  var HUECO = 60, W = f.clientWidth, H = f.clientHeight, R = {n: 1, i: 0};
  R.pon = function(i){ R.i = Math.max(0, Math.min(R.n - 1, i)); f.scrollLeft = f.dataset.x = R.i * (W + HUECO); return R; };
  if(!W || !H) return R;
  f.style.columnWidth = W + "px"; f.style.columnGap = HUECO + "px"; f.style.setProperty("--alto-hoja", H + "px");
  [].forEach.call(f.querySelectorAll(".m-parte"), function(x){ x.classList.remove("m-parte"); });
  /* lo que es más alto que una hoja sí se puede partir: por dentro, otra vez por piezas enteras */
  for(var k = 0; k < 5; k++){ var hubo = false;
    [].forEach.call(f.querySelectorAll(".m-entera, .recuadro, .dos-col, .cmapa, .ramas, .con-figura, li, article, .tc-cuerpo, .tc-cuatro, .tc-tabla, table, .tc-izq, .tc-der, .pau-b, ul, ol"), function(x){
      if(!x.classList.contains("m-parte") && x.offsetHeight > H && !x.closest("svg")){ x.classList.add("m-parte"); hubo = true; } });
    if(!hubo) break; }
  /* una fórmula o una tabla más ancha que la hoja se desplaza ella sola con el dedo */
  [].forEach.call(f.querySelectorAll(".katex-display,.formula,.tabla-ancha,table,pre"), function(x){ x.classList.toggle("m-ancha", x.scrollWidth > x.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(x).overflowX)); });
  R.n = Math.max(1, Math.round((f.scrollWidth + HUECO) / (W + HUECO)));
  return R;
};

/* en el móvil los separadores van arriba, en fila: que se vea el de la hoja abierta */
window.asomaSeparador = function(){ var a = document.querySelector(".m-seps .actual"), n = a && a.parentNode; if(n && n.scrollWidth > n.clientWidth) n.scrollLeft = a.offsetLeft - n.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; };
