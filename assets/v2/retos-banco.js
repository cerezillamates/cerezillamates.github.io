/* Retos de Álgebra de 2.º y 3.º ESO: las preguntas. Cada actividad es una función que inventa una pregunta con números nuevos.
   Devuelve { e: enunciado, p: [pasos] } y además
     o: [opciones], la primera es la correcta, o
     c: [[letrero, valor, unidad], …], la respuesta con números (sinOrden: soluciones de una ecuación).
   Si los números salidos no sirven devuelve null y se vuelve a pedir. La lista de retos está al final. */
(function(){
"use strict";
const R = String.raw;
const n = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const nz = (a,b) => { let v; do v = n(a,b); while(!v); return v; };
const de = L => L[n(0,L.length-1)];
const mcd = (a,b) => b ? mcd(b,a%b) : Math.abs(a);
const mcm = (a,b) => a*b/mcd(a,b);
const S = "\\;\\Rightarrow\\;";

/* términos [coeficiente, letras] → «3x^2 - 5x + 1» */
function T(L){
  let s = "";
  L.forEach(([c,l])=>{ if(!c) return; const a = Math.abs(c), t = (a===1&&l ? "" : a)+(l||"");
    s += s ? (c<0?" - ":" + ")+t : (c<0?"-":"")+t; });
  return s || "0";
}
const pot = (e,x) => e===0 ? "" : e===1 ? x : `${x}^{${e}}`;
/* polinomio por sus coeficientes, de mayor a menor grado */
const P = (c,x="x") => T(c.map((k,i)=>[k,pot(c.length-1-i,x)]));
const mul = (a,b) => { const r = Array(a.length+b.length-1).fill(0); a.forEach((p,i)=>b.forEach((q,j)=>{ r[i+j]+=p*q; })); return r; };
const suma = (a,b,k=1) => { const L = Math.max(a.length,b.length), r = Array(L).fill(0); a.forEach((v,i)=>{ r[L-a.length+i]+=v; }); b.forEach((v,i)=>{ r[L-b.length+i]+=k*v; }); return r; };
const val = (c,x) => c.reduce((s,k)=>s*x+k,0);
const par = v => v<0 ? `(${v})` : `${v}`;
const mas = v => v<0 ? `- ${-v}` : `+ ${v}`;
const f = (a,b) => { const g = mcd(a,b)*(b<0?-1:1); a/=g; b/=g; return b===1 ? `${a}` : `${a<0?"-":""}\\dfrac{${Math.abs(a)}}{${b}}`; };
const sis = (a,b) => `\\begin{cases} ${a} \\\\ ${b} \\end{cases}`;
const m = s => `$${s}$`;
const eur = v => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".",","));
const dec = v => String(v).replace(".","{,}");
/* pregunta de elegir: quita las opciones repetidas; hacen falta al menos dos malas */
function elige(e, bien, malas, p){
  const o = [bien]; malas.forEach(x=>{ if(x && !o.includes(x) && o.length<4) o.push(x); });
  return o.length<3 ? null : {e, o, p};
}
const eligeM = (e, bien, malas, p) => elige(e, m(bien), malas.map(x=>x&&m(x)), p);
const X = v => [["$x =$", v]];

/* ================= Lenguaje algebraico y monomios (2.º) ================= */
const alAlgebra = i => { const a = n(3,6), b = n(2,9), w = {3:"triple",4:"cuádruple",5:"quíntuplo",6:"séxtuplo"}[a], pr = "Escribe en lenguaje algebraico, llamando $x$ al número:<br>";
  return [
    () => eligeM(`${pr}El ${w} de un número, más ${b}.`, `${a}x + ${b}`, [`${a}(x + ${b})`, `x + ${a+b}`, `x^${a} + ${b}`], [`El ${w}: $${a}x$`, `Más ${b}: $${a}x + ${b}$`]),
    () => eligeM(`${pr}El doble de la suma de un número y ${b}.`, `2(x + ${b})`, [`2x + ${b}`, `(x + ${b})^2`, `x + ${2*b}`], [`La suma: $x + ${b}$`, `El doble de toda la suma: $2(x + ${b})$`]),
    () => eligeM(`${pr}La mitad de un número, menos ${b}.`, `\\dfrac{x}{2} - ${b}`, [`\\dfrac{x - ${b}}{2}`, `2x - ${b}`, `${b} - \\dfrac{x}{2}`], ["La mitad: $\\dfrac{x}{2}$", `Menos ${b}: $\\dfrac{x}{2} - ${b}$`]),
    () => eligeM(`${pr}El cuadrado de un número, más ${b}.`, `x^2 + ${b}`, [`(x + ${b})^2`, `2x + ${b}`, `x + ${b*b}`], ["El cuadrado: $x^2$", `Más ${b}: $x^2 + ${b}$`]),
    () => eligeM(`${pr}La suma de un número y el siguiente.`, "x + (x + 1)", ["x + 1", "2x", "x \\cdot (x + 1)"], ["El siguiente de $x$ es $x + 1$", "La suma: $x + (x + 1)$"]),
    () => eligeM(`${pr}El cuadrado de la suma de un número y ${b}.`, `(x + ${b})^2`, [`x^2 + ${b}`, `x^2 + ${b*b}`, `2(x + ${b})`], [`La suma: $x + ${b}$`, `El cuadrado de toda la suma: $(x + ${b})^2$`])
  ][i%6](); };

const valorNumerico = i => { const k = i%2 ? -n(1,5) : n(2,6);
  const c = [[nz(2,9),nz(-9,9)],[-n(1,4),n(2,12)],[1,nz(-5,5),0],[1,0,nz(-6,9)],[2,nz(-4,4),nz(-5,5)]][i%5];
  const t = c.map((v,j)=>{ const g = c.length-1-j; return v ? [v,g] : null; }).filter(Boolean);
  const sus = t.map(([v,g],j)=>{ const a = Math.abs(v), q = g ? par(k)+(g>1?`^${g}`:"") : "", s = g ? (a===1?q:`${a} \\cdot ${q}`) : a; return (j ? (v<0?" - ":" + ") : (v<0?"-":""))+s; }).join("");
  const z = t.map(([v,g])=>v*k**g), r = val(c,k);
  return { e:`Calcula el valor numérico de $${P(c)}$ para $x = ${k}$`, c:[["", r]], p:[m(sus), `$${T(z.map(v=>[v,""]))} = ${r}$`] }; };

const situaciones = i => { const a = n(3,9), b = n(2,8);
  return [
    () => ({ e:`Un taxi cobra ${a} € al subir y ${b} € por cada kilómetro. ¿Cuánto cuesta un viaje de ${a+3} km?`, c:[["", a+b*(a+3), "€"]], p:[`Con $x$ kilómetros: $${a} + ${b}x$`, `$${a} + ${b} \\cdot ${a+3} = ${a+b*(a+3)}$`] }),
    () => eligeM(`Ana tiene $x$ años y su hermano, ${a} menos. ¿Cuántos años suman?`, `2x - ${a}`, [`x - ${a}`, `2x + ${a}`, `x^2 - ${a}`], [`El hermano: $x - ${a}$`, `Los dos: $x + (x - ${a}) = 2x - ${a}$`]),
    () => eligeM(`Un rectángulo mide $x$ cm de alto y ${a} cm más de base. ¿Cuál es su perímetro?`, `4x + ${2*a}`, [`2x + ${a}`, `x^2 + ${a}x`, `4x + ${a}`], [`Altura: $x$. Base: $x + ${a}$`, `$2x + 2(x + ${a}) = 4x + ${2*a}$`]),
    () => ({ e:`El lado de un cuadrado mide $x$ metros. ¿Cuál es su área si $x = ${a}$?`, c:[["", a*a, "m²"]], p:["Área: $x^2$", `$${a}^2 = ${a*a}$`] }),
    () => eligeM(`Compro $x$ cuadernos a ${b} € y pago con un billete de 50 €. ¿Cuánto me devuelven?`, `50 - ${b}x`, [`${b}x - 50`, `50 - x`, `${50-b}x`], [`Los cuadernos cuestan $${b}x$`, `Me devuelven $50 - ${b}x$`])
  ][i%5](); };

const semejantes = i => { const a = n(2,9), b = n(2,9), g = de([2,3]);
  return [
    () => eligeM(`Suma: $\\;${a}x + ${b}x$`, `${a+b}x`, [`${a+b}x^2`, `${a*b}x`, `${a+b}`], [`Son semejantes: sumo los coeficientes, $${a} + ${b} = ${a+b}$`, "La $x$ se queda igual"]),
    () => a===b ? null : eligeM(`Resta: $\\;${a}x^${g} - ${b+3}x^${g}$`, T([[a-b-3,"x^"+g]]), [T([[b+3-a,"x^"+g]]), String(a-b-3), T([[a-b-3,"x"]])], [`$${a} - ${b+3} = ${a-b-3}$`, "La parte literal no cambia"]),
    () => elige(`Suma, si se puede: $\\;${a}x + ${b}x^2$`, "No se puede", [m(`${a+b}x^3`), m(`${a+b}x^2`), m(`${a*b}x^3`)], ["$x$ y $x^2$ no son semejantes: tienen distinto grado", "Se deja como está"]),
    () => eligeM(`Resta: $\\;${a}x - x$`, T([[a-1,"x"]]), [`${a}`, `${a}x`, T([[a+1,"x"]])], ["$x$ es $1x$", `$${a} - 1 = ${a-1}$`]),
    () => a-b+g===0 ? null : ({ e:`Reduce $\\;${a}x - ${b}x + ${g}x$. ¿Cuál es el coeficiente?`, c:[["", a-b+g]], p:[`$${a} - ${b} + ${g} = ${a-b+g}$`, `Queda $${T([[a-b+g,"x"]])}$`] })
  ][i%5](); };

const reducir = i => { const a = n(2,8), b = nz(-8,8), c = nz(-7,7), d = nz(-9,9), L = i%2 ? ["x^2","x"] : ["x",""];
  if(!(a+c) || !(b+d) || a+c===b+d) return null;
  const ok = T([[a+c,L[0]],[b+d,L[1]]]);
  return eligeM(`Reduce: $\\;${T([[a,L[0]],[b,L[1]],[c,L[0]],[d,L[1]]])}$`, ok, [T([[a+c,L[0]],[b-d,L[1]]]), T([[a-c,L[0]],[b+d,L[1]]]), i%2 ? T([[a+b+c+d,"x^3"]]) : T([[a+b+c+d,"x"]])],
    [`Con $${L[0]}$: $${a} ${mas(c)} = ${a+c}$`, `${L[1]?`Con $${L[1]}$`:"Los números"}: $${b} ${mas(d)} = ${b+d}$`, m(ok)]); };

const prodMonomios = i => { const a = nz(-6,6), b = nz(-6,6), p = n(1,4), q = n(1,3), xp = pot(p,"x"), xq = pot(q,"x");
  if(Math.abs(a)<2 || Math.abs(b)<2) return null;
  if(i%2) { const ok = T([[a*b,pot(p+q,"x")]]); return eligeM(`Multiplica: $\\;${T([[a,xp]])} \\cdot ${b<0?`(${T([[b,xq]])})`:T([[b,xq]])}$`, ok, [T([[a+b,pot(p+q,"x")]]), p*q!==p+q ? T([[a*b,pot(p*q,"x")]]) : T([[a*b,pot(p+q+1,"x")]]), T([[-a*b,pot(p+q,"x")]])], [`Los números: $${a} \\cdot ${par(b)} = ${a*b}$`, `Los exponentes se suman: $${p} + ${q} = ${p+q}$`, m(ok)]); }
  const ok = T([[a,xp]]);
  return eligeM(`Divide: $\\;\\dfrac{${T([[a*b,pot(p+q,"x")]])}}{${T([[b,xq]])}}$`, ok, [T([[-a,xp]]), T([[a,pot(p+2*q,"x")]]), T([[a*b-b,xp]])], [`Los números: $${a*b} : ${par(b)} = ${a}$`, `Los exponentes se restan: $${p+q} - ${q} = ${p}$`, m(ok)]); };

/* ================= Polinomios ================= */
const gradoValor = i => { const c = [nz(-3,4),nz(-5,5),nz(-6,6)], g = n(3,5), k = nz(-3,3);
  if(i%3===0) return { e:`¿Cuál es el grado de $\\;P(x) = ${T([[c[1],"x"],[c[0],"x^"+g],[c[2],""],[2,"x^2"]])}$?`, c:[["", g]], p:["El grado es el mayor exponente", `El mayor es ${g}`] };
  const r = val(c,k), z = [c[0]*k*k, c[1]*k, c[2]];
  return { e:`Calcula $P(${k})$ si $\\;P(x) = ${P(c)}$`, c:[[`$P(${k}) =$`, r]], p:[`Cambio la $x$ por $${k}$ y ${k<0?"uso paréntesis":"calculo"}`, `$P(${k}) = ${T(z.map(v=>[v,""]))} = ${r}$`] }; };

const sumaPol = i => { const p = [nz(-5,6),nz(-7,7),nz(-9,9)], q = [nz(-4,5),nz(-7,7),nz(-9,9)], k = i%2 ? -1 : 1, r = suma(p,q,k); if(!r[0]) return null;
  const mal = [p[0]+k*q[0], p[1]-k*q[1], p[2]-k*q[2]];
  return eligeM(`Calcula $P(x) ${k<0?"-":"+"} Q(x)$ con<br>$P(x) = ${P(p)}\\;$ y $\\;Q(x) = ${P(q)}$`, P(r), [P(mal), P(suma(p,q,-k)), P([r[0],r[1],-r[2]])],
    [k<0 ? `El menos cambia todos los signos de $Q$: $${P(q.map(v=>-v))}$` : "Sumo los términos semejantes", `$x^2$: $${r[0]}$. $x$: $${r[1]}$. Número: $${r[2]}$`, m(P(r))]); };

const prodPol = i => { const a = nz(-6,6), b = nz(-6,6), c = n(2,4), d = n(2,4);
  if(i%2===0){ const u = i%4 ? c : 1, r = mul([u,a],[1,b]);
    return eligeM(`Multiplica: $\\;(${P([u,a])})(${P([1,b])})$`, P(r), [P([u,0,a*b]), P([u,-r[1],a*b]), P([u,r[1],-a*b]), P([u,a+b,a+b])], [`Por $x$: $${P([u,a,0])}$`, `Por $${b}$: $${P([u*b,a*b])}$`, `Sumo: $${P(r)}$`]); }
  const r = [c-d, c*a-d*b]; if(!r[0]) return null;
  return eligeM(`Reduce: $\\;${c}(${P([1,a])}) - ${d}(${P([1,b])})$`, P(r), [P([c-d,c*a+d*b]), P([c+d,c*a-d*b]), P([c-d,a-b])], [`Quito paréntesis: $${T([[c,"x"],[c*a,""],[-d,"x"],[-d*b,""]])}$`, `Reduzco: $${P(r)}$`]); };

/* ================= Identidades y factor común ================= */
function identidad(u, a, g, t){ // t: 0 suma, 1 resta, 2 suma por diferencia; u·x^g
  const l = T([[u,pot(g,"x")]]), l2 = T([[u*u,pot(2*g,"x")]]), d = T([[2*u*a,pot(g,"x")]]);
  if(t===2) return eligeM(`Desarrolla: $\\;(${l} + ${a})(${l} - ${a})$`, `${l2} - ${a*a}`, [`${l2} + ${a*a}`, `${l2} - ${d} + ${a*a}`, `${l2} - ${2*a}`], ["Suma por diferencia: primero al cuadrado menos segundo al cuadrado", `$${u>1||g>1?`(${l})^2`:l+"^2"} - ${a}^2 = ${l2} - ${a*a}$`]);
  const s = t ? "-" : "+";
  return eligeM(`Desarrolla: $\\;(${l} ${s} ${a})^2$`, `${l2} ${s} ${d} + ${a*a}`, [`${l2} ${s} ${a*a}`, `${l2} ${s} ${T([[u*a,pot(g,"x")]])} + ${a*a}`, `${l2} ${s} ${d} - ${a*a}`], [`Primero al cuadrado, ${t?"menos":"más"} el doble del primero por el segundo, más segundo al cuadrado`, `$${u>1||g>1?`(${l})^2`:l+"^2"} ${s} 2 \\cdot ${l} \\cdot ${a} + ${a}^2$`, `$${l2} ${s} ${d} + ${a*a}$`]);
}
const identidad1 = i => identidad(1, n(2,9), 1, i%3);
const identidad2 = i => identidad(n(2,5), n(1,6), 1, i%3);
const identidad3 = i => identidad(n(2,5), n(1,7), i%2+1, n(0,2));

const alReves = (i, U) => { const a = n(2,9), u = U ? n(1,5) : 1, t = i%3, l = T([[u,"x"]]);
  if(mcd(u,a)>1) return null;
  const e = t===2 ? P([u*u,0,-a*a]) : P([u*u,(t?-2:2)*u*a,a*a]);
  const F = [`(${l} + ${a})^2`, `(${l} - ${a})^2`, `(${l} + ${a})(${l} - ${a})`];
  return eligeM(`Escribe como producto: $\\;${e}$`, F[t], F.filter((_,k)=>k!==t).concat(u>1?`(${T([[u*u,"x"]])} ${t===1?"-":"+"} ${a})^2`:""), t===2 ? [`Es una resta de cuadrados: $${u>1?`(${l})^2`:"x^2"} - ${a}^2$`, m(F[2])] : [`Los cuadrados: $${u>1?`(${l})^2`:"x^2"}$ y $${a}^2$`, `El doble del primero por el segundo: $2 \\cdot ${l} \\cdot ${a} = ${2*u*a}x$`, m(F[t])]); };

const factorComun = i => { const g = n(2,6), a = n(1,5), b = nz(-7,7); if(mcd(a,b)>1) return null;
  if(i%2){ const ok = `${g}x(${P([a,b])})`; return eligeM(`Saca todo el factor común: $\\;${P([g*a,g*b,0])}$`, ok, [`${g}x(${P([a,g*b])})`, `${g}x(${P([a,-b])})`, `${g}(${P([a,b])})`], [`Se repite $${g}x$ en los dos términos`, `$${T([[g*a,"x^2"]])} : ${g}x = ${T([[a,"x"]])}\\;$ y $\\;${T([[g*b,"x"]])} : ${g}x = ${b}$`, m(ok)]); }
  return alReves(n(0,2)); };

/* ================= Ecuaciones de primer grado (2.º) ================= */
const ec1 = () => { const x = nz(-6,9), a = nz(-5,9), b = nz(-9,9); if(Math.abs(a)<2) return null; const c = a*x+b;
  return { e:`Resuelve: $\\;${P([a,b])} = ${c}$`, c:X(x), p:[`$${T([[a,"x"]])} = ${c} ${mas(-b)}${S}${a}x = ${c-b}$`, `$x = \\dfrac{${c-b}}{${a}} = ${x}$`] }; };
const ec2 = () => { const x = nz(-7,9), a = nz(-6,9), c = nz(-6,8), b = nz(-9,9), k = a-c; if(Math.abs(k)<2 || Math.abs(a)<2 || Math.abs(c)<2) return null; const d = k*x+b; if(!d||d===b) return null;
  return { e:`Resuelve: $\\;${P([a,b])} = ${P([c,d])}$`, c:X(x), p:[`Las $x$ a un lado: $${T([[a,"x"],[-c,"x"]])} = ${T([[d,""],[-b,""]])}$`, `$${k}x = ${d-b}$`, `$x = \\dfrac{${d-b}}{${k}} = ${x}$`] }; };
const ec3 = i => { const x = nz(-6,8), a = n(2,5), b = nz(-6,6), c = n(2,4), d = nz(-6,6), s = i%3 ? -1 : 1, e = nz(-3,4);
  const k = a+s*c-e; if(!k || k===1 || Math.abs(e)<2) return null; const h = k*x + a*b + s*c*d; if(!h) return null; const z = a*b+s*c*d; if(!z) return null;
  return { e:`Resuelve: $\\;${a}(${P([1,b])}) ${s<0?"-":"+"} ${c}(${P([1,d])}) = ${P([e,h])}$`, c:X(x), p:[`Quito paréntesis: $${T([[a,"x"],[a*b,""],[s*c,"x"],[s*c*d,""]])} = ${P([e,h])}$`, `Agrupo: $${T([[a,"x"],[s*c,"x"],[-e,"x"]])} = ${T([[h,""],[-a*b,""],[-s*c*d,""]])}$`, `$${T([[k,"x"]])} = ${h-z}${S}x = ${x}$`] }; };

/* con denominadores */
const den1 = i => { const a = n(2,9), b = nz(-8,8);
  if(i%2){ const t = nz(-6,8), x = a*t; return { e:`Resuelve: $\\;\\dfrac{x}{${a}} ${mas(b)} = ${t+b}$`, c:X(x), p:[`$\\dfrac{x}{${a}} = ${T([[t+b,""],[-b,""]])}${S}\\dfrac{x}{${a}} = ${t}$`, `El ${a} divide, pasa multiplicando: $x = ${t} \\cdot ${a} = ${x}$`] }; }
  const c = n(2,7); if(mcd(a,c)>1) return null; const t = nz(-4,5), x = a*t; return { e:`Resuelve: $\\;\\dfrac{${c}x}{${a}} = ${c*t}$`, c:X(x), p:[`$${c}x = ${c*t} \\cdot ${par(a)}${S}${c}x = ${c*t*a}$`, `$x = \\dfrac{${c*t*a}}{${c}} = ${x}$`] }; };
const den2 = () => { const [a,b] = de([[2,3],[3,4],[2,5],[4,6],[2,7],[3,5],[4,5],[6,9]]), M = mcm(a,b), s = de([1,-1]), x = M*nz(-2,3), c = x/a+s*x/b, k = M/a+s*M/b;
  return { e:`Resuelve: $\\;\\dfrac{x}{${a}} ${s<0?"-":"+"} \\dfrac{x}{${b}} = ${c}$`, c:X(x), p:[`m.c.m.$(${a}, ${b}) = ${M}$. Multiplico todo por ${M}:`, `$${M/a}x ${s<0?"-":"+"} ${M/b}x = ${c*M}$`, `$${T([[k,"x"]])} = ${c*M}${S}x = ${x}$`] }; };
const den3 = () => { const [a,b] = de([[2,3],[3,4],[2,5],[4,6],[2,4],[3,5],[3,6]]), M = mcm(a,b), x = nz(-9,12), p = nz(-7,7), q = nz(-7,7);
  if((x+p)%a || (x+q)%b) return null; const c = (x+p)/a-(x+q)/b, A = M/a, B = M/b; if(A===B) return null;
  return { e:`Resuelve: $\\;\\dfrac{${P([1,p])}}{${a}} - \\dfrac{${P([1,q])}}{${b}} = ${c}$`, c:X(x), p:[`Multiplico todo por ${M}: $${T([[A,""]])}(${P([1,p])}) - ${B}(${P([1,q])}) = ${c*M}$`.replace(/\$1\(/,"$(").replace(/ - 1\(/," - ("), `El menos cambia los signos: $${T([[A,"x"],[A*p,""],[-B,"x"],[-B*q,""]])} = ${c*M}$`, `$${T([[A-B,"x"]])} = ${c*M-A*p+B*q}${S}x = ${x}$`] }; };

/* ================= Segundo grado ================= */
const X2 = (a,b) => [["$x_1 =$", a],["$x_2 =$", b]];
function formula(a,b,c,x1,x2){ const D = b*b-4*a*c, q = Math.sqrt(D);
  return [`$x = \\dfrac{${-b} \\pm \\sqrt{${b*b} ${mas(-4*a*c)}}}{${2*a}} = \\dfrac{${-b} \\pm ${q}}{${2*a}}$`, `$x_1 = \\dfrac{${-b+q}}{${2*a}} = ${f(-b+q,2*a)}\\;$ y $\\;x_2 = \\dfrac{${-b-q}}{${2*a}} = ${f(-b-q,2*a)}$`]; }
const seg1 = i => { const a = n(1,5), r = n(2,9);
  if(i%2===0) return { e:`Resuelve: $\\;${P([a,0,-a*r*r])} = 0$`, c:X2(r,-r), sinOrden:1, p:[`$${T([[a,"x^2"]])} = ${a*r*r}${a>1?`${S}x^2 = ${r*r}`:""}$`, `$x = \\pm ${r}$: son dos soluciones`] };
  const s = nz(-7,7); return { e:`Resuelve: $\\;${P([a,-a*s,0])} = 0$`, c:X2(0,s), sinOrden:1, p:[`Factor común: $${T([[a,"x"]])}(${P([1,-s])}) = 0$`, `$x = 0\\;$ o $\\;${P([1,-s])} = 0${S}x = ${s}$`] }; };
const seg2 = i => { const a = i%3===2 ? 2 : 1, r = nz(-6,8), s = nz(-6,8); if(r===s || r===-s) return null; const b = -a*(r+s), c = a*r*s;
  return { e:`Resuelve: $\\;${P([a,b,c])} = 0$`, c:X2(Math.max(r,s),Math.min(r,s)), sinOrden:1, p:[`$a = ${a}$, $b = ${b}$, $c = ${c}$`, ...formula(a,b,c)] }; };
const nSol = (a,b,c) => { const D = b*b-4*a*c; return elige(`¿Cuántas soluciones tiene $\\;${P([a,b,c])} = 0$?`, D>0?"Dos":D?"Ninguna":"Una", ["Dos","Una","Ninguna"], [`$b^2 - 4ac = ${b*b} ${mas(-4*a*c)} = ${D}$`, D>0?"Es positivo: tiene dos soluciones":D?"Es negativo: no tiene solución":"Es cero: tiene una solución"]); };
const cuantas = i => { const t = i%3; if(t===1){ const r = nz(-6,6); return nSol(1,-2*r,r*r); }
  const a = n(1,3), b = nz(-6,6), c = nz(-5,7), D = b*b-4*a*c; return (t ? D<0 : D>0) ? nSol(a,b,c) : null; };
const seg3 = i => { if(i%2) return cuantas(n(0,2)); const r = n(2,9), s = -n(1,8), b = -(r+s); if(!b) return null; // x(x + b) = k
  return { e:`Ordena y resuelve: $\\;x(${P([1,b])}) = ${-r*s}$`, c:X2(r,s), sinOrden:1, p:[`$${P([1,b,r*s])} = 0$`, ...formula(1,b,r*s)] }; };

/* ================= Problemas con ecuaciones (2.º) ================= */
const prNumeros = i => { const x = n(6,40), k = n(3,6), a = n(5,20);
  return [
    () => ({ e:`Dos números consecutivos suman ${2*x+1}. ¿Cuáles son?`, c:[["El menor:", x],["El mayor:", x+1]], p:["Los números: $x$ y $x + 1$", `$x + x + 1 = ${2*x+1}${S}2x = ${2*x}${S}x = ${x}$`, `Son el ${x} y el ${x+1}.`] }),
    () => ({ e:`Dos números suman ${(k+1)*x} y uno es ${k} veces el otro. ¿Cuáles son?`, c:[["El menor:", x],["El mayor:", k*x]], p:[`Los números: $x$ y $${k}x$`, `$x + ${k}x = ${(k+1)*x}${S}${k+1}x = ${(k+1)*x}${S}x = ${x}$`, `Son el ${x} y el ${k*x}.`] }),
    () => ({ e:`El triple de un número menos ${a} es igual al número más ${2*x-a>0?2*x-a:0}. ¿Qué número es?`, c:[["", x]], p:[`$3x - ${a} = x + ${2*x-a}$`, `$2x = ${2*x}${S}x = ${x}$`, `El número es el ${x}.`], no:2*x-a<=0 }),
    () => ({ e:`Tres números pares consecutivos suman ${6*x+6}. ¿Cuál es el menor?`, c:[["", 2*x]], p:["Los números: $x$, $x + 2$ y $x + 4$", `$3x + 6 = ${6*x+6}${S}3x = ${6*x}${S}x = ${2*x}$`, `El menor es el ${2*x}.`] })
  ][i%4](); };
const prEdades = i => { const h = n(6,14), t = n(3,10), x = n(12,45);
  return [
    () => { const M = 3*(h+t)-t; return M-h<20||M-h>40 ? null : { e:`Una madre tiene ${M} años y su hijo, ${h}. ¿Cuántos años han de pasar para que la edad de la madre sea el triple de la del hijo?`, c:[["", t, "años"]], p:["Han de pasar $x$ años, para los dos", `$${M} + x = 3(${h} + x)$`, `$${M} + x = ${3*h} + 3x${S}-2x = ${3*h-M}${S}x = ${t}$`, `Han de pasar ${t} años.`] }; },
    () => ({ e:`Sara tiene la mitad del dinero que Laura, y Javier, el doble que Laura. Entre los tres tienen ${7*x} €. ¿Cuánto tiene Laura?`, c:[["", 2*x, "€"]], p:["Laura: $x$. Sara: $\\dfrac{x}{2}$. Javier: $2x$", `$x + \\dfrac{x}{2} + 2x = ${7*x}$`, `Por 2: $7x = ${14*x}${S}x = ${2*x}$`, `Laura tiene ${2*x} €.`] }),
    () => ({ e:`Una camiseta cuesta ${t} € más que una gorra. Compro dos gorras y una camiseta y pago ${3*h+t} €. ¿Cuánto cuesta la gorra?`, c:[["", h, "€"]], p:[`Gorra: $x$. Camiseta: $x + ${t}$`, `$2x + x + ${t} = ${3*h+t}${S}3x = ${3*h}${S}x = ${h}$`, `La gorra cuesta ${h} €.`] })
  ][i%3](); };
const prGeometria = i => { const x = n(4,18), a = n(2,9);
  return [
    () => ({ e:`La base de un rectángulo mide ${a} cm más que la altura y el perímetro es de ${4*x+2*a} cm. ¿Cuánto miden?`, c:[["Altura:", x, "cm"],["Base:", x+a, "cm"]], p:[`Altura: $x$. Base: $x + ${a}$`, `$2x + 2(x + ${a}) = ${4*x+2*a}$`, `$4x = ${4*x}${S}x = ${x}$`, `La altura mide ${x} cm y la base, ${x+a} cm.`] }),
    () => ({ e:`En un triángulo isósceles, los lados iguales miden el doble que el desigual. El perímetro es de ${5*x} cm. ¿Cuánto mide el lado desigual?`, c:[["", x, "cm"]], p:["Desigual: $x$. Iguales: $2x$", `$x + 2x + 2x = ${5*x}${S}5x = ${5*x}${S}x = ${x}$`, `Mide ${x} cm.`] }),
    () => { const y = de([5,10,15,20,25,30]), z = 180-3*y; return { e:`Un ángulo de un triángulo mide el doble que otro. El tercero mide ${z}°. ¿Cuánto mide el menor de los dos primeros?`, c:[["", y, "°"]], p:["Los ángulos suman 180°", `$x + 2x + ${z} = 180$`, `$3x = ${3*y}${S}x = ${y}$`, `Mide ${y}°.`] }; }
  ][i%3](); };

/* ================= Sistemas ================= */
const XY = (x,y) => [["$x =$", x],["$y =$", y]];
const L2 = (a,b) => T([[a,"x"],[b,"y"]]);
const sol = (x,y) => `La solución es $x = ${x}$, $y = ${y}$`;
const sis1 = i => { const x = nz(-5,8), y = nz(-5,8);
  if(i%2===0) return { e:`Resuelve: $\\;${sis(`x + y = ${x+y}`,`x - y = ${x-y}`)}$`, c:XY(x,y), p:[`Despejo la $x$ de la segunda: $x = ${T([[1,"y"],[x-y,""]])}$`, `Sustituyo: $${T([[1,"y"],[x-y,""]])} + y = ${x+y}${S}2y = ${2*y}${S}y = ${y}$`, `$x = ${x}$`, sol(x,y)] };
  const k = n(2,4), b = n(1,3), z = k*x; return { e:`Resuelve: $\\;${sis(`y = ${k}x`,`${L2(b,1)} = ${b*x+z}`)}$`, c:XY(x,z), p:[`Sustituyo la $y$: $${T([[b,"x"],[k,"x"]])} = ${b*x+z}$`, `$${b+k}x = ${b*x+z}${S}x = ${x}$`, `$y = ${k} \\cdot ${par(x)} = ${z}$`, sol(x,z)] }; };
const sis2 = i => { const x = nz(-4,6), y = nz(-4,6), a = n(2,5), b = nz(-5,5);
  if(i%2===0){ const k = nz(-3,3); if(Math.abs(b)<2 || b===a*k*-1 || a+b*k===0) return null; const c = y-k*x, d = a*x+b*y; if(!c) return null; // y = kx + c
    return { e:`Resuelve por sustitución: $\\;${sis(`${L2(-k,1)} = ${c}`,`${L2(a,b)} = ${d}`)}$`, c:XY(x,y), p:[`Despejo la $y$ de la primera: $y = ${T([[c,""],[k,"x"]])}$`, `Sustituyo: $${T([[a,"x"]])} ${mas(b)}(${T([[c,""],[k,"x"]])}) = ${d}$`, `$${T([[a+b*k,"x"]])} = ${d-b*c}${S}x = ${x}$`, `$y = ${c} ${mas(k)} \\cdot ${par(x)} = ${y}$`, sol(x,y)] }; }
  const e = n(1,5), h = n(2,5); if(a===e && 0) return null;
  return { e:`Resuelve por reducción: $\\;${sis(`${L2(a,h)} = ${a*x+h*y}`,`${L2(e,-h)} = ${e*x-h*y}`)}$`, c:XY(x,y), p:[`Sumo y se va la $y$: $${a+e}x = ${(a+e)*x}$`, `$x = ${x}$`, `$${a} \\cdot ${par(x)} + ${h}y = ${a*x+h*y}${S}y = ${y}$`, sol(x,y)] }; };
const sis3 = () => { const x = nz(-4,6), y = nz(-4,6), a = n(2,5), b = nz(-5,5), c = n(2,5), d = nz(-5,5); if(a===c || Math.abs(b)<2 || Math.abs(d)<2 || Math.abs(b)===Math.abs(d) || a*d===b*c || mcd(a,b)>1 || mcd(c,d)>1) return null;
  const r1 = a*x+b*y, r2 = c*x+d*y; // quito la y
  const M = mcm(Math.abs(b),Math.abs(d)), p = M/Math.abs(b), q = (b*d<0?1:-1)*M/Math.abs(d), k = p*a+q*c;
  const por = v => v===1 ? "igual" : `por $${v}$`;
  return { e:`Resuelve: $\\;${sis(`${L2(a,b)} = ${r1}`,`${L2(c,d)} = ${r2}`)}$`, c:XY(x,y), p:[`Primera ${por(p)}, segunda ${por(q)}: $\\;${sis(`${L2(a*p,b*p)} = ${r1*p}`,`${L2(c*q,d*q)} = ${r2*q}`)}$`, `Sumo: $${T([[k,"x"]])} = ${k*x}${S}x = ${x}$`, `$${a} \\cdot ${par(x)} ${mas(b)}y = ${r1}${S}y = ${y}$`, sol(x,y)] }; };

const psNumeros = i => { const y = n(6,30), d = n(3,20), x = y+d;
  if(i%3===0) return { e:`Dos números suman ${x+y} y su diferencia es ${d}. ¿Cuáles son?`, c:[["El mayor:", x],["El menor:", y]], p:[m(sis(`x + y = ${x+y}`,`x - y = ${d}`)), `Sumo: $2x = ${2*x}${S}x = ${x}$`, `Son el ${x} y el ${y}.`] };
  if(i%3===1) return { e:`En una granja hay ${x+y} animales, entre gallinas y conejos, y ${2*x+4*y} patas. ¿Cuántos hay de cada clase?`, c:[["Gallinas:", x],["Conejos:", y]], p:["Gallinas: $x$. Conejos: $y$", m(sis(`x + y = ${x+y}`,`2x + 4y = ${2*x+4*y}`)), `$x = ${x+y} - y${S}2(${x+y} - y) + 4y = ${2*x+4*y}$`, `$2y = ${2*y}${S}y = ${y}$`, `Hay ${x} gallinas y ${y} conejos.`] };
  return { e:`En un aparcamiento hay ${x+y} vehículos entre coches y motos. En total suman ${4*x+2*y} ruedas. ¿Cuántos hay de cada clase?`, c:[["Coches:", x],["Motos:", y]], p:["Coches: $x$. Motos: $y$", m(sis(`x + y = ${x+y}`,`4x + 2y = ${4*x+2*y}`)), `$y = ${x+y} - x${S}4x + 2(${x+y} - x) = ${4*x+2*y}$`, `$2x = ${2*x}${S}x = ${x}$`, `Hay ${x} coches y ${y} motos.`] }; };
const psPrecios = i => { const x = n(2,6), y = n(7,12);
  if(i%2===0){ const a = n(20,60), b = n(15,50); return { e:`Se venden ${a+b} entradas, unas de ${x} € y otras de ${y} €. Se recaudan ${a*x+b*y} €. ¿Cuántas se han vendido de cada clase?`, c:[[`De ${x} €:`, a],[`De ${y} €:`, b]], p:[`De ${x} €: $x$. De ${y} €: $y$`, m(sis(`x + y = ${a+b}`,`${x}x + ${y}y = ${a*x+b*y}`)), `$x = ${a+b} - y${S}${x}(${a+b} - y) + ${y}y = ${a*x+b*y}$`, `$${T([[y-x,"y"]])} = ${(y-x)*b}${S}y = ${b}$`, `Se han vendido ${a} de ${x} € y ${b} de ${y} €.`] }; }
  const a = n(2,4), b = n(2,5), A = de([1.2,1.5,1.4,1.1,1.8]), B = de([2.1,2.5,1.9,2.3,1.6]); if(a===b) return null; const t1 = a*A+B, t2 = A+b*B;
  return { e:`Por ${a} cafés y un zumo pagamos ${eur(t1)} €. Por un café y ${b} zumos, ${eur(t2)} €. ¿Cuánto cuesta cada cosa?`, c:[["Un café:", A, "€"],["Un zumo:", B, "€"]], p:["Café: $x$. Zumo: $y$", m(sis(`${a}x + y = ${eur(t1).replace(",","{,}")}`,`x + ${b}y = ${eur(t2).replace(",","{,}")}`)), `$y = ${eur(t1).replace(",","{,}")} - ${a}x\\;$ y sustituyo en la segunda`, `Un café cuesta ${eur(A)} € y un zumo, ${eur(B)} €.`] }; };
const psEdades = () => { const y = n(4,14), k = n(3,5), t = (k-2)*y, x = k*y; if(t>20 || x>60) return null; // dentro de t años, el doble
  return { e:`${{3:"María tiene el triple de años",4:"María tiene el cuádruple de años",5:"María tiene cinco veces los años"}[k]} que ${k<5?"su prima Rosa":"tiene su prima Rosa"}. Dentro de ${t} años tendrá el doble que ella. ¿Qué edad tiene cada una?`, c:[["María:", x],["Rosa:", y]], p:["María: $x$. Rosa: $y$", m(sis(`x = ${k}y`,`x + ${t} = 2(y + ${t})`)), `$${k}y + ${t} = 2y + ${2*t}${k>3?`${S}${k-2}y = ${t}`:""}${S}y = ${y}$`, `María tiene ${x} años y Rosa, ${y}.`] }; };

/* ================= 3.º · Polinomios ================= */
const op3 = i => { const p = [n(1,4),nz(-5,5),nz(-6,6),nz(-9,9)], q = [nz(-3,3),nz(-5,5),nz(-6,6),nz(-6,6)], k = de([2,3]);
  if(i%2) p[2] = 0; const r = suma(p,q,-k); if(!r[0]) return null;
  return eligeM(`Calcula $P(x) - ${k}Q(x)$ con<br>$P(x) = ${P(p)}$<br>$Q(x) = ${P(q)}$`, P(r), [P([r[0],p[1]+k*q[1],p[2]+k*q[2],p[3]+k*q[3]]), P(suma(p,q,-1)), P(suma(p,q,k))], [`$-${k}Q(x) = ${P(q.map(v=>-k*v))}$`, "Sumo los términos semejantes", m(P(r))]); };
const prod3 = () => { const a = [n(1,3),nz(-4,4),nz(-5,5)], b = [1,nz(-5,5)], r = mul(a,b);
  return eligeM(`Multiplica: $\\;(${P(a)})(${P(b)})$`, P(r), [P([r[0],r[1],-r[2],r[3]]), P([a[0],0,0,a[2]*b[1]]), P([r[0],a[1]-a[0]*b[1],r[2],r[3]]), P([r[0],r[1],r[2],-r[3]])], [`Por $x$: $${P([...a,0])}$`, `Por $${b[1]}$: $${P(a.map(v=>v*b[1]))}$`, `Sumo: $${P(r)}$`]); };
const comb3 = () => { const a = nz(-5,5), b = nz(-6,6), c = nz(-4,4), d = nz(-6,6), u = mul([1,a],[1,0,b]), v = [1,c,d,0], r = suma(u,v,-1).slice(1); if(!r[0]) return null; const w = suma(u,[1,-c,-d,0],-1).slice(1);
  return eligeM(`Opera y reduce: $\\;(${P([1,a])})(${P([1,0,b])}) - x(${P([1,c,d])})$`, P(r), [P(w), P([r[0],-r[1],r[2]]), P([r[0],r[1],-r[2]])], [`Primer producto: $${P(u)}$`, `Segundo, con su signo: $${P(v.map(z=>-z))}$`, `Sumo: $${P(r)}$`]); };
const reconocer3 = i => alReves(i, true);
const operar3 = i => { const a = n(1,5), b = n(1,5), u = n(1,3);
  if(i%2){ const k = n(2,9), w = n(1,4); return i%4===1 ? { e:`¿Cuánto vale $k$ para que $\\;${T([[w*w,"x^2"],[-2*w*k,"x"]])} + k\\;$ sea el cuadrado de una resta?`, c:[["$k =$", k*k]], p:[`El primero: $${T([[w,"x"]])}$. El doble por el segundo: $${2*w*k}x$`, `El segundo es $${2*w*k}x : ${2*w}x = ${k}$`, `$k = ${k}^2 = ${k*k}$`] }
      : { e:`Calcula con una identidad notable: $\\;${50+k} \\cdot ${50-k}$`, c:[["", 2500-k*k]], p:[`$(50 + ${k})(50 - ${k}) = 50^2 - ${k}^2$`, `$2500 - ${k*k} = ${2500-k*k}$`] }; }
  const c = [u*u,-2*u*a,a*a], d = [1,0,-b*b], r = suma(c,d,-1); if(!r[2]) return null;
  return eligeM(`Opera y reduce: $\\;(${P([u,-a])})^2 - (x + ${b})(x - ${b})$`, P(r), [P(suma(c,[1,0,b*b],-1)), P(suma([u*u,0,a*a],d,-1)), P(suma([u*u,0,-a*a],d,-1))], [`$${P(c)} - (${P(d)})$`, `$${P(c)} - x^2 + ${b*b}$`, m(P(r))]); };

function ruf(c,a){ const b = [c[0]]; for(let k=1;k<c.length;k++) b[k] = c[k]+b[k-1]*a; return b; }
const division3 = () => { const q = [n(1,3),nz(-4,4)], d = [1,nz(-3,3),nz(-4,4)], r = [n(-4,4),nz(-5,5)], D = suma(mul(q,d),r); if(D.includes(0)) return null;
  return eligeM(`¿Cuál es el cociente de $\\;(${P(D)}) : (${P(d)})$?`, P(q), [P([q[0],-q[1]]), P([q[0],D[1]]), P([D[1],q[0]])], [`$${T([[q[0],"x^3"]])} : x^2 = ${T([[q[0],"x"]])}$. Multiplico, resto y queda $${P(suma(D,mul([q[0],0],d),-1).slice(1))}$`, `$${T([[q[1],"x^2"]])} : x^2 = ${q[1]}$`, `El cociente es $${P(q)}$ y el resto, $${P(r)}$`]); };
const ruffini1 = i => { const a = nz(-3,3), c = [n(1,3),nz(-5,5),i%2?0:nz(-6,6),nz(-8,8)], b = ruf(c,a), q = b.slice(0,3), z = ruf(c,-a).slice(0,3);
  return eligeM(`¿Cuál es el cociente de $\\;(${P(c)}) : (${P([1,-a])})$?`, P(q), [P(z), P([q[0],-q[1],q[2]]), P([q[0],q[1],-q[2]]), P([q[0],q[1],b[3]])], [`Coeficientes${c[2]?"":", con un 0 en la $x$"}: $${c.join(",\\; ")}$. Se pone $${a}$`, window.ALG ? ALG.ruffini(c,a) : `$${b.join(",\\; ")}$`, `El cociente es $${P(q)}$ y el resto, $${b[3]}$`]); };
const resto3 = i => { const a = nz(-3,3), c = [n(1,3),i%2?0:nz(-5,5),nz(-6,6),nz(-9,9)], r = val(c,a), z = [c[0]*a**3,c[1]*a*a,c[2]*a,c[3]];
  if(i%3===2){ const s = [a,nz(-3,3)], t = nz(-4,4), q = mul(mul([1,-s[0]],[1,-s[1]]),[1,-t]); const k = i%2 ? a : a+1, v = val(q,k); return elige(`¿Es $x = ${k}$ una raíz de $\\;P(x) = ${P(q)}$?`, v?"No":"Sí", ["Sí","No","No se puede saber sin dividir"], [`$P(${k}) = ${v}$`, v?"No da 0: no es raíz":"Da 0: es raíz"]); }
  return { e:`Sin dividir, halla el resto de $\\;(${P(c)}) : (${P([1,-a])})$`, c:[["Resto:", r]], p:[`Teorema del resto: el resto es $P(${a})$`, `$P(${a}) = ${T(z.map(v=>[v,""]))} = ${r}$`] }; };
const hallaK = () => { const a = de([-2,-1,1,2,3]), k = nz(-6,6), b = nz(-5,5), c = nz(-8,8), r = val([1,k,b,c],a), cero = Math.random()<.4; if(cero && r) return null;
  const s = a**3+b*a+c;
  return { e: cero ? `Halla $k$ para que $\\;x^3 + kx^2 ${T([[b,"x"]]).replace(/^-/,"- ").replace(/^(?!-)/,"+ ")} ${mas(c)}\\;$ sea divisible por $${P([1,-a])}$` : `Halla $k$ para que el resto de $\\;(x^3 + kx^2 ${T([[b,"x"]]).replace(/^-/,"- ").replace(/^(?!-)/,"+ ")} ${mas(c)}) : (${P([1,-a])})\\;$ sea $${r}$`, c:[["$k =$", k]],
    p:[`Teorema del resto: $P(${a}) = ${r}$`, `$${T([[a**3,""],[a*a,"k"],[b*a,""],[c,""]])} = ${r}$`, `$${T([[a*a,"k"]])} = ${r-s}${S}k = ${k}$`] }; };

const factor1 = i => { const g = n(2,5), a = n(1,6), e = n(1,3), x = T([[g,pot(e,"x")]]);
  if(i%2===0) return eligeM(`Factoriza: $\\;${T([[g,pot(e+2,"x")],[-g*a*a,pot(e,"x")]])}$`, `${x}(x + ${a})(x - ${a})`, [`${x}(x - ${a})^2`, a>1?`${x}(x + ${a*a})(x - ${a*a})`:`${x}(x^2 + 1)`, `${x}(x + ${a})^2`], [`Factor común: $${x}(x^2 - ${a*a})$`, `Resta de cuadrados: $${x}(x + ${a})(x - ${a})$`]);
  const s = de([1,-1]), u = s>0?"+":"-", v = s>0?"-":"+";
  return eligeM(`Factoriza: $\\;${T([[g,pot(e+2,"x")],[2*s*g*a,pot(e+1,"x")],[g*a*a,pot(e,"x")]])}$`, `${x}(x ${u} ${a})^2`, [`${x}(x ${v} ${a})^2`, `${x}(x + ${a})(x - ${a})`, `${x}(x ${u} ${2*a})^2`], [`Factor común: $${x}(${P([1,2*s*a,a*a])})$`, `Cuadrado de una ${s>0?"suma":"resta"}: $${x}(x ${u} ${a})^2$`]); };
const fac = (g,L) => (g===1?"":g)+L.slice().sort((a,b)=>b-a).map(r=>`(${P([1,-r])})`).join("");
const factor2 = i => { const g = i%2+1, r = nz(-6,6), s = nz(-6,6); if(r===s || r===-s) return null;
  if(i%3===2){ const t = nz(-3,3); if(t===r||t===s||Math.abs(r)>3||Math.abs(s)>3) return null; const c = mul(mul([1,-r],[1,-s]),[1,-t]);
    return eligeM(`Factoriza: $\\;${P(c)}$`, fac(1,[r,s,t]), [fac(1,[-r,-s,-t]), fac(1,[-r,s,t]), fac(1,[r,-s,t])], [`Posibles raíces: los divisores de ${Math.abs(c[3])}. $P(${t}) = 0$`, `Por Ruffini queda $${P(ruf(c,t).slice(0,3))}$, con raíces $${r}$ y $${s}$`, m(fac(1,[r,s,t]))]); }
  const c = [g,-g*(r+s),g*r*s];
  return eligeM(`Factoriza: $\\;${P(c)}$`, fac(g,[r,s]), [fac(g,[-r,-s]), fac(g,[r,-s]), g>1?fac(1,[r,s]):fac(1,[-r,s])], [`Resuelvo $${P(c)} = 0$: $\\;x = ${Math.max(r,s)}\\;$ y $\\;x = ${Math.min(r,s)}$`, `Si la raíz es $${r}$, el factor es $${P([1,-r])}$`, m(fac(g,[r,s]))]); };
const simplif = i => { const a = nz(-6,6), b = nz(-6,6), c = nz(-6,6); if(new Set([a,b,c]).size<3) return null; const q = (u,v) => `\\dfrac{${u}}{${v}}`, F = k => P([1,-k]);
  if(i%3===0){ const p = Math.abs(a); return eligeM(`Simplifica: $\\;${q(`x^2 - ${p*p}`, P([1,-2*p,p*p]))}$`, q(`x + ${p}`,`x - ${p}`), [q(`x - ${p}`,`x + ${p}`), `-${q(1,2*p+"x")}`, q(1,`x - ${p}`)], [`Arriba: $(x + ${p})(x - ${p})$. Abajo: $(x - ${p})^2$`, `Tacho el factor repetido: $${q(`x + ${p}`,`x - ${p}`)}$`]); }
  if(i%3===1) return eligeM(`Simplifica: $\\;${q(P([1,-a,0]), P([1,-(a+b),a*b]))}$`, q("x",F(b)), [q("x",F(-b)), q(1,F(b)), q("x",F(a))], [`Arriba: $x(${F(a)})$. Abajo: $(${F(a)})(${F(b)})$`, `Tacho el factor repetido: $${q("x",F(b))}$`]);
  return eligeM(`Simplifica: $\\;${q(P([1,-(a+c),a*c]), P([1,-(a+b),a*b]))}$`, q(F(c),F(b)), [q(F(b),F(c)), q(F(a),F(b)), q(F(-c),F(-b))], [`Arriba: $(${F(a)})(${F(c)})$. Abajo: $(${F(a)})(${F(b)})$`, `Tacho el factor repetido: $${q(F(c),F(b))}$`]); };

/* ================= 3.º · Ecuaciones ================= */
const ec3b = () => { const x = nz(-7,7), a = nz(-5,6), b = n(2,5), c = nz(-6,6), d = n(2,5), e = nz(-6,6), h = nz(-9,9); // ax - b(2x + c) = h - d(x + e)
  const k = a-2*b+d; if(!k || Math.abs(k)===1 || Math.abs(a)<2) return null; const z = h-d*e, t = k*x-b*c; if(!z) return null; const h2 = t+d*e; if(!h2) return null;
  return { e:`Resuelve: $\\;${a}x - ${b}(${P([2,c])}) = ${h2} - ${d}(${P([1,e])})$`, c:X(x), p:[`Quito paréntesis: $${T([[a,"x"],[-2*b,"x"],[-b*c,""]])} = ${T([[h2,""],[-d,"x"],[-d*e,""]])}$`, `Agrupo: $${T([[a,"x"],[-2*b,"x"],[d,"x"]])} = ${T([[h2,""],[-d*e,""],[b*c,""]])}$`, `$${k}x = ${k*x}${S}x = ${x}$`] }; };
const den4 = () => { const [a,b] = de([[2,3],[3,4],[2,5],[4,6],[3,5],[6,4],[3,2]]), M = mcm(a,b), x = nz(-9,11), u = de([1,2,3]), p = nz(-7,7), q = nz(-7,7), w = de([1,2]); if(mcd(u,a)>1) return null;
  if((u*x+p)%a || (x+q)%b) return null; const h = (u*x+p)/a-(x+q)/b-w*x; if(!h) return null; const A = M/a, B = M/b, k = A*u-B-M*w; if(!k) return null;
  const t = (v,s) => v===1 ? `(${s})` : `${v}(${s})`;
  return { e:`Resuelve: $\\;\\dfrac{${P([u,p])}}{${a}} - \\dfrac{${P([1,q])}}{${b}} = ${P([w,h])}$`, c:X(x), p:[`Multiplico todo por ${M}: $${t(A,P([u,p]))} - ${t(B,P([1,q]))} = ${P([M*w,M*h])}$`, `$${T([[A*u,"x"],[A*p,""],[-B,"x"],[-B*q,""]])} = ${P([M*w,M*h])}$`, `$${T([[k,"x"]])} = ${M*h-A*p+B*q}${S}x = ${x}$`] }; };
const prodCero = i => { const a = nz(-7,7), b = n(2,5), c = nz(-9,9);
  if(i%2===0){ if(a===c) return null; return { e:`Resuelve sin multiplicar los paréntesis: $\\;(${P([1,-a])})(${P([1,-c])}) = 0$`, c:X2(a,c), sinOrden:1, p:["Un producto es 0 si alguno de los factores es 0", `$${P([1,-a])} = 0${S}x = ${a}$`, `$${P([1,-c])} = 0${S}x = ${c}$`] }; }
  if(mcd(b,c)>1) return null; return { e:`Resuelve sin multiplicar: $\\;x(${P([b,-c])}) = 0$`, c:X2(0,c/b), sinOrden:1, frac:1, p:["Un producto es 0 si alguno de los factores es 0", "$x = 0$", `$${P([b,-c])} = 0${S}${b}x = ${c}${S}x = ${f(c,b)}$`] }; };
const seg1b = i => { const a = n(2,6), b = nz(-9,9), r = n(1,9);
  if(i%2){ if(mcd(a,b)>1) return null; return { e:`Resuelve: $\\;${P([a,-b,0])} = 0$`, c:X2(0,b/a), sinOrden:1, frac:1, p:[`Factor común: $x(${P([a,-b])}) = 0$`, "$x = 0$", `$${P([a,-b])} = 0${S}x = ${f(b,a)}$`] }; }
  if(mcd(a,r)>1) return null; return { e:`Resuelve: $\\;${P([a*a,0,-r*r])} = 0$`, c:X2(r/a,-r/a), sinOrden:1, frac:1, p:[`$x^2 = \\dfrac{${r*r}}{${a*a}}$`, `$x = \\pm\\dfrac{${r}}{${a}}$: son dos soluciones`] }; };
const seg2b = () => { const a = n(2,4), p = nz(-7,7), s = nz(-5,5); if(mcd(a,p)>1) return null; const c = mul([a,-p],[1,-s]); if(!c[1]) return null; const v = p/a, L = [v,s].sort((x,y)=>y-x);
  return { e:`Resuelve: $\\;${P(c)} = 0$`, c:X2(...L), sinOrden:1, frac:1, p:[`$a = ${c[0]}$, $b = ${c[1]}$, $c = ${c[2]}$`, ...formula(...c)] }; };
const seg3b = i => { if(i%2) return cuantas(n(0,2)); const a = nz(-4,4), r = nz(-6,7), s = nz(-6,7); if(r===s||r===-s) return null; const b = -(r+s), c = r*s; const k = nz(-4,4), w = a+k-b, z = a*k-c; if(!w||!z||a===-k&&0||!(a+k)) return null; // (x+a)(x+k) = wx+z
  return { e:`Ordena y resuelve: $\\;(${P([1,a])})(${P([1,k])}) = ${P([w,z])}$`, c:X2(Math.max(r,s),Math.min(r,s)), sinOrden:1, p:[`Multiplico: $${P([1,a+k,a*k])} = ${P([w,z])}$`, `Todo a un lado: $${P([1,b,c])} = 0$`, ...formula(1,b,c)] }; };

const p3Numeros = i => { const x = n(5,14);
  return [
    () => ({ e:`El producto de dos números naturales consecutivos es ${x*(x+1)}. ¿Cuáles son?`, c:[["El menor:", x],["El mayor:", x+1]], p:[`$x(x + 1) = ${x*(x+1)}${S}x^2 + x - ${x*(x+1)} = 0$`, `$x = \\dfrac{-1 \\pm ${2*x+1}}{2}$: sale $${x}$ y $${-x-1}$, que no es natural`, `Son el ${x} y el ${x+1}.`] }),
    () => { const [a,b,c] = de([[6,8,10],[9,12,15],[5,12,13],[12,16,20],[8,15,17],[15,20,25],[10,24,26]]), d = b-a; return { e:`La base de un rectángulo mide ${d} cm más que la altura y la diagonal mide ${c} cm. ¿Cuánto miden los lados?`, c:[["Altura:", a, "cm"],["Base:", b, "cm"]], p:[`Pitágoras: $x^2 + (x + ${d})^2 = ${c}^2$`, `$2x^2 + ${2*d}x - ${c*c-d*d} = 0$`, `Sale $${a}$ y $${-b}$, que no vale para una medida`, `La altura mide ${a} cm y la base, ${b} cm.`] }; },
    () => { const k = n(2,6); return { e:`El cuadrado de un número positivo menos ${k} veces el número es ${x*x-k*x}. ¿Qué número es?`, c:[["", x+0]], p:[`$x^2 - ${k}x = ${x*x-k*x}${S}x^2 - ${k}x - ${x*x-k*x} = 0$`, `Sale $${x}$ y $${k-x}$${k-x<0?", que no es positivo":""}`, `El número es el ${x}.`], no:x*x-k*x<=0||k-x>=0 }; }
  ][i%3](); };
const p3Mezclas = i => { const a = n(2,6)*10, b = n(1,6)*10, p = n(2,8), q = p+n(2,6), t = a+b, M = (a*p+b*q)/t; if(!Number.isInteger(M*10)) return null;
  const [x,u] = de([["café","kg"],["aceite","L"],["té","kg"],["zumo","L"]]);
  if(i%2===0) return a===b ? null : { e:`Se mezclan ${a} ${u} de ${x} de ${p} €/${u} con otro ${x} de ${q} €/${u}. La mezcla sale a ${eur(M)} €/${u}. ¿Cuántos ${u==="L"?"litros":"kilos"} del caro se han puesto?`, c:[["", b, u]], p:[`Del caro: $x$. En total: $${a} + x$`, `$${p} \\cdot ${a} + ${q}x = ${dec(M)}(${a} + x)$`, `$${dec(Math.round((q-M)*10)/10)}x = ${dec(Math.round((M-p)*a*10)/10)}${S}x = ${b}$`, `Se han puesto ${b} ${u} del caro.`] };
  return { e:`Se mezclan ${a} ${u} de ${x} de ${p} €/${u} con ${b} ${u} de otro más caro. La mezcla sale a ${eur(M)} €/${u}. ¿Cuánto cuesta el ${u==="L"?"litro":"kilo"} del caro?`, c:[["", q, "€"]], p:[`El caro cuesta $x$`, `$${p} \\cdot ${a} + ${b}x = ${dec(M)} \\cdot ${t}$`, `$${b}x = ${b*q}${S}x = ${q}$`, `Cuesta ${q} €/${u}.`] }; };
const p3Moviles = i => { const t = n(2,4), v = de([60,70,80,90]), w = de([50,60,75,100]); if(v===w) return null;
  if(i%2===0) return { e:`Dos trenes salen a la vez, uno hacia el otro, de dos estaciones a ${(v+w)*t} km. Uno va a ${v} km/h y el otro, a ${w} km/h. ¿Cuántas horas tardan en cruzarse?`, c:[["", t, "h"]], p:["Tiempo: $x$. Entre los dos recorren toda la distancia", `$${v}x + ${w}x = ${(v+w)*t}$`, `$${v+w}x = ${(v+w)*t}${S}x = ${t}$`, `Tardan ${t} horas en cruzarse.`] };
  const h = n(1,2), A = de([40,50,60,80]), B = de([60,75,80,90,100,120]); if(B<=A || (A*h)%(B-A) ) return null; const x = A*h/(B-A); if(x>6) return null;
  return { e:`Un autobús sale a ${A} km/h. ${h===1?"Una hora":"Dos horas"} después sale un coche del mismo sitio, por la misma carretera, a ${B} km/h. ¿Cuántas horas tarda el coche en alcanzarlo?`, c:[["", x, "h"]], p:[`Tiempo del coche: $x$. Tiempo del autobús: $x + ${h}$`, `Han recorrido lo mismo: $${B}x = ${A}(x + ${h})$`, `$${B-A}x = ${A*h}${S}x = ${x}$`, `Tarda ${x} ${x===1?"hora":"horas"} en alcanzarlo.`] }; };

/* ================= 3.º · Sistemas ================= */
const sisSol = i => { const t = i%3, a = n(1,4), b = nz(-5,5), c = nz(-7,7), k = de([-3,-2,2,3]); let A = k*a, B = k*b, C = k*c;
  if(t===1) C += nz(-4,4); if(t===2){ A = n(1,5); B = nz(-5,5); C = nz(-9,9); if(A*b===a*B) return null; }
  if(mcd(mcd(a,b),c)>1) return null;
  const ok = ["Infinitas","Ninguna","Una"][t];
  return elige(`¿Cuántas soluciones tiene $\\;${sis(`${L2(a,b)} = ${c}`,`${L2(A,B)} = ${C}`)}$?`, ok, ["Una","Ninguna","Infinitas"], t===2 ? ["Los coeficientes de $x$ e $y$ no son proporcionales", "Las rectas se cortan: tiene una solución"] : [`La primera por $${k}$: $${L2(k*a,k*b)} = ${k*c}$`, t ? `Y en la segunda pone $${C}$: rectas paralelas, no tiene solución` : "Es la segunda: la misma recta, infinitas soluciones"]); };
const sisDen = i => { if(i%2) return sisSol(n(0,2)); const x = 2*nz(-3,5), y = 3*nz(-3,4), a = de([1,2,3]), b = nz(-3,3), c = x/2+y/3, d = a*x+b*y; if(3*b===2*a||!(3*b-2*a)) return null;
  const k = 3*b-2*a; // 3x+2y=6c ; por b y por -2
  return { e:`Resuelve: $\\;${sis(`\\dfrac{x}{2} + \\dfrac{y}{3} = ${c}`,`${L2(a,b)} = ${d}`)}$`, c:XY(x,y), p:[`Primera por 6: $3x + 2y = ${6*c}$`, `Elimino la $y$: primera por $${b}$ y segunda por $-2$`, `$${T([[k,"x"]])} = ${6*c*b-2*d}${S}x = ${x}$`, `$3 \\cdot ${par(x)} + 2y = ${6*c}${S}y = ${y}$`, sol(x,y)] }; };
const p3Recuento = i => { const x = n(8,30), y = n(5,20);
  if(i%2===0) return { e:`Un hotel tiene ${x+y} habitaciones, dobles e individuales, y ${2*x+y} camas. ¿Cuántas hay de cada tipo?`, c:[["Dobles:", x],["Individuales:", y]], p:["Dobles: $x$. Individuales: $y$", m(sis(`x + y = ${x+y}`,`2x + y = ${2*x+y}`)), `Resto la primera a la segunda: $x = ${x}$`, `Hay ${x} dobles y ${y} individuales.`] };
  const T0 = de([20,30,40]), f0 = n(1,T0/4), a = T0-f0, nota = a*0.5-f0*0.25; if(nota*4%1) return null; const s = eur(nota);
  return { e:`Un test tiene ${T0} preguntas. Cada acierto suma 0,50 puntos y cada fallo resta 0,25. Elena lo contesta todo y saca ${s} puntos. ¿Cuántas ha acertado y cuántas ha fallado?`, c:[["Aciertos:", a],["Fallos:", f0]], p:["Aciertos: $x$. Fallos: $y$", m(sis(`x + y = ${T0}`,`0{,}50x - 0{,}25y = ${s.replace(",","{,}")}`)), `$y = ${T0} - x\\;$ y sustituyo: $0{,}75x = ${dec(nota+0.25*T0)}${S}x = ${a}$`, `Ha acertado ${a} y ha fallado ${f0}.`] }; };
const p3EdadesMezcla = i => { if(i%2===0){ const y = n(5,14), t = n(2,6), k = 3, x = k*(y-t)+t, d = x+0-2*y; // hace t años el triple; dentro de d años el doble
    if(y<=t || d<1) return null; return { e:`Hace ${t} años, Lucía tenía el triple de edad que Mario. Dentro de ${d} ${d===1?"año":"años"} tendrá el doble. ¿Qué edad tiene cada uno?`, c:[["Lucía:", x],["Mario:", y]], p:["Lucía: $x$. Mario: $y$", m(sis(`x - ${t} = 3(y - ${t})`,`x + ${d} = 2(y + ${d})`)), `Ordeno: $x = 3y - ${2*t}\\;$ y $\\;x = 2y + ${d}$`, `Igualo: $y = ${y}$, y entonces $x = ${x}$`, `Lucía tiene ${x} años y Mario, ${y}.`] }; }
  const a = n(1,7)*10, b = n(1,7)*10, p = n(6,9), q = n(10,15), M = (a*p+b*q)/(a+b); if(a===b || !Number.isInteger(M*10)) return null;
  return { e:`Se mezcla café de ${p} €/kg con otro de ${q} €/kg y se consiguen ${a+b} kg a ${eur(M)} €/kg. ¿Cuántos kilos se han usado de cada uno?`, c:[[`De ${p} €:`, a, "kg"],[`De ${q} €:`, b, "kg"]], p:[`De ${p} €: $x$. De ${q} €: $y$`, m(sis(`x + y = ${a+b}`,`${p}x + ${q}y = ${dec(M)} \\cdot ${a+b}`)), `$x = ${a+b} - y${S}${p}(${a+b} - y) + ${q}y = ${a*p+b*q}$`, `$${q-p}y = ${(q-p)*b}${S}y = ${b}$`, `Se han usado ${a} kg del de ${p} € y ${b} kg del de ${q} €.`] }; };
const p3Rebajas = i => { if(i%2===0){ const x = n(4,12)*10, y = n(2,9)*10, r = .8*x+.9*y; if(x===y) return null; return { e:`Una chaqueta y un pantalón costaban ${x+y} €. En rebajas, la chaqueta baja un 20 % y el pantalón, un 10 %, y pago ${eur(r)} €. ¿Cuánto costaba cada prenda antes?`, c:[["Chaqueta:", x, "€"],["Pantalón:", y, "€"]], p:["Chaqueta: $x$. Pantalón: $y$", "Los índices: $1 - 0{,}20 = 0{,}80\\;$ y $\\;1 - 0{,}10 = 0{,}90$", m(sis(`x + y = ${x+y}`,`0{,}80x + 0{,}90y = ${dec(r)}`)), `$y = ${x+y} - x\\;$ y sustituyo: $x = ${x}$`, `La chaqueta costaba ${x} € y el pantalón, ${y} €.`] }; }
  const c = n(2,5), b = c+n(6,15), t = 2, d = (b+c)*t; if(d%(b-c)) return null; const u = d/(b-c); return { e:`Un barco recorre ${d} km río abajo en ${t} horas. Para volver, río arriba, tarda ${u} horas. ¿Qué velocidad lleva el barco en aguas tranquilas? ¿Y la corriente?`, c:[["Barco:", b, "km/h"],["Corriente:", c, "km/h"]], p:["Barco: $x$. Corriente: $y$", m(sis(`${t}(x + y) = ${d}`,`${u}(x - y) = ${d}`)), `$${sis(`x + y = ${b+c}`,`x - y = ${b-c}`)}$`, `Sumo: $2x = ${2*b}${S}x = ${b}$`, `El barco va a ${b} km/h y la corriente, a ${c} km/h.`] }; };

/* ================= Los retos ================= 
   Cada nivel es un tema de la web; cada reto, un apartado (ap), con tres actividades: [nombre, signo, función].
   k: pantallas de tres ejercicios. Las de problemas tienen una; las demás, dos. */
const A = (t, s, g, k) => ({t, s, g, k:k||2});
const reto = (t, ap, ...L) => ({t, ap, act:L});
window.RETOS = {
  "2eso": [
    { t:"Polinomios", dir:"polinomios", retos:[
      reto("Lenguaje algebraico", 1, A("Del español al álgebra","3x+4",alAlgebra), A("Valor numérico","x=2",valorNumerico), A("Situaciones","2x-5",situaciones)),
      reto("Monomios", 2, A("Suma y resta","5x+3x",semejantes), A("Reducir","2x+7-x",reducir), A("Producto y división","3x \\cdot 5x",prodMonomios)),
      reto("Polinomios", 3, A("Grado y valor","P(2)",gradoValor), A("Suma y resta","P-Q",sumaPol), A("Producto","(x+1)(x-3)",prodPol)),
      reto("Identidades y factor común", 4, A("Identidades","(x+3)^2",identidad1), A("Con coeficientes","(2x-1)^2",identidad2), A("Factor común","x(x+3)",factorComun)) ]},
    { t:"Ecuaciones", dir:"ecuaciones", retos:[
      reto("Primer grado", 1, A("La x en un lado","3x-5=7",ec1), A("La x en los dos lados","5x=2x+9",ec2), A("Con paréntesis","2(x+5)=4",ec3)),
      reto("Con denominadores", 2, A("Un denominador","\\dfrac{x}{3}=5",den1), A("El m.c.m.","\\dfrac{x}{2}+\\dfrac{x}{3}",den2), A("El menos delante","-\\dfrac{x-3}{6}",den3)),
      reto("Segundo grado", 3, A("Sin la fórmula","x^2=9",seg1), A("Con la fórmula","\\pm\\sqrt{\\;\\;}",seg2), A("Ordenar y contar","x(x-2)=15",seg3)),
      reto("Problemas", 4, A("Números","x,\\;x+1",prNumeros,1), A("Edades y dinero","3(x+5)",prEdades,1), A("Geometría","4x+10",prGeometria,1)) ]},
    { t:"Sistemas", dir:"sistemas", retos:[
      reto("Resolver sistemas", 1, A("Los primeros","x+y=6",sis1), A("Sustitución y reducción","y=3x-1",sis2), A("Con dos productos","2x+3y",sis3)),
      reto("Problemas", 2, A("Recuentos","x+y=35",psNumeros,1), A("Precios","5x+8y",psPrecios,1), A("Edades","x=3y",psEdades,1)) ]}
  ],
  "3eso": [
    { t:"Polinomios", dir:"polinomios", retos:[
      reto("Operaciones", 1, A("Suma y resta","P-2Q",op3), A("Producto","(x^2+1)(x-4)",prod3), A("Combinadas","A \\cdot B - C",comb3)),
      reto("Identidades notables", 2, A("Desarrollar","(3x-5)^2",identidad3), A("Reconocer","x^2-25",reconocer3), A("Usarlas","57 \\cdot 43",operar3)),
      reto("División y Ruffini", 3, A("Dividir","P:(x^2+1)",division3), A("Ruffini y el resto","P:(x-2)",i=>i%2?resto3(i>>1):ruffini1(i>>1)), A("Hallar k","k=\\,?",hallaK)),
      reto("Factorización", 4, A("Factor común","2x(x+3)",factor1), A("Con las raíces","(x-2)(x+3)",factor2), A("Simplificar","\\dfrac{x(x-2)}{x-2}",simplif)) ]},
    { t:"Ecuaciones", dir:"ecuaciones", retos:[
      reto("Primer grado", 1, A("Con paréntesis","5x-3(2x-1)",ec3b), A("Con denominadores","\\dfrac{2x-1}{3}",den4), A("Producto igual a 0","x(x-3)=0",prodCero)),
      reto("Segundo grado", 2, A("Incompletas","9x^2-4=0",seg1b), A("Completas","\\pm\\sqrt{\\;\\;}",seg2b), A("Ordenar y contar","b^2-4ac",seg3b)),
      reto("Problemas", 3, A("Números y geometría","x(x+1)",p3Numeros,1), A("Mezclas","2x+3 \\cdot 50",p3Mezclas,1), A("Móviles","70x+90x",p3Moviles,1)) ]},
    { t:"Sistemas", dir:"sistemas", retos:[
      reto("Resolver sistemas", 1, A("Sustitución y reducción","y=5-3x",sis2), A("Con dos productos","3x+4y",sis3), A("Cuántas soluciones","0=0",sisDen)),
      reto("Problemas", 2, A("Recuentos","2x+y=87",p3Recuento,1), A("Edades y mezclas","x-4",p3EdadesMezcla,1), A("Rebajas y barcos","0{,}80x",p3Rebajas,1)) ]}
  ]
};

/* ---------- Fichas: la respuesta de cada pregunta escrita en una ficha ---------- */
const num = v => { if(Number.isInteger(v)) return `${v}`; for(let d=2;d<=12;d++) if(Math.abs(v*d-Math.round(v*d))<1e-9) return f(Math.round(v*d),d); return dec(v); };
const dato = (v,u) => u==="€" ? eur(v) : m(num(v));
/* en los problemas la ficha lleva solo los números: lo que es cada uno y la unidad van junto al hueco */
function escribe(q, v){ // v: valores de los huecos
  if(q.sinOrden) return [...new Set(v)].sort((a,b)=>b-a).map(x=>m(num(x))).join(" y ");
  if(v.length>1 && /^\$/.test(q.c[0][0])) return q.c.map((c,k)=>m(c[0].replace(/\$/g,"")+" "+num(v[k]))).join(", ");
  return v.map(x=>dato(x, q.c[0][2])).join(" y ");
}
const antes = q => !q.c || q.sinOrden ? "" : q.c.length===1 ? q.c[0][0] : /^\$/.test(q.c[0][0]) ? "" : q.c.map((c,k)=>{ const t = c[0].replace(":",""); return k && !/^(Rosa|Mario)$/.test(t) ? t[0].toLowerCase()+t.slice(1) : t; }).join(" y ")+":";
const buena = q => q.o ? q.o[0] : escribe(q, q.c.map(c=>c[1]));
function malas(q){ // para la ficha que sobra
  if(q.o) return q.o.slice(1);
  const v = q.c.map(c=>c[1]), u = q.c.some(c=>c[2]) || /cuáles son|qué número|es el menor|cuántos hay|cuántas/i.test(q.e), r = [];
  if(v.length===1){ if(u) r.push([v[0]+1],[v[0]*2]); else { if(v[0]) r.push([-v[0]]); r.push([v[0]+1],[v[0]-1]); } }
  else if(q.sinOrden) r.push(v[0]===-v[1] ? [v[0],0] : v.map(x=>-x), [v[0],v[1]-1]);
  else { r.push([v[1],v[0]]); r.push(u ? [v[0]+1,v[1]-1] : [v[0],-v[1]]); }
  return r.map(x=>escribe(q,x));
}
/* Una pantalla: tres ejercicios y cuatro fichas (sobra una) */
window.RETOS_PANTALLA = function(act, desde, vistos){
  for(let z=0; z<400; z++){
    const Q = []; let i = desde, t = 0;
    while(Q.length<3 && t++<900){ const q = act.g(i); if(q && !q.no && !vistos.includes(q.e) && !Q.some(w=>w.e===q.e || buena(w)===buena(q))) Q.push(q), i++; else if(t%150===0) i++; }
    if(Q.length<3) continue;
    const B = Q.map(buena); let M = [...new Set(Q.flatMap(malas))].filter(x=>!B.includes(x));
    const facil = M.filter(x=>x!=="Sí"&&x!=="No"&&!/^No se/.test(x)); if(facil.length) M = facil;
    if(!M.length){ if(z<300) continue; M = ["Tres"]; }
    const F = B.concat(de(M)); for(let k=3;k;k--){ const j = n(0,k); [F[k],F[j]] = [F[j],F[k]]; }
    return {q:Q.map((q,k)=>({e:q.e, r:B[k], p:q.p, igual:/^(Suma:|Resta|Reduce:|Multiplica|Divide|Desarrolla|Escribe como|Saca|Factoriza|Simplifica|Opera|Calcula con)/.test(q.e), antes:antes(q), unidad:q.c&&q.c[0][2]||""})), fichas:F};
  }
  return null;
};
})();
