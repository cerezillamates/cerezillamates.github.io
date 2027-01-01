/* Pasar de ficha como se pasa una hoja de la carpeta: la hoja gira por las anillas y sigue al dedo.
   Se pasa arrastrando (dedo o ratón), con dos dedos en el panel táctil, con las flechas o pulsando la esquina.
   pasaHoja({hoja, papel, hay, ir, libre, fuera}):
     hoja   el elemento con las anillas · papel  el que lleva lo escrito (se copia para la hoja que se mueve)
     hay(d) ¿hay ficha a ese lado? (d = 1 o −1) · ir(d) la pinta y devuelve la función que lo deshace
     fuera(d) dirección del apartado de al lado, o "" · libre() falso mientras se escribe en la pizarra
     hecho() se llama cuando la hoja ha quedado pasada (no si se suelta y vuelve a su sitio) */
window.pasaHoja = function(o){
  var hoja = o.hoja, W = 1, g = null, quieto = window.matchMedia("(prefers-reduced-motion:reduce)");
  var esq = document.createElement("button"); esq.type = "button"; esq.className = "m-esquina"; esq.setAttribute("aria-label", "Pasar la hoja"); hoja.appendChild(esq);
  function puede(d){ return o.hay(d) ? 1 : o.fuera(d) ? 2 : 0; }
  function copia(){ /* una foto de lo que se ve: sin identificadores repetidos y con los dibujos de los lienzos */
    var p = o.papel(), c = p.cloneNode(true), A = p.querySelectorAll("canvas"), C = c.querySelectorAll("canvas"), i;
    for(i = 0; i < A.length; i++){ try { C[i].width = A[i].width; C[i].height = A[i].height; C[i].getContext("2d").drawImage(A[i], 0, 0); } catch(e){} }
    [].forEach.call(c.querySelectorAll(".oculta-pant"), function(x){ x.remove(); });
    [].forEach.call(c.querySelectorAll("[id]"), function(x){ if(!x.closest("svg") && x.id !== "teoria" && x.id !== "selectividad") x.removeAttribute("id"); });
    var h = document.createElement("div"); h.className = "m-suelta"; h.setAttribute("aria-hidden", "true"); h.appendChild(c); h.appendChild(document.createElement("i")); hoja.appendChild(h); var F = c.matches("[data-y]") ? c : c.querySelector("[data-y]"); if(F) F.scrollTop = +F.dataset.y; return h; }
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
    function fin(){ if(pasa && k.q === 2){ location.href = o.fuera(k.d); return; } if(!pasa && k.deshaz) k.deshaz(); limpia(); if(pasa && o.hecho) o.hecho(); }
    requestAnimationFrame(function paso(t){ if(!t0) t0 = t; var x = Math.min(1, (t - t0) / T), e = 1 - Math.pow(1 - x, 2.4); k.a = desde + (hasta - desde) * e; pon(); if(x < 1) requestAnimationFrame(paso); else fin(); }); }
  function pasa(d){ if(g || !o.libre()) return false; var q = puede(d); if(!q) return false;
    if(quieto.matches){ if(q === 2) location.href = o.fuera(d); else { o.ir(d); if(o.hecho) o.hecho(); } return true; }
    empieza(d); acaba(true); return true; }
  function mueve(dx){ g.a = g.d > 0 ? -dx / W : 1 - dx / W; pon(); }
  /* lo que no se puede arrastrar: laboratorios, controles y lo que se desplaza de lado */
  function vale(e, tipo){ if(!o.libre() || document.querySelector("dialog[open]")) return false; if(e.closest(".lab,.tc-lab,canvas,input,select,textarea,button,video,iframe,[contenteditable]")) return false;
    for(var x = e; x && x !== hoja; x = x.parentElement) if(x.scrollWidth > x.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(x).overflowX) && x.clientWidth && x !== o.papel()) return false;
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
   Lo escrito va seguido y cada hoja enseña un trozo de alto fijo; lo que quedaría cortado entre dos hojas se empuja entero
   a la siguiente con un hueco (.m-salto). Solo se parte por dentro lo que ya es más alto que una hoja.
   Devuelve {n: cuántas hojas, i: la que se ve, pon(i)}. */
window.reparteHojas = function(f){
  var H = f.clientHeight, W = f.clientWidth, R = {n: 1, i: 0}, saltos = [];
  R.pon = function(i){ R.i = Math.max(0, Math.min(R.n - 1, i)); f.scrollTop = f.dataset.y = R.i * H; return R; };
  if(!W || !H) return R;
  function todos(q, c){ [].forEach.call(f.querySelectorAll(q), c); }
  todos(".m-salto", function(x){ x.remove(); }); todos(".m-renglones", function(x){ while(x.firstChild) x.parentNode.insertBefore(x.firstChild, x); x.remove(); }); todos(".m-parte,.m-todoancho", function(x){ x.classList.remove("m-parte", "m-todoancho"); });
  f.style.setProperty("--alto-hoja", H + "px"); f.scrollTop = 0;
  /* si la hoja está girando para enseñar el reverso, se mide como quedará al acabar el giro */
  var giro = f.closest(".gira"), giros = giro && giro.getAnimations ? giro.getAnimations().map(function(x){ var t = x.currentTime; x.currentTime = x.effect.getComputedTiming().endTime; return [x, t]; }) : [];
  /* una tabla o una fórmula algo más ancha que la hoja se escribe un poco más pequeña, para verla entera */
  var tope = f.getBoundingClientRect().left + W - 2;
  todos(".katex-display,table,.tpau-enu-b .katex,.ejemplo .katex,.tc-solo .katex", function(x){ if(x.dataset.k){ x.style.fontSize = ""; delete x.dataset.k; } });
  todos(".katex-display,table,.tpau-enu-b .katex,.ejemplo .katex,.tc-solo .katex", function(x){ if(x.closest(".katex-display,table") !== (x.matches(".katex") ? null : x) || x.closest(".lab,.tc-lab") || x.closest(".tpau") && !x.closest(".tpau-enu")) return; var b = x.getBoundingClientRect(), t = x.tagName === "TABLE", w = Math.max(b.width, x.scrollWidth), h = Math.min(tope, x.parentNode.getBoundingClientRect().right + 1) - b.left, j;
    if(!b.width || w <= h + 3) return; var s = parseFloat(getComputedStyle(x).fontSize); x.dataset.k = 1;
    for(j = 0; j < 4 && w > h + 1; j++){ s *= Math.max(.7, h / w * .99); x.style.fontSize = s + "px"; w = Math.max(t || !x.scrollWidth ? x.getBoundingClientRect().width : 0, x.scrollWidth); } });
  /* una fórmula de línea que se parte pasa entera al renglón siguiente; si allí falta poco, o si delante solo tiene «a)», se escribe algo más pequeña */
  function letra(x){ return parseFloat(getComputedStyle(x).fontSize); }
  todos(".m-junta", function(x){ x.classList.remove("m-junta"); }); todos("[data-j]", function(x){ x.style.fontSize = ""; delete x.dataset.j; });
  function junta(q){ var J = []; todos(q, function(k){ var r = [].map.call(k.querySelectorAll(".katex-html>.base"), function(x){ return x.getBoundingClientRect(); }), p = k.parentNode, n = k.closest(".tc-nw,.m-nw"), f, c, d, o, w = 0, z = 0, e = 1;
      if(!r.length || !r[0].width || k.closest(".katex-display") || k.matches(".tc-solo .katex")) return; f = letra(k.matches(".katex") ? k : k.querySelector(".katex"));
      if(n && n !== k && n.lastChild.nodeType === 3) z = n.lastChild.data.length * f * .3;   /* el signo que lleva detrás */
      while(/^inline/.test(getComputedStyle(p).display)) p = p.parentNode; c = getComputedStyle(p); o = p.getBoundingClientRect().left + parseFloat(c.paddingLeft); d = p.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight) - 4;
      if(!r.some(function(x, i){ return i && x.left < r[i - 1].right - 2; }) && r[r.length - 1].right + z <= tope + 3) return;
      r.forEach(function(x){ w += x.width; }); o = r[0].left - o; d -= z;
      if(o > 4 && o < 50 && c.textAlign !== "center") e = Math.min(1, (d - o) / w); else if(w > d) e = d / w;
      if(e === 1 || e >= Math.max(.7, 18 / f)) J.push([n || k, p, k, e]); });
    J.forEach(function(x){ x[0].classList.add("m-junta"); if(x[3] < 1){ x[2].dataset.j = 1; x[2].style.fontSize = letra(x[2]) * x[3] + "px"; } });
    J.forEach(function(x){ if(x[0].getBoundingClientRect().right > x[1].getBoundingClientRect().right + 1){ x[0].classList.remove("m-junta"); x[2].style.fontSize = ""; delete x[2].dataset.j; } }); }
  junta(".tc-solo,.katex"); junta(".tc-solo:not(.m-junta)>span");
  var y0 = f.getBoundingClientRect().top;
  function caja(x){ var r = x.getBoundingClientRect(); return {a: r.top - y0, b: r.bottom - y0, h: r.height}; }
  var ENTERO = "p,li,.m-renglones,.bt-op,h3,h4,h5,figure,svg,canvas,table,summary,.formula,.tc-formula,.recuadro,.dos-col,.cmapa,.ramas,.rama,.cm-fila,.cm-n,.cm-op,.tc-cuerpo,.tc-cuatro,.tc-tabla,.tc-ojo,.con-figura,.lab,.tc-lab,.katex-display,.tc-reg,.tc-seguidas,details.plegado[open]", TITULO = ".tc-par>div>b:first-child,h3,h4,h5,.tit,.tpau-enus-t,.tpau-enu-cab,.cm-raiz,.drot,.tpau-mas-t,.tpau-mas-ay";
  var SUYO = "p,li,h3,h4,h5,figure,svg,canvas,summary,.formula,.tc-formula,.katex-display,.tryit,.lab,.tc-lab,.pl-lab,.tc-reg,.tc-tabla,.bt-op,.cm-n,.cm-op,.rama,.m-renglones,article,details,.cm-junta";
  function nada(x){ return x.tagName === "STYLE" || /^(SPAN|A)$/.test(x.tagName) && !x.textContent.trim(); }   /* anclas vacías entre el rótulo y lo suyo */
  function salta(x, a){ /* x pasa a la hoja siguiente, con el rótulo que lleve justo encima, si caben juntos */
    var b0 = caja(x).b, h0 = b0 - a; for(;;){ var p = x.previousElementSibling, q = x.parentNode; while(p && nada(p)) p = p.previousElementSibling;
      if(p){ if(!(p.matches(TITULO + ",.cm-fl") || x.matches(".cm-fin") && p.matches(".cm-ramas") && b0 - caja(p).a < H * .5 || p.tagName === "P" && /:\s*$/.test(p.textContent)) || Math.floor((caja(p).a + 1) / H) !== Math.floor((a + 1) / H) || caja(p).a % H <= 2 || h0 <= H && b0 - caja(p).a > H) break; x = p; a = caja(p).a; }
      else { if(q === f || !q.parentNode || caja(q).a % H <= 2 || a - caja(q).a > H * .12 || Math.floor((caja(q).a + 1) / H) !== Math.floor((a + 1) / H) || /grid|flex/.test(getComputedStyle(q.parentNode).display) || x.closest("table") || q.closest("svg")) break; x = q; a = caja(q).a; } }
    var fin = (Math.floor((a + 1) / H) + 1) * H, e = document.createElement(x.tagName === "LI" ? "li" : x.tagName === "TR" ? "tr" : "div"); e.className = "m-salto"; e.setAttribute("aria-hidden", "true"); e.style.height = Math.max(0, fin - a) + "px";
    x.parentNode.insertBefore(e, x); var d = fin - caja(x).a; if(Math.abs(d) > .5) e.style.height = Math.max(.5, parseFloat(e.style.height) + d) + "px"; }
  /* enunciados en dos columnas: pasa a la otra hoja la fila entera; el que solo cabe a lo ancho ocupa las dos */
  function filas(o){ var L = [].slice.call(o.children), i, k, c, d, a, b;
    L.forEach(function(x){ if(x.offsetHeight > H * .8 && o.children.length > 1) x.classList.add("m-todoancho"); });
    for(i = 0; i < L.length; i = k){ c = caja(L[i]); a = c.a; b = c.b; for(k = i + 1; k < L.length && Math.abs((d = caja(L[k])).a - a) < 4; k++) b = Math.max(b, d.b);
      if(Math.floor((a + 1) / H) !== Math.floor((b - 1.5) / H)){ if(b - a <= H && !(innerWidth < 821 && k === i + 1 && o.matches(".cuatro-cols"))) salta(L[i], a); else for(; i < k; i++) mira(L[i], 3); } } }
  /* el texto suelto entre fórmulas o listas se mete en su caja, para que pase entero a la otra hoja y no se corte un renglón */
  function renglones(x){ var L = [].slice.call(x.childNodes), t = [], N = []; function cierra(){ if(t.some(function(n){ return n.textContent.trim(); })){ var d = document.createElement("div"); d.className = "m-renglones"; x.insertBefore(d, t[0]); t.forEach(function(n){ d.appendChild(n); }); N.push(d); } t = []; }
    L.forEach(function(n){ if(n.nodeType === 3 || n.nodeType === 1 && /^(SPAN|B|I|A|EM|STRONG|SMALL|BR|SUB|SUP)$/.test(n.tagName) && !n.matches(TITULO + ",.katex-display,.oculto")) t.push(n); else if(n.nodeType === 1) cierra(); }); if(t.length && t.length < L.length) cierra(); return N; }
  function mira(x, hondo){ if(x.nodeType !== 1 || x.classList.contains("m-salto")) return; var c = caja(x); if(!c.h && !x.children.length) return;
    if(x.matches("article") && !x.closest(".tc-cuatro") && c.a % H > 2){ salta(x, c.a); c = caja(x); }
    /* un rótulo no se queda solo al final de la hoja */
    var y = x.matches(TITULO) && x.nextElementSibling; while(y && nada(y)) y = y.nextElementSibling; if(y && !y.classList.contains("m-salto") && c.a % H > 2 && Math.floor((caja(y).a + 1) / H) > Math.floor((c.a + 1) / H)){ salta(x, c.a); return; }
    if(Math.floor((c.a + 1) / H) === Math.floor((c.b - 1.5) / H)) return;
    var pos = getComputedStyle(x), junto = /grid|flex/.test(pos.display); if(pos.position === "absolute" || pos.position === "fixed" || pos.display === "none") return;
    if(x.matches(".tpau-enus,.cuatro-cols,.tpau-cartas") && junto){ filas(x); return; }
    /* una rejilla alta de casos se corta por filas, no salta entera */
    if(x.matches(".cmapa") && x.children.length === 1 && x.firstElementChild.matches(".cm-dec") && c.h > H * .6){ filas(x.firstElementChild); return; }
    var cabe = c.h <= H, H1 = [].filter.call(x.children, function(y){ return !/^(SPAN|B|I|A|EM|STRONG|SMALL|BR|SUB|SUP)$/.test(y.tagName); });
    /* en el móvil las dos columnas van una debajo de otra: solo pasa de hoja la que no cabe */
    if(cabe && innerWidth < 821 && x.matches(".dos-col,.mz-dos") && H1.length > 1 && H1.every(function(y, i){ return !i || caja(y).a >= caja(H1[i - 1]).b - 1; })){ x.classList.add("m-parte"); H1.forEach(function(y){ mira(y, hondo + 1); }); return; }
    /* y un esquema o un recuadro alto sigue en la hoja siguiente si saltando entero dejaba media hoja en blanco */
    if(cabe && innerWidth < 821 && c.h > H * .3 && c.a % H < H * .65 && !x.matches(SUYO)){
      if(x.matches("table.apila")){ [].forEach.call(x.rows, function(r){ var q = caja(r); if(Math.floor((q.a + 1) / H) !== Math.floor((q.b - 1.5) / H)) salta(r, q.a); }); return; }
      if(!x.matches("table") && H1.length && (junto ? H1 : H1 = H1.concat(renglones(x)).sort(function(y, z){ return y.compareDocumentPosition(z) & 4 ? -1 : 1; })).filter(function(y){ return y.offsetHeight; }).every(function(y, i, L){ return !i || caja(y).a >= caja(L[i - 1]).b - 1; })){ H1.forEach(function(y){ mira(y, hondo + 1); }); return; } }
    if(cabe && (x.matches(ENTERO) || junto || !H1.length)){ salta(x, c.a); return; }
    if(x.tagName === "TABLE"){ [].forEach.call(x.rows, function(r){ var q = caja(r); if(q.h <= H && Math.floor((q.a + 1) / H) !== Math.floor((q.b - 1.5) / H)) salta(r, q.a); }); return; }
    if(x.closest("svg,.katex,table") || !H1.length || hondo > 12) return;
    if(!junto) H1 = H1.concat(renglones(x)).sort(function(y, z){ return y.compareDocumentPosition(z) & 4 ? -1 : 1; });
    if(!cabe){ if(c.a % H > H * .55){ salta(x, c.a); } if(junto) x.classList.add("m-parte"); }
    H1.forEach(function(y){ mira(y, hondo + 1); }); }
  [].forEach.call(f.children, function(x){ mira(x, 0); });
  /* una fórmula o una tabla más ancha que la hoja se desplaza ella sola con el dedo */
  todos(".katex-display,.formula,.tabla-ancha,table,pre", function(x){ x.classList.toggle("m-ancha", x.scrollWidth > x.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(x).overflowX)); });
  var u = 0; [].forEach.call(f.children, function(x){ u = Math.max(u, caja(x).b); });
  R.n = Math.max(1, Math.ceil((u - 6) / H));
  R.fin = (u - (R.n - 1) * H) / H;   /* cuánto ocupa la última hoja */
  var fin = document.createElement("div"); fin.className = "m-salto"; fin.style.height = Math.max(0, R.n * H - u) + "px"; f.appendChild(fin);
  giros.forEach(function(x){ x[0].currentTime = x[1] || 0; });
  return R;
};

/* una ficha corta se escribe con la letra más grande que quepa en su hoja */
window.creceHoja = function(f){
  f.style.removeProperty("--letra"); var R = reparteHojas(f), k, L = [1.5, 1.4, 1.3, 1.2, 1.1], c0;
  if(!f.clientHeight) return R;
  /* si a la última hoja solo pasan un par de renglones, la letra baja un poco para no gastar otra hoja */
  if(R.n > 1){ if(innerWidth < 821 || R.fin > .3) return R; var n = R.n;
    for(k = 0; k < 3; k++){ f.style.setProperty("--letra", [.96, .92, .88][k]); R = reparteHojas(f); if(R.n < n) return R; }
    f.style.removeProperty("--letra"); return reparteHojas(f); }
  /* en el móvil la letra solo crece si no parte más operaciones que antes */
  function partidas(){ return [].filter.call(f.querySelectorAll(".katex-html"), function(x){ var b = x.querySelectorAll(":scope>.base"), n = b.length; if(n < 2) return false; var p = b[0].getBoundingClientRect(), u = b[n - 1].getBoundingClientRect(); return u.left < p.left + 2 || u.top > p.bottom - 2; }).length + f.querySelectorAll("[data-j]").length; }
  c0 = partidas();
  function cabe(){ var b = f.getBoundingClientRect().right + 2; return [].every.call(f.querySelectorAll(".katex-html,table,p,li,svg"), function(x){ return x.getBoundingClientRect().right <= b || x.closest(".m-ancha"); }); }
  for(k = 0; k < L.length; k++){ f.style.setProperty("--letra", L[k]); R = reparteHojas(f); if(R.n === 1 && cabe() && partidas() <= c0) return R; }
  f.style.removeProperty("--letra"); return reparteHojas(f);
};

/* el filo de la ficha y los separadores: color de cada tema, el mismo que en la carpeta del curso */
window.COLOR_TEMA = function(curso, n){ return ({"1eso": ["#b3261e", "#1f6f3a", "#8a6100", "#7b2d8b", "#5b35a5", "#44506b", "#0f6b4f", "#a8480f", "#1d3fbf", "#0b6a80", "#a3275c"], "2eso": ["#b3261e", "#1f6f3a", "#8a6100", "#5b35a5", "#44506b", "#0f6b4f", "#1d3fbf", "#a8480f", "#7b2d8b", "#7a5200", "#0b6a80", "#a3275c", "#0f5c6e"], "3eso": ["#8a6100", "#5b35a5", "#44506b", "#0f6b4f", "#1d3fbf", "#a8480f", "#7b2d8b", "#1f6f3a", "#7a5200", "#0f5c6e", "#0b6a80", "#a3275c", "#b3261e"], "4eso": ["#8a6100", "#5b35a5", "#0f6b4f", "#1d3fbf", "#a8480f", "#7b2d8b", "#b3261e", "#0b6a80", "#a3275c", "#44506b"], "4eso-a": ["#8a6100", "#5b35a5", "#44506b", "#0f6b4f", "#1d3fbf", "#a8480f", "#b3261e", "#0b6a80", "#a3275c", "#7b2d8b"], "1bach-ccss": ["#8a6100", "#44506b", "#8c3a1e", "#1d3fbf", "#a8480f", "#0b6a80", "#5b35a5", "#7b2d8b", "#a3275c", "#0f6b4f", "#b3261e", "#8c3a1e"], "1bach-ciencias": ["#8a6100", "#8c3a1e", "#1d3fbf", "#a8480f", "#44506b", "#b3261e", "#1f6f3a", "#0b6a80", "#5b35a5", "#7b2d8b", "#a3275c", "#0f6b4f"], "2bach-ccss": ["#0f6b4f", "#a8480f", "#1d3fbf", "#5b35a5", "#a3275c", "#0b6a80", "#8a6100"]}[curso] || [])[n - 1] || "#1d3fbf"; };
/* el nombre de cada separador va en su etiqueta; al cambiar de ficha se enseña un momento */
window.etiquetaSeparadores = function(nav){ [].forEach.call(nav.querySelectorAll("a"), function(a){ if(a.querySelector(":scope>span")) return; var s = document.createElement("span"); while(a.firstChild) s.appendChild(a.firstChild); a.appendChild(s); }); };
/* en el móvil los separadores van arriba, en fila: que se vea el de la hoja abierta */
window.asomaSeparador = function(){ var a = document.querySelector(".m-seps .actual"), n = a && a.parentNode; if(n && n.scrollWidth > n.clientWidth) n.scrollLeft = a.offsetLeft - n.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; };
/* las gráficas y los laboratorios se dibujan un poco después: al cambiar de tamaño se vuelve a repartir */
window.vigilaHojas = function(f, otra){ var m = new Map(), t = 0;
  /* cada letra llega cuando se usa por primera vez: al llegar, las líneas cambian de alto */
  if(document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", function(){ clearTimeout(t); t = setTimeout(function(){ if(f()) otra(); }, 30); });
  if(!window.ResizeObserver) return function(){};
  var o = new ResizeObserver(function(L){ var c = false; L.forEach(function(e){ var h = Math.round(e.contentRect.height), a = m.get(e.target); if(a !== undefined && Math.abs(a - h) > 2) c = true; m.set(e.target, h); }); if(c){ clearTimeout(t); t = setTimeout(otra, 30); } });
  return function(){ [f()].concat([].slice.call(f().querySelectorAll("svg.graf,.tryit,svg.tc-graf,img,canvas,.lab,.tc-lab,.tpau"))).forEach(function(x){ if(!m.has(x)){ m.set(x, Math.round(x.getBoundingClientRect().height)); o.observe(x); } }); }; };
