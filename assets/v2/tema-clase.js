/* Tema de ESO para dar la clase sobre él.
   Cada apartado es una serie seguida: cada ficha y, detrás, sus ejercicios; después, los ejercicios de clase.
   Al pinchar un ejercicio se abre en la pizarra (pizarra-clase.js), con los pasos de uno en uno.
   apartado.detras dice qué ejercicios van detrás de cada ficha: [[1,3],[2],[4]].
   Los datos de cada curso están en <curso>/<tema>/datos.js (window.TEMA). Las gráficas se describen con números y
   llevan siempre la escala escrita en los dos ejes.
   Sin ?. ni ?? para que funcione en el navegador antiguo de las pizarras digitales. */
(function(){
"use strict";
var COL = {azul:"#1c3dc2", rojo:"#c81e25", verde:"#0f7a46", tinta:"#1b2130", ambar:"#a35d00", gris:"#7a8496"};
function el(s, r){ return (r || document).querySelector(s); }
function els(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function num(v){ v = Math.round(v * 1000) / 1000; return String(v).replace(".", ",").replace("-", "−"); }
function esc(t){ return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

/* ---------- fórmulas: $…$ en la línea, $$…$$ en su propia línea ---------- */
function mate(t, bloque){
  t = t.replace(/(\d),(\d)/g, "$1{,}$2").replace(/(\d),(?=\\overline)/g, "$1{,}");
  try { return katex.renderToString(t, {displayMode: !!bloque, throwOnError: true, strict: false}); }
  catch(e){ (window.ERRORES = window.ERRORES || []).push(t + " → " + e.message); return "<code>" + esc(t) + "</code>"; }
}
/* fórmulas seguidas, separadas con \\qquad: en pantallas estrechas pasan a la línea siguiente */
function trozos(t){ var r = [""], h = 0, x = /\\qquad|\\begin|\\end|\\left|\\right(?![a-z])|\\[a-zA-Z]+|\\.|[{}]|[^\\{}]+/g, m;
  while((m = x.exec(t))){ var q = m[0]; if(q === "\\qquad" && !h){ r.push(""); continue; } if(q === "{" || q === "\\begin" || q === "\\left") h++; if(q === "}" || q === "\\end" || q === "\\right") h--; r[r.length - 1] += q; }
  return r.filter(function(q){ return q.trim(); }); }
/* una fórmula, cortada delante de los signos que están fuera de paréntesis, fracciones y raíces; con par, entre dos paréntesis que se multiplican */
function sumandos(t, par){ var r = [""], h = 0, v = 0, u = "", tras = 0, S = /^(?:[-+=:<>]|\\(?:cdot|leq?|geq?|neq?|approx))$/, x = /\\(?:left|right)\s*(?:\\.|.)|\\[a-zA-Z]+|\\.|[\s\S]/g, m;
  while((m = x.exec(t))){ var q = m[0], cierra = /^\\right/.test(q) || /^[)\]]$/.test(q), abre = /^\\left/.test(q) || /^[(\[]$/.test(q);
    if(cierra || q === "\\end" || q === "}" || q === "|" && v) h--;
    if(!h && u && (par ? abre && tras : S.test(q) && !S.test(u) && !/^[\^_]$/.test(u))) r.push("");
    if(!h) tras = cierra || tras && (q === "^" || q === "}" || u === "^" || /^\s$/.test(q));
    if(abre || q === "\\begin" || q === "{" || q === "|" && !v) h++;
    if(q === "|") v = !v;
    r[r.length - 1] += q; if(!/^(?:\s|\\[;, !])$/.test(q)) u = q; }
  return r; }
/* fórmula dentro del texto. La que va suelta («Simplifica: …») o es larga se escribe por sumandos:
   si no cabe pasa entera al renglón siguiente y, si tampoco cabe allí, se parte delante de un signo (pasa-hoja.js la encoge si falta poco) */
function linea(t, z, antes){ var s = t.replace(/^\\;|\\;$/g, ""), hueco = '<span class="tc-dos"> </span>';
  if(!s.trim() || !(/^\\;/.test(t) || s.replace(/\\[a-zA-Z]+|[{}^_\s]/g, "").length > 14)) return z ? '<span class="tc-nw">' + mate(t) + z + "</span>" : mate(t);
  return (/^\\;/.test(t) ? hueco : "") + '<span class="tc-solo' + (/(?:^|[\s>])[a-h]\)(?:<\/b>)?\s*$/.test(antes) ? " tras" : "") + '">' + sumandos(s).map(function(q, i, A){ return "<span>" + sumandos(q, 1).map(function(c, k, B){ var m = mate((i && !k ? "{}" : "") + c); return z && i === A.length - 1 && k === B.length - 1 ? '<span class="tc-nw">' + m + z + "</span>" : m; }).join("<wbr>") + "</span>"; }).join("<wbr>") + "</span>" + (/\\;$/.test(t) ? hueco : ""); }
function texto(h){
  return h.replace(/(\d) (?=\d{3}(?!\d))(?![^<]*>)/g, "$1\u00a0").replace(/(\d) (?=(%|ºC|€|h|m|km|cm|min|litros|horas|minutos|cuadros|kg|L)(?![a-záéíóú]))(?![^<]*>)/g, "$1\u00a0").replace(/\$\$([\s\S]+?)\$\$/g, function(_, t){ var L = trozos(t).map(function(q){ return '<div class="tc-formula">' + mate("\\displaystyle " + q, true) + "</div>"; }); return L.length > 1 ? '<div class="tc-seguidas">' + L.join("") + "</div>" : L[0]; })
          .replace(/\$([^$]+?)\$([.,;:?!)»]*)/g, function(_, t, z, i, todo){ return linea(t, z, todo.slice(0, i)); });
}
/* ---------- gráficas ----------
   g = {x:[mín,máx,cada], y:[mín,máx,cada], xl, yl, e:[elementos], alto, pie}
   Elementos (el último dato es {c:color, k:paso en que aparece, q:paso en que se quita}):
   ["r",m,n] recta · ["f",función,a,b] curva · ["l",puntos] segmentos · ["s",puntos] curva suave por esos puntos
   ["p",x,y,nombre,{d:"ne",h:hueco}] punto · ["g",x,y] guías del punto a los ejes · ["v",x] y ["h",y] rectas discontinuas
   ["t",x,y,texto] · ["z",x1,x2,texto] franja · ["e",x0,y0,x1,y1] escalón de la pendiente */
function suave(P){
  var n = P.length, d = [], m = [], i;
  for(i = 0; i < n - 1; i++) d.push((P[i+1][1] - P[i][1]) / (P[i+1][0] - P[i][0]));
  m.push(d[0]); for(i = 1; i < n - 1; i++) m.push(d[i-1] * d[i] <= 0 ? 0 : 2 * d[i-1] * d[i] / (d[i-1] + d[i])); m.push(d[n-2]);
  var R = [];
  for(i = 0; i < n - 1; i++){ var h = P[i+1][0] - P[i][0];
    for(var j = 0; j <= 24; j++){ if(j === 24 && i < n - 2) break; var t = j / 24, t2 = t*t, t3 = t2*t;
      R.push([P[i][0] + t*h, (2*t3-3*t2+1)*P[i][1] + (t3-2*t2+t)*h*m[i] + (-2*t3+3*t2)*P[i+1][1] + (t3-t2)*h*m[i+1]]); } }
  return R;
}
var nclip = 0;
function grafica(g, paso){
  if(typeof g === "string") return '<div class="tc-fig tc-hecho">' + (g.slice(0, 4) === "<svg" ? g : texto(g)) + "</div>";      /* dibujo ya hecho (calculos.js) */
  if(Array.isArray(g)) return '<div class="tc-varias n' + g.length + '">' + g.map(function(u){ return grafica(u, paso); }).join("") + "</div>";
  var x0 = g.x[0], x1 = g.x[1], dx = g.x[2], y0 = g.y[0], y1 = g.y[1], dy = g.y[2];
  var W = 760, nx = (x1 - x0) / dx, ny = (y1 - y0) / dy;
  var fs = g.letra || (g.chica ? 30 : 23);
  function largo(a, b, d){ return Math.max(num(a).length, num(b).length, num(a + d).length); }
  var iz = x0 >= 0 ? Math.max(78, fs * .58 * largo(y0, y1, dy) + 24) : 30, de = 46, ar = g.yl ? fs + 40 : fs + 17, ab = y0 >= 0 ? (g.xl ? fs * 2 + 38 : fs + 27) : (g.xl ? fs + 37 : 30);
  var c = (W - iz - de) / nx, cy = g.alto ? g.alto / ny : Math.min(c, 560 / ny);
  if(!g.alto && !g.xl && c > cy){ c = cy; W = iz + de + c * nx; }     /* ejes sin contexto: cuadros cuadrados */
  if(!g.alto && cy * ny < 330) cy = g.xl ? 330 / ny : cy;
  var H = ar + ab + cy * ny;
  function X(x){ return iz + (x - x0) / dx * c; } function Y(y){ return ar + (y1 - y) / dy * cy; }
  var ox = X(Math.max(x0, Math.min(x1, 0))), oy = Y(Math.max(y0, Math.min(y1, 0))), i, v, s = "", id = "tcc" + (++nclip);
  function T(x, y, t, a, cl, col){ return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (a || "middle") + '"' + (cl ? ' class="' + cl + '"' : "") + (col ? ' fill="' + col + '"' : "") + ">" + esc(t) + "</text>"; }
  s += '<svg class="tc-graf" viewBox="0 0 ' + W.toFixed(0) + " " + H.toFixed(0) + '" role="img" aria-label="' + esc(g.alt || ("Gráfica" + (g.yl ? ": " + g.yl + " según " + g.xl : " en los ejes de coordenadas"))) + '" style="font-size:' + fs + 'px">';
  s += '<clipPath id="' + id + '"><rect x="' + (iz - 3) + '" y="' + (ar - 10) + '" width="' + (c * nx + 14) + '" height="' + (cy * ny + 14) + '"/></clipPath>';
  /* franjas, debajo de la cuadrícula */
  (g.e || []).forEach(function(e){ if(e[0] !== "z") return; var o = e[4] || {}; if(!ve(o)) return;
    s += '<g class="' + cl(o) + '"><rect x="' + X(e[1]) + '" y="' + ar + '" width="' + (X(e[2]) - X(e[1])) + '" height="' + cy * ny + '" fill="' + (COL[o.c] || COL.azul) + '" opacity=".11"/>' + T((X(e[1]) + X(e[2])) / 2, ar + 24, e[3] || "", "middle", "tc-b", COL[o.c] || COL.azul) + "</g>"; });
  for(i = 0; i <= nx + 1e-9; i++) s += '<line class="tc-cua" x1="' + (iz + i*c) + '" x2="' + (iz + i*c) + '" y1="' + ar + '" y2="' + (ar + cy*ny) + '"/>';
  for(i = 0; i <= ny + 1e-9; i++) s += '<line class="tc-cua" y1="' + (ar + i*cy) + '" y2="' + (ar + i*cy) + '" x1="' + iz + '" x2="' + (iz + c*nx) + '"/>';
  /* ejes con flecha, marcas y números (de dos en dos si no caben) */
  var sx = fs * .6 * largo(x0, x1, dx) > c * .92 ? 2 : 1, sy = fs > cy * 1.02 ? 2 : 1;
  var fx = iz + c*nx + 24, fy = ar - 22;
  s += '<path class="tc-eje" d="M' + (x0 < 0 ? iz - 8 : iz) + " " + oy + "H" + fx + "M" + ox + " " + (y0 < 0 ? ar + cy*ny + 8 : ar + cy*ny) + "V" + fy + '"/>';
  s += '<path class="tc-punta" d="M' + (fx + 5) + " " + oy + "l-14 -7v14zM" + ox + " " + (fy - 5) + 'l-7 14h14z"/>';
  for(i = 0; i <= nx + 1e-9; i++){ v = x0 + i*dx; if(Math.abs(v) < 1e-9 && y0 < 0) continue;
    s += '<line class="tc-eje" x1="' + X(v) + '" x2="' + X(v) + '" y1="' + (oy - 5) + '" y2="' + (oy + 5) + '"/>';
    if(Math.abs(v) < 1e-9 && x0 >= 0 || Math.round(v / dx) % sx) continue; s += T(X(v), oy + fs + 6, num(v), "middle", "tc-num"); }
  for(i = 0; i <= ny + 1e-9; i++){ v = y0 + i*dy; if(Math.abs(v) < 1e-9) continue;
    s += '<line class="tc-eje" y1="' + Y(v) + '" y2="' + Y(v) + '" x1="' + (ox - 5) + '" x2="' + (ox + 5) + '"/>' + (Math.round(v / dy) % sy ? "" : T(ox - 11, Y(v) + fs * .35, num(v), "end", "tc-num")); }
  s += T(ox - 11, oy + fs + 4, "0", "end", "tc-num");
  if(g.xl) s += T(fx + 14, y0 >= 0 ? H - 14 : H - 10, g.xl, "end", "tc-nom"); else s += T(fx + 8, oy - 12, "X", "end", "tc-nom");
  if(g.yl) s += T(x0 >= 0 ? 6 : ox + 16, fs + 2, g.yl, "start", "tc-nom"); else s += T(ox + 14, fy + 8, "Y", "start", "tc-nom");
  function ve(o){ return (o.k || 0) <= paso && !(o.q && paso >= o.q); }
  function cl(o){ return "tc-el" + (paso && (o.k || 0) === paso ? " ahora" : ""); }
  function via(P, o, cerr){ return '<polyline clip-path="url(#' + id + ')" class="tc-linea" stroke="' + (COL[o.c] || COL.azul) + '"' + (o.dis ? ' stroke-dasharray="10 8"' : "") + ' points="' + P.map(function(p){ return X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join(" ") + '"/>'; }
  var arriba = "";
  (g.e || []).forEach(function(e){
    var o = e[e.length - 1]; if(typeof o !== "object" || Array.isArray(o)) o = {}; if(!ve(o) || e[0] === "z") return;
    var col = COL[o.c] || COL.azul, h = "", P, j, a, b;
    if(e[0] === "r"){ P = [[x0 - dx, e[1]*(x0 - dx) + e[2]], [x1 + dx, e[1]*(x1 + dx) + e[2]]]; if(o.a !== undefined) P[0] = [o.a, e[1]*o.a + e[2]]; if(o.b !== undefined) P[1] = [o.b, e[1]*o.b + e[2]]; h = via(P, o); }
    else if(e[0] === "f"){ P = []; for(j = 0; j <= 160; j++){ a = e[2] + (e[3] - e[2]) * j / 160; P.push([a, e[1](a)]); } h = via(P, o); }
    else if(e[0] === "l") h = via(e[1], o);
    else if(e[0] === "q") h = '<polygon clip-path="url(#' + id + ')" fill="' + col + '" opacity="' + (o.o || .2) + '" points="' + e[1].map(function(p){ return X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join(" ") + '"/>';      /* zona pintada */
    else if(e[0] === "a"){ var ax0 = X(e[1][0]), ay0 = Y(e[1][1]), ax1 = X(e[2][0]), ay1 = Y(e[2][1]), an = Math.atan2(ay1 - ay0, ax1 - ax0); h = '<path class="tc-linea" stroke="' + col + '" d="M' + ax0 + " " + ay0 + "L" + ax1 + " " + ay1 + "M" + (ax1 - 18 * Math.cos(an - .45)) + " " + (ay1 - 18 * Math.sin(an - .45)) + "L" + ax1 + " " + ay1 + "L" + (ax1 - 18 * Math.cos(an + .45)) + " " + (ay1 - 18 * Math.sin(an + .45)) + '"/>'; }      /* vector */
    else if(e[0] === "s") h = via(suave(e[1]), o);
    else if(e[0] === "g"){ h = '<path class="tc-guia" stroke="' + col + '" d="M' + ox + " " + Y(e[2]) + "H" + X(e[1]) + "V" + oy + '"/>'; }
    else if(e[0] === "v") h = '<path class="tc-guia" stroke="' + col + '" d="M' + X(e[1]) + " " + ar + "V" + (ar + cy*ny) + '"/>';
    else if(e[0] === "h") h = '<path class="tc-guia" stroke="' + col + '" d="M' + iz + " " + Y(e[1]) + "H" + (iz + c*nx) + '"/>';
    else if(e[0] === "t") h = T(X(e[1]), Y(e[2]), e[3], o.a || "middle", "tc-b", col);
    else if(e[0] === "e"){ var bx = X(e[3]), by = Y(e[2]), sube = e[4] > e[2], derecha = e[3] > e[1];
      h = '<path class="tc-esc" stroke="' + col + '" d="M' + X(e[1]) + " " + by + "H" + bx + "V" + Y(e[4]) + '"/>' +
        T((X(e[1]) + bx) / 2, by + (sube && e[2] !== 0 ? fs + 4 : -10), (derecha ? "+" : "") + num(e[3] - e[1]), "middle", "tc-b", col) +
        T(bx + 10, (by + Y(e[4])) / 2 + 7, (sube ? "+" : "") + num(e[4] - e[2]), "start", "tc-b", col); }
    else if(e[0] === "p"){ a = X(e[1]); b = Y(e[2]); var d = o.d || "ne", ax = /e/.test(d) ? 15 : /o/.test(d) ? -15 : 0, ay = /n/.test(d) ? -13 : /s/.test(d) ? fs + 8 : 7;
      arriba += '<g class="' + cl(o) + '"><circle cx="' + a + '" cy="' + b + '" r="7.5" fill="' + (o.h ? "#fff" : col) + '" stroke="' + col + '" stroke-width="3"/>' + (e[3] ? T(a + ax, b + ay, e[3], ax > 0 ? "start" : ax < 0 ? "end" : "middle", "tc-b", col) : "") + "</g>"; return; }
    s += '<g class="' + cl(o) + '">' + h + "</g>";
  });
  s += arriba + "</svg>";
  return '<figure class="tc-fig">' + s + (g.pie ? "<figcaption>" + texto(g.pie) + "</figcaption>" : "") + "</figure>";
}
window.TCGRAF = grafica; window.TCTEXTO = texto;
if(window.SOLO_GRAFICAS) return;             /* bateria.html solo usa las gráficas y las fórmulas */

/* ---------- la serie de cada apartado ---------- */
var D = window.TEMA, S = null;               /* S = {a, tipo:"f"|"e", i, paso} */
var CLAVE = "tc-letra", letra = 1;
try { letra = +localStorage.getItem(CLAVE) || 1; } catch(e){}
/* f: ficha · r: su reverso, con los ejercicios · c: ejercicios de clase, de 4 en 4
   sesion.js, si el tema lo tiene: SESION[a] = {e: para empezar, [pregunta, respuesta] · m: ¿dónde está el error?, [enunciado, lo que escribe, qué línea falla, lo correcto, por qué]} */
var SES = window.SESION || [];
function detras(A, i){ return A.detras ? A.detras[i] || [] : i === A.fichas.length - 1 ? A.ejercicios.map(function(_, j){ return j + 1; }) : []; }
function serie(a){ var A = D.apartados[a], K = A.clase || [], s = [], Z = A.fichas.length && SES[a] || {};
  if(Z.e) s.push({a:a, tipo:"i", i:0, d:{t:"Para empezar"}});
  A.fichas.forEach(function(f, i){ s.push({a:a, tipo:"f", i:i, d:f}); if(detras(A, i).length) s.push({a:a, tipo:"r", i:i, d:f}); });
  if(Z.m) s.push({a:a, tipo:"x", i:0, d:{t:"¿Dónde está el error?"}});
  for(var p = 0; p * 4 < K.length; p++) s.push({a:a, tipo:"c", i:p, d:{t:"Ejercicios de clase"}});
  if(A.juegos) s.push({a:a, tipo:"j", i:0, d:{t:"Actividades"}});
  return s; }
/* la batería resuelta, para corregirla en clase: solo en modo profesora (el alumnado la hace en bateria.html) */
if(D.control && D.opgraf) D.control.forEach(function(c){ c[0] = c[0].replace(/@@(\d+)@@/g, function(_, n){ return grafica(D.opgraf[n - 1], 0); }); });
var NCTL = D.control ? D.apartados.push({t:"Batería para el examen, resuelta", d:"", fichas:[], ejercicios:[], clase:D.control, profe:true}) - 1 : -1;
function vetada(n){ return D.apartados[TODO[n].a].profe && !profe(); }
function profe(){ return document.documentElement.classList.contains("profe"); }
var TIPO = {i:"empezar", f:"ficha", r:"detras", x:"error", c:"clase", j:"actividades"};
/* por dónde se empieza un apartado */
function primera(A, a){ return "#" + (a + 1) + (!A.fichas.length ? "-clase-1" : (SES[a] || {}).e ? "-empezar-1" : "-ficha-1"); }
var TODO = []; D.apartados.forEach(function(_, a){ TODO = TODO.concat(serie(a)); });
function clave(u){ return (u.a + 1) + "-" + TIPO[u.tipo] + "-" + (u.i + 1); }
function donde(u){ for(var i = 0; i < TODO.length; i++) if(TODO[i].a === u.a && TODO[i].tipo === u.tipo && TODO[i].i === u.i) return i; return -1; }

function armazon(){
  document.body.className = "tc marco";
  document.body.innerHTML =
  '<header class="m-cab"><a class="tc-sal m-volver"></a><h1 class="tc-ap"></h1><span class="m-hueco"></span><span class="tc-crono" hidden></span>' +
  '<details class="m-mas"><summary title="Más">Más</summary><div class="m-menu"><button type="button" data-h="ojo" hidden>Ojo y truco</button><button type="button" class="tc-piz" data-h="pizarra" aria-pressed="false">Pizarra</button><button type="button" data-h="indice" hidden aria-expanded="false">Apartados del tema</button><button type="button" data-h="menos">Letra más pequeña</button><button type="button" data-h="mas">Letra más grande</button>' +
  '<button type="button" data-h="entera">Pantalla completa</button></div></details></header>' +
  '<div class="tc-medio"><nav class="tc-indice" aria-label="Índice del tema"></nav><div class="m-carpeta"><div class="m-tapas"></div><div class="m-hoja"><main class="tc-escena"></main></div><nav class="m-seps" aria-label="Fichas del apartado"></nav></div></div>' +
  '<div class="tc-tizas" hidden></div><footer class="tc-pie" hidden></footer>';
  document.body.style.setProperty("--tema", COLOR_TEMA(D.pagina.replace(".html", ""), D.num));
  document.body.style.setProperty("--tapa", {"1eso.html": "#5a4326", "2eso.html": "#1f463f", "3eso.html": "#5c2433", "4eso.html": "#4a2f63", "4eso-a.html": "#6b3a1f", "1bach-ccss.html": "#24465c", "1bach-ciencias.html": "#1d4f46"}[D.pagina] || "#232c55");
  el(".tc-indice").innerHTML = '<a class="tc-volver" href="../../' + D.pagina + '">Volver a ' + D.curso + '</a>' + D.apartados.map(function(A, a){
    return '<section data-a="' + a + '"' + (A.profe ? ' class="solo-profe"' : "") + '><h2><span>' + (a + 1) + "</span><a href=\"" + primera(A, a) + '">' + A.t + "</a></h2>" + (!A.fichas.length ? "" : "<p>Fichas</p><ul>" + A.fichas.map(function(f, i){ return '<li><a href="#' + (a+1) + "-ficha-" + (i+1) + '">' + f.t + "</a></li>"; }).join("") +
      '</ul><p>Ejercicios de las fichas</p><ol>' + A.ejercicios.map(function(f, i){ return '<li><a href="#' + (a+1) + "-ejercicio-" + (i+1) + '" title="' + esc(f.t) + '">' + (i+1) + "</a></li>"; }).join("") + "</ol>") + '<p>' + (A.profe ? "Pantallas" : A.bateria ? "Ejercicios" : "Ejercicios de clase") + '</p><ol>' + pantallas(A).map(function(t, i){ return '<li><a href="#' + (a+1) + "-clase-" + (i+1) + '">' + t + "</a></li>"; }).join("") + "</ol></section>"; }).join("") +
    (D.control ? '<a class="tc-todas" href="bateria.html">Batería para el examen</a>' : "") +
    '<a class="tc-todas" href="#fichas">Todas las fichas para estudiar</a>';
  document.body.classList.add("sin-indice");
}
/* la salida de la barra: desde una pantalla, al índice del tema; desde el índice, al curso */
function salida(curso){ var s = el(".tc-sal"); s.textContent = curso ? D.curso : D.tema; s.title = "Volver a " + s.textContent; s.setAttribute("href", "../../" + D.pagina + (D.num ? "#tema-" + D.num : "")); }
function grande(g){ if(typeof g === "string") return g; if(Array.isArray(g)) return g.map(function(u){ return grande(u); }); var r = {}; for(var k in g) r[k] = g[k]; r.letra = g.chica ? 40 : 34; return r; }   /* números más grandes en las pantallas de 4 */
function pantallas(A){ var r = [], n = (A.clase || []).length; for(var i = 0; i < n; i += 4) r.push((i + 1) + " a " + Math.min(n, i + 4)); return r; }
function letraPon(){ document.documentElement.style.setProperty("--tc-k", letra); alto(); try { localStorage.setItem(CLAVE, letra); } catch(e){} }

function fichaHTML(f, conLab){
  var g = f.lab ? '<div class="tc-lab"></div>' : f.g ? grafica(f.g, 99) : "";
  if(f.lab && !conLab){ var v = f.lab.par.map(function(p){ return p[4]; }); g = grafica(f.lab.g(v), 99); }
  return '<div class="tc-cuerpo' + (g ? " con-graf" : "") + (Array.isArray(f.g) ? " varias" : "") + '">' + (g ? '<div class="tc-izq">' + g + "</div>" : "") + '<div class="tc-der tc-texto">' + texto(f.h) + "</div></div>";
}
function lab(f){
  var L = el(".tc-lab"), v = f.lab.par.map(function(p){ return p[4]; });
  L.innerHTML = '<div class="tc-labg"></div><div class="tc-labf"></div>' + f.lab.par.map(function(p, i){ return '<label><b><i>' + p[0] + '</i> = <span></span></b><input type="range" min="' + p[1] + '" max="' + p[2] + '" step="' + p[3] + '" value="' + p[4] + '" data-i="' + i + '" aria-label="Valor de ' + p[0] + '"></label>'; }).join("");
  function pinta(){ el(".tc-labg", L).innerHTML = grafica(f.lab.g(v), 0); el(".tc-labf", L).innerHTML = mate(f.lab.f(v)); els("label", L).forEach(function(l, i){ el("span", l).textContent = num(v[i]); }); }
  L.addEventListener("input", function(ev){ v[+ev.target.dataset.i] = +ev.target.value; pinta(); }); pinta();
}
/* ejercicios de una pantalla, para abrirlos en la pizarra */
function lista(u){ var A = D.apartados[u.a];
  return u.tipo === "r" ? detras(A, u.i).map(function(n, j){ var x = A.ejercicios[n-1]; return {id: "e" + n, n: j + 1, tit: u.d.t + " · Ejercicio " + (j + 1), en: x.en, p: x.p, g: x.g}; })
    : u.tipo === "c" ? A.clase.slice(u.i*4, u.i*4 + 4).map(function(x, j){ var n = u.i*4 + j + 1; return {id: "c" + n, n: n, tit: (A.profe ? "Batería para el examen" : A.bateria ? A.t : "Ejercicios de clase") + " · " + n + " de " + A.clase.length, en: x[0], p: x[1], g: x[2]}; }) : []; }
function tiempo(x){ return window.TIEMPO ? TIEMPO.eso(x.en, x.p) : 0; }
function min(x){ return window.TIEMPO ? TIEMPO.pon(tiempo(x)) : ""; }
function abre(j){ var u = TODO[S.n], L = lista(u), x = L[j];
  TEMA.pizarra.abrir({id: u.a + x.id, tit: x.tit, min: tiempo(x), enun: '<div class="tc-texto tc-enun">' + texto(x.en) + "</div>",
    sol: '<ol class="pzc-pasos">' + x.p.map(function(p){ return '<li class="paso oculto"><div>' + texto(p) + "</div></li>"; }).join("") + "</ol>",
    graf: x.g ? function(n){ return n || seVe(x.g) ? grafica(x.g, n) : ""; } : null,
    ant: j ? function(){ abre(j - 1); } : null, sig: j < L.length - 1 ? function(){ abre(j + 1); } : null}); }

/* apartados por tipos de problema (K.tipos): los ejercicios de detrás, de cuatro en cuatro, como en 2.º de Bachillerato */
function conFig(x, g){ return !g ? "" : " cg" + (String(x.en).replace(/<[^>]*>/g, "").replace(/\\[a-z]+/g, "x").length < 40 && /tc-figura/.test(g) ? " cp" : ""); }   /* cp: enunciado corto, la figura más grande */
function deCuatro(L, abrible){ var r = ""; for(var i = 0; i < L.length; i += 4) r += '<div class="tc-cuatro b-cuatro n' + Math.min(4, L.length - i) + (L.length > 4 ? " b-mas" : "") + '">' + L.slice(i, i + 4).map(function(x, k){ var g = x.g && seVe(x.g) ? grafica(grande(x.g), 0) : ""; return '<article class="tc-texto' + conFig(x, g) + '"' + abrible(i + k) + '><span class="tc-num">' + x.n + "</span><div>" + min(x) + texto(x.en) + "</div>" + g + "</article>"; }).join("") + "</div>"; return r; }
function ojo(A){ var b = el('[data-h="ojo"]'), o = A && A.ojo || {}; b.hidden = !(o.ojo || o.truco); b.onclick = function(){ var d = document.createElement("dialog"); d.className = "m-dialogo tc-texto"; function li(t, v){ return v ? "<h2>" + t + "</h2><ul>" + v.map(function(x){ return "<li>" + texto(x) + "</li>"; }).join("") + "</ul>" : ""; }
  d.innerHTML = li("Ojo", o.ojo) + li("Truco", o.truco) + '<button type="button" class="cerrar">Cerrar</button>'; document.body.appendChild(d); el(".m-mas").open = false; d.onclick = function(e){ if(e.target === d || e.target.className === "cerrar") d.close(); }; d.onclose = function(){ d.remove(); }; d.showModal(); }; }

/* para empezar: la respuesta sale al tocar la pregunta · ¿dónde está el error?: el cuaderno de un alumno y, al tocarlo, la corrección al lado */
function repasa(u, A){ var Z = SES[u.a], e = u.tipo === "i", L = e ? Z.e : Z.m, tapa = '<article class="tc-texto" role="button" tabindex="0" data-r>';
  return '<div class="tc-ficha"><div class="m-fila"><h2 class="m-tit"><span>' + u.d.t + '</span></h2><button type="button" class="m-voltea" data-h="todas">' + (e ? "Respuestas" : "Corregir") + '</button></div><div class="m-flujo"><div class="tc-cuatro ' + (e ? "tc-empezar" : "tc-error") + '">' + L.map(function(x, j){
    return tapa + '<span class="tc-num">' + (j + 1) + "</span><div>" + texto(x[0]) + (e ? '<div class="tc-resp">' + texto(x[1]) + "</div>"
      : '<div class="er-dos"><div class="er-mal">' + x[1].map(function(l, i){ return '<p class="' + (i === x[2] - 1 ? /^\$[^$]*\$$/.test(l) ? "er-no" : "er-no er-texto" : i >= x[2] ? "er-sigue" : "") + '"><span>' + texto(l) + "</span></p>"; }).join("") + '</div><div class="er-bien">' + x[3].map(function(l){ return "<p>" + texto(l) + "</p>"; }).join("") + '<p class="er-por">' + texto(x[4]) + "</p></div></div>") + "</div></article>"; }).join("") + "</div></div></div>"; }
function destapa(L, si){ L.forEach(function(x){ x.classList.toggle("visto", si); }); }

function pinta(){
  var u = TODO[S.n], E = el(".tc-escena"), A = D.apartados[u.a], cua = u.tipo === "c", L = lista(u);
  salida(); document.body.classList.remove("tc-ini", "tc-rep"); document.body.classList.toggle("v-cuatro", cua); document.body.classList.toggle("v-empezar", u.tipo === "i");
  separadores(u, A); ojo(A);
  E.innerHTML = '<div class="tc-cab">' + (cua ? '<p class="tc-que">' + (A.profe || A.bateria ? A.t : "Ejercicios de clase") + "<span>" + pantallas(A)[u.i] + " de " + A.clase.length + "</span></p>"
      : '<p class="tc-que">Ficha ' + (u.i + 1) + " de " + A.fichas.length + (u.tipo === "r" ? "<span>Ejercicios</span>" : "") + "</p><h1>" + u.d.t + "</h1>") + '</div><div class="tc-rollo"></div><canvas class="tc-lienzo" aria-label="Pizarra para escribir"></canvas>';
  function abrible(j){ return ' role="button" tabindex="0" data-e="' + j + '"'; }
  if(cua) el(".tc-rollo").innerHTML = '<div class="tc-ficha"><div class="m-flujo"><div class="tc-cuatro' + (L.some(function(x){ return x.g && seVe(x.g); }) ? "" : " amplio") + '">' + L.map(function(x, j){ var g = x.g && seVe(x.g) ? grafica(grande(x.g), 0) : ""; return '<article class="tc-texto' + conFig(x, g) + '"' + abrible(j) + '><span class="tc-num">' + x.n + "</span><div>" + min(x) + texto(x.en) + "</div>" + g + "</article>"; }).join("") + "</div></div></div>";
  else if(u.tipo === "i" || u.tipo === "x") el(".tc-rollo").innerHTML = repasa(u, A);
  else if(u.tipo === "j"){ el(".tc-rollo").innerHTML = '<div class="tc-ficha"><div class="m-fila"><h2 class="m-tit"><span>Actividades</span></h2></div><div class="m-flujo"><div class="tc-juegos"></div></div></div>'; RETO.sesion(D.dir[0], D.dir[1], A.juegos, [1, 2, 3], el(".tc-juegos")); }
  else if(u.tipo === "r" && A.tipos) el(".tc-rollo").innerHTML = '<div class="tc-ficha gira"><div class="m-fila"><h2 class="m-tit"><span>' + u.d.t + '</span></h2><button type="button" class="m-voltea" data-h="rev">Ver la ficha</button></div><div class="m-flujo">' + deCuatro(L, abrible) + "</div></div>";
  else if(u.tipo === "r") el(".tc-rollo").innerHTML = '<div class="tc-ficha gira"><div class="m-fila"><h2 class="m-tit"><span>' + u.d.t + '</span></h2><button type="button" class="m-voltea" data-h="rev">Ver la ficha</button></div><div class="m-flujo"><ol class="tc-detras">' + L.map(function(x, j){ return '<li class="tc-texto tc-enun"' + abrible(j) + "><b>" + x.n + "</b><div>" + min(x) + texto(x.en) + "</div>" + (x.g && seVe(x.g) ? grafica(x.g, 0) : "") + "</li>"; }).join("") + '</ol></div></div>';
  else { el(".tc-rollo").innerHTML = '<div class="tc-ficha' + (S.vuelve ? " gira" : "") + '"><div class="m-fila"><h2 class="m-tit"><span>' + u.d.t + "</span></h2>" + (detras(A, u.i).length ? '<button type="button" class="m-voltea" data-h="rev">Ejercicios</button>' : "") + "</div><div class=\"m-flujo\">" + fichaHTML(u.d, true) + "</div>" + "</div>"; if(u.d.lab) lab(u.d); }
  el(".tc-ap").textContent = A.t;
  els(".tc-indice a").forEach(function(a){ var si = a.getAttribute("href") === "#" + clave(u); if(si) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  els(".tc-indice section").forEach(function(s, i){ s.classList.toggle("abierto", i === u.a); });
  var N = el(".tc-indice"), ac = el("[aria-current]", N); if(ac){ var q = ac.getBoundingClientRect(), w = N.getBoundingClientRect(); if(q.bottom > w.bottom - 8 || q.top < w.top) N.scrollTop += q.top - w.top - w.height / 3; }
  var K = el(".tc-crono"), con = cua || u.tipo === "i"; K.hidden = !con; if(!reloj){ minutos = MIN[u.tipo] || 10; queda = minutos * 60; }
  K.innerHTML = con ? '<button type="button" data-h="tmenos" aria-label="Un minuto menos">−</button><button type="button" data-h="crono" title="Poner en marcha o parar"></button><button type="button" data-h="tmas" aria-label="Un minuto más">+</button>' : "";
  if(cua){ var Z = el(".tc-rollo"), C4 = el(".tc-cuatro"); if(Z.scrollHeight > Z.clientHeight + 4) C4.classList.remove("amplio"); if(Z.scrollHeight > Z.clientHeight + 4 && !Z.querySelector(".tc-fig")) C4.classList.add("junto"); }   /* si no cabe, letra normal y opciones seguidas */
  reparte(0); pinCrono(); alto(); piz.cambia(clave(u)); document.title = (A.bateria ? A.t : u.d.t) + " · " + D.tema + " · " + D.curso;
}
/* lo escrito, repartido en hojas (pasa-hoja.js): nunca se baja */
var H = {n: 1, i: 0}, vigila = vigilaHojas(function(){ return el(".tc-rollo .m-flujo"); }, function(){ reparte(); }), META = 0;
function reparte(i){ if(i !== undefined) META = i; var f = el(".tc-rollo .m-flujo"), R = el(".tc-rollo"); if(!f){ H = {n: 1, i: 0}; return; } alto(); vigila(); H = S && TODO[S.n].tipo !== "j" ? creceHoja(f) : reparteHojas(f); H.pon(META); R.classList.toggle("m-sigue", H.i < H.n - 1); if(hojas) hojas.esquina(); asomaSeparador(); }
/* los separadores: las fichas del apartado y, al final, los ejercicios de clase */
function separadores(u, A){
  el(".m-seps").innerHTML = TODO.filter(function(v){ return v.a === u.a && v.tipo !== "r"; }).map(function(v){
    var si = v.i === u.i && (v.tipo === u.tipo || v.tipo === "f" && u.tipo === "r"); return '<a href="#' + clave(v) + '" class="' + (si ? "actual" : "") + (v.tipo === "c" || v.tipo === "j" ? " m-todo" : v.tipo === "i" ? " m-ini" : v.tipo === "x" ? " m-err" : "") + '"' + (si ? ' aria-current="true"' : "") + ">" + (v.tipo === "c" ? (A.profe || A.bateria ? "" : "En clase, ") + pantallas(A)[v.i] : v.d.t) + "</a>"; }).join(""); etiquetaSeparadores(el(".m-seps"));
}
/* pasar la hoja: de ficha a ficha; los ejercicios de una ficha están detrás de ella */
function vecina(d){ if(!S) return -1; var n = S.n - (TODO[S.n].tipo === "r" ? 1 : 0) + d; while(TODO[n] && TODO[n].tipo === "r") n += d; return !TODO[n] || vetada(n) ? -1 : n; }
function pon(n){ S = {n: n, vuelve: false}; pinta(); }
/* volver atrás (atras.js): se apuntan la ficha y la hoja, y al volver se enseñan las mismas */
function anota(){ if(!S) return; META = H.i; ATRAS.anota("#" + clave(TODO[S.n]), {h: H.i}, D.tema); }
function alto(){ var R = el(".tc-rollo"); if(R) R.style.setProperty("--rh", Math.max(280, R.clientHeight - 36) + "px"); }
window.addEventListener("resize", function(){ alto(); reparte(); });
if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ reparte(); });
/* ¿la gráfica es parte del enunciado o solo de la solución? */
function seVe(g){ return typeof g === "string" || Array.isArray(g) || (g.e || []).some(function(e){ var o = e[e.length - 1]; return !(o && typeof o === "object" && !Array.isArray(o) && o.k); }); }
function ve(d){ var u = TODO[S.n + d]; if(u && !vetada(S.n + d)){ VUELVE = d < 0 && TODO[S.n].tipo === "r"; location.hash = clave(u); } }
var VUELVE = false;   /* se vuelve del reverso a la ficha: gira */

/* ---------- portada del tema y todas las fichas ---------- */
function portada(){
  S = null; piz.cierra(); salida(true); document.body.classList.add("tc-ini"); document.body.classList.remove("tc-rep"); el(".tc-pie").hidden = true; el(".tc-ap").textContent = "";
  document.title = D.tema + " · " + D.curso + " · Seño Mercedes Cerezo";
  el(".tc-escena").innerHTML = '<div class="tc-rollo"><div class="tc-ficha"><div class="m-fila"><h1 class="m-tit"><span>' + D.tema + '</span></h1></div><div class="m-flujo"><ol class="m-indice">' + D.apartados.filter(function(A){ return !A.profe; }).map(function(A, a){
    return '<li><a href="' + primera(A, a) + '">' + A.t + "</a>" + (A.tipos ? '<ul class="b-mapa">' + A.fichas.map(function(f, i){ return '<li><a href="#' + (a+1) + "-ficha-" + (i+1) + '">' + f.t + "</a></li>"; }).join("") + "</ul>" : "") + "</li>"; }).join("") + '</ol><ul class="m-indice m-otros">' + (D.control ? '<li><a href="bateria.html">Batería para el examen</a></li><li class="solo-profe"><a href="#' + (NCTL + 1) + '-clase-1">Batería resuelta (solo la ves tú)</a></li>' : "") + (D.enlaces || []).map(function(v){ return '<li><a href="' + v[1] + '">' + v[0] + "</a></li>"; }).join("") + '<li><a href="#fichas">Todas las fichas</a></li>' +
    ((D.videos || []).length > 4 ? '<li><a href="#videos">Vídeos</a></li>' : videos()) + "</ul></div></div></div>";
  reparte(0);
}
function videos(){ return (D.videos || []).map(function(v){ return '<li class="tc-vid"><a href="' + v[1] + '" target="_blank" rel="noopener">' + v[0] + "</a></li>"; }).join(""); }
function verVideos(){ portada(); salida(); el(".tc-escena .m-tit span").textContent = "Vídeos"; el(".tc-escena .m-flujo").innerHTML = '<ul class="m-indice m-otros">' + videos() + "</ul>"; reparte(0); }
function repaso(){
  S = null; piz.cierra(); salida(); document.body.classList.add("tc-rep"); document.body.classList.remove("tc-ini"); el(".tc-pie").hidden = true; el(".tc-ap").textContent = "Fichas para estudiar";
  el(".tc-escena").innerHTML = '<div class="tc-rollo"><div class="tc-ficha"><div class="m-flujo tc-repaso"><p class="tc-imp"><button type="button" class="tc-b1" data-imprimir data-h="imprime">Imprimir las fichas</button></p>' + D.apartados.filter(function(A){ return A.fichas.length; }).map(function(A, a){
    return "<section><h1><span>" + (a+1) + "</span>" + A.t + "</h1>" + A.fichas.map(function(f){ return '<article><h2>' + f.t + "</h2>" + fichaHTML(f, false) + "</article>"; }).join("") + "</section>"; }).join("") + "</div></div></div>";
  reparte(0);
}
var hojas = null;
if("scrollRestoration" in history) history.scrollRestoration = "manual";   /* la hoja la pone ruta() */
var espera = 0;   /* el modo profesora se comprueba un instante después de cargar */
function ruta(){
  var h = location.hash.slice(1), m = /^(\d+)-(empezar|ficha|detras|error|clase|actividades|ejercicio|corregir|tarea)-(\d+)$/.exec(h);
  if(TEMA.pizarra.abierta) TEMA.pizarra.cerrar();
  if(h === "fichas") return repaso();
  if(h === "videos") return verVideos();
  if(m){ var a = m[1] - 1, A = D.apartados[a], i = m[3] - 1, q = {a: a, tipo: {empezar:"i", ficha:"f", detras:"r", error:"x", clase:"c", actividades:"j"}[m[2]], i: i}, pinchado = -1; if(A && donde(q) < 0 && /empezar|error/.test(m[2])) q.tipo = "f";
    /* enlaces a un ejercicio suelto (los de las fichas en papel): su pantalla y, encima, la pizarra */
    if(A && m[2] === "corregir" && A.era && A.era[i + 1]){ var era = A.era[i + 1]; m[2] = era[0]; i = era[1] - 1; }   /* cambió de sitio: detrás de su ficha */
    if(A && m[2] === "corregir"){ q = {a: a, tipo: "c", i: Math.floor(i / 4)}; pinchado = i % 4; }
    if(A && m[2] === "tarea" && A.tareas && A.tareas[i]){ m[2] = "ejercicio"; i = A.tareas[i] - 1; }
    if(A && m[2] === "ejercicio") A.fichas.forEach(function(_, k){ var j = detras(A, k).indexOf(i + 1); if(j >= 0){ q = {a: a, tipo: "r", i: k}; pinchado = j; } });
    var n = A ? donde(q) : -1; if(n >= 0 && vetada(n)){ if(!espera){ espera = 1; setTimeout(ruta, 500); } return portada(); }
    if(n >= 0){ S = {n: n, vuelve: VUELVE}; VUELVE = false; document.body.classList.add("sin-indice"); el('[data-h="indice"]').setAttribute("aria-expanded", "false"); el(".m-mas").open = false; var s = ATRAS.sitio(); pinta(); if(s) reparte(s.h); anota(); if(s) META = s.h; if(pinchado >= 0 && !s && lista(TODO[n])[pinchado]) abre(pinchado); return; } }
  portada();
}

/* ---------- cronómetro para dejarles pensar ---------- */
var MIN = {i: 5, c: 10}, minutos = 10, queda = 600, reloj = null;
function pinCrono(){ var b = el('[data-h="crono"]'); if(!b) return; b.textContent = Math.floor(queda / 60) + ":" + ("0" + queda % 60).slice(-2); b.className = reloj ? (queda <= 10 ? "poco" : "corre") : queda === 0 ? "poco" : ""; }
function crono(){ if(reloj){ clearInterval(reloj); reloj = null; queda = minutos * 60; } else { queda = minutos * 60; reloj = setInterval(function(){ queda--; if(queda <= 0){ queda = 0; clearInterval(reloj); reloj = null; } pinCrono(); }, 1000); } pinCrono(); }
function cronoMas(d){ minutos = Math.max(1, Math.min(50, minutos + d)); if(S) MIN[TODO[S.n].tipo] = minutos; queda = reloj ? Math.max(5, queda + 60 * d) : minutos * 60; pinCrono(); }

/* ---------- pizarra: se escribe encima de la página o en una hoja de cuadros ----------
   Lo que se escribe en el enunciado se queda con el enunciado; lo de abajo se mueve con el desplazamiento.
   Cada ficha y cada ejercicio guarda lo suyo mientras no se cierre la página. */
var piz = (function(){
  var TR = {}, k = "", abierta = false, modo = "sobre", hojaN = 1, col = COL.rojo, gordo = 4, util = "lapiz", cv, cx, act = null, dedo = null, boli = false;
  function id(){ return k + (modo === "hoja" ? "#" + hojaN : ""); }
  function T(){ return TR[id()] || (TR[id()] = []); }
  function rollo(){ return el(".tc-rollo"); }
  function linea(s, dy){ var p = s.p, i; cx.globalCompositeOperation = s.g ? "destination-out" : "source-over"; cx.strokeStyle = s.c; cx.lineWidth = s.w; cx.lineCap = cx.lineJoin = "round"; cx.beginPath(); cx.moveTo(p[0][0], p[0][1] - dy);
    if(p.length === 1) cx.lineTo(p[0][0] + .1, p[0][1] - dy);
    else if(p.length === 2) cx.lineTo(p[1][0], p[1][1] - dy);
    else { for(i = 1; i < p.length - 1; i++) cx.quadraticCurveTo(p[i][0], p[i][1] - dy, (p[i][0] + p[i+1][0]) / 2, (p[i][1] + p[i+1][1]) / 2 - dy); cx.lineTo(p[i][0], p[i][1] - dy); } cx.stroke(); }
  function corte(){ var r = rollo().getBoundingClientRect(), c = cv.getBoundingClientRect(); return r.top - c.top; }
  function redibuja(){ if(!cv || !abierta) return; var W = cv.clientWidth, H = cv.clientHeight, t = corte(), st = modo === "hoja" ? 0 : rollo().scrollTop; cx.clearRect(0, 0, W, H);
    [true, false].forEach(function(arr){ cx.save(); cx.beginPath(); if(arr) cx.rect(0, 0, W, t); else cx.rect(0, t, W, H - t); cx.clip(); T().forEach(function(s){ if(s.e === arr) linea(s, arr ? 0 : st); }); cx.restore(); }); }
  function ajusta(){ if(!cv || !abierta) return; var d = window.devicePixelRatio || 1; cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); redibuja(); }
  function pos(ev){ var r = cv.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top + (act && !act.e && modo !== "hoja" ? rollo().scrollTop : 0)]; }
  function baja(ev){ if(ev.button > 0) return; ev.preventDefault(); if(ev.pointerType === "pen") boli = true;
    if(ev.pointerType === "touch" && (boli || (ev.width || 0) > 60) || dedo !== null) return; dedo = ev.pointerId; try { cv.setPointerCapture(dedo); } catch(e){}
    var y = ev.clientY - cv.getBoundingClientRect().top; act = {c: col, w: util === "goma" ? 34 : gordo, g: util === "goma", e: y < corte(), p: []}; act.p.push(pos(ev)); T().push(act); redibuja(); }
  function mueve(ev){ if(!act || ev.pointerId !== dedo) return; ev.preventDefault(); if(util === "recta") act.p[1] = pos(ev); else (ev.getCoalescedEvents && ev.getCoalescedEvents().length ? ev.getCoalescedEvents() : [ev]).forEach(function(x){ act.p.push(pos(x)); }); redibuja(); }
  function sube(ev){ if(ev.pointerId !== dedo) return; act = null; dedo = null; }
  function barra(){ var B = el(".tc-tizas"); B.hidden = !abierta; if(!abierta) return;
    function b(h, t, on, ex){ return '<button type="button" data-z="' + h + '" aria-pressed="' + !!on + '"' + (ex || "") + ">" + t + "</button>"; }
    B.innerHTML = '<span>' + [["tinta","Negro"],["azul","Azul"],["rojo","Rojo"],["verde","Verde"]].map(function(c){ return '<button type="button" class="tc-col" style="--c:' + COL[c[0]] + '" data-z="c-' + c[0] + '" aria-label="' + c[1] + '" aria-pressed="' + (col === COL[c[0]] && util !== "goma" && util !== "mano") + '"></button>'; }).join("") + "</span>" +
      "<span>" + b("fino", "Fino", gordo === 4) + b("grueso", "Grueso", gordo === 8) + "</span><span>" + b("lapiz", "Lápiz", util === "lapiz") + b("recta", "Recta", util === "recta") + b("goma", "Goma", util === "goma") + b("mano", "Mover", util === "mano", ' title="Para desplazar la página o pulsar en ella sin escribir"') + "</span>" +
      "<span>" + b("deshaz", "Deshacer") + b("borra", "Borrar todo") + "</span><span>" + b("sobre", "Sobre la página", modo === "sobre") + b("hoja", "Hoja de cuadros", modo === "hoja") + (modo === "hoja" ? b("hmenos", "‹", false, ' aria-label="Hoja anterior"') + "<i>" + hojaN + "</i>" + b("hmas", "›", false, ' aria-label="Hoja siguiente"') : "") + "</span>"; }
  function estado(){ document.body.classList.toggle("con-pizarra", abierta); document.body.classList.toggle("en-hoja", abierta && modo === "hoja"); document.body.classList.toggle("mover", util === "mano"); var p = el(".tc-piz"); p.setAttribute("aria-pressed", abierta); p.textContent = abierta ? "Cerrar pizarra" : "Pizarra"; barra(); alto(); ajusta(); }
  function pulsa(z){
    if(z.indexOf("c-") === 0){ col = COL[z.slice(2)]; if(util === "goma" || util === "mano") util = "lapiz"; }
    else if(z === "fino") gordo = 4; else if(z === "grueso") gordo = 8;
    else if(z === "lapiz" || z === "recta" || z === "goma" || z === "mano") util = z;
    else if(z === "deshaz") T().pop(); else if(z === "borra") TR[id()] = [];
    else if(z === "sobre" || z === "hoja") modo = z; else if(z === "hmas") hojaN++; else if(z === "hmenos") hojaN = Math.max(1, hojaN - 1);
    estado(); }
  window.addEventListener("resize", ajusta);
  return { cambia: function(n){ if(k !== n){ k = n; hojaN = 1; } cv = el(".tc-lienzo"); cx = cv.getContext("2d");
      cv.addEventListener("pointerdown", baja); cv.addEventListener("pointermove", mueve); cv.addEventListener("pointerup", sube); cv.addEventListener("pointercancel", sube);
      ["touchstart", "touchmove"].forEach(function(t){ cv.addEventListener(t, function(e){ e.preventDefault(); }, {passive: false}); }); cv.addEventListener("contextmenu", function(e){ e.preventDefault(); });
      cv.addEventListener("wheel", function(e){ rollo().scrollTop += e.deltaY; }); rollo().addEventListener("scroll", redibuja); if(window.ResizeObserver) new ResizeObserver(ajusta).observe(cv); estado(); },
    alterna: function(){ abierta = !abierta; if(!S && abierta) location.hash = clave(TODO[0]); else estado(); }, cierra: function(){ if(abierta){ abierta = false; estado(); } }, abierta: function(){ return abierta; },
    pulsa: pulsa, deshaz: function(){ pulsa("deshaz"); }, redibuja: redibuja, hoja: function(){ return abierta && modo === "hoja"; }, modo: function(m){ modo = m; estado(); } };
})();

function entera(){ var d = document, e = d.documentElement; if(d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d); else { var f = e.requestFullscreen || e.webkitRequestFullscreen; if(f) f.call(e); } }
var HACE = { todas: function(){ var L = els("[data-r]"); destapa(L, !L.every(function(x){ return x.classList.contains("visto"); })); }, indice: function(b){ if(document.body.classList.contains("v-cuatro")){ document.body.classList.toggle("con-indice"); document.body.classList.remove("sin-indice"); return; } var no = document.body.classList.toggle("sin-indice"); b.setAttribute("aria-expanded", !no); }, menos: function(){ letra = Math.max(.7, Math.round((letra - .1) * 10) / 10); letraPon(); }, mas: function(){ letra = Math.min(2, Math.round((letra + .1) * 10) / 10); letraPon(); },
  entera: entera, pizarra: function(){ piz.alterna(); }, ant: function(){ ve(-1); }, sig: function(){ ve(1); }, crono: crono, tmas: function(){ cronoMas(1); }, tmenos: function(){ cronoMas(-1); }, imprime: function(){ window.print(); }, rev: function(){ var r = TODO[S.n].tipo === "r"; S = {n: S.n + (r ? -1 : 1), vuelve: r}; pinta(); anota(); } };
armazon(); letraPon();
document.addEventListener("click", function(ev){ var x = ev.target.closest("[data-e]"); if(x) return abre(+x.dataset.e); x = ev.target.closest("[data-r]"); if(x) return destapa([x], !x.classList.contains("visto")); var b = ev.target.closest("button"); if(!b) return; if(b.dataset.h && HACE[b.dataset.h]) HACE[b.dataset.h](b); else if(b.dataset.z) piz.pulsa(b.dataset.z); });
document.addEventListener("fullscreenchange", function(){ var on = !!document.fullscreenElement; el('[data-h="entera"]').textContent = on ? "Salir" : "Pantalla completa";  });
document.addEventListener("keydown", function(ev){ if(!S || TEMA.pizarra.abierta || ev.altKey || ev.metaKey || ev.target.type === "range") return;
  if((ev.key === "Enter" || ev.key === " ") && ev.target.dataset.e !== undefined){ ev.preventDefault(); return abre(+ev.target.dataset.e); }
  if((ev.key === "Enter" || ev.key === " ") && ev.target.dataset.r !== undefined){ ev.preventDefault(); return destapa([ev.target], !ev.target.classList.contains("visto")); }
  if(ev.ctrlKey){ if(ev.key === "z" && piz.abierta()){ ev.preventDefault(); piz.deshaz(); } return; }
  if(ev.key === " " && /^(BUTTON|A)$/.test(ev.target.tagName)) return;
  if(ev.key === " "){ ev.preventDefault(); hojas.pasa(1); } else if(ev.key === "p" || ev.key === "P") piz.alterna(); });
window.addEventListener("hashchange", ruta); ruta();
hojas = pasaHoja({hoja: el(".m-hoja"), papel: function(){ return el(".tc-rollo"); }, hay: function(d){ var j = H.i + d; return j >= 0 && j < H.n || vecina(d) >= 0; }, fuera: function(){ return ""; },
  ir: function(d){ var n = S && S.n, j = H.i, k = j + d; if(k >= 0 && k < H.n){ reparte(k); return function(){ reparte(j); }; } pon(vecina(d)); if(d < 0) reparte(999); return function(){ pon(n); reparte(j); }; }, hecho: anota, libre: function(){ return !piz.abierta() && !TEMA.pizarra.abierta; }});
document.addEventListener("click", function(ev){ var m = el(".m-mas"); if(m.open && !ev.target.closest("summary")) m.open = false; });
window.TC = {todo: TODO, clave: clave};
})();
