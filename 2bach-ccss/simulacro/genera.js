/* Saca de pau/datos.js de cada tema los ejercicios del simulacro y escribe exam.js, para no cargar los seis bancos enteros.
   Se ejecuta en la raíz de la web:  node 2bach-ccss/simulacro/genera.js
   Hay que volver a ejecutarlo si se corrige alguno de esos ejercicios en su tema, y subir la versión de exam.js en index.html. */
const fs = require("fs"), D = {};
for(const [k, t] of [["m", "matrices"], ["s", "sistemas"], ["p", "programacion-lineal"], ["a", "analisis"], ["b", "probabilidad"], ["i", "inferencia"]]){ const window = {}; eval(fs.readFileSync(`2bach-ccss/${t}/pau/datos.js`, "utf8")); D[k] = window.PAU || window.PROB || window.PAUPL; }
/* cada examen: [nombre, ejercicio 1, 2, 3 y 4]; un ejercicio con dos partes es a elegir (A o B) */
const EX = [
  ["Modelo oficial 2027", ["s2", "p38"], ["mod2"], ["mod3", "ba26s14"], ["ia26mo4"]],
  ["Ordinaria 2026", ["s2", "p1"], ["a65"], ["bp45", "bp44"], ["ie6"]],
  ["Extraordinaria 2026", ["mm1"], ["a358", "a280"], ["be1", "ie2"], ["be3"]],
  ["Ordinaria 2026, suplente 1", ["p2"], ["a66", "a438"], ["ia26s13a", "ba26s13b"], ["ba26s14"]],
  ["Ordinaria 2026, suplente 2", ["mm2", "p3"], ["a439"], ["ba26s23a", "ba26s23b"], ["ia26s24"]],
  ["Extraordinaria 2026, suplente 1", ["p4"], ["a63", "a64"], ["ba26x13"], ["ba26x14a", "ia26x14b"]],
  ["Extraordinaria 2026, suplente 2", ["s4", "p5"], ["a513"], ["ba26x23"], ["ba26x24a", "ia26x24b"]],
  ["Modelo 2026", ["s53", "p38"], ["a601", "a773"], ["ba26mo3"], ["ia26mo4"]]
];
const PUNTOS = [3, 3, 2, 2], busca = (t, n) => { const e = D[t].ex.find(x => String(x.n) === n); if(!e) throw Error(t + n); return e; };
/* Modelo 2027: el ejercicio 2 y el 3A juntan partes de otros exámenes */
const HECHOS = {
  mod2: () => { const x = busca("a", "76"), y = busca("a", "202"), c = y.sol.slice(y.sol.indexOf('<div class="r"><p>$\\displaystyle g(x)=\\ln(x^2-1)'), y.sol.indexOf('<div class="r"><p class="tit-r">$h(x)'));
    if(!c || c.length < 50) throw Error("202"); return {b: x.b + "<p>c) (0.5 puntos) Calcule la derivada de la función $g(x)=\\ln\\left(\\dfrac{x^{2}-1}{x^{2}+1}\\right)$.</p>", sol: x.sol + '<div class="mano"><div class="r"><p><b>c) Derivada de $g$</b></p></div>' + c + "</div>"}; },
  mod3: () => { const x = busca("b", "p40"); return {b: x.b, sol: x.sol, llavero: 1}; }
};
const TEXTO = {
  be3: "<p>Sean $A$ y $B$ dos sucesos asociados a un mismo experimento aleatorio de los que se sabe que $P(A\\cap B^C)=0.3$, $P(A^C)=0.35$ y $P(B)=0.55$.</p><p>a) Calcule la probabilidad de que:</p><p>i) (0.75 puntos) Suceda al menos uno de ellos.</p><p>ii) (0.5 puntos) Ocurra $B$, sabiendo que no ha ocurrido $A$.</p><p>b) Se realiza este experimento aleatorio 11 veces, calcule:</p><p>i) (0.5 puntos) La probabilidad de que el suceso $B$ ocurra exactamente 8 veces.</p><p>ii) (0.25 puntos) El número esperado de veces que ocurre el suceso $B$.</p>"
};
function limpia(b){ return b.replace(/<p>\s*Ejercicio \d(?:, opción [AB])?\.?\s*<\/p>/gi, "").replace(/Elija s[oó]lo uno de los apartados:?\s*/g, "").replace(/^(<p>)\s*(?:EJERCICIO \d\s*)?(?:Ejercicio \d(?:, opción [AB])?\.\s*)?(?:[AB]\)\s*)?/, "$1").replace(/<b>\s*Ejercicio \d(?:, opción [AB])?\.?\s*<\/b>\s*/gi, "").replace(/<p>\s*<\/p>/g, "").trim(); }
function llavero(z){ /* en el modelo de 2027 no está el apartado b) del original */
  z.b = z.b.replace(/<p>b\).*?<\/p>/, "").replace("<p>a) ", "<p>a) (1 punto) ").replace("<p>c) ", "<p>b) (0.5 puntos) ").replace("<p>d) ", "<p>c) (0.5 puntos) ");
  const S = z.sol, i = S.search(/<div class="r"><p><b>b\)/), j = S.search(/<div class="r"><p><b>c\)/); if(i < 0 || j < i) throw Error("p40"); z.sol = (S.slice(0, i) + S.slice(j)).replace("<b>c)", "<b>b)").replace("<b>d)", "<b>c)"); }
/* apartados con su puntuación: [["a", 0.75], ["b i", 0.5], …] */
function puntos(b, tot){ const t = b.replace(/<[^>]*>/g, " "), re = /(?:^|\s)([a-e])\)\s|(?:^|\s)(i{1,3}|iv)\)\s|\((\d(?:[.,]\d+)?) puntos?\)/g, L = []; let m, l = "", r = "";
  while((m = re.exec(t))){ if(m[1]){ l = m[1]; r = ""; } else if(m[2]) r = m[2]; else L.push([(l + " " + r).trim(), +m[3].replace(",", ".")]); re.lastIndex--; }
  if(!L.length) L.push(["", tot]); const s = L.reduce((a, x) => a + x[1], 0); if(Math.abs(s - tot) > 1e-9) throw Error("puntos " + s + " de " + tot + ": " + t.slice(0, 80)); return L; }
const E = {};
EX.forEach(x => x.slice(1).forEach((ej, i) => ej.forEach(id => { if(E[id]) return; const z = HECHOS[id] ? HECHOS[id]() : (() => { const e = busca(id[0], id.slice(1)); return {b: TEXTO[id] || e.b, sol: id[0] === "p" ? D.p.sol[e.n] : e.sol}; })();
  if(z.llavero){ llavero(z); delete z.llavero; } z.b = limpia(z.b);
  if(id === "a601" || id === "a773") z.b = z.b.replace(/^<p>\s*[ab]\)\s*/, "<p>"); z.b = z.b.replace(/^<p>\s*\(\d puntos\)\s*/, "<p>");
  const T = {m: "Matrices", s: "Sistemas", p: "Programación lineal", a: "Análisis", b: "Probabilidad", i: "Inferencia"}; z.t = id.startsWith("mod") ? (id === "mod2" ? "Análisis" : "Probabilidad") : T[id[0]]; if(id === "bp45") z.t = "Muestreo y probabilidad";
  z.p = puntos(z.b, PUNTOS[i]); E[id] = z; })));
fs.writeFileSync("2bach-ccss/simulacro/exam.js", "/* Lo escribe genera.js: no se cambia a mano */\nwindow.SIMU=" + JSON.stringify({ex: EX.map(x => ({n: x[0], e: x.slice(1)})), E}).replace(/<\/script/g, "<\\/script") + ";\n");
if(process.argv[2]) for(const k in E) console.log(k, E[k].t, JSON.stringify(E[k].p), E[k].b.replace(/<[^>]*>/g, " ").slice(0, 90));
