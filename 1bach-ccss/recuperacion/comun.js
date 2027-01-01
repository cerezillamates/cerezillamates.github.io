/* Ayudas de las dos pruebas de 1.º de Bachillerato pendiente. Se carga detrás de relacion.js y dibujos.js */
(function(){
var R = String.raw, E = REL.E, AZ = DIB.AZ, RO = DIB.RO, VE = DIB.VE;
["numeros/1|Intervalos y valor absoluto", "numeros/2|Radicales", "numeros/3|Logaritmos", "financiera/1|Porcentajes e índices de variación", "financiera/2|Interés simple y compuesto", "financiera/3|Anualidades: ahorrar y devolver un préstamo",
 "polinomios/1|Operaciones y división", "polinomios/2|Teorema del resto", "polinomios/3|Factorizar", "polinomios/4|Fracciones algebraicas", "ecuaciones/1|Ecuaciones", "ecuaciones/2|Exponenciales y logarítmicas", "ecuaciones/3|Sistemas y método de Gauss", "ecuaciones/4|Problemas con sistemas",
 "inecuaciones/1|Primer y segundo grado", "inecuaciones/2|Racionales y sistemas con una incógnita", "inecuaciones/3|Con dos incógnitas", "funciones/1|Dominio, cortes y operaciones", "funciones/2|Funciones elementales", "funciones/3|Funciones a trozos y valor absoluto", "funciones/4|Interpolación y problemas",
 "limites/1|Límite de una función", "limites/2|Indeterminaciones", "limites/3|Asíntotas", "limites/4|Continuidad",
 "derivadas/1|Tasa de variación y derivada", "derivadas/2|Reglas de derivación", "derivadas/3|Recta tangente", "derivadas/4|Crecimiento, extremos y optimización",
 "bidimensional/1|Una variable", "bidimensional/2|Tablas y covarianza", "bidimensional/3|Correlación", "bidimensional/4|Regresión lineal y cuadrática"
].forEach(function(x){ x = x.split("|"); REL.fichas["1bach-ccss:" + x[0]] = x[1]; });
REL.fichas["2bach-ccss/analisis/curvatura.html"] = "Curvatura y puntos de inflexión (2.º de Bachillerato)";
REL.fichas["4eso:numeros/3"] = "Aproximaciones y errores (4.º ESO)";
function B(k){ return "1bach-ccss:" + k; }
var res = function(t){ return "<p class='r-res'>" + t + "</p>"; };
var D = function(t){ return "$\\displaystyle " + t + "$"; };
/* P("enunciado", "renglón", …) cuenta · Q("ecuación", "renglón", …) ecuación; [texto] intercala una frase o un dibujo */
var P = function(en){ var L = [].slice.call(arguments, 1); return [D(en), "$$\\begin{aligned}&" + L.join("\\\\&= ") + "\\end{aligned}$$"]; };
var Q = function(en){ return [D(en), pasos([].slice.call(arguments, 1))]; };
function pasos(L){ var h = "", b = []; function cierra(){ if(b.length) h += E.apply(null, b); b = []; } L.forEach(function(x){ if(Array.isArray(x)){ cierra(); h += /^</.test(x[0]) ? x[0] : "<p>" + x[0] + "</p>"; } else b.push(x); }); cierra(); return h; }
var S = function(){ return R`\left\{\begin{aligned}` + [].slice.call(arguments).join(R`\\`) + R`\end{aligned}\right.`; };
var sis = function(en){ return [D(en), pasos([].slice.call(arguments, 1))]; };
var TI = "#1b2130";
function sv(w, h, s, alt){ return ['<div class="r-fig"><svg class="tc-graf" style="max-width:' + w + 'px" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + alt + '">' + s + "</svg></div>"]; }
function tx(x, y, t, c){ return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="20" class="tc-b"' + (c ? ' fill="' + c + '"' : "") + ">" + String(t).replace(/-/g, "−") + "</text>"; }
/* recta real: REC([[a, b, cerrado en a, cerrado en b], …], marcas); null = infinito */
function REC(I, M){ var a = Math.min.apply(null, M) - 1.6, b = Math.max.apply(null, M) + 1.6, X = function(v){ return +(12 + (v - a) / (b - a) * 296).toFixed(1); }, s = '<path d="M4 26H316" stroke="' + TI + '" stroke-width="2"/>';
  I.forEach(function(q){ s += '<path d="M' + (q[0] === null ? 4 : X(q[0])) + " 26H" + (q[1] === null ? 316 : X(q[1])) + '" stroke="' + AZ + '" stroke-width="7" stroke-opacity=".7"/>'; });
  M.forEach(function(m){ s += tx(X(m), 58, m); }); I.forEach(function(q){ [[q[0], q[2]], [q[1], q[3]]].forEach(function(e){ if(e[0] !== null) s += '<circle cx="' + X(e[0]) + '" cy="26" r="7" fill="' + (e[1] ? AZ : "#fff") + '" stroke="' + AZ + '" stroke-width="3"/>'; }); });
  return sv(320, 66, s, "Intervalo en la recta real")[0]; }
/* parábola para mirar el signo: abierta hacia arriba (1) o hacia abajo (−1) y sus cortes (2, 1 o ninguno) */
function PAR(a, r){ var n = r.length, W = 230, s = "", Pt = [], x, y0 = 66, f = n === 2 ? function(u){ return a * (u * u - 1) * 34; } : n === 1 ? function(u){ return a * u * u * 30; } : function(u){ return a * (u * u * 24 + 16); }, k = n === 2 ? 48 : 40;
  s += '<path d="M6 ' + y0 + "H224" + '" stroke="' + TI + '" stroke-width="2"/>'; var m = n === 2 ? 1.62 : n === 1 ? 1.35 : 1.3; for(x = -m; x <= m + 1e-9; x += m / 24) Pt.push((115 + x * k).toFixed(1) + "," + (y0 - f(x)).toFixed(1));
  s += '<polyline points="' + Pt.join(" ") + '" fill="none" stroke="' + RO + '" stroke-width="3.2"/>';
  var u = a > 0 ? "+" : "−", d = a > 0 ? "−" : "+", yl = a > 0 ? y0 + 24 : y0 - 10; if(n === 2){ s += '<circle cx="67" cy="66" r="5" fill="' + TI + '"/><circle cx="163" cy="66" r="5" fill="' + TI + '"/>' + tx(a > 0 ? 58 : 58, yl, r[0]) + tx(172, yl, r[1]) + tx(22, y0 - 12, u, AZ) + tx(208, y0 - 12, u, AZ) + tx(115, a > 0 ? y0 + 22 : y0 - 8, d, AZ); }
  else if(n === 1) s += '<circle cx="115" cy="66" r="5" fill="' + TI + '"/>' + tx(115, y0 + 26, r[0]) + tx(40, y0 - 12, u, AZ) + tx(190, y0 - 12, u, AZ); else s += tx(40, y0 - 12, u, AZ) + tx(190, y0 - 12, u, AZ);
  return sv(W, 124, s, "Parábola " + (a > 0 ? "abierta hacia arriba" : "abierta hacia abajo") + (n ? ", que corta al eje X en " + r.join(" y ") : ", que no corta al eje X")); }
/* tabla de signos: SG(["-2", "3"], [["$x + 2$", "-++"], …]) */
function SG(C, F){ var I = ["-\\infty"].concat(C, ["+\\infty"]), h = "<tr><th></th>", i; for(i = 0; i < I.length - 1; i++) h += "<th>$(" + I[i] + ", " + I[i + 1] + ")$</th>"; return ['<table class="r-cua">' + h + "</tr>" + F.map(function(f){ return "<tr><td>" + f[0] + "</td>" + f[1].split("").map(function(q){ return "<td>$" + q + "$</td>"; }).join("") + "</tr>"; }).join("") + "</table>"]; }
/* Ruffini con los coeficientes y el número */
function RU(c, a){ var b = [c[0]], p = [""], i; for(i = 1; i < c.length; i++){ p[i] = b[i - 1] * a; b[i] = c[i] + p[i]; } var u = c.length - 1;
  return R`$$\begin{array}{r|` + c.map(function(_, i){ return i === u && i ? "|r" : "r"; }).join("") + "}&" + c.join("&") + R`\\` + a + "&" + p.join("&") + R`\\\hline&` + b.join("&") + R`\end{array}$$`; }
/* gráfica cuadrada; cada curva = [función, desde, hasta, color, a trazos] y se corta donde se sale */
function F(o){ var c = []; (o.r || []).forEach(function(r){ c.push({l: r[0], f: r[1] || AZ}); });
  (o.f || []).forEach(function(q){ var L = [], i, x, y, N = 240; function fin(){ if(L.length > 1) c.push({l: L, c: q[3], d: q[4]}); L = []; } for(i = 0; i <= N; i++){ x = q[1] + (q[2] - q[1]) * i / N; y = q[0](x); if(isFinite(y) && y >= o.y[0] - 1e-9 && y <= o.y[1] + 1e-9) L.push([x, y]); else fin(); } fin(); });
  (o.v || []).forEach(function(v){ c.push({l: [[v, o.y[0]], [v, o.y[1]]], c: VE, d: 1}); }); (o.h || []).forEach(function(v){ c.push({l: [[o.x[0], v], [o.x[1], v]], c: VE, d: 1}); });
  var W = 300, H = Math.round((W - 16) * (o.y[1] - o.y[0]) / (o.x[1] - o.x[0])) + 16; return ['<div class="r-fig">' + DIB.graf({w: W, h: o.alto || H, i: 8, a: 8, b: 8, de: 8, x: o.x, y: o.y, xt: o.xt, yt: o.yt, z: 16, c: c, p: o.p, alt: o.alt}) + "</div>"]; }
var paso = function(){ return pasos([].slice.call(arguments)); };
window.BAC = {R: R, E: E, AZ: AZ, RO: RO, VE: VE, B: B, res: res, D: D, P: P, Q: Q, pasos: pasos, S: S, sis: sis, TI: TI, sv: sv, tx: tx, REC: REC, PAR: PAR, SG: SG, RU: RU, F: F, paso: paso};
})();
