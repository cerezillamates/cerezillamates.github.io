/* Cuentas paso a paso de 4.º ESO y 1.º Bachillerato. Se carga detrás de calculos.js, algebra.js y figuras.js.
   L.ec2(1,-5,6) resuelve la ecuación de segundo grado · L.ec2("sol",…) solo las soluciones · L.pol([1,0,-4]) → x^2 - 4 · L.f(6,4) → 3/2
   L.bic(1,-5,4) bicuadrada · L.recta(p,q) recta por dos puntos · L.sg(cortes, signos, nombre) tabla de signos
   L.dos(X,Y) variable estadística bidimensional · L.bin(n,p,k) binomial · L.phi(z) tabla de la normal · L.comb(n,k) */
(function(){
"use strict";
var mil = K.mil, gcd = K.gcd, L = {};
function n(v, d){ return G.n(v, d === undefined ? 4 : d); }
L.n = n;
L.f = function(a, b){ if(b < 0){ a = -a; b = -b; } var g = gcd(a, b) || 1; return K.fr(a / g, b / g); };
L.pol = function(c, v){ v = v || "x"; var g = c.length - 1, s = ""; c.forEach(function(k, i){ if(!k) return; var e = g - i, a = Math.abs(k); s += (s ? (k < 0 ? " - " : " + ") : k < 0 ? "-" : "") + (a === 1 && e ? "" : n(a)) + (e ? v + (e > 1 ? "^" + e : "") : ""); }); return s || "0"; };
function p(k){ return k < 0 ? "(" + n(k) + ")" : n(k); }
L.p = p;
/* raíz cuadrada simplificada: [fuera, dentro] */
function raiz(D){ var f = 1, i; for(i = 2; i * i <= D; i++) while(D % (i * i) === 0){ D /= i * i; f *= i; } return [f, D]; }
L.rz = function(D){ var r = raiz(D); return (r[0] > 1 || r[1] === 1 ? r[0] : "") + (r[1] > 1 ? "\\sqrt{" + r[1] + "}" : ""); };
L.ec2 = function(a, b, c, v){ v = v || "x"; var D = b * b - 4 * a * c, r = Math.sqrt(D), nb = -b, s = "$$" + L.pol([a, b, c], v) + " = 0$$$$" + v + " = \\dfrac{" + n(nb) + " \\pm \\sqrt{" + p(b) + "^2 - 4 \\cdot " + p(a) + " \\cdot " + p(c) + "}}{2 \\cdot " + p(a) + "} = \\dfrac{" + n(nb) + " \\pm \\sqrt{" + n(D) + "}}{" + n(2 * a) + "}$$";
  if(D < 0) return s + "La raíz de un número negativo no existe: <b>no tiene solución real</b>.";
  if(D === 0) return s + "$$" + v + " = " + L.f(nb, 2 * a) + "$$";
  if(r % 1) { var q = raiz(D), g = gcd(gcd(nb, q[0]), 2 * a); if(q[0] === 1) return s; var de = 2 * a / g, fu = q[0] / g; return s + "$$" + v + " = \\dfrac{" + nb + " \\pm " + L.rz(D) + "}{" + 2 * a + "} = " + (de === 1 ? nb / g + " \\pm " + (fu > 1 ? fu : "") + "\\sqrt{" + q[1] + "}" : "\\dfrac{" + nb / g + " \\pm " + (fu > 1 ? fu : "") + "\\sqrt{" + q[1] + "}}{" + de + "}") + "$$"; }
  function sol(i, sg, w){ var t = nb + sg * r, q = L.f(t, 2 * a), d = "\\dfrac{" + n(nb) + (sg > 0 ? " + " : " - ") + r + "}{" + n(2 * a) + "}"; return v + "_" + i + " = " + d + " = " + q; }
  return s + "$$" + sol(1, 1) + " \\qquad " + sol(2, -1) + "$$"; };
/* bicuadrada de soluciones exactas o con raíz */
L.bic = function(a, b, c){ var D = b * b - 4 * a * c, r = Math.sqrt(D), z = [(-b + r) / (2 * a), (-b - r) / (2 * a)];
  return ["Cambio de variable: $x^2 = t$, así que $x^4 = t^2$." + L.ec2(a, b, c, "t"), "Deshago el cambio, $x^2 = t$." + z.map(function(t, i){ if(t < 0) return "<br>Con $t = " + n(t) + "$: $x^2 = " + n(t) + "$ no tiene solución."; var q = Math.sqrt(t); return "$$x^2 = " + n(t) + " \\qquad x = \\pm " + (q % 1 ? (t % 1 ? "\\sqrt{" + n(t) + "}" + (Math.abs(q - +q.toFixed(3)) < 1e-9 ? " = \\pm " + n(q, 3) : "") : L.rz(t)) : q) + "$$"; }).join("")]; };
L.punto = function(P, nom){ return (nom || "") + "(" + P.map(function(v){ return n(v); }).join(", ") + ")"; };
/* recta por dos puntos, con vector director y ecuación explícita */
L.men = function(a, b){ return n(a) + (b < 0 ? " - (" + n(b) + ")" : " - " + n(b)); };
L.rel = function(a){ return a < 0 ? " + " + n(-a) : a > 0 ? " - " + n(a) : ""; };           /* x − a */
L.mas = function(a){ return a < 0 ? " - " + n(-a) : a > 0 ? " + " + n(a) : ""; };
L.vec = function(P, Q, nom){ return "\\overrightarrow{" + (nom || "AB") + "} = (" + L.men(Q[0], P[0]) + ", " + L.men(Q[1], P[1]) + ") = (" + n(Q[0] - P[0]) + ", " + n(Q[1] - P[1]) + ")"; };
L.mod = function(x, y, nom){ var s = x * x + y * y, r = Math.sqrt(s), t = L.rz(s); return (nom || "|\\vec{v}|") + " = \\sqrt{" + p(x) + "^2 + " + p(y) + "^2} = \\sqrt{" + s + "}" + (r % 1 === 0 ? " = " + r : (t !== "\\sqrt{" + s + "}" ? " = " + t : "") + " \\approx " + n(r, 2)); };
/* tabla de signos: L.sg(["-2","3"],[["$x + 2$","−++"],["$P(x)$","+−+"]]) */
L.sg = function(C, F){ var I = ["-\\infty"].concat(C, ["+\\infty"]), c = [""]; for(var i = 0; i < I.length - 1; i++) c.push("$(" + I[i] + ", " + I[i + 1] + ")$"); return TABLA([c].concat(F.map(function(f){ return [f[0]].concat(f[1].split("").map(function(s){ return s === "-" ? "−" : s === "c" ? "crece ↗" : s === "d" ? "decrece ↘" : s === "u" ? "∪" : s === "n" ? "∩" : s; })); }))); };
/* estadística bidimensional: devuelve los datos y los pasos */
L.dos = function(X, Y){ var N = X.length, S = function(f){ var s = 0; X.forEach(function(x, i){ s += f(x, Y[i]); }); return +s.toFixed(6); }, o = {N: N, sx: S(function(x){ return x; }), sy: S(function(x, y){ return y; }), sxx: S(function(x){ return x * x; }), syy: S(function(x, y){ return y * y; }), sxy: S(function(x, y){ return x * y; })};
  o.mx = o.sx / N; o.my = o.sy / N; o.vx = o.sxx / N - o.mx * o.mx; o.vy = o.syy / N - o.my * o.my; o.dx = Math.sqrt(o.vx); o.dy = Math.sqrt(o.vy); o.cov = o.sxy / N - o.mx * o.my; o.r = o.cov / (o.dx * o.dy); o.b = o.cov / o.vx; o.a = o.my - o.b * o.mx;
  function q(v){ return n(v, 2); } function ig(v, d){ return Math.abs(v - +v.toFixed(d || 2)) < 1e-9 ? " = " : " \\approx "; }
  o.tabla = TABLA([["$x$", "$y$", "$x^2$", "$y^2$", "$x \\cdot y$"]].concat(X.map(function(x, i){ return ["" + q(x).replace("{,}", ","), "" + q(Y[i]).replace("{,}", ","), "$" + q(x * x) + "$", "$" + q(Y[i] * Y[i]) + "$", "$" + q(x * Y[i]) + "$"]; }), [["<b>" + o.sx + "</b>", "<b>" + o.sy + "</b>", "<b>$" + n(o.sxx) + "$</b>", "<b>$" + n(o.syy) + "$</b>", "<b>$" + n(o.sxy) + "$</b>"]]));
  o.medias = "$$\\bar{x} = \\dfrac{" + n(o.sx) + "}{" + N + "}" + ig(o.mx) + q(o.mx) + " \\qquad \\bar{y} = \\dfrac{" + n(o.sy) + "}{" + N + "}" + ig(o.my) + q(o.my) + "$$";
  o.desv = "$$\\sigma_x = \\sqrt{\\dfrac{" + n(o.sxx) + "}{" + N + "} - " + q(o.mx) + "^2}" + ig(o.dx) + q(o.dx) + "$$$$\\sigma_y = \\sqrt{\\dfrac{" + n(o.syy) + "}{" + N + "} - " + q(o.my) + "^2}" + ig(o.dy) + q(o.dy) + "$$";
  o.covar = "$$\\sigma_{xy} = \\dfrac{" + n(o.sxy) + "}{" + N + "} - " + q(o.mx) + " \\cdot " + q(o.my) + ig(o.cov) + q(o.cov) + "$$";
  o.corr = "$$r = \\dfrac{" + q(o.cov) + "}{" + q(o.dx) + " \\cdot " + q(o.dy) + "}" + ig(o.r) + q(o.r) + "$$";
  o.reg = "$$y - " + q(o.my) + " = \\dfrac{" + q(o.cov) + "}{" + q(o.vx) + "} \\cdot (x - " + q(o.mx) + ")$$$$y" + (ig(o.b) === " = " && ig(o.a) === " = " ? " = " : " \\approx ") + q(o.b) + "x" + (o.a < 0 ? " - " : " + ") + q(Math.abs(o.a)) + "$$";
  o.g = function(xl, yl, x, y, con, k){ var e = X.map(function(v, i){ return ["p", v, Y[i], ""]; }); if(con) e.push(["r", o.b, o.a, {c: "rojo", k: k || 0}]); return {x: x, y: y, xl: xl, yl: yl, e: e}; };
  return o; };
/* tabla de frecuencias con sus cuentas, y diagrama de caja C = [mín, Q1, Me, Q3, máx] */
L.est = function(X, F, xn){ var N = 0, s = 0, q = 0; X.forEach(function(x, i){ N += F[i]; s += x * F[i]; q += x * x * F[i]; }); var m = s / N, v = q / N - m * m, d = Math.sqrt(v); function ig(a){ return Math.abs(a - +a.toFixed(2)) < 1e-9 ? " = " : " \\approx "; }
  return {N: N, m: m, d: d, tabla: TABLA([[xn || "$x_i$", "$f_i$", "$x_i \\cdot f_i$", "$x_i^2 \\cdot f_i$"]].concat(X.map(function(x, i){ return ["$" + n(x) + "$", F[i], "$" + n(x * F[i]) + "$", "$" + n(x * x * F[i]) + "$"]; }), [["Suma", "<b>" + N + "</b>", "<b>$" + n(s) + "$</b>", "<b>$" + n(q) + "$</b>"]])),
    media: "$$\\bar{x} = \\dfrac{" + n(s) + "}{" + N + "}" + ig(m) + n(m, 2) + "$$", desv: "$$\\sigma = \\sqrt{\\dfrac{" + n(q) + "}{" + N + "} - " + n(m, 2) + "^2}" + ig(d) + n(d, 2) + "$$"}; };
L.caja = function(a, b, paso, C){ var W = 640, X = function(v){ return 40 + (v - a) / (b - a) * 560; }, s = '<line x1="30" x2="610" y1="120" y2="120" stroke="#1b2130" stroke-width="2.4"/>', v; for(v = a; v <= b; v += paso) s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="114" y2="126" stroke="#1b2130" stroke-width="2"/><text x="' + X(v) + '" y="152" text-anchor="middle" font-size="24" class="tc-b">' + v + "</text>";
  s += '<path d="M' + X(C[0]) + " 60H" + X(C[1]) + "M" + X(C[3]) + " 60H" + X(C[4]) + "M" + X(C[0]) + " 44v32M" + X(C[4]) + ' 44v32" stroke="#1c3dc2" stroke-width="3.4" fill="none"/><rect x="' + X(C[1]) + '" y="28" width="' + (X(C[3]) - X(C[1])) + '" height="64" fill="#1c3dc2" fill-opacity=".16" stroke="#1c3dc2" stroke-width="3.4"/><line x1="' + X(C[2]) + '" x2="' + X(C[2]) + '" y1="28" y2="92" stroke="#c81e25" stroke-width="4"/>';
  return '<svg class="tc-graf tc-dibujo" viewBox="0 0 ' + W + ' 164" role="img" aria-label="Diagrama de caja: mínimo ' + C[0] + ", primer cuartil " + C[1] + ", mediana " + C[2] + ", tercer cuartil " + C[3] + " y máximo " + C[4] + '">' + s + "</svg>"; };
L.fact = function(k){ return k < 2 ? 1 : k * L.fact(k - 1); };
L.C = function(a, b){ return Math.round(L.fact(a) / L.fact(b) / L.fact(a - b)); };
L.comb = function(a, b){ var s = [], i; for(i = 0; i < b; i++) s.push(a - i); var t = []; for(i = b; i > 1; i--) t.push(i); return "\\dbinom{" + a + "}{" + b + "} = " + (t.length ? "\\dfrac{" + s.join(" \\cdot ") + "}{" + t.join(" \\cdot ") + "} = " : "") + n(L.C(a, b)); };
L.pb = function(N, P, k){ return L.C(N, k) * Math.pow(P, k) * Math.pow(1 - P, N - k); };
L.bin = function(N, P, k){ return "P(X = " + k + ") = \\dbinom{" + N + "}{" + k + "} \\cdot " + n(P) + "^{" + k + "} \\cdot " + n(1 - P) + "^{" + (N - k) + "} \\approx " + n(L.pb(N, P, k)); };
/* P(Z ≤ z), con cuatro decimales, como en la tabla */
L.phiN = function(z){ var s = 0, h = z / 2000, i; for(i = 0; i <= 2000; i++) s += (i % 2000 ? (i % 2 ? 4 : 2) : 1) * Math.exp(-i * h * i * h / 2); return +(0.5 + s * h / 3 / Math.sqrt(2 * Math.PI)).toFixed(4); };
L.phi = function(z){ return G.n(L.phiN(z), 4, true); };
/* campana con la zona pintada de a a b (en unidades de Z); T = nombres de los valores del eje */
L.camp = function(a, b, T){ var W = 460, H = 200, s = "", X = function(z){ return 230 + z * 62; }, Y = function(z){ return 158 - 128 * Math.exp(-z * z / 2); }, P = [], z; a = Math.max(a, -3.5); b = Math.min(b, 3.5);
  for(z = a; z <= b + 1e-9; z += .05) P.push(X(z).toFixed(1) + "," + Y(z).toFixed(1)); P.push(X(b).toFixed(1) + "," + Y(b).toFixed(1)); s += '<polygon points="' + X(a) + ",158 " + P.join(" ") + " " + X(b) + ',158" fill="#1c3dc2" fill-opacity=".28"/>';
  P = []; for(z = -3.5; z <= 3.501; z += .05) P.push(X(z).toFixed(1) + "," + Y(z).toFixed(1)); s += '<polyline points="' + P.join(" ") + '" fill="none" stroke="#1c3dc2" stroke-width="3"/><line x1="6" x2="454" y1="158" y2="158" stroke="#1b2130" stroke-width="2.4"/>';
  (T || []).forEach(function(t){ s += '<line x1="' + X(t[0]) + '" x2="' + X(t[0]) + '" y1="' + Y(t[0]) + '" y2="164" stroke="#c81e25" stroke-width="2.4"/><text x="' + X(t[0]) + '" y="190" text-anchor="middle" font-size="24" class="tc-b">' + t[1] + "</text>"; });
  return '<svg class="tc-graf tc-figura" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Campana de la normal con la zona pintada">' + s + "</svg>"; };
/* recta con intervalos: L.int(-4,5,[[a,b,cerrado a,cerrado b,color]]) ; a o b null = infinito */
L.int = function(A, B, I){ var W = 640, u = (W - 60) / (B - A), X = function(v){ return 30 + (v - A) * u; }, H = 74 + I.length * 0, s = '<line x1="4" x2="636" y1="44" y2="44" stroke="#1b2130" stroke-width="2.4"/>', v, C = {azul: "#1c3dc2", rojo: "#c81e25", verde: "#0f7a46"};
  for(v = A; v <= B; v++) s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="37" y2="51" stroke="#1b2130" stroke-width="2"/><text x="' + X(v) + '" y="82" text-anchor="middle" font-size="24" class="tc-b">' + String(v).replace("-", "−") + "</text>";
  I.forEach(function(q, i){ var c = C[q[4] || "azul"], y = 44 - i * 15, a = q[0] === null ? 4 : X(q[0]), b = q[1] === null ? 636 : X(q[1]); s += '<line x1="' + a + '" x2="' + b + '" y1="' + y + '" y2="' + y + '" stroke="' + c + '" stroke-width="7" stroke-opacity=".75"/>'; [[q[0], a, q[2]], [q[1], b, q[3]]].forEach(function(e){ if(e[0] !== null) s += '<circle cx="' + e[1] + '" cy="' + y + '" r="8" fill="' + (e[2] ? c : "#fff") + '" stroke="' + c + '" stroke-width="3.4"/>'; }); });
  return '<svg class="tc-graf tc-dibujo" viewBox="0 0 ' + W + ' 94" role="img" aria-label="Intervalo en la recta real">' + s + "</svg>"; };
/* ---------- formato de 2.º de Bachillerato: una ficha por tipo de problema (tipos.js de cada tema) ----------
   K.fl(["paso","paso"], "final", "nota") procedimiento con flechas · K.co(["título","html"], …) columnas con su título
   K.ra(["condición","consecuencia","v|r|a"], …) casos en paralelo · K.ob("html") aviso
   K.tipos(apartado, [[título, html, gráfica, "e1 e2", ejercicios nuevos], …], {ojo:[…], truco:[…]}) reorganiza el apartado */
K.fl = function(P, F){ return '<div class="cmapa cm-sin-raiz b-fl">' + (P && P.length ? '<div class="cm-fila">' + P.map(function(x){ return '<div class="cm-n">' + x + "</div>"; }).join('<span class="cm-fl" aria-hidden="true">→</span>') + "</div>" : "") + (F ? '<div class="b-ab" aria-hidden="true">↓</div><div class="b-fin">' + F + "</div>" : "") + "</div>"; };
K.co = function(){ var C = [].slice.call(arguments); return '<div class="b-co n' + C.length + '">' + C.map(function(c){ return "<div>" + (c[0] ? '<h3 class="b-t">' + c[0] + "</h3>" : "") + "<div>" + c[1] + "</div></div>"; }).join("") + "</div>"; };
K.ra = function(){ var C = [].slice.call(arguments); return '<div class="b-ra n' + C.length + '">' + C.map(function(c){ return '<div class="b-' + (c[2] || "a") + '"><b>' + c[0] + "</b><div>" + c[1] + "</div></div>"; }).join("") + "</div>"; };
K.ob = function(h){ return '<p class="tc-ojo">' + h + "</p>"; };
/* $x$$$…$$ seguido: separa la fórmula de la línea de la que va aparte */
function junto(h){ var r = "", i = 0, j; while(i < h.length){ if(h[i] !== "$"){ r += h[i++]; continue; } var d = h[i + 1] === "$" ? "$$" : "$"; j = h.indexOf(d, i + d.length); if(j < 0) throw new Error("fórmula sin cerrar: " + h.slice(i, i + 60)); r += h.slice(i, j + d.length) + (h[j + d.length] === "$" ? " " : ""); i = j + d.length; } return r; }
K.tipos = function(a, T, o){ var A = window.TEMA.apartados[a - 1], E = A.ejercicios, N = [], D = [], u = {};
  /* detrás de cada ficha, los que se explican: los e de datos.js y los nuevos (quinto dato: [[título, enunciado, pasos, gráfica], …]). Los c son los 8 de clase, para hacerlos ellos al final */
  A.fichas = sen(T.map(function(t){ return [t[0], junto(t[1]), t[2]]; })).map(function(t, k){ var d = []; (T[k][3] || "").split(" ").forEach(function(r){ if(r[0] !== "e") return; var x = E[+r.slice(1) - 1]; if(!x) throw new Error(A.t + ": no existe " + r); u[r] = 1; N.push(x); d.push(N.length); });
    sen(T[k][4] || []).forEach(function(x){ N.push({t: x[0], en: x[1], p: x[2], g: x[3]}); d.push(N.length); }); D.push(d); if(!d.length) (window.FALTAN = window.FALTAN || []).push(A.t + ": " + t[0]); return {t: t[0], h: t[1], g: t[2] || undefined}; });
  E.forEach(function(_, i){ if(!u["e" + (i + 1)]) (window.FALTAN = window.FALTAN || []).push(A.t + " e" + (i + 1)); });
  A.ejercicios = N; A.detras = D; A.tipos = true; A.ojo = sen(o || {}); };
window.L = L;
/* \\sen y \\tg se escriben en español en todo el tema, y la prima de f' se separa un poco de la letra de boli */
function sen(x){ if(typeof x === "string") return x.replace(/\\(sen|tg|arctg|arcsen)(?![a-z])/g, "\\operatorname{$1}").replace(/\$\$?[^$]+\$\$?/g, function(t){ return t.replace(/([a-zA-Z])'/g, "$1\\kern.14em{}'"); }); if(Array.isArray(x)) return x.map(sen); if(x && typeof x === "object"){ var r = {}; for(var k in x) r[k] = sen(x[k]); return r; } return x; }
var te = K.tema, ba = K.bat; K.tema = function(a, b, c, d, A){ A = sen(A); te(a, b, c, d, A.map(function(x){ return x.tp ? {t: x.t, d: x.d, videos: x.videos, f: [], e: [], o: [], c: x.c} : x; }));
  /* un apartado puede darse ya por tipos: tp = [[título, html, gráfica, [[título, enunciado, pasos, gráfica], …]], …] */
  A.forEach(function(x, i){ if(x.tp) K.tipos(i + 1, x.tp.map(function(t){ return [t[0], t[1], t[2], "", t[3]]; }), x.ojo); }); }; K.bat = function(){ ba.apply(null, sen([].slice.call(arguments))); };
})();
