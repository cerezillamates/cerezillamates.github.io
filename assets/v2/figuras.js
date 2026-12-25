/* Figuras de geometría y de probabilidad, dibujadas a escala con las medidas que se le dan. Se carga detrás de calculos.js.
   G.f([elementos]) dibuja: ["p",puntos,{lados,f}] polígono con el nombre de cada lado por fuera · ["l",puntos,{d,c}] línea (d: a trazos)
   ["c",x,y,r,{f}] círculo · ["s",x,y,r,a0,a1,{f}] sector en grados · ["t",x,y,texto] · ["r",vértice,p1,p2] ángulo recto · ["g",vértice,p1,p2,nombre] ángulo
   ["n",p1,p2,texto,lado] nombre de un segmento (lado 1 o -1) · ["o",x,y,nombre,dx,dy] punto con nombre
   Atajos: G.rect(b,c,h) triángulo rectángulo · G.caja · G.cil · G.cono · G.pir · G.esf · G.arbol · G.urna · G.ruleta · G.venn · G.dados
   Cuentas: G.n(número, decimales) · G.hip(b,c,u) · G.cat(a,b,u) */
(function(){
"use strict";
var AZ = "#1c3dc2", RO = "#c81e25", VE = "#0f7a46", TI = "#1b2130", W = 420, M = 44, PI = Math.PI;
var COL = {rojo: RO, azul: AZ, verde: "#0f7a46", blanco: "#ffffff", negro: "#1b2130", gris: "#b9c1d3", amarillo: "#f2b600"};
function txt(x, y, t, c, a, z){ return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (a || "middle") + '" dominant-baseline="central" font-size="' + (z || 25) + '" class="tc-b"' + (c ? ' fill="' + c + '"' : "") + ">" + t + "</text>"; }
function caja(w, h, s, alt){ return '<svg class="tc-graf tc-figura" viewBox="0,0,' + w + "," + Math.ceil(h) + '" role="img" aria-label="' + (alt || "Figura con sus medidas") + '">' + s + "</svg>"; }
function f(E, o){ o = o || {}; var X = [], Y = [];
  function u(p){ X.push(p[0]); Y.push(p[1]); }
  E.forEach(function(e){ if(e[0] === "p" || e[0] === "l") e[1].forEach(u); else if(e[0] === "c" || e[0] === "s"){ u([e[1] - e[3], e[2] - e[3]]); u([e[1] + e[3], e[2] + e[3]]); } else if(e[0] === "t" || e[0] === "o") u([e[1], e[2]]); });
  var x0 = Math.min.apply(0, X), x1 = Math.max.apply(0, X), y0 = Math.min.apply(0, Y), y1 = Math.max.apply(0, Y), mx = o.mx || 76, k = Math.min((W - 2 * mx) / (x1 - x0 || 1), ((o.alto || 290) - 2 * M) / (y1 - y0 || 1)), H = (y1 - y0) * k + 2 * M, ox = (W - (x1 - x0) * k) / 2;
  function P(p){ return [ox + (p[0] - x0) * k, H - M - (p[1] - y0) * k]; }
  function pts(L){ return L.map(function(p){ p = P(p); return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }
  function ang(v, a, b, r){ var V = P(v), A = P(a), B = P(b), t = Math.atan2(A[1] - V[1], A[0] - V[0]), s = Math.atan2(B[1] - V[1], B[0] - V[0]), d = s - t; while(d > PI) d -= 2 * PI; while(d < -PI) d += 2 * PI; return {V: V, t: t, d: d, s: s, r: r}; }
  function medio(a, b, t, l, c){ var A = P(a), B = P(b), dx = B[0] - A[0], dy = B[1] - A[1], n = Math.sqrt(dx*dx + dy*dy) || 1, nx = -dy / n * l, ny = dx / n * l, q = 17 + Math.abs(nx) * (5.6 * String(t).length); return txt((A[0] + B[0]) / 2 + nx * q, (A[1] + B[1]) / 2 + ny * q, t, c || TI); }
  var s = "", T = "";
  E.forEach(function(e){ var q = e[e.length - 1]; q = q && typeof q === "object" && !Array.isArray(q) ? q : {};
    if(e[0] === "p"){ var L = e[1], cx = 0, cy = 0; s += '<polygon points="' + pts(L) + '" fill="' + (q.f === 0 ? "none" : COL[q.f] || AZ) + '" fill-opacity="' + (q.o || .13) + '" stroke="' + (COL[q.c] || AZ) + '" stroke-width="3" stroke-linejoin="round"/>';
      L.forEach(function(p){ cx += p[0] / L.length; cy += p[1] / L.length; });
      (q.lados || []).forEach(function(t, i){ if(!t) return; var a = L[i], b = L[(i + 1) % L.length], cr = (b[0] - a[0]) * (cy - a[1]) - (b[1] - a[1]) * (cx - a[0]); T += medio(a, b, t, cr > 0 ? 1 : -1); }); }
    else if(e[0] === "l") s += '<polyline points="' + pts(e[1]) + '" fill="none" stroke="' + (COL[q.c] || TI) + '" stroke-width="' + (q.w || 2.6) + '"' + (q.d ? ' stroke-dasharray="7 6"' : "") + ' stroke-linejoin="round" stroke-linecap="round"/>';
    else if(e[0] === "c"){ var c = P([e[1], e[2]]); s += '<circle cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" r="' + (e[3] * k).toFixed(1) + '" fill="' + (q.f === 0 ? "none" : COL[q.f] || AZ) + '" fill-opacity="' + (q.o || .13) + '" stroke="' + (COL[q.c] || AZ) + '" stroke-width="3"/>'; }
    else if(e[0] === "s"){ var z = [[e[1], e[2]]], i; for(i = 0; i <= 60; i++){ var t = (e[4] + (e[5] - e[4]) * i / 60) * PI / 180; z.push([e[1] + e[3] * Math.cos(t), e[2] + e[3] * Math.sin(t)]); } s += '<polygon points="' + pts(z) + '" fill="' + (COL[q.f] || AZ) + '" fill-opacity="' + (q.o || .2) + '" stroke="' + (COL[q.c] || AZ) + '" stroke-width="3" stroke-linejoin="round"/>'; }
    else if(e[0] === "t"){ var a = P([e[1], e[2]]); T += txt(a[0], a[1], e[3], COL[q.c] || TI, "middle", q.z); }
    else if(e[0] === "n") T += medio(e[1], e[2], e[3], e[4] || 1, COL[q.c]);
    else if(e[0] === "o"){ var b = P([e[1], e[2]]); s += '<circle cx="' + b[0].toFixed(1) + '" cy="' + b[1].toFixed(1) + '" r="4.5" fill="' + TI + '"/>'; if(e[3]) T += txt(b[0] + (e[4] || 0), b[1] + (e[5] || 0), e[3], TI); }
    else if(e[0] === "r"){ var g = ang(e[1], e[2], e[3]), d = 15, A = [g.V[0] + d * Math.cos(g.t), g.V[1] + d * Math.sin(g.t)], B = [g.V[0] + d * Math.cos(g.s), g.V[1] + d * Math.sin(g.s)]; s += '<polyline points="' + [A, [A[0] + B[0] - g.V[0], A[1] + B[1] - g.V[1]], B].map(function(p){ return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" fill="none" stroke="' + RO + '" stroke-width="2.4"/>'; }
    else if(e[0] === "g"){ var h = ang(e[1], e[2], e[3]), r = 30, w = h.t + h.d / 2, D = r + (q.sep || 24); s += '<path d="M' + (h.V[0] + r * Math.cos(h.t)).toFixed(1) + " " + (h.V[1] + r * Math.sin(h.t)).toFixed(1) + " A" + r + " " + r + " 0 0 " + (h.d > 0 ? 1 : 0) + " " + (h.V[0] + r * Math.cos(h.s)).toFixed(1) + " " + (h.V[1] + r * Math.sin(h.s)).toFixed(1) + '" fill="none" stroke="' + RO + '" stroke-width="2.6"/>'; T += txt(h.V[0] + D * Math.cos(w), h.V[1] + D * Math.sin(w), e[4], RO, "middle", 22); } });
  return caja(W, H, s + T, o.alt); }
function elipse(cx, cy, rx, ry, a, b){ var L = [], i; for(i = 0; i <= 40; i++){ var t = (a + (b - a) * i / 40) * PI / 180; L.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]); } return L; }
var G = {f: f};
/* triángulo rectángulo con catetos b (horizontal) y c (vertical); N = [nombre b, nombre hipotenusa, nombre c] */
G.rect = function(b, c, N){ return f([["p", [[0,0],[b,0],[0,c]], {lados: N}], ["r", [0,0],[b,0],[0,c]]]); };
G.caja = function(a, b, c, N){ var x = b * .42, y = b * .36, F = [[0,0],[a,0],[a,c],[0,c]]; N = N || []; return f([["p", F, {}], ["l", [[a,0],[a+x,y],[a+x,c+y],[x,c+y],[0,c]]], ["l", [[a,c],[a+x,c+y]]], ["l", [[0,0],[x,y],[a+x,y]], {d:1}], ["l", [[x,y],[x,c+y]], {d:1}], ["n", [0,0],[a,0], N[0] || "", 1], ["n", [a,0],[a+x,y], N[1] || "", 1], ["n", [0,0],[0,c], N[2] || "", -1]], {mx: 84}); };
G.cil = function(r, h, N){ var q = r * .4; return f([["l", elipse(0,h,r,q,0,360), {c:"azul",w:3}], ["l", elipse(0,0,r,q,180,360), {c:"azul",w:3}], ["l", elipse(0,0,r,q,0,180), {d:1}], ["l", [[-r,0],[-r,h]], {c:"azul",w:3}], ["l", [[r,0],[r,h]], {c:"azul",w:3}], ["l", [[0,h],[r,h]], {c:"rojo"}], ["t", r*.5, h-q*.48, N[0]], ["n", [r,0],[r,h], N[1], 1]]); };
G.cono = function(r, h, N){ var q = r * .28; return f([["l", elipse(0,0,r,q,180,360), {c:"azul",w:3}], ["l", elipse(0,0,r,q,0,180), {d:1}], ["l", [[-r,0],[0,h],[r,0]], {c:"azul",w:3}], ["l", [[0,h],[0,0],[r,0]], {c:"rojo",d:1}], ["r", [0,0],[r,0],[0,h]], ["n", [0,0],[r,0], N[0], 1], ["n", [0,0],[0,h * .6], N[1], -1], ["n", [r,0],[0,h], N[2] || "", 1]]); };
/* pirámide de base cuadrada: lado a, altura h; N = [lado, altura, apotema] */
G.pir = function(a, h, N){ var x = a * .42, y = a * .36, c = [(a + x) / 2, y / 2], v = [c[0], c[1] + h], m = [a + x / 2, y / 2]; return f([["p", [[0,0],[a,0],v], {}], ["l", [[a,0],[a+x,y],v]], ["l", [[0,0],[x,y],[a+x,y]], {d:1}], ["l", [[x,y],v], {d:1}], ["l", [v,c], {c:"rojo",d:1}], ["l", [c,m], {c:"rojo",d:1}], ["l", [m,v], {c:"verde"}], ["n", [0,0],[a,0], N[0], 1], ["n", c, [c[0], c[1] + h * .5], N[1], -1], ["n", m, v, N[2] || "", 1, {c:"verde"}]]); };
G.esf = function(r, N){ return f([["c", 0, 0, r, {}], ["l", elipse(0,0,r,r*.28,180,360), {c:"azul"}], ["l", elipse(0,0,r,r*.28,0,180), {d:1}], ["l", [[0,0],[r,0]], {c:"rojo"}], ["o", 0, 0, ""], ["n", [0,0],[r,0], N, -1]], {alto: 260}); };
/* árbol de dos o tres pisos: [[resultado, probabilidad, [hijos]], …] */
G.arbol = function(R){ var hojas = 0, s = "", piso = 0; (function m(L, d){ piso = Math.max(piso, d); L.forEach(function(n){ if(n[2]) m(n[2], d + 1); else hojas++; }); })(R, 1);
  var A = 74, w = 190, y = 0; function fr(t, x, y0){ var q = /^(\d+)\/(\d+)$/.exec(t); return q ? '<rect x="' + (x - 17) + '" y="' + (y0 - 25) + '" width="34" height="50" fill="#fff" opacity=".9"/>' + txt(x, y0 - 12, q[1], RO, "middle", 21) + '<line x1="' + (x - 13) + '" x2="' + (x + 13) + '" y1="' + y0 + '" y2="' + y0 + '" stroke="' + RO + '" stroke-width="2"/>' + txt(x, y0 + 13, q[2], RO, "middle", 21) : txt(x, y0 - 14, t, RO, "middle", 21); }
  function pon(L, d){ return L.map(function(n){ var c = n[2] ? pon(n[2], d + 1) : null, yy = c ? (c[0] + c[c.length - 1]) / 2 : (y += A) - A / 2, x = 16 + d * w; if(c) c.forEach(function(q, i){ s += raya(x + 34, yy, x + w - 30, q, n[2][i][1]); }); s += txt(x, yy, n[0], TI, "middle", 25); return yy; }); }
  function raya(x1, y1, x2, y2, t){ return '<line x1="' + x1 + '" y1="' + y1.toFixed(1) + '" x2="' + x2 + '" y2="' + y2.toFixed(1) + '" stroke="' + AZ + '" stroke-width="2.6"/>' + fr(t, x1 + (x2 - x1) * .6, y1 + (y2 - y1) * .6 + (y2 < y1 - 1 ? -7 : y2 > y1 + 1 ? 7 : 0)); }
  var Y = pon(R, 1), c = (Y[0] + Y[Y.length - 1]) / 2; Y.forEach(function(q, i){ s = raya(18, c, 16 + w - 30, q, R[i][1]) + s; });
  return caja(60 + piso * w, hojas * A, s, "Diagrama de árbol"); };
/* urna: [["rojo",3],["azul",2]] */
G.urna = function(B){ var L = [], s = ""; B.forEach(function(b){ for(var i = 0; i < b[1]; i++) L.push(b[0]); }); var n = Math.min(5, Math.ceil(Math.sqrt(L.length * 1.6))), fl = Math.ceil(L.length / n), h = fl * 46 + 40, w = n * 46 + 34, x0 = (W - w) / 2;
  L.forEach(function(c, i){ var q = Math.floor(i / n), en = q === fl - 1 ? L.length - q * n : n, x = W / 2 + (i % n - (en - 1) / 2) * 46, y = h - 32 - q * 46; s += '<circle cx="' + x + '" cy="' + y + '" r="20" fill="' + COL[c] + '" stroke="#1b2130" stroke-width="2"/>'; });
  return caja(W, h + 8, '<path d="M' + x0 + " 8V" + (h - 14) + "a14 14 0 0 0 14 14H" + (x0 + w - 14) + "a14 14 0 0 0 14-14V8" + '" fill="none" stroke="#1b2130" stroke-width="4" stroke-linecap="round"/>' + s, "Urna con " + B.map(function(b){ return b[1] + " bolas de color " + b[0]; }).join(", ")); };
/* ruleta con sectores iguales: [["1","rojo"],["2","azul"]] */
G.ruleta = function(S){ var n = S.length, s = "", r = 110, c = 125; S.forEach(function(q, i){ var a = 2 * PI * i / n - PI / 2, b = 2 * PI * (i + 1) / n - PI / 2, m = (a + b) / 2; s += '<path d="M' + c + " " + c + "L" + (c + r * Math.cos(a)).toFixed(1) + " " + (c + r * Math.sin(a)).toFixed(1) + "A" + r + " " + r + " 0 0 1 " + (c + r * Math.cos(b)).toFixed(1) + " " + (c + r * Math.sin(b)).toFixed(1) + 'Z" fill="' + COL[q[1]] + '" fill-opacity=".25" stroke="#1b2130" stroke-width="2.4"/>' + txt(c + r * .66 * Math.cos(m), c + r * .66 * Math.sin(m), q[0]); }); return caja(250, 250, s, "Ruleta con " + n + " sectores iguales"); };
/* dos sucesos: nombres y cuántos hay solo en A, en los dos, solo en B y fuera */
/* cuadrícula de -n a n con los números en los ejes, y encima los elementos E. ["v",p,q,{c}] es un vector */
G.ejes = function(n, E, op){ var L = [], i; for(i = -n; i <= n; i++) if(i){ L.push(["l", [[i,-n],[i,n]], {w:.7,c:"gris"}], ["l", [[-n,i],[n,i]], {w:.7,c:"gris"}]); }
  L.push(["l", [[-n,0],[n,0]], {w:2.4}], ["l", [[0,-n],[0,n]], {w:2.4}]); for(i = -n; i <= n; i++) if(i){ L.push(["t", i, -.42, i < 0 ? "−" + -i : i, {z:16}], ["t", -.42, i, i < 0 ? "−" + -i : i, {z:16}]); }
  L.push(["t", n - .15, .5, "X", {z:19}], ["t", .45, n - .1, "Y", {z:19}]);
  E.forEach(function(e){ if(e[0] !== "v"){ L.push(e); return; } var p = e[1], r = e[2], a = Math.atan2(r[1]-p[1], r[0]-p[0]), c = (e[3] || {}).c || "rojo", d = .45; function w(g){ return [r[0] - d*Math.cos(a+g), r[1] - d*Math.sin(a+g)]; } L.push(["l", [p, r], {c:c,w:3.2}], ["l", [w(.45), r, w(-.45)], {c:c,w:3.2}]); });
  op = op || {}; return f(L, {alto: op.alto || 420, mx: 30, alt: op.alt || "Ejes de coordenadas con la figura"}); };
/* diagrama de barras: B = [["0",3],["1",5]...], paso de la escala y nombres de los ejes */
G.bar = function(B, paso, ex, ey){ var m = Math.ceil(Math.max.apply(null, B.map(function(b){ return b[1]; })) / paso) * paso, h = 190, x0 = 60, u = (W - x0 - 14) / B.length, a = Math.min(u * .55, 46), s = "", v; for(v = 0; v <= m; v += paso){ var y = 228 - v / m * h; s += '<line x1="' + x0 + '" x2="' + (W - 8) + '" y1="' + y + '" y2="' + y + '" stroke="' + (v ? "#cfd5e3" : TI) + '" stroke-width="' + (v ? 1.4 : 2.6) + '"/>' + (m / paso > 6 && v / paso % 2 ? "" : txt(x0 - 10, y, v, TI, "end", 20)); }
  s += '<line x1="' + x0 + '" x2="' + x0 + '" y1="228" y2="34" stroke="' + TI + '" stroke-width="2.6"/>'; B.forEach(function(b, i){ var c = x0 + u * (i + .5), y = 228 - b[1] / m * h; s += '<rect x="' + (c - a / 2).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + a.toFixed(1) + '" height="' + (228 - y).toFixed(1) + '" fill="' + AZ + '" fill-opacity=".8"/>' + txt(c, 246, b[0], TI, "middle", 20); });
  return caja(W, 286, s + txt(x0 - 44, 14, ey, TI, "start", 19) + txt((x0 + W) / 2, 273, ex, TI, "middle", 19), "Diagrama de barras: " + B.map(function(b){ return b[0] + ", " + b[1]; }).join("; ")); };
G.venn = function(a, b, n){ return caja(W, 250, '<rect x="6" y="6" width="408" height="238" rx="8" fill="none" stroke="#1b2130" stroke-width="2.6"/><circle cx="160" cy="130" r="88" fill="' + AZ + '" fill-opacity=".16" stroke="' + AZ + '" stroke-width="3"/><circle cx="262" cy="130" r="88" fill="' + RO + '" fill-opacity=".14" stroke="' + RO + '" stroke-width="3"/>' + txt(62, 40, a, AZ) + txt(362, 40, b, RO) + txt(122, 130, n[0]) + txt(211, 130, n[1], "", "middle", String(n[1]).length > 6 ? 18 : 25) + txt(302, 130, n[2]) + txt(396, 216, n[3], "", "end", 22), "Diagrama de los sucesos " + a + " y " + b); };
/* las 36 sumas de dos dados */
G.dados = function(op){ var F = [["", 1, 2, 3, 4, 5, 6]], i, j; for(i = 1; i < 7; i++){ var r = ["" + i]; for(j = 1; j < 7; j++) r.push(op ? op(i, j) : i + j); F.push(r); } return TABLA(F); };
/* ---------- cuentas ---------- */
function n(v, d, fijo){ d = d === undefined ? 2 : d; v = +v.toFixed(d); var p = (fijo ? Math.abs(v).toFixed(d) : String(Math.abs(v))).split("."); if(p[0].length > 4) p[0] = p[0].replace(/\B(?=(\d{3})+$)/g, "\\,"); return (v < 0 ? "-" : "") + p.join("{,}"); }
function raiz(v, u){ var r = Math.sqrt(v), e = Math.abs(r - +r.toFixed(3)) < 1e-9; return (e ? " = " : " \\approx ") + (e ? n(r, 3) : n(r, 2, true)) + (u ? " \\text{ " + u + "}" : ""); }
G.n = n; G.raiz = raiz;
G.hip = function(b, c, u, x){ x = x || "a"; return "$$" + x + "^2 = " + n(b) + "^2 + " + n(c) + "^2 = " + n(b*b, 4) + " + " + n(c*c, 4) + " = " + n(b*b + c*c, 4) + "$$$$" + x + " = \\sqrt{" + n(b*b + c*c, 4) + "}" + raiz(+(b*b + c*c).toFixed(6), u) + "$$"; };
G.cat = function(a, b, u, x){ x = x || "c"; return "$$" + x + "^2 = " + n(a) + "^2 - " + n(b) + "^2 = " + n(a*a, 4) + " - " + n(b*b, 4) + " = " + n(a*a - b*b, 4) + "$$$$" + x + " = \\sqrt{" + n(a*a - b*b, 4) + "}" + raiz(+(a*a - b*b).toFixed(6), u) + "$$"; };
/* número por π, exacto y aproximado: G.pi(36,"cm^2") */
G.pi = function(k, u){ var t = u ? u.replace(/^(\w+)\^(\d)$/, " \\text{ $1}^$2").replace(/^(\w+)$/, " \\text{ $1}") : ""; return (k === 1 ? "" : n(k, 4)) + "\\pi" + " \\approx " + n(k * PI, 2, true) + t; };
window.G = G;
})();
