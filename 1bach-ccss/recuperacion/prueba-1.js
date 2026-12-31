/* 1.º de Bachillerato pendiente · 1.ª prueba. Relación resuelta. Los datos de todos los ejercicios son propios */
(function(){
var R = String.raw, E = REL.E, AZ = DIB.AZ, RO = DIB.RO, VE = DIB.VE;
["numeros/1|Intervalos y valor absoluto", "numeros/2|Radicales", "numeros/3|Logaritmos", "financiera/1|Porcentajes e índices de variación", "financiera/2|Interés simple y compuesto", "financiera/3|Anualidades: ahorrar y devolver un préstamo",
 "polinomios/1|Operaciones y división", "polinomios/2|Teorema del resto", "polinomios/3|Factorizar", "polinomios/4|Fracciones algebraicas", "ecuaciones/1|Ecuaciones", "ecuaciones/2|Exponenciales y logarítmicas", "ecuaciones/3|Sistemas y método de Gauss", "ecuaciones/4|Problemas con sistemas",
 "inecuaciones/1|Primer y segundo grado", "inecuaciones/2|Racionales y sistemas con una incógnita", "inecuaciones/3|Con dos incógnitas", "funciones/1|Dominio, cortes y operaciones", "funciones/2|Funciones elementales", "funciones/3|Funciones a trozos y valor absoluto", "funciones/4|Interpolación y problemas"
].forEach(function(x){ x = x.split("|"); REL.fichas["1bach-ccss:" + x[0]] = x[1]; });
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

REL.pon({bloques:[
{t:"Números reales", e:[
 {n:1, en:"Di cuál es el conjunto más pequeño al que pertenece cada número: $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$ o irracional.", th:B("numeros/1"), a:[
  P(R`-\sqrt{49}`, R`-7 \in \mathbb{Z}`), P(R`\dfrac{45}{9}`, R`5 \in \mathbb{N}`), P(R`3{,}111\ldots`, R`\dfrac{28}{9} \in \mathbb{Q}`),
  P(R`\dfrac{\sqrt{5}}{\sqrt{20}}`, R`\sqrt{\dfrac{5}{20}} = \sqrt{\dfrac{1}{4}}`, R`\dfrac{1}{2} \in \mathbb{Q}`), [D(R`\dfrac{\pi}{2}`), "Irracional: tiene infinitas cifras decimales que no se repiten."], [D(R`\sqrt{12}`), "$\\sqrt{12} = 2\\sqrt{3}$, irracional."]]},
 {n:2, en:"Escribe como intervalo y representa:", th:B("numeros/1"), c:4, sc:2, a:[
  [D(R`-3 \le x < 2`), "$$[-3, 2)$$" + REC([[-3, 2, 1, 0]], [-3, 2])], [D("x > -1"), R`$$(-1, +\infty)$$` + REC([[-1, null, 0]], [-1, 0])],
  [D(R`x \le 4`), R`$$(-\infty, 4]$$` + REC([[null, 4, 0, 1]], [0, 4])], [D("-2 < x < 5"), "$$(-2, 5)$$" + REC([[-2, 5, 0, 0]], [-2, 5])]]},
 {n:3, en:"Resuelve:", th:B("numeros/1"), c:4, sc:2, a:[
  Q("|x - 2| < 3", "-3 < x - 2 &< 3", "-3 + 2 < x &< 3 + 2", "-1 < x &< 5", ["$x \\in (-1, 5)$"]),
  Q(R`|x + 1| \le 4`, R`-4 \le x + 1 &\le 4`, R`-5 \le x &\le 3`, ["$x \\in [-5, 3]$"]),
  Q(R`|x - 4| \ge 2`, ["Está a 2 o más del 4:"], R`x - 4 \le -2 \quad &\text{ o } \quad x - 4 \ge 2`, R`x \le 2 \quad &\text{ o } \quad x \ge 6`, ["$x \\in (-\\infty, 2] \\cup [6, +\\infty)$"]),
  Q("|2x - 1| = 7", ["Lo de dentro vale $7$ o $-7$:"], R`2x - 1 = 7 \quad &\to \quad x = 4`, R`2x - 1 = -7 \quad &\to \quad x = -3`)]},
 {n:4, en:"Simplifica. Da el resultado como potencia o como número:", th:B("numeros/2"), c:4, sc:2, a:[
  P("27^{2/3}", "(3^3)^{2/3}", "3^2 = 9"), P("16^{-3/4}", "(2^4)^{-3/4}", R`2^{-3} = \dfrac{1}{8}`), P(R`\sqrt[3]{a^2} \cdot \sqrt{a}`, R`a^{2/3} \cdot a^{1/2}`, "a^{2/3 + 1/2} = a^{7/6}"),
  P(R`\dfrac{(a^{-2} b^3)^2}{a b^{-1}}`, R`\dfrac{a^{-4} b^6}{a b^{-1}}`, "a^{-4 - 1} b^{6 - (-1)}", R`a^{-5} b^7 = \dfrac{b^7}{a^5}`)]},
 {n:5, en:"Extrae factores y suma:", th:B("numeros/2"), c:2, a:[
  P(R`\sqrt{48} + \sqrt{75} - \sqrt{27}`, R`\sqrt{16 \cdot 3} + \sqrt{25 \cdot 3} - \sqrt{9 \cdot 3}`, R`4\sqrt{3} + 5\sqrt{3} - 3\sqrt{3}`, R`6\sqrt{3}`),
  P(R`2\sqrt{18} - \sqrt{50} + 3\sqrt{8}`, R`2 \cdot 3\sqrt{2} - 5\sqrt{2} + 3 \cdot 2\sqrt{2}`, R`6\sqrt{2} - 5\sqrt{2} + 6\sqrt{2}`, R`7\sqrt{2}`),
  P(R`\sqrt[3]{16} + \sqrt[3]{54} - \sqrt[3]{2}`, R`\sqrt[3]{2^3 \cdot 2} + \sqrt[3]{3^3 \cdot 2} - \sqrt[3]{2}`, R`2\sqrt[3]{2} + 3\sqrt[3]{2} - \sqrt[3]{2}`, R`4\sqrt[3]{2}`),
  P(R`3\sqrt{20} - \sqrt{\dfrac{5}{4}}`, R`3 \cdot 2\sqrt{5} - \dfrac{\sqrt{5}}{2}`, R`\dfrac{12\sqrt{5} - \sqrt{5}}{2}`, R`\dfrac{11\sqrt{5}}{2}`)]},
 {n:6, en:"Escribe con una sola raíz:", th:B("numeros/2"), p:"Paso las raíces a potencias.", a:[
  P(R`\sqrt{2} \cdot \sqrt[3]{4}`, R`2^{1/2} \cdot 2^{2/3}`, "2^{7/6}", R`\sqrt[6]{2^7} = 2\sqrt[6]{2}`), P(R`\sqrt{3\sqrt{3}}`, R`(3 \cdot 3^{1/2})^{1/2}`, "(3^{3/2})^{1/2} = 3^{3/4}", R`\sqrt[4]{27}`), P(R`\dfrac{\sqrt[3]{9}}{\sqrt{3}}`, R`\dfrac{3^{2/3}}{3^{1/2}}`, "3^{2/3 - 1/2} = 3^{1/6}", R`\sqrt[6]{3}`)]},
 {n:7, en:"Racionaliza y simplifica:", th:B("numeros/2"), c:4, sc:2, a:[
  P(R`\dfrac{6}{\sqrt{3}}`, R`\dfrac{6 \cdot \sqrt{3}}{\sqrt{3} \cdot \sqrt{3}} = \dfrac{6\sqrt{3}}{3}`, R`2\sqrt{3}`), P(R`\dfrac{10}{\sqrt[3]{25}}`, R`\dfrac{10 \cdot \sqrt[3]{5}}{\sqrt[3]{5^2} \cdot \sqrt[3]{5}} = \dfrac{10\sqrt[3]{5}}{5}`, R`2\sqrt[3]{5}`),
  P(R`\dfrac{4}{\sqrt{5} - 1}`, R`\dfrac{4(\sqrt{5} + 1)}{(\sqrt{5} - 1)(\sqrt{5} + 1)}`, R`\dfrac{4(\sqrt{5} + 1)}{5 - 1}`, R`\sqrt{5} + 1`), P(R`\dfrac{\sqrt{3} + \sqrt{2}}{\sqrt{3} - \sqrt{2}}`, R`\dfrac{(\sqrt{3} + \sqrt{2})^2}{(\sqrt{3} - \sqrt{2})(\sqrt{3} + \sqrt{2})}`, R`\dfrac{3 + 2\sqrt{6} + 2}{3 - 2}`, R`5 + 2\sqrt{6}`)]},
 {n:8, en:"Calcula en notación científica:", th:"4eso:numeros/3", a:[
  P(R`(3,2 \cdot 10^5) \cdot (4 \cdot 10^{-8})`, R`12,8 \cdot 10^{-3}`, R`1,28 \cdot 10^{-2}`), P(R`4,5 \cdot 10^7 + 6 \cdot 10^6`, R`4,5 \cdot 10^7 + 0,6 \cdot 10^7`, R`5,1 \cdot 10^7`), P(R`\dfrac{7,2 \cdot 10^{-4}}{1,8 \cdot 10^{-9}}`, R`4 \cdot 10^{-4 - (-9)}`, R`4 \cdot 10^5`)]},
 {n:9, en:"Un país tiene $4,7 \\cdot 10^7$ habitantes, redondeando a los millones. Da una cota del error absoluto y otra del error relativo.", th:"4eso:numeros/3", c:2, a:[
  ["Error absoluto", "La última cifra que se da es la de los millones. El error es, como mucho, medio millón:$$E_a \\le 0,5 \\cdot 10^6 = 5 \\cdot 10^5$$"], ["Error relativo", R`$$E_r < \dfrac{5 \cdot 10^5}{4,7 \cdot 10^7} \approx 0,0106$$` + res("Es menor que un 1,1 %.")]]},
 {n:10, en:"Calcula aplicando la definición de logaritmo:", th:B("numeros/3"), a:[
  [D(R`\log_2 32`), R`$$2^x = 32 = 2^5 \quad \to \quad x = 5$$`], [D(R`\log_3 \dfrac{1}{9}`), R`$$3^x = \dfrac{1}{9} = 3^{-2} \quad \to \quad x = -2$$`], [D(R`\log_5 \sqrt{5}`), R`$$5^x = \sqrt{5} = 5^{1/2} \quad \to \quad x = \dfrac{1}{2}$$`],
  [D(R`\log_4 8`), paso("4^x &= 8", "2^{2x} &= 2^3", "2x &= 3", R`x &= \dfrac{3}{2}`)], [D(R`\log_{1/2} 4`), paso(R`\left(\dfrac{1}{2}\right)^x &= 4`, "2^{-x} &= 2^2", "x &= -2")], [D(R`\log 0,001`), R`$$10^x = 0,001 = 10^{-3} \quad \to \quad x = -3$$`]]},
 {n:11, en:"Si $\\log 2 \\approx 0,301$ y $\\log 3 \\approx 0,477$, calcula sin la tecla log:", th:B("numeros/3"), c:4, sc:2, a:[
  P(R`\log 12`, R`\log (2^2 \cdot 3)`, R`2\log 2 + \log 3`, R`2 \cdot 0,301 + 0,477`, "1,079"), P(R`\log 5`, R`\log \dfrac{10}{2}`, R`\log 10 - \log 2`, "1 - 0,301", "0,699"),
  P(R`\log 0,6`, R`\log \dfrac{2 \cdot 3}{10}`, R`\log 2 + \log 3 - \log 10`, "0,301 + 0,477 - 1", "-0,222"), P(R`\log \sqrt{18}`, R`\dfrac{\log (2 \cdot 3^2)}{2}`, R`\dfrac{\log 2 + 2\log 3}{2}`, R`\dfrac{0,301 + 2 \cdot 0,477}{2}`, "0,6275")]},
 {n:12, en:"Halla $x$ dejando un solo logaritmo:", th:B("numeros/3"), a:[
  Q(R`\log x = 2\log 3 + \log 4 - \log 6`, R`\log x &= \log 3^2 + \log 4 - \log 6`, R`\log x &= \log \dfrac{9 \cdot 4}{6}`, "x &= 6"), Q(R`\log x = 1 + \dfrac{1}{2}\log 9`, R`\log x &= \log 10 + \log \sqrt{9}`, R`\log x &= \log (10 \cdot 3)`, "x &= 30"), Q(R`\log_2 x = 3 - \log_2 5`, R`\log_2 x &= \log_2 2^3 - \log_2 5`, R`\log_2 x &= \log_2 \dfrac{8}{5}`, R`x &= \dfrac{8}{5}`)]}]},

{t:"Aritmética mercantil", e:[
 {n:13, en:"Un abrigo cuesta 120 €. Sube un 10 % y, después, se rebaja un 25 %.", th:B("financiera/1"), c:2, a:[
  ["¿Cuánto cuesta ahora?", R`$$120 \cdot 1,10 \cdot 0,75 = 99$$` + res("Cuesta 99 €.")], ["¿Qué porcentaje ha bajado en total?", R`$$1,10 \cdot 0,75 = 0,825 \qquad 1 - 0,825 = 0,175$$` + res("Ha bajado un 17,5 %.")]]},
 {n:14, en:"Una impresora tiene un 30 % de descuento. Con el 21 % de IVA incluido, pago 101,64 €. ¿Cuánto costaba antes del descuento y sin IVA?", th:B("financiera/1"), s:"Precio inicial: $x$." + paso(R`x \cdot 0,70 \cdot 1,21 &= 101,64`, "0,847x &= 101,64", R`x &= \dfrac{101,64}{0,847} = 120`) + res("Costaba 120 €.")},
 {n:15, en:"Ingreso 4000 € al 3 % de interés simple anual.", th:B("financiera/2"), c:2, a:[
  ["¿Qué intereses me dan en 5 años?", R`$$I = C \cdot i \cdot t = 4000 \cdot 0,03 \cdot 5 = 600$$` + res("Me dan 600 €.")], ["¿Cuántos años tardo en ganar 960 €?", paso(R`960 &= 4000 \cdot 0,03 \cdot t`, "960 &= 120t", "t &= 8") + res("Tardo 8 años.")]]},
 {n:16, en:"Ingreso 5000 € durante 3 años al 4 % anual de interés compuesto. ¿Cuánto tendré si los intereses se añaden…", th:B("financiera/2"), sc:2, a:[
  ["cada año?", R`$$C_f = 5000 \cdot 1,04^3 = 5624,32$$` + res("Tendré 5624,32 €.")],
  ["cada trimestre?", R`$$i = \dfrac{0,04}{4} = 0,01 \qquad t = 3 \cdot 4 = 12$$$$C_f = 5000 \cdot 1,01^{12} \approx 5634,13$$` + res("Tendré 5634,13 €.")],
  ["cada mes?", R`$$i = \dfrac{0,04}{12} \qquad t = 3 \cdot 12 = 36$$$$C_f = 5000 \cdot \left(1 + \dfrac{0,04}{12}\right)^{36} \approx 5636,36$$` + res("Tendré 5636,36 €.")]]},
 {n:17, en:"Un banco ofrece un 6 % anual y añade los intereses cada mes. ¿Cuál es la TAE?", th:B("financiera/2"), s:R`Cada mes, $i = \dfrac{0,06}{12} = 0,005$. En un año, el dinero se multiplica por:$$1,005^{12} \approx 1,0617$$` + res("La TAE es del 6,17 %.")},
 {n:18, en:"¿Qué capital tengo que ingresar al 3 % de interés compuesto anual para tener 9004,07 € dentro de 4 años?", th:B("financiera/2"), s:paso(R`C \cdot 1,03^4 &= 9004,07`, R`C &= \dfrac{9004,07}{1,03^4} \approx 8000`) + res("Tengo que ingresar 8000 €.")},
 {n:19, en:"Ingreso 10 000 € al 5 % de interés compuesto anual. ¿Cuántos años tienen que pasar para tener al menos 15 000 €?", th:[B("financiera/2"), B("ecuaciones/2")], s:paso(R`10\,000 \cdot 1,05^t &= 15\,000`, "1,05^t &= 1,5", R`t &= \dfrac{\log 1,5}{\log 1,05} \approx 8,31`) + "Los intereses se añaden al final de cada año: a los 8 años todavía no llego." + res("Tienen que pasar 9 años.")},
 {n:20, en:"Al principio de cada año ingreso 1200 € en un plan de ahorro al 3 % anual. ¿Cuánto tendré al cabo de 5 años?", th:B("financiera/3"), s:R`$$C = a(1 + i) \cdot \dfrac{(1 + i)^t - 1}{i}$$$$C = 1200 \cdot 1,03 \cdot \dfrac{1,03^5 - 1}{0,03} \approx 6562,09$$` + res("Tendré 6562,09 €.")},
 {n:21, en:"Pido un préstamo de 12 000 € al 6 % anual y lo devuelvo en 4 años con cuotas mensuales.", th:B("financiera/3"), c:2, a:[
  ["¿Cuánto pago cada mes?", R`$$i = \dfrac{0,06}{12} = 0,005 \qquad t = 4 \cdot 12 = 48$$$$a = D \cdot \dfrac{i(1 + i)^t}{(1 + i)^t - 1}$$$$a = 12\,000 \cdot \dfrac{0,005 \cdot 1,005^{48}}{1,005^{48} - 1} \approx 281,82$$` + res("Pago 281,82 € al mes.")],
  ["¿Cuánto pago de intereses en total?", R`$$48 \cdot 281,82 = 13\,527,36$$$$13\,527,36 - 12\,000 = 1527,36$$` + res("Pago 1527,36 € de intereses.")]]},
 {n:22, en:"Pido 3000 € al 5 % anual y los devuelvo en 3 cuotas anuales. Halla la cuota y haz la tabla de amortización.", th:B("financiera/3"), s:R`$$a = 3000 \cdot \dfrac{0,05 \cdot 1,05^3}{1,05^3 - 1} \approx 1101,63$$Cada año: los intereses son el 5 % de lo que debo; el resto de la cuota es lo que devuelvo.<table class="r-cua"><tr><th>Año</th><th>Cuota</th><th>Intereses</th><th>Devuelvo</th><th>Debo</th></tr><tr><td>0</td><td></td><td></td><td></td><td>3000</td></tr><tr><td>1</td><td>1101,63</td><td>150</td><td>951,63</td><td>2048,37</td></tr><tr><td>2</td><td>1101,63</td><td>102,42</td><td>999,21</td><td>1049,16</td></tr><tr><td>3</td><td>1101,62</td><td>52,46</td><td>1049,16</td><td>0</td></tr></table>La última cuota tiene un céntimo menos por los redondeos.` + res("Cada año pago 1101,63 €.")}]},

{t:"Polinomios y fracciones algebraicas", e:[
 {n:23, en:"Divide:", th:B("polinomios/1"), sc:2, a:[
  [D("(2x^3 + x^2 - 5x + 3) : (x^2 + 2x - 1)"), R`$$\begin{array}{rrrr|l}2x^3&+x^2&-5x&+3&x^2 + 2x - 1\\-2x^3&-4x^2&+2x&&2x - 3\\\hline&-3x^2&-3x&+3&\\&3x^2&+6x&-3&\\\hline&&3x&0&\end{array}$$$$C(x) = 2x - 3 \qquad R(x) = 3x$$`],
  [D("(2x^3 - 5x^2 + 3x - 4) : (x - 2)"), RU([2, -5, 3, -4], 2) + "$$C(x) = 2x^2 - x + 1 \\qquad R = -2$$"],
  [D("(x^4 - 3x^2 + 2x + 1) : (x + 1)"), "Falta $x^3$: pongo un 0." + RU([1, 0, -3, 2, 1], -1) + "$$C(x) = x^3 - x^2 - 2x + 4 \\qquad R = -3$$"]]},
 {n:24, en:"Usa el teorema del resto:", th:B("polinomios/2"), c:2, a:[
  ["Halla el resto de dividir $P(x) = x^3 - 2x^2 + 5$ entre $x + 2$.", "El resto es $P(-2)$:" + paso(R`P(-2) &= (-2)^3 - 2 \cdot (-2)^2 + 5`, "&= -8 - 8 + 5 = -11")],
  ["Halla $k$ para que $P(x) = x^3 + kx^2 - 4x + 4$ sea divisible entre $x - 2$.", "$P(2)$ tiene que ser 0:" + paso("8 + 4k - 8 + 4 &= 0", "4k &= -4", "k &= -1")]]},
 {n:25, en:"Descompón en factores:", th:B("polinomios/3"), c:3, sc:2, a:[
  [D("x^3 - 4x^2 + x + 6"), "Pruebo los divisores de 6. Vale el 2:" + RU([1, -4, 1, 6], 2) + paso("x^2 - 2x - 3 &= 0", R`x &= \dfrac{2 \pm \sqrt{16}}{2} = \dfrac{2 \pm 4}{2}`, R`x &= 3 \quad \text{ y } \quad x = -1`) + "$$(x - 2)(x - 3)(x + 1)$$"],
  [D("2x^3 + 3x^2 - 2x"), "Factor común: $x(2x^2 + 3x - 2)$." + paso("2x^2 + 3x - 2 &= 0", R`x &= \dfrac{-3 \pm \sqrt{25}}{4} = \dfrac{-3 \pm 5}{4}`, R`x &= \dfrac{1}{2} \quad \text{ y } \quad x = -2`) + R`$$2x\left(x - \dfrac{1}{2}\right)(x + 2) = x(2x - 1)(x + 2)$$`],
  [D("x^3 - 6x^2 + 9x"), "$$\\begin{aligned}&x(x^2 - 6x + 9)\\\\&= x(x - 3)^2\\end{aligned}$$"],
  [D("x^4 - 5x^2 + 4"), "Hago $x^2 = t$:" + paso("t^2 - 5t + 4 &= 0", R`t &= \dfrac{5 \pm \sqrt{9}}{2} = \dfrac{5 \pm 3}{2}`, R`t &= 4 \quad \text{ y } \quad t = 1`, R`x &= \pm 2 \quad \text{ y } \quad x = \pm 1`) + "$$(x - 2)(x + 2)(x - 1)(x + 1)$$"],
  [D("x^3 + x^2 + 4x + 4"), "Vale el $-1$:" + RU([1, 1, 4, 4], -1) + "$x^2 + 4 = 0$ no tiene solución: no se descompone más.$$(x + 1)(x^2 + 4)$$"]]},
 {n:26, en:"Simplifica:", th:B("polinomios/4"), a:[
  P(R`\dfrac{x^2 - 4}{x^2 - 4x + 4}`, R`\dfrac{(x + 2)(x - 2)}{(x - 2)^2}`, R`\dfrac{x + 2}{x - 2}`), P(R`\dfrac{x^3 - x}{x^2 + x}`, R`\dfrac{x(x + 1)(x - 1)}{x(x + 1)}`, "x - 1"), P(R`\dfrac{x^2 - x - 6}{x^2 - 9}`, R`\dfrac{(x - 3)(x + 2)}{(x - 3)(x + 3)}`, R`\dfrac{x + 2}{x + 3}`)]},
 {n:27, en:"Opera y simplifica:", th:B("polinomios/4"), c:4, sc:2, a:[
  P(R`\dfrac{2}{x - 1} + \dfrac{3}{x + 1}`, R`\dfrac{2(x + 1) + 3(x - 1)}{(x - 1)(x + 1)}`, R`\dfrac{2x + 2 + 3x - 3}{x^2 - 1}`, R`\dfrac{5x - 1}{x^2 - 1}`), P(R`\dfrac{x}{x - 2} - \dfrac{8}{x^2 - 4}`, R`\dfrac{x(x + 2) - 8}{(x + 2)(x - 2)}`, R`\dfrac{x^2 + 2x - 8}{(x + 2)(x - 2)}`, R`\dfrac{(x + 4)(x - 2)}{(x + 2)(x - 2)}`, R`\dfrac{x + 4}{x + 2}`),
  P(R`\dfrac{x^2 - 9}{2x} \cdot \dfrac{4x^2}{x - 3}`, R`\dfrac{(x + 3)(x - 3) \cdot 4x^2}{2x(x - 3)}`, "2x(x + 3)"), P(R`\dfrac{x^2 - 1}{x^2} : \dfrac{x + 1}{x}`, R`\dfrac{(x + 1)(x - 1) \cdot x}{x^2 \cdot (x + 1)}`, R`\dfrac{x - 1}{x}`)]}]},

{t:"Ecuaciones y sistemas", e:[
 {n:28, en:"Resuelve:", th:B("ecuaciones/1"), sc:2, a:[
  Q(R`\dfrac{x - 1}{2} - \dfrac{x + 3}{5} = 1`, ["Multiplico por 10:"], "5(x - 1) - 2(x + 3) &= 10", "5x - 5 - 2x - 6 &= 10", "3x &= 21", "x &= 7"),
  Q("x(x - 3) = 2(x + 3)", "x^2 - 3x &= 2x + 6", "x^2 - 5x - 6 &= 0", R`x &= \dfrac{5 \pm \sqrt{49}}{2} = \dfrac{5 \pm 7}{2}`, R`x &= 6 \quad \text{ y } \quad x = -1`),
  Q("x^4 - 13x^2 + 36 = 0", ["Hago $x^2 = t$:"], "t^2 - 13t + 36 &= 0", R`t &= \dfrac{13 \pm \sqrt{25}}{2} = \dfrac{13 \pm 5}{2}`, R`t = 9 \quad &\to \quad x = \pm 3`, R`t = 4 \quad &\to \quad x = \pm 2`),
  Q("x^4 - 3x^2 - 4 = 0", ["Hago $x^2 = t$:"], "t^2 - 3t - 4 &= 0", R`t &= \dfrac{3 \pm \sqrt{25}}{2} = \dfrac{3 \pm 5}{2}`, R`t = 4 \quad &\to \quad x = \pm 2`, R`t = -1 \quad &\to \quad \text{ no hay solución}`),
  [D("x^3 - 2x^2 - 5x + 6 = 0"), "Vale el 1:" + RU([1, -2, -5, 6], 1) + paso("x^2 - x - 6 &= 0", R`x &= \dfrac{1 \pm \sqrt{25}}{2} = \dfrac{1 \pm 5}{2}`) + "$$x = 1, \\quad x = 3 \\quad \\text{ y } \\quad x = -2$$"]]},
 {n:29, en:"Resuelve. Comprueba las soluciones:", th:B("ecuaciones/1"), c:4, sc:2, a:[
  Q(R`\sqrt{x + 5} = x - 1`, "x + 5 &= (x - 1)^2", "x + 5 &= x^2 - 2x + 1", "x^2 - 3x - 4 &= 0", R`x &= \dfrac{3 \pm \sqrt{25}}{2} = \dfrac{3 \pm 5}{2}`, ["$x = 4$: $\\sqrt{9} = 3$ ✓"], ["$x = -1$: $\\sqrt{4} \\ne -2$ ✗"], ["La solución es $x = 4$."]),
  Q(R`\sqrt{2x + 3} - \sqrt{x - 2} = 2`, ["Dejo una raíz en cada lado:"], R`\sqrt{2x + 3} &= 2 + \sqrt{x - 2}`, R`2x + 3 &= 4 + 4\sqrt{x - 2} + x - 2`, R`x + 1 &= 4\sqrt{x - 2}`, "x^2 + 2x + 1 &= 16(x - 2)", "x^2 - 14x + 33 &= 0", R`x &= \dfrac{14 \pm \sqrt{64}}{2} = \dfrac{14 \pm 8}{2}`, ["$x = 11$: $\\sqrt{25} - \\sqrt{9} = 2$ ✓"], ["$x = 3$: $\\sqrt{9} - \\sqrt{1} = 2$ ✓"], ["Las soluciones son $x = 11$ y $x = 3$."]),
  Q(R`\dfrac{4}{x} + \dfrac{3}{x + 1} = 3`, ["Multiplico por $x(x + 1)$:"], "4(x + 1) + 3x &= 3x(x + 1)", "7x + 4 &= 3x^2 + 3x", "3x^2 - 4x - 4 &= 0", R`x &= \dfrac{4 \pm \sqrt{64}}{6} = \dfrac{4 \pm 8}{6}`, R`x &= 2 \quad \text{ y } \quad x = -\dfrac{2}{3}`, ["Ninguna anula un denominador: valen las dos."]),
  Q(R`\dfrac{x^2}{x - 2} = \dfrac{4}{x - 2}`, ["Multiplico por $x - 2$:"], "x^2 &= 4", R`x &= \pm 2`, ["$x = 2$ anula el denominador: no vale."], ["La solución es $x = -2$."])]},
 {n:30, en:"Resuelve:", th:B("ecuaciones/2"), c:4, sc:2, a:[
  Q("3^{2x - 1} = 27", "3^{2x - 1} &= 3^3", "2x - 1 &= 3", "x &= 2"), Q("2^{x + 1} + 2^x = 24", R`2 \cdot 2^x + 2^x &= 24`, R`3 \cdot 2^x &= 24`, "2^x &= 8 = 2^3", "x &= 3"),
  Q(R`4^x - 6 \cdot 2^x + 8 = 0`, ["$4^x = (2^x)^2$. Hago $2^x = t$:"], "t^2 - 6t + 8 &= 0", R`t &= \dfrac{6 \pm \sqrt{4}}{2} = \dfrac{6 \pm 2}{2}`, R`2^x = 4 \quad &\to \quad x = 2`, R`2^x = 2 \quad &\to \quad x = 1`), Q("5^x = 12", R`\log 5^x &= \log 12`, R`x \log 5 &= \log 12`, R`x &= \dfrac{\log 12}{\log 5} \approx 1,54`)]},
 {n:31, en:"Resuelve. No hay logaritmos de números negativos ni de 0:", th:B("ecuaciones/2"), c:2, sc:2, a:[
  Q(R`\log x + \log (x + 3) = 1`, R`\log \left(x(x + 3)\right) &= \log 10`, "x^2 + 3x - 10 &= 0", R`x &= \dfrac{-3 \pm \sqrt{49}}{2} = \dfrac{-3 \pm 7}{2}`, ["$x = -5$ no vale: no existe $\\log (-5)$."], ["La solución es $x = 2$."]),
  Q(R`2\log x = \log (5x - 6)`, R`\log x^2 &= \log (5x - 6)`, "x^2 - 5x + 6 &= 0", R`x &= \dfrac{5 \pm \sqrt{1}}{2} = \dfrac{5 \pm 1}{2}`, R`x &= 3 \quad \text{ y } \quad x = 2`, ["Valen las dos: $5x - 6$ es positivo en las dos."]),
  Q(R`\log_2 (x - 1) = 3`, "x - 1 &= 2^3", "x &= 9"), Q(R`\log (3x + 1) - \log (x - 2) = 1`, R`\log \dfrac{3x + 1}{x - 2} &= \log 10`, "3x + 1 &= 10(x - 2)", "-7x &= -21", "x &= 3")]},
 {n:32, en:"Resuelve los sistemas:", th:B("ecuaciones/3"), c:2, sc:2, a:[
  sis(S(R`x + y &= 7`, R`x \cdot y &= 12`), ["Despejo $y = 7 - x$:"], "x(7 - x) &= 12", "x^2 - 7x + 12 &= 0", R`x &= \dfrac{7 \pm \sqrt{1}}{2} = \dfrac{7 \pm 1}{2}`, R`x = 4 \quad &\to \quad y = 3`, R`x = 3 \quad &\to \quad y = 4`),
  sis(S("x^2 + y^2 &= 25", "x - y &= 1"), ["Despejo $x = y + 1$:"], "(y + 1)^2 + y^2 &= 25", "2y^2 + 2y - 24 &= 0", "y^2 + y - 12 &= 0", R`y &= \dfrac{-1 \pm \sqrt{49}}{2} = \dfrac{-1 \pm 7}{2}`, R`y = 3 \quad &\to \quad x = 4`, R`y = -4 \quad &\to \quad x = -3`),
  sis(S("x^2 + y^2 &= 13", "x^2 - y^2 &= -5"), ["Sumo las dos:"], "2x^2 &= 8", "x^2 &= 4", R`x &= \pm 2`, ["En la primera, $4 + y^2 = 13$:"], "y^2 &= 9", R`y &= \pm 3`, ["Hay 4 soluciones: $(2, 3)$, $(2, -3)$, $(-2, 3)$ y $(-2, -3)$."]),
  sis(S(R`\log x + \log y &= 2`, "x - y &= 15"), ["La primera: $\\log (xy) = \\log 100$, así que $xy = 100$. Con $x = y + 15$:"], "(y + 15)y &= 100", "y^2 + 15y - 100 &= 0", R`y &= \dfrac{-15 \pm \sqrt{625}}{2} = \dfrac{-15 \pm 25}{2}`, ["$y = -20$ no vale: no existe su logaritmo."], ["$y = 5$ y $x = 20$."])]},
 {n:33, en:"Resuelve por el método de Gauss y di de qué tipo es cada sistema:", th:B("ecuaciones/3"), a:[
  [D(S("x + y + z &= 6", "2x - y + z &= 3", "x + 2y - z &= 2")), R`$E_2 - 2E_1$ y $E_3 - E_1$:$$${S("x + y + z &= 6", "-3y - z &= -9", "y - 2z &= -4")}$$$3E_3 + E_2$:$$${S("x + y + z &= 6", "-3y - z &= -9", "-7z &= -21")}$$` + paso("z &= 3", R`-3y - 3 &= -9 \quad \to \quad y = 2`, R`x + 2 + 3 &= 6 \quad \to \quad x = 1`) + "S.C.D.: $(1, 2, 3)$."],
  [D(S("x + y - z &= 1", "2x + y + z &= 4", "3x + 2y &= 7")), R`$E_2 - 2E_1$ y $E_3 - 3E_1$:$$${S("x + y - z &= 1", "-y + 3z &= 2", "-y + 3z &= 4")}$$$E_3 - E_2$:$$${S("x + y - z &= 1", "-y + 3z &= 2", "0 &= 2")}$$` + "S.I.: no tiene solución."],
  [D(S("x + y - z &= 1", "2x + y + z &= 4", "3x + 2y &= 5")), R`$E_2 - 2E_1$ y $E_3 - 3E_1$:$$${S("x + y - z &= 1", "-y + 3z &= 2", "-y + 3z &= 2")}$$La tercera sobra. Hago $z = t$:` + paso("y &= 3t - 2", "x &= 1 - (3t - 2) + t = 3 - 2t") + "S.C.I.: $(3 - 2t, \\; 3t - 2, \\; t)$, con $t \\in \\mathbb{R}$."]]},
 {n:34, en:"En un cine se venden 200 entradas y se recaudan 1240 €. La de adulto cuesta 8 €; la de niño, 5 €, y la de jubilado, 4 €. Se venden el doble de entradas de niño que de jubilado. ¿Cuántas se venden de cada tipo?", th:B("ecuaciones/4"), s:R`$x$: entradas de adulto. $y$: de niño. $z$: de jubilado.$$${S("x + y + z &= 200", "8x + 5y + 4z &= 1240", "y &= 2z")}$$Sustituyo $y = 2z$ en las otras dos:$$${S("x + 3z &= 200", "8x + 14z &= 1240")}$$` + paso("x &= 200 - 3z", "8(200 - 3z) + 14z &= 1240", "-10z &= -360", "z &= 36") + "$$y = 2 \\cdot 36 = 72 \\qquad x = 200 - 3 \\cdot 36 = 92$$" + res("Se venden 92 entradas de adulto, 72 de niño y 36 de jubilado.")},
 {n:35, en:"Un huerto rectangular tiene 60 m de perímetro y 216 m² de área. ¿Cuánto miden sus lados?", th:B("ecuaciones/4"), s:R`$x$: largo. $y$: ancho.$$${S("2x + 2y &= 60", R`x \cdot y &= 216`)}$$De la primera, $y = 30 - x$:` + paso("x(30 - x) &= 216", "x^2 - 30x + 216 &= 0", R`x &= \dfrac{30 \pm \sqrt{36}}{2} = \dfrac{30 \pm 6}{2}`, R`x &= 18 \quad \text{ y } \quad x = 12`) + res("Mide 18 m de largo y 12 m de ancho.")},
 {n:36, en:"Un grupo de amigos alquila una casa por 480 €. Al final no van dos y cada uno de los demás paga 8 € más. ¿Cuántos eran al principio?", th:B("ecuaciones/1"), s:"$x$: amigos al principio." + paso(R`\dfrac{480}{x - 2} &= \dfrac{480}{x} + 8`) + "Multiplico por $x(x - 2)$:" + paso("480x &= 480(x - 2) + 8x(x - 2)", "0 &= -960 + 8x^2 - 16x", "x^2 - 2x - 120 &= 0", R`x &= \dfrac{2 \pm \sqrt{484}}{2} = \dfrac{2 \pm 22}{2}`) + "$x = 12$. La otra, $x = -10$, no vale." + res("Eran 12 amigos.")}]},

{t:"Inecuaciones", e:[
 {n:37, en:"Resuelve:", th:B("inecuaciones/1"), c:2, a:[
  Q(R`2(x - 3) - 5x \ge 3`, R`2x - 6 - 5x &\ge 3`, R`-3x &\ge 9`, ["Divido entre $-3$: cambia el signo de la desigualdad."], R`x &\le -3`, ["$x \\in (-\\infty, -3]$"]),
  Q(R`\dfrac{x + 1}{2} - \dfrac{x - 2}{3} < 2`, ["Multiplico por 6:"], "3(x + 1) - 2(x - 2) &< 12", "3x + 3 - 2x + 4 &< 12", "x &< 5", ["$x \\in (-\\infty, 5)$"])]},
 {n:38, en:"Resuelve. Dibuja la parábola para mirar el signo:", th:B("inecuaciones/1"), c:4, sc:2, a:[
  Q("x^2 - x - 6 < 0", "x^2 - x - 6 &= 0", R`x &= \dfrac{1 \pm \sqrt{25}}{2} = \dfrac{1 \pm 5}{2}`, PAR(1, [-2, 3]), ["$x \\in (-2, 3)$"]), Q(R`-x^2 + 4x \ge 0`, "-x^2 + 4x &= 0", "x(-x + 4) &= 0", R`x &= 0 \quad \text{ y } \quad x = 4`, PAR(-1, [0, 4]), ["$x \\in [0, 4]$"]),
  Q("x^2 - 6x + 9 > 0", "(x - 3)^2 &= 0", "x &= 3", PAR(1, [3]), ["$x \\in \\mathbb{R} - \\{3\\}$"]), Q("x^2 + 2x + 5 < 0", R`x &= \dfrac{-2 \pm \sqrt{4 - 20}}{2} = \dfrac{-2 \pm \sqrt{-16}}{2}`, ["No corta al eje X."], PAR(1, []), ["Siempre es positiva: no tiene solución."])]},
 {n:39, en:"Resuelve:", th:B("inecuaciones/2"), sc:1, a:[
  Q(R`\dfrac{x + 1}{x - 3} \le 0`, ["Se anulan en $x = -1$ y $x = 3$."], SG(["-1", "3"], [["$x + 1$", "-++"], ["$x - 3$", "--+"], ["Cociente", "+-+"]]), ["El 3 anula el denominador: no entra."], ["$x \\in [-1, 3)$"]),
  Q(R`\dfrac{2x - 1}{x + 2} \ge 1`, ["Lo paso todo a la izquierda:"], R`\dfrac{2x - 1 - (x + 2)}{x + 2} &\ge 0`, R`\dfrac{x - 3}{x + 2} &\ge 0`, SG(["-2", "3"], [["$x - 3$", "--+"], ["$x + 2$", "-++"], ["Cociente", "+-+"]]), ["$x \\in (-\\infty, -2) \\cup [3, +\\infty)$"]),
  Q("x^3 - x^2 - 6x > 0", ["Descompongo: $x(x^2 - x - 6) = x(x - 3)(x + 2)$."], SG(["-2", "0", "3"], [["$x + 2$", "-+++"], ["$x$", "--++"], ["$x - 3$", "---+"], ["Producto", "-+-+"]]), ["$x \\in (-2, 0) \\cup (3, +\\infty)$"])]},
 {n:40, en:"Resuelve los sistemas:", th:B("inecuaciones/2"), c:2, a:[
  sis(S("3x - 2 &> x + 4", R`5 - x &\ge -3`), ["La primera:"], R`2x > 6 \quad &\to \quad x > 3`, ["La segunda:"], R`-x \ge -8 \quad &\to \quad x \le 8`, ["Tienen que cumplirse las dos:"], [REC([[3, 8, 0, 1]], [3, 8])], ["$x \\in (3, 8]$"]),
  sis(S(R`x^2 - 4 &\le 0`, "x + 1 &> 0"), ["La primera: $x^2 - 4 = 0$ en $x = \\pm 2$."], PAR(1, [-2, 2]), ["$x \\in [-2, 2]$. La segunda: $x > -1$. Las dos a la vez:"], [REC([[-1, 2, 0, 1]], [-1, 2])], ["$x \\in (-1, 2]$"])]},
 {n:41, en:"Representa las soluciones:", th:B("inecuaciones/3"), c:2, a:[
  Q("x - 2y < 4", ["Recta $x - 2y = 4$: pasa por $(0, -2)$ y $(4, 0)$. Con $<$ va a trazos."], ["Sustituyo $(0, 0)$: $0 < 4$, sí. Es el semiplano de $(0, 0)$."], F({x:[-4,6,1], y:[-5,4,1], xt:[4], yt:[-2], r:[[[[-4,-4],[6,1],[6,4],[-4,4]]]], f:[[function(x){ return (x - 4) / 2; }, -4, 6, RO, 1]], p:[[0,-2],[4,0]], alt:"Semiplano por encima de la recta x − 2y = 4, que va a trazos"})),
  sis(S(R`x + y &\le 6`, R`2x - y &\ge 0`, R`y &\ge 0`), ["$r_1$: $x + y = 6$ pasa por $(6, 0)$ y $(0, 6)$. Con $(0, 0)$: $0 \\le 6$, sí."], ["$r_2$: $2x - y = 0$ pasa por $(0, 0)$ y $(2, 4)$. Pruebo con $(1, 0)$: $2 \\ge 0$, sí."], ["$y \\ge 0$: por encima del eje X."], F({x:[-1,7,1], y:[-1,7,1], xt:[2,6], yt:[4,6], r:[[[[0,0],[6,0],[2,4]]]], f:[[function(x){ return 6 - x; }, -1, 7, RO], [function(x){ return 2 * x; }, -1, 4, VE]], p:[[0,0],[6,0],[2,4,"(2, 4)",36,-6]], alt:"Triángulo de vértices (0, 0), (6, 0) y (2, 4)"}), ["Las soluciones son los puntos de la zona azul, con sus lados."])]},
 {n:42, en:"Fabricar una camiseta cuesta 6 €, además de 900 € de gastos fijos. Se vende a 15 €. ¿Cuántas hay que vender para ganar dinero?", th:B("inecuaciones/1"), s:"$x$: camisetas. Los ingresos tienen que ser mayores que los gastos:" + paso("15x &> 900 + 6x", "9x &> 900", "x &> 100") + res("Hay que vender 101 camisetas o más.")}]},

{t:"Funciones elementales", e:[
 {n:43, en:"Halla el dominio:", th:B("funciones/1"), c:4, sc:2, a:[
  Q(R`f(x) = \dfrac{x + 1}{x^2 - 4}`, ["El denominador no puede ser 0:"], "x^2 - 4 &= 0", R`x &= \pm 2`, [R`$\text{Dom } f = \mathbb{R} - \{-2, 2\}$`]), Q(R`f(x) = \sqrt{6 - 2x}`, ["Lo de dentro tiene que ser mayor o igual que 0:"], R`6 - 2x &\ge 0`, R`-2x &\ge -6`, R`x &\le 3`, [R`$\text{Dom } f = (-\infty, 3]$`]),
  Q(R`f(x) = \sqrt{x^2 - 3x}`, ["$x^2 - 3x \\ge 0$. Se anula en $x = 0$ y $x = 3$:"], PAR(1, [0, 3]), [R`$\text{Dom } f = (-\infty, 0] \cup [3, +\infty)$`]), Q(R`f(x) = \dfrac{1}{\sqrt{x + 5}}`, ["La raíz está en el denominador: mayor que 0."], "x + 5 &> 0", "x &> -5", [R`$\text{Dom } f = (-5, +\infty)$`])]},
 {n:44, en:"Halla el vértice y los cortes con los ejes, y representa:", th:B("funciones/2"), c:2, a:[
  Q("f(x) = x^2 - 4x + 3", R`x_v &= \dfrac{-b}{2a} = \dfrac{4}{2} = 2`, "f(2) &= 4 - 8 + 3 = -1", ["Vértice: $(2, -1)$. Eje Y: $f(0) = 3$, $(0, 3)$. Eje X:"], "x^2 - 4x + 3 &= 0", R`x &= \dfrac{4 \pm \sqrt{4}}{2} = \dfrac{4 \pm 2}{2}`, ["$(1, 0)$ y $(3, 0)$."], F({x:[-2,6,1], y:[-2,6,1], xt:[1,3], yt:[3], f:[[function(x){ return x*x-4*x+3; }, -2, 6, AZ]], p:[[2,-1,"(2, −1)",40,14],[1,0],[3,0],[0,3]], alt:"Parábola abierta hacia arriba con vértice (2, −1)"})),
  Q("f(x) = -x^2 + 2x + 3", R`x_v &= \dfrac{-b}{2a} = \dfrac{-2}{-2} = 1`, "f(1) &= -1 + 2 + 3 = 4", ["Vértice: $(1, 4)$. Eje Y: $f(0) = 3$, $(0, 3)$. Eje X:"], "-x^2 + 2x + 3 &= 0", R`x &= \dfrac{-2 \pm \sqrt{16}}{-2} = \dfrac{-2 \pm 4}{-2}`, ["$(-1, 0)$ y $(3, 0)$."], F({x:[-3,5,1], y:[-3,5,1], xt:[1], yt:[3], f:[[function(x){ return -x*x+2*x+3; }, -3, 5, AZ]], p:[[1,4,"(1, 4)",36,-4],[-1,0],[3,0],[0,3]], alt:"Parábola abierta hacia abajo con vértice (1, 4)"}))]},
 {n:45, en:"Representa moviendo una gráfica conocida:", th:B("funciones/2"), c:2, a:[
  [D(R`f(x) = \sqrt{x + 2} - 1`), "Es $\\sqrt{x}$ movida 2 a la izquierda y 1 hacia abajo. Empieza en $(-2, -1)$." + paso(R`f(-1) &= \sqrt{1} - 1 = 0`, R`f(2) &= \sqrt{4} - 1 = 1`) + F({x:[-3,7,1], y:[-2,4,1], xt:[2,7], yt:[1], f:[[function(x){ return Math.sqrt(x); }, 0, 7, "#8a92a1", 1], [function(x){ return Math.sqrt(x+2)-1; }, -2, 7, AZ]], p:[[-2,-1],[-1,0],[2,1]], alt:"Raíz cuadrada movida: empieza en (−2, −1)"})[0]],
  [D(R`f(x) = \dfrac{1}{x - 2} + 1`), R`Es $\dfrac{1}{x}$ movida 2 a la derecha y 1 hacia arriba. Asíntotas: $x = 2$ e $y = 1$.` + paso(R`f(1) &= \dfrac{1}{-1} + 1 = 0`, R`f(3) &= \dfrac{1}{1} + 1 = 2`) + F({x:[-3,7,1], y:[-4,6,1], xt:[1,3], yt:[2], v:[2], h:[1], f:[[function(x){ return 1/(x-2)+1; }, -3, 1.99, AZ], [function(x){ return 1/(x-2)+1; }, 2.01, 7, AZ]], p:[[1,0],[3,2]], alt:"Hipérbola con asíntotas x = 2 e y = 1"})[0]]]},
 {n:46, en:R`Representa $f(x) = \begin{cases} x + 3 & \text{si } x < -1 \\ x^2 - 1 & \text{si } -1 \le x \le 2 \\ 3 & \text{si } x > 2 \end{cases}$ y calcula $f(-3)$, $f(0)$ y $f(4)$.`, th:B("funciones/3"),
  s:"<p>$x + 3$ es una recta: pasa por $(-3, 0)$ y llega a $(-1, 2)$, que no entra.</p><p>$x^2 - 1$ es una parábola de vértice $(0, -1)$: va de $(-1, 0)$ a $(2, 3)$, y los dos entran.</p><p>$3$ es una recta horizontal.</p>" + F({x:[-5,6,1], y:[-2,5,1], xt:[-3,2,4], yt:[2,3], f:[[function(x){ return x+3; }, -5, -1, AZ], [function(x){ return x*x-1; }, -1, 2, AZ], [function(x){ return 3; }, 2, 6, AZ]], p:[[-1,2,"",0,0,"",1],[-1,0],[2,3],[0,-1]], alt:"Función a trozos: recta, parábola y recta horizontal"})[0] + paso("f(-3) &= -3 + 3 = 0", "f(0) &= 0^2 - 1 = -1", "f(4) &= 3")},
 {n:47, en:"Escribe $f(x) = |2x - 4|$ como función a trozos y represéntala.", th:B("funciones/3"), s:R`Lo de dentro se anula en $x = 2$. A la izquierda es negativo y le cambio el signo:$$f(x) = \begin{cases} -2x + 4 & \text{si } x < 2 \\ 2x - 4 & \text{si } x \ge 2 \end{cases}$$` + F({x:[-1,5,1], y:[-1,6,1], xt:[2], yt:[4], f:[[function(x){ return Math.abs(2*x-4); }, -1, 5, AZ]], p:[[2,0],[0,4],[4,4]], alt:"Gráfica en forma de V con el pico en (2, 0)"})[0]},
 {n:48, en:"Un club tenía 320 socios en 2020 y 400 en 2024. Si crecen siempre al mismo ritmo, ¿cuántos había en 2023?", th:B("funciones/4"), s:"$x$: años desde 2020. La recta pasa por $(0, 320)$ y $(4, 400)$:" + R`$$m = \dfrac{400 - 320}{4 - 0} = 20 \qquad f(x) = 20x + 320$$$$f(3) = 20 \cdot 3 + 320 = 380$$` + res("En 2023 había 380 socios.")},
 {n:49, en:"Halla la función de segundo grado que pasa por $(0, 3)$, $(1, 2)$ y $(3, 6)$ y calcula $f(2)$.", th:B("funciones/4"), s:"$f(x) = ax^2 + bx + c$. Sustituyo los tres puntos:" + R`$$${S("c &= 3", "a + b + c &= 2", "9a + 3b + c &= 6")} \quad \to \quad ${S("a + b &= -1", "9a + 3b &= 3")}$$Divido la segunda entre 3 y le resto la primera:` + paso("3a + b - (a + b) &= 1 - (-1)", "2a &= 2", "a &= 1", "b &= -2") + "$$f(x) = x^2 - 2x + 3 \\qquad f(2) = 4 - 4 + 3 = 3$$"},
 {n:50, en:"Si una entrada cuesta $x$ euros, se venden $120 - 2x$. ¿Qué precio da los mayores ingresos? ¿Cuánto se ingresa?", th:B("funciones/4"), s:"$$I(x) = x(120 - 2x) = -2x^2 + 120x$$Es una parábola abierta hacia abajo: el máximo se alcanza en el vértice." + R`$$x_v = \dfrac{-120}{2 \cdot (-2)} = 30$$$$I(30) = -2 \cdot 900 + 3600 = 1800$$` + res("A 30 € se alcanzan los mayores ingresos: 1800 €.")},
 {n:51, en:"Con $f(x) = x^2 + 1$ y $g(x) = 2x - 3$, calcula:", th:B("funciones/1"), c:2, a:[
  P(R`(g \circ f)(x)`, "g(f(x)) = g(x^2 + 1)", "2(x^2 + 1) - 3", "2x^2 - 1"), P(R`(f \circ g)(x)`, "f(g(x)) = f(2x - 3)", "(2x - 3)^2 + 1", "4x^2 - 12x + 10")]},
 {n:52, en:"Halla la función inversa:", th:B("funciones/1"), c:2, p:"Cambio $x$ por $y$ y despejo $y$.", a:[
  Q(R`f(x) = \dfrac{3x - 1}{2}`, R`x &= \dfrac{3y - 1}{2}`, "2x &= 3y - 1", R`y &= \dfrac{2x + 1}{3}`, R`f^{-1}(x) &= \dfrac{2x + 1}{3}`), Q(R`f(x) = \dfrac{x + 1}{x - 2}`, R`x &= \dfrac{y + 1}{y - 2}`, "xy - 2x &= y + 1", "xy - y &= 2x + 1", "y(x - 1) &= 2x + 1", R`f^{-1}(x) &= \dfrac{2x + 1}{x - 1}`)]}]},

{t:"Funciones exponenciales y logarítmicas", e:[
 {n:53, en:"Representa en los mismos ejes $f(x) = 2^x$ y $g(x) = \\log_2 x$.", th:B("funciones/2"), s:R`<table class="r-cua"><tr><th>$x$</th><td>$-2$</td><td>$-1$</td><td>$0$</td><td>$1$</td><td>$2$</td></tr><tr><th>$2^x$</th><td>$\frac{1}{4}$</td><td>$\frac{1}{2}$</td><td>$1$</td><td>$2$</td><td>$4$</td></tr></table>En $\log_2 x$ los puntos salen al revés: $(1, 0)$, $(2, 1)$ y $(4, 2)$. Son inversas: simétricas respecto de la recta $y = x$.` + F({x:[-4,6,1], y:[-4,6,1], xt:[1,4], yt:[1,4], f:[[function(x){ return x; }, -4, 6, "#8a92a1", 1], [function(x){ return Math.pow(2,x); }, -4, 6, AZ], [function(x){ return Math.log2(x); }, .01, 6, RO]], p:[[0,1],[1,2],[2,4],[1,0],[2,1],[4,2]], alt:"La exponencial de base 2, en azul, y el logaritmo en base 2, en rojo, simétricas respecto de y = x"})[0] + "$2^x$ en azul, con asíntota $y = 0$. $\\log_2 x$ en rojo, con asíntota $x = 0$."},
 {n:54, en:"Representa. Halla la asíntota y los cortes con los ejes:", th:B("funciones/2"), c:2, a:[
  [D(R`f(x) = \left(\dfrac{1}{2}\right)^x`), "Asíntota: $y = 0$. Eje Y: $(0, 1)$. No corta al eje X. Decrece, porque la base es menor que 1.$$f(-1) = 2 \\qquad f(-2) = 4$$" + F({x:[-4,5,1], y:[-1,6,1], xt:[-2,1], yt:[1,4], h:[0], f:[[function(x){ return Math.pow(2,-x); }, -4, 5, AZ]], p:[[0,1],[-1,2],[-2,4]], alt:"Exponencial decreciente que pasa por (0, 1)"})[0]],
  [D("f(x) = 3^x - 2"), "Es $3^x$ movida 2 hacia abajo. Asíntota: $y = -2$. Eje Y: $f(0) = 1 - 2 = -1$, $(0, -1)$. Eje X:" + paso("3^x &= 2", R`x &= \dfrac{\log 2}{\log 3} \approx 0,63`) + "$(0,63; \\, 0)$" + F({x:[-4,4,1], y:[-3,5,1], xt:[1], yt:[-1], h:[-2], f:[[function(x){ return Math.pow(3,x)-2; }, -4, 4, AZ]], p:[[0,-1],[.631,0],[1,1]], alt:"Exponencial de base 3 con asíntota y = −2"})[0]]]},
 {n:55, en:"Halla $k$ y $a$ para que $f(x) = k \\cdot a^x$ pase por $(0, 3)$ y $(2, 12)$.", th:B("funciones/2"), s:paso(R`k \cdot a^0 = 3 \quad &\to \quad k = 3`, R`3 \cdot a^2 = 12 \quad &\to \quad a^2 = 4`) + "$a = 2$, porque la base tiene que ser positiva.$$f(x) = 3 \\cdot 2^x$$"},
 {n:56, en:"Un coche cuesta 18 000 € y pierde cada año el 15 % de su valor.", th:[B("funciones/2"), B("ecuaciones/2")], c:2, a:[
  ["¿Cuánto vale a los 4 años?", R`$$V(t) = 18\,000 \cdot 0,85^t$$$$V(4) = 18\,000 \cdot 0,85^4 \approx 9396,11$$` + res("Vale 9396,11 €.")], ["¿Cuándo vale la mitad?", paso(R`18\,000 \cdot 0,85^t &= 9000`, "0,85^t &= 0,5", R`t &= \dfrac{\log 0,5}{\log 0,85} \approx 4,27`) + res("A los 4,27 años: 4 años y unos 3 meses.")]]},
 {n:57, en:"En un cultivo hay 500 bacterias y se duplican cada 3 horas.", th:[B("funciones/2"), B("ecuaciones/2")], c:2, a:[
  ["¿Cuántas hay a las 9 horas?", R`$$N(t) = 500 \cdot 2^{t/3}$$$$N(9) = 500 \cdot 2^3 = 4000$$` + res("Hay 4000 bacterias.")], ["¿Cuándo hay 20 000?", paso(R`500 \cdot 2^{t/3} &= 20\,000`, "2^{t/3} &= 40", R`\dfrac{t}{3} &= \dfrac{\log 40}{\log 2} \approx 5,32`, R`t &\approx 15,97`) + res("Casi a las 16 horas.")]]},
 {n:58, en:"Halla el dominio y la función inversa:", th:[B("funciones/1"), B("funciones/2")], c:2, a:[
  Q(R`f(x) = \log_2 (x + 3)`, ["$x + 3 > 0$, así que $\\text{Dom } f = (-3, +\\infty)$. Inversa:"], R`x &= \log_2 (y + 3)`, "2^x &= y + 3", "f^{-1}(x) &= 2^x - 3"), Q("f(x) = 3^{x - 1} + 2", ["$\\text{Dom } f = \\mathbb{R}$. Inversa:"], "x &= 3^{y - 1} + 2", "x - 2 &= 3^{y - 1}", R`\log_3 (x - 2) &= y - 1`, R`f^{-1}(x) &= \log_3 (x - 2) + 1`)]}]}
]});
})();
