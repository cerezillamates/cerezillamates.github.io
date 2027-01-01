/* Resuelve paso a paso para los temas de números (divisibilidad, fracciones, potencias y sucesiones) y hace sus dibujos.
   Todo con números exactos. Lo usan los datos.js de cada tema a través de K:
   K.mcd(24,36)  K.mcm(12,18)  K.desc(360)  K.suma("1/2 + 1/3")  K.op("3/4 : (1/2 + 1/6) - 1/8")  K.mb("2","5 3 :6")  → listas de pasos
   K.F(360) → factorización en fórmula · K.fr(3,4) → fracción · K.barras([[3,4,"3/4"]]) · K.recta(0,2,4,[[3/4,"3/4"]]) → dibujos */
(function(){
"use strict";
function gcd(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = a % b; a = b; b = t; } return a; }
function lcm(a, b){ return a / gcd(a, b) * b; }
function facs(n){ var r = [], p = 2; while(n > 1){ var e = 0; while(n % p === 0){ n /= p; e++; } if(e) r.push([p, e]); p++; } return r; }
function texF(L){ return L.length ? L.map(function(x){ return x[1] > 1 ? x[0] + "^{" + x[1] + "}" : "" + x[0]; }).join(" \\cdot ") : "1"; }
function mil(n){ var s = String(Math.abs(n)); if(s.length > 4) s = s.replace(/\B(?=(\d{3})+$)/g, "\\,"); return (n < 0 ? "-" : "") + s; }
function raya(n){ var f = [], m = n, p = 2, r = []; while(m > 1){ if(m % p === 0){ r.push(m + " & " + p); m /= p; } else p++; } r.push("1 & "); return "\\begin{array}{r|l}" + r.join(" \\\\ ") + "\\end{array}"; }
var K = {gcd: gcd, lcm: lcm, F: function(n){ return texF(facs(n)); }, raya: raya, mil: mil};
function rayas(N){ return '<div class="tc-rayas">' + N.map(function(n){ return "<span>$" + raya(n) + "$</span>"; }).join("") + "</div>"; }
/* las rayas como dibujo de una ficha */
K.gr = function(){ return '<div class="tc-pizarrin">' + rayas([].slice.call(arguments)) + "</div>"; };
K.rayas = function(){ return rayas([].slice.call(arguments)); };
K.desc = function(n){ return ["Divido entre los primos, de menor a mayor, hasta llegar a 1." + rayas([n]), "Escribo los que se repiten como potencia.$$" + n + " = " + K.F(n) + "$$"]; };
function comun(N, tipo){
  var D = N.map(facs), P = {}; D.forEach(function(L){ L.forEach(function(x){ (P[x[0]] = P[x[0]] || []).push(x[1]); }); });
  var r = [], v = 1; Object.keys(P).map(Number).sort(function(a, b){ return a - b; }).forEach(function(p){ var es = P[p];
    if(tipo === "mcd" && es.length < N.length) return; var e = Math[tipo === "mcd" ? "min" : "max"].apply(null, es); r.push([p, e]); v *= Math.pow(p, e); });
  var nom = "\\text{" + (tipo === "mcd" ? "MCD" : "mcm") + "}(" + N.join(", ") + ")", t = texF(r);
  return {v: v, tex: nom + " = " + t + (t === String(v) ? "" : " = " + v)};
}
K.vmcd = function(){ return comun([].slice.call(arguments), "mcd").v; }; K.vmcm = function(){ return comun([].slice.call(arguments), "mcm").v; };
function p1(N){ return "Descompongo los números." + rayas(N) + N.map(function(n){ return "$" + n + " = " + K.F(n) + "$"; }).join("<br>"); }
K.mcd = function(){ var N = [].slice.call(arguments), c = comun(N, "mcd"); return [p1(N), (c.v === 1 ? "No tienen factores comunes: son primos entre sí." : "MCD: factores <b>comunes</b> con el <b>menor</b> exponente.") + "$$" + c.tex + "$$"]; };
K.mcm = function(){ var N = [].slice.call(arguments); return [p1(N), "mcm: factores <b>comunes y no comunes</b> con el <b>mayor</b> exponente.$$" + comun(N, "mcm").tex + "$$"]; };
K.ambos = function(){ var N = [].slice.call(arguments); return [p1(N), "MCD: <b>comunes</b> con el <b>menor</b> exponente.$$" + comun(N, "mcd").tex + "$$", "mcm: <b>comunes y no comunes</b> con el <b>mayor</b> exponente.$$" + comun(N, "mcm").tex + "$$"]; };

/* ---------- fracciones ---------- */
function Q(n, d){ if(d < 0){ n = -n; d = -d; } var g = gcd(n, d) || 1; return {n: n / g, d: d / g}; }
function fr(n, d){ if(d === undefined || d === 1) return mil(n); return (n < 0 ? "-" : "") + "\\dfrac{" + mil(Math.abs(n)) + "}{" + mil(d) + "}"; }
K.fr = fr;
function sim(n, d){ var q = Q(n, d); return fr(n, d) + (q.d !== d ? " = " + fr(q.n, q.d) : ""); }       /* con la simplificación, si la hay */
K.sim = sim;

/* ---------- expresiones: suma de productos, con paréntesis, potencias y raíces cuadradas ---------- */
function lee(s){
  var i = 0; s = s.replace(/\s+/g, "").replace(/−/g, "-").replace(/·/g, "*");
  function num(){ var m = /^\d+/.exec(s.slice(i)); if(!m) throw new Error("falta un número en " + s + " (" + i + ")"); i += m[0].length; return +m[0]; }
  function atomo(){ var v;
    if(s[i] === "(" || s[i] === "["){ var c = s[i] === "(" ? ")" : "]"; i++; v = {t: "p", s: suma(), k: c}; if(s[i] !== c) throw new Error("paréntesis en " + s); i++; }
    else if(s[i] === "√"){ i++; v = {t: "r", v: num()}; }
    else { var n = num(); if(s[i] === "/" && /\d/.test(s[i+1])){ i++; var d = num(); v = {t: "n", n: n, d: d}; } else v = {t: "n", n: n, d: 1}; }
    if(s[i] === "^"){ i++; v = {t: "e", b: v, e: num()}; } return v; }
  function prod(){ var f = [{o: "*", v: atomo()}]; while(s[i] === "*" || s[i] === ":"){ var o = s[i++]; f.push({o: o, v: atomo()}); } return f; }
  function suma(){ var T = [], g = 1; if(s[i] === "-"){ g = -1; i++; } T.push({g: g, f: prod()}); while(s[i] === "+" || s[i] === "-"){ g = s[i++] === "+" ? 1 : -1; T.push({g: g, f: prod()}); } return T; }
  var r = suma(); if(i < s.length) throw new Error("sobra texto en " + s); return r;
}
function tA(v, solo){ if(v.t === "n") return v.n < 0 && !solo ? "\\left(" + fr(v.n, v.d) + "\\right)" : fr(v.n, v.d);
  if(v.t === "r") return "\\sqrt{" + v.v + "}"; if(v.t === "e") return (v.b.t === "n" && (v.b.d !== 1 || v.b.n < 0) ? "\\left(" + fr(v.b.n, v.b.d) + "\\right)" : tA(v.b)) + "^{" + v.e + "}";
  return "\\left" + (v.k === "]" ? "[" : "(") + tS(v.s) + "\\right" + v.k; }
function tS(T){ return T.map(function(t, i){ return (i ? (t.g > 0 ? " + " : " - ") : t.g < 0 ? "-" : "") + t.f.map(function(x, j){ return (j ? (x.o === "*" ? " \\cdot " : " : ") : "") + tA(x.v, !i && !j && t.g > 0); }).join(""); }).join(""); }
function esN(T){ return T.length === 1 && T[0].f.length === 1 && T[0].f[0].v.t === "n"; }
function val(T){ var x = T[0].f[0].v; return {t: "n", n: T[0].g * x.n, d: x.d}; }
function hondo(T){ for(var i = 0; i < T.length; i++) for(var j = 0; j < T[i].f.length; j++){ var v = T[i].f[j].v; if(v.t === "e") v = v.b; if(v.t === "p") return true; } return false; }
/* un paso dentro de una suma sin paréntesis; devuelve el nombre de lo que ha hecho */
function reduce(T){ var h = "", i, j;
  T.forEach(function(t){ t.f.forEach(function(x){ var v = x.v, q; if(v.t === "e"){ q = v.b; x.v = {t: "n", n: Math.pow(q.n, v.e), d: Math.pow(q.d, v.e)}; h = "e"; } else if(v.t === "r"){ x.v = {t: "n", n: Math.round(Math.sqrt(v.v)), d: 1}; h = "e"; } }); });
  if(h) return h;
  T.forEach(function(t){ if(t.f.length < 2) return; h = "m"; var n = 1, d = 1; t.f.forEach(function(x){ if(x.o === "*"){ n *= x.v.n; d *= x.v.d; } else { n *= x.v.d; d *= x.v.n; } }); var q = Q(n, d); t.f = [{o: "*", v: {t: "n", n: q.n, d: q.d}}]; });
  if(h) return h;
  if(T.length > 1){ var m = 1; T.forEach(function(t){ m = lcm(m, t.f[0].v.d); });
    if(T.some(function(t){ return t.f[0].v.d !== m; })){ T.forEach(function(t){ var v = t.f[0].v; t.f[0].v = {t: "n", n: v.n * m / v.d, d: m}; }); return "c"; }
    var s = 0; T.forEach(function(t){ s += t.g * t.f[0].v.n; }); T.length = 1; T[0] = {g: 1, f: [{o: "*", v: {t: "n", n: s, d: m, cruda: 1}}]}; return "s"; }
  return ""; }
function quita(T){ T.forEach(function(t){ t.f.forEach(function(x){ var v = x.v, e = v.t === "e" ? v : null, p = e ? e.b : v; if(p.t !== "p") return; if(esN(p.s)){ var w = val(p.s), q = Q(w.n, w.d); w = {t: "n", n: q.n, d: q.d}; if(e) e.b = w; else x.v = w; } else quita(p.s); }); }); }
function dentro(T){ var h = ""; if(!hondo(T)) return reduce(T); T.forEach(function(t){ t.f.forEach(function(x){ var v = x.v.t === "e" ? x.v.b : x.v; if(v.t === "p") h = dentro(v.s) || h; }); }); return h; }
var NOM = {e: "Potencias y raíces", m: "Multiplicaciones y divisiones", c: "Común denominador", s: "Sumas y restas"};
K.op = function(s, sinNombre){ var T = lee(s), P = [], g = 0, ult = null; quita(T);
  while(!esN(T) && g++ < 30){ var par = hondo(T), h, f0 = T[0].f, cr = "";
    if(T.length === 1 && f0.length === 2 && f0[0].v.t === "n" && f0[1].v.t === "n" && (f0[0].v.d > 1 || f0[1].v.d > 1)){ var a = f0[0].v, b = f0[1].v, m = f0[1].o === "*", n1 = a.n * (m ? b.n : b.d) * T[0].g, d1 = a.d * (m ? b.d : b.n), q1; if(d1 < 0){ n1 = -n1; d1 = -d1; } q1 = Q(n1, d1); if(q1.d !== d1) cr = fr(n1, d1); }
    h = dentro(T); quita(T); var tx = tS(T); if(!h) break;
    var nom = par ? "Paréntesis" : NOM[h];
    if(ult && ult.nom === nom) ult.x.push(tx); else P.push(ult = {nom: nom, x: cr ? [cr, tx] : [tx]});
  }
  var v = val(T), q = Q(v.n, v.d); var fin = fr(q.n, q.d); if(!ult) P.push(ult = {nom: "Resultado", x: []}); if(ult.x[ult.x.length-1] !== fin) ult.x.push(fin);
  K.cadena = []; P.forEach(function(p){ p.x.forEach(function(t){ if(t !== K.cadena[K.cadena.length-1]) K.cadena.push(t); }); });
  K.res = q; return P.map(function(p){ var u = p.x.filter(function(t, i){ return t !== p.x[i-1]; }); return (sinNombre ? "" : p.nom + ".") + u.map(function(t){ return "$$= " + t + "$$"; }).join(""); }); };
K.tex = function(s){ return "$" + tS(lee(s)) + "$"; };
K.ltex = function(s){ return "$\\displaystyle " + tS(lee(s)) + "$"; };
/* toda la cuenta seguida, en la línea */
K.cad = function(s){ K.op(s); return "$" + tS(lee(s)) + " = " + K.cadena.join(" = ") + "$"; };
/* ejercicio con apartados: K.it("Calcula:", [["enunciado de a", "solución de a"], …]); un texto suelto es una cuenta */
K.it = function(intro, L){ var l = "abcdefgh"; L = L.map(function(x){ return typeof x === "string" ? [K.tex(x), K.cad(x)] : x; });
  return [intro + "<ol>" + L.map(function(x, i){ return "<li>" + l[i] + ") " + x[0] + "</li>"; }).join("") + "</ol>", L.map(function(x, i){ return l[i] + ") " + x[1]; })]; };
K.una = function(intro, s){ return [intro + "$$" + tS(lee(s)) + "$$", K.op(s)]; };
K.sum = function(intro, s){ return [intro + "$$" + tS(lee(s)) + "$$", K.suma(s)]; };
/* suma y resta con el mcm explicado */
K.suma = function(s){ var T = lee(s), D = T.map(function(t){ return t.f[0].v.d; }), m = D.reduce(lcm, 1), igual = D.every(function(d){ return d === m; }), P = [];
  var tot = 0, nu = T.map(function(t, i){ var v = t.f[0].v, n = v.n * m / v.d; tot += t.g * n; return (i ? (t.g > 0 ? " + " : " - ") : t.g < 0 ? "-" : "") + n; }).join("");
  var dd = D.filter(function(d, i){ return d > 1 && D.indexOf(d) === i; });
  if(!igual && dd.length < 2){ reduce(T); P.push("Escribo el número entero con denominador $" + m + "$.$$" + tS(T) + "$$"); }
  else if(!igual){ P.push("Denominador común: el mcm.$$\\text{mcm}(" + dd.join(", ") + ") = " + m + "$$"); reduce(T); P.push("Divido el mcm entre cada denominador y multiplico por el numerador.$$" + tS(T) + "$$"); }
  P.push((igual ? "Mismo denominador: opero los numeradores." : "Opero los numeradores.") + "$$\\dfrac{" + nu + "}{" + m + "} = " + sim(tot, m) + "$$"); K.res = Q(tot, m); return P; };
K.por = function(a, b, c, d){ return ["Numerador por numerador y denominador por denominador.$$" + fr(a, b) + " \\cdot " + (c < 0 ? "\\left(" + fr(c, d) + "\\right)" : fr(c, d)) + " = " + sim(a * c, b * d) + "$$"]; };
K.entre = function(a, b, c, d){ return ["Multiplico en cruz.$$" + fr(a, b) + " : " + fr(c, d) + " = \\dfrac{" + a + " \\cdot " + d + "}{" + b + " \\cdot " + c + "} = " + sim(a * d, b * c) + "$$"]; };
/* fracción de una cantidad: divido entre el denominador y multiplico por el numerador; y al revés */
K.de = function(n, d, c, u){ return "$$" + mil(c) + " : " + d + " = " + mil(c / d) + "$$" + (n > 1 ? "$$" + mil(c / d) + " \\cdot " + n + " = " + mil(c / d * n) + (u ? " \\text{ " + u + "}" : "") + "$$" : ""); };
K.total = function(n, d, c, u){ return (n > 1 ? "Una parte, $" + fr(1, d) + "$, son:$$" + c + " : " + n + " = " + c / n + "$$" : "Una parte, $" + fr(1, d) + "$, son " + c + ".<br>") + "El total, $" + fr(d, d) + "$:$$" + c / n + " \\cdot " + d + " = " + c / n * d + (u ? " \\text{ " + u + "}" : "") + "$$"; };

/* ---------- potencias de la misma base: K.mb("2","5 3 :6") es 2^5·2^3:2^6 ---------- */
K.mb = function(b, s, valor){ var E = s.split(" ").map(function(x){ return x[0] === ":" ? {r: 1, e: +x.slice(1)} : {r: 0, e: +x}; }), t = E.reduce(function(a, x){ return a + (x.r ? -x.e : x.e); }, 0);
  var op = E.map(function(x, i){ return (i ? (x.r ? " - " : " + ") : "") + (x.e < 0 && i ? "(" + x.e + ")" : x.e); }).join(""), hay = E.some(function(x){ return x.r; }), mas = E.some(function(x, i){ return i && !x.r; });
  return "Misma base: " + (mas ? "sumo los exponentes al multiplicar" : "") + (mas && hay ? " y " : "") + (hay ? (mas ? "los resto" : "resto los exponentes") + " al dividir" : "") + ".$$" + b + "^{" + op + "} = " + b + "^{" + t + "}" + (valor ? " = " + valor : "") + "$$"; };
K.mi = function(b, s, valor){ var m = /\$\$(.*)\$\$/.exec(K.mb(b, s, valor)); return K.mbt(b, s).slice(0, -1) + " = " + m[1] + "$"; };
K.mbt = function(b, s){ return "$" + s.split(" ").map(function(x, i){ return (i ? (x[0] === ":" ? " : " : " \\cdot ") : "") + b + "^{" + x.replace(":", "") + "}"; }).join("") + "$"; };

/* ---------- dibujos ---------- */
function svg(w, h, t, alt){ return '<svg class="tc-graf tc-dibujo" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + alt + '">' + t + "</svg>"; }
function txt(x, y, t, a, c, f){ return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || "middle") + '" font-size="' + (f || 26) + '" class="tc-b"' + (c ? ' fill="' + c + '"' : "") + ">" + t + "</text>"; }
function frS(x, y, s, c){ var m = /^(-?)(\d+)\/(\d+)$/.exec(s); if(!m) return txt(x, y + 9, s, "middle", c);
  return (m[1] ? txt(x - 32, y + 9, "−", "middle", c) : "") + txt(x, y - 6, m[2], "middle", c) + '<line x1="' + (x - 17) + '" x2="' + (x + 17) + '" y1="' + y + '" y2="' + y + '" stroke="' + (c || "#1b2130") + '" stroke-width="2.5"/>' + txt(x, y + 25, m[3], "middle", c); }
var COL = ["#1c3dc2", "#c81e25", "#0f7a46", "#a35d00"];
/* barras partidas: [[partes pintadas, total, etiqueta, segundo tramo pintado]] */
K.barras = function(B){ var h = 84, W = 700, s = ""; B.forEach(function(b, i){ var y = 10 + i * h, w = 560 / b[1], j; s += frS(48, y + 32, b[2] || b[0] + "/" + b[1], COL[i % 4]);
    for(j = 0; j < b[1]; j++) s += '<rect x="' + (120 + j * w) + '" y="' + y + '" width="' + w + '" height="60" fill="' + (j < b[0] ? COL[i % 4] : j < b[0] + (b[3] || 0) ? COL[(i + 1) % 4] : "#fff") + '" fill-opacity="' + (j < b[0] + (b[3] || 0) ? .8 : 1) + '" stroke="#1b2130" stroke-width="2"/>'; });
  return svg(W, B.length * h + 4, s, "Fracciones dibujadas en barras: " + B.map(function(b){ return b[2] || b[0] + "/" + b[1]; }).join(", ")); };
/* recta numérica de a hasta b con cada unidad partida en d trozos; M = [[valor, etiqueta]] */
K.recta = function(a, b, d, M){ var W = 760, x0 = 34, u = (W - 68) / (b - a), s = '<line class="tc-eje" x1="8" x2="752" y1="86" y2="86"/>', i; function X(v){ return x0 + (v - a) * u; }
  for(i = 0; i <= (b - a) * d + .01; i++){ var v = a + i / d, en = i % d === 0; s += '<line class="tc-eje" x1="' + X(v) + '" x2="' + X(v) + '" y1="' + (en ? 74 : 80) + '" y2="' + (en ? 98 : 92) + '"/>'; if(en && !(b - a > 14 && v % 2)) s += txt(X(v), 126, String(v).replace("-", "−"), "middle", "", 24).replace('class="tc-b"', b - a > 8 && v % 2 ? 'class="tc-b im"' : 'class="tc-b"'); }
  (M || []).forEach(function(m, k){ s += '<circle cx="' + X(m[0]) + '" cy="86" r="8" fill="' + COL[k % 4] + '"/>' + frS(X(m[0]), 32, m[1], COL[k % 4]); });
  return svg(W, 140, s, "Recta numérica con " + (M || []).map(function(m){ return m[1]; }).join(", ")); };
/* cuadrado de n por n */
K.cuadrado = function(n, t){ var c = 300 / n, s = "", i, j; for(i = 0; i < n; i++) for(j = 0; j < n; j++) s += '<rect x="' + (150 + i * c) + '" y="' + (10 + j * c) + '" width="' + c + '" height="' + c + '" fill="#1c3dc2" fill-opacity=".16" stroke="#1c3dc2" stroke-width="2"/>';
  return svg(700, 370, s + txt(300, 348, n + " cuadrados de lado") + txt(474, 168, t || n + "² = " + n * n, "start", "#c81e25", 32), n + " por " + n); };
/* figuras de puntos: cada figura es la lista de puntos que hay en cada fila */
K.puntos = function(F){ var W = 0, H = 0, s = "", P = 30; F.forEach(function(f){ var w = Math.max.apply(null, f) * P; f.forEach(function(n, i){ for(var j = 0; j < n; j++) s += '<circle cx="' + (W + 16 + j * P) + '" cy="' + (16 + i * P) + '" r="10" fill="#1c3dc2"/>'; }); H = Math.max(H, f.length); f.x = W + w / 2; W += w + 44; });
  if(F.length > 1) F.forEach(function(f, i){ s += txt(f.x, H * P + 34, i + 1 + ".ª", "middle", "", 22); }); return svg(W - 20, H * P + 48, s, "Figuras de puntos"); };
/* una fórmula grande como dibujo de una ficha */
K.g = function(t){ return '<div class="tc-pizarrin">$$' + t.split("||").join("$$$$") + "$$</div>"; };

/* ---------- montaje de un tema ---------- */
K.tema = function(curso, pagina, tema, intro, A){ window.TEMA = {curso: curso, pagina: pagina, tema: tema, intro: intro, control: [], preguntas: [], secciones: [], apartados: A.map(function(a){
  return {t: a.t, d: a.d, detras: a.o, videos: a.videos, fichas: a.f.map(function(f){ return {t: f[0], h: f[1], g: f[2], lab: f[3]}; }), ejercicios: a.e.map(function(e){ return {t: e[0], en: e[1], p: e[2], g: e[3]}; }), clase: a.c}; })}; };
/* batería: apartado, enunciado, pasos, tipo, respuesta (número, o lista con la buena la primera), unidad, pista, gráfica, pregunta (si no es el enunciado) */
K.bat = function(a, en, p, tipo, r, u, pista, g, q){ var D = window.TEMA, k = D.control.length % 3, o = Array.isArray(r) ? r.slice(k).concat(r.slice(0, k)) : 0;
  /* en la batería resuelta las opciones van en el enunciado. Si son gráficas, tema-clase.js las dibuja donde pone @@n@@ */
  D.control.push([en + (o ? (o.every(function(x){ return typeof x !== "string"; }) ? '<ol class="tc-opg">' : "<ol>") + o.map(function(x, i){ return "<li>" + "ABC"[i] + ") " + (typeof x === "string" ? x : "@@" + (D.opgraf = D.opgraf || []).push(x) + "@@") + "</li>"; }).join("") + "</ol>" : ""), p, g || null, tipo]); D.preguntas.push([q || en, r, Array.isArray(r) ? 0 : u, pista]); D.secciones[a - 1] = (D.secciones[a - 1] || 0) + 1; };
window.K = K;
})();
