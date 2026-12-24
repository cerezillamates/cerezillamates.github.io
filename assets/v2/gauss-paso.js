/* gauss-paso.js — Gauss paso a paso con el sistema que se escriba (3 ecuaciones, 3 incógnitas), dentro de #gauss-paso.
   Admite decimales con coma y fracciones. Escribe la operación de cada fila, clasifica y da la solución (con t si es S.C.I.). */
(function(){
"use strict";
const caja = document.getElementById("gauss-paso"); if(!caja) return;
const $ = s => caja.querySelector(s), mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while(b) [a, b] = [b, a % b]; return a || 1; };
class Fr {
  constructor(n, d = 1){ if(d < 0){ n = -n; d = -d; } const g = mcd(n, d); this.n = n / g || 0; this.d = d / g; }
  sub(o){ return new Fr(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o){ return new Fr(this.n * o.n, this.d * o.d); }
  div(o){ return new Fr(this.n * o.d, this.d * o.n); }
  neg(){ return new Fr(-this.n, this.d); }
  z(){ return this.n === 0; }
  uno(){ return this.n === 1 && this.d === 1; }
  tex(){ return this.d === 1 ? String(this.n) : (this.n < 0 ? "-" : "") + `\\frac{${Math.abs(this.n)}}{${this.d}}`; }
}
function lee(s){
  s = String(s).trim().replace("−", "-").replace(",", "."); if(!s) return new Fr(0);
  if(s.includes("/")){ const [a, b] = s.split("/").map(lee); return !a || !b || b.z() ? null : a.div(b); }
  if(!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
  const neg = s[0] === "-", [i, f = ""] = s.replace(/^[-+]/, "").split("."), v = new Fr(parseInt((i || "0") + f, 10), 10 ** f.length);
  return neg ? v.neg() : v;
}
const V = ["x", "y", "z"], F = i => "F_" + (i + 1);
const matriz = (M, ops) => "\\left(\\begin{array}{rrr|r}" + M.map(f => f.map(x => x.tex()).join("&")).join("\\\\") + "\\end{array}\\right)"
  + (ops ? "\\begin{array}{l}" + ops.map(o => o ? "\\scriptstyle " + o : "\\vphantom{F_1}").join("\\\\") + "\\end{array}" : "");
/* suma escrita: [[coeficiente, letra], …] */
const suma = T => { let s = ""; T.forEach(([c, v]) => { if(c.z()) return; const a = c.n < 0 ? c.neg() : c; s += (c.n < 0 ? "-" : s ? "+" : "") + (v && a.uno() ? "" : a.tex()) + v; }); return s || "0"; };
function resuelve(){
  const M = [0, 1, 2].map(i => [0, 1, 2, 3].map(j => lee($(`input[data-i="${i}"][data-j="${j}"]`).value))), sal = $(".gp-sal");
  if(M.flat().includes(null)){ sal.innerHTML = '<p class="nota roja">En alguna casilla no hay un número.</p>'; return; }
  const pasos = [], piv = []; let r = 0;
  const pon = ops => pasos.push([M.map(f => f.slice()), ops]);
  for(let c = 0; c < 3 && r < 3; c++){
    const cand = [0, 1, 2].filter(i => i >= r && !M[i][c].z()); if(!cand.length) continue;
    const p = cand.find(i => Math.abs(M[i][c].n) === 1 && M[i][c].d === 1), k = p === undefined ? cand[0] : p;
    if(k !== r){ const o = ["", "", ""]; o[r] = F(r) + "\\leftrightarrow " + F(k); pon(o); [M[k], M[r]] = [M[r], M[k]]; }
    const ops = ["", "", ""], N = M.map(f => f.slice());
    for(let i = r + 1; i < 3; i++){
      if(M[i][c].z()) continue;
      const q = M[i][c].div(M[r][c]); let a = new Fr(q.d), b = new Fr(q.n);
      N[i] = M[i].map((x, j) => a.mul(x).sub(b.mul(M[r][j])));
      ops[i] = suma([[a, F(i)], [b.neg(), F(r)]]);
    }
    if(ops.some(Boolean)){ pon(ops); N.forEach((f, i) => M[i] = f); }
    const sim = ["", "", ""], S = M.map((f, i) => { if(i <= r || !f.every(x => x.d === 1) || f.every(x => x.z())) return f; const g = f.reduce((a, x) => mcd(a, x.n), 0); if(g < 2) return f; sim[i] = F(i) + ":" + g; return f.map(x => new Fr(x.n / g)); });
    if(sim.some(Boolean)){ pon(sim); S.forEach((f, i) => M[i] = f); }
    piv.push(c); r++;
  }
  pon(null);
  const si = M.find(f => f.slice(0, 3).every(x => x.z()) && !f[3].z()); let fin = "";
  if(si) fin = `<p>La última fila dice $0=${si[3].tex()}$.</p><p><b>S.I.: no tiene solución.</b></p>`;
  else {
    /* solución: cada incógnita como [número, coeficiente de cada parámetro] */
    const lib = [0, 1, 2].filter(c => !piv.includes(c)), let_ = lib.length > 1 ? ["s", "t"] : ["t"], S = {};
    lib.forEach((c, k) => S[c] = [new Fr(0), ...lib.map((_, h) => new Fr(h === k ? 1 : 0))]);
    for(let i = piv.length - 1; i >= 0; i--){ const c = piv[i]; let v = [M[i][3], ...lib.map(() => new Fr(0))];
      for(let j = c + 1; j < 3; j++) v = v.map((x, h) => x.sub(M[i][j].mul(S[j][h]))); S[c] = v.map(x => x.div(M[i][c])); }
    const e = c => suma([[S[c][0], ""], ...lib.map((_, h) => [S[c][h + 1], let_[h]])]);
    fin = (lib.length ? `<p><b>S.C.I.: infinitas soluciones.</b></p>` : `<p><b>S.C.D.: una única solución.</b></p>`)
      + `<div class="formula">$$ ${V.map((v, c) => v + "=" + e(c)).join(",\\quad ")} $$</div>` + (lib.length > 1 ? "<p>Hay dos parámetros, $s$ y $t$.</p>" : "");
  }
  sal.innerHTML = '<div class="gp-pasos">' + pasos.map(([m, o]) => `<div class="formula">$$ ${matriz(m, o)} $$</div>`).join("") + "</div>" + fin; tex(sal);
}
function tex(n){ n.innerHTML = n.innerHTML.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (m, a, b) => katex.renderToString((a || b).replace(/&amp;/g, "&"), {displayMode: !!a, throwOnError: false})); }
const EJ = {"S.C.D.": "1 1 1 280 30 23 42 8365 1 1 -3 0", "S.C.I.": "1 1 -1 1 2 -1 1 2 0 1 -1 0", "S.I.": "1 1 1 3 1 -1 0 1 2 0 1 5"};
caja.innerHTML = `<div class="gp-ent"><table><thead><tr>${V.map(v => `<th><i>${v}</i></th>`).join("")}<th>=</th></tr></thead><tbody>${[0, 1, 2].map(i => "<tr>" + [0, 1, 2, 3].map(j => `<td${j === 3 ? ' class="ti"' : ""}><input inputmode="text" autocomplete="off" aria-label="Ecuación ${i + 1}, ${j < 3 ? "coeficiente de " + V[j] : "término independiente"}" data-i="${i}" data-j="${j}"></td>`).join("") + "</tr>").join("")}</tbody></table>
  <p><button type="button" class="boton azul gp-ok">Resolver</button> ${Object.keys(EJ).map(k => `<button type="button" class="boton fino" data-ej="${k}">Ejemplo ${k}</button>`).join(" ")}</p></div><div class="gp-sal" aria-live="polite"></div>`;
const carga = k => EJ[k].split(" ").forEach((v, n) => $(`input[data-i="${n >> 2}"][data-j="${n % 4}"]`).value = v);
caja.addEventListener("click", ev => { const b = ev.target.closest("button"); if(!b) return; if(b.dataset.ej) carga(b.dataset.ej); resuelve(); });
caja.addEventListener("keydown", ev => { if(ev.key === "Enter" && ev.target.matches("input")) resuelve(); });
carga("S.C.D.");
})();
