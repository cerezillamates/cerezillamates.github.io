/* Figuras y tablas del tema de Álgebra (2.º y 3.º ESO). Devuelven HTML/SVG para usar en contenido/apN.js */
window.ALG = (function(){
"use strict";
const AZ = "var(--ind)", TI = "var(--ink)", RO = "var(--rose)", GR = "#8a92a1", CL = "#dfe6fb";
// texto con las letras x, y, a, b en cursiva y los exponentes con ^
const t = (x,y,s,o={}) => `<text x="${x}" y="${y}" font-size="${o.z||20}" text-anchor="${o.a||"middle"}" style="fill:${o.c||TI};font-weight:${o.w||400}">${
  String(s).replace(/-/g,"−").replace(/\^(\d)/g,(m,d)=>({2:"²",3:"³",4:"⁴"})[d]).replace(/(^|[^a-zñáéíóú\/])(ab|xy|[a-zA-Z])(?![a-zñáéíóú])/g,'$1<tspan class="kt">$2</tspan>')}</text>`;
const svg = (w,h,c,label,max) => `<svg class="fa" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${max||w/19}em">${c}</svg>`;

/* Balanza en equilibrio: cada plato, una lista de fichas ("x" o números) */
function balanza(izq, der, pie){
  const plato = (L, cx) => { const w = v => v==="x" ? 40 : 30, W = L.reduce((s,v)=>s+w(v)+6,-6); let x = cx-W/2;
    return L.map(v=>{ const k = w(v), y = 108-k, r = v==="x" ? `<rect x="${x}" y="${y}" width="${k}" height="${k}" rx="5" style="fill:${AZ}"/>${t(x+k/2,y+k/2+8,"x",{c:"#fff",z:24})}`
        : `<circle cx="${x+k/2}" cy="${y+k/2}" r="${k/2}" style="fill:#fff;stroke:${TI};stroke-width:2"/>${t(x+k/2,y+k/2+6,v,{z:17})}`; x += k+6; return r; }).join("")
      + `<path d="M${cx-105} 109h210q-14 22-48 22h-114q-34 0-48-22z" style="fill:${TI}"/>`; };
  return svg(520, pie?196:172, plato(izq,130)+plato(der,390)+`<path d="M130 131v14h260v-14M260 145v22M214 168h92" style="fill:none;stroke:${TI};stroke-width:5;stroke-linecap:round;stroke-linejoin:round"/>`
    + (pie?t(260,192,pie,{z:18,c:"var(--muted)"}):""), "Balanza en equilibrio");
}

/* Rectángulo partido en trozos: el producto como un área. cols y filas: [[texto, tamaño], …]; dentro: matriz de textos */
function area(cols, filas, dentro, o={}){
  const X0 = 50, Y0 = 34; let y = Y0, c = "";
  filas.forEach((f,i)=>{ let x = X0; c += t(X0-22, y+f[1]/2+7, f[0]);
    cols.forEach((k,j)=>{ if(!i) c += t(x+k[1]/2, Y0-12, k[0]);
      const s = dentro[i][j], g = i===j;
      c += `<rect x="${x}" y="${y}" width="${k[1]}" height="${f[1]}" style="fill:${g?CL:"#fff"};stroke:${AZ};stroke-width:2"/>` + t(x+k[1]/2, y+f[1]/2+7, s, {z:o.z||21}); x += k[1]; });
    y += f[1]; });
  const W = X0 + cols.reduce((s,k)=>s+k[1],0) + 12;
  return svg(W, y+10, c, o.label||"Área del rectángulo partido en trozos", W/19);
}

/* Rectángulo con sus medidas */
function rect(base, altura, o={}){
  const w = o.w||230, h = o.h||120;
  return svg(w+130, h+50, `<rect x="16" y="12" width="${w}" height="${h}" style="fill:${CL};stroke:${AZ};stroke-width:2.5"/>${o.diag?`<path d="M16 ${12+h}L${16+w} 12" style="stroke:${RO};stroke-width:2.5"/>${t(16+w/2-16,12+h/2-14,o.diag,{c:RO})}`:""}`
    + (o.dentro?t(16+w/2,12+h/2+7,o.dentro):"") + t(16+w/2, h+38, base) + t(w+30, 12+h/2+7, altura, {a:"start"}), "Rectángulo", (w+130)/19);
}

/* Dos rectas y su punto de corte. r = [{m, n, eq}], m y n de y = mx + n */
function rectas(r, o={}){
  const L = o.lim||6, U = 21, C = L*U+6, S = 2*C, X = v=>C+v*U, Y = v=>C-v*U; let g = "";
  for(let k=-L;k<=L;k++) g += `<path d="M${X(k)} ${Y(-L)}V${Y(L)}M${X(-L)} ${Y(k)}H${X(L)}" style="stroke:#e6e9ef;stroke-width:1"/>`;
  g += `<path d="M${X(-L)} ${Y(0)}H${X(L)}M${X(0)} ${Y(-L)}V${Y(L)}" style="stroke:${TI};stroke-width:1.6"/>` + t(X(L)-6,Y(0)-7,"x",{z:15})+t(X(0)+10,Y(L)+13,"y",{z:15});
  [-4,-2,2,4].forEach(k=>{ g += t(X(k),Y(0)+15,k,{z:12,c:"var(--muted)"}) + t(X(0)-9,Y(k)+4,k,{z:12,c:"var(--muted)"}); });
  r.forEach((q,k)=>{ const c = k?RO:AZ, P = []; // recorte al cuadro
    [[-L,q.m*-L+q.n],[L,q.m*L+q.n],...(q.m?[[(L-q.n)/q.m,L],[(-L-q.n)/q.m,-L]]:[])].forEach(p=>{ if(Math.abs(p[0])<=L+1e-9&&Math.abs(p[1])<=L+1e-9&&!P.some(z=>Math.hypot(z[0]-p[0],z[1]-p[1])<1e-6)) P.push(p); });
    g += `<path d="M${X(P[0][0])} ${Y(P[0][1])}L${X(P[1][0])} ${Y(P[1][1])}" style="stroke:${c};stroke-width:3${q.guion?";stroke-dasharray:9 7":""}"/>`; });
  const e = r.map((q,k)=>t(S+12, 40+k*30, q.eq, {a:"start",c:k?RO:AZ,z:18})).join("");
  if(o.corte){ const [a,b] = o.corte; g += `<circle cx="${X(a)}" cy="${Y(b)}" r="6" style="fill:${TI}"/>`; }
  return svg(S+150, S, g + e + (o.corte?t(S+12,112,`(${o.corte[0]}, ${o.corte[1]})`,{a:"start",z:18,w:700}):o.pie?t(S+12,112,o.pie,{a:"start",z:16}):""), "Las dos rectas del sistema", (S+150)/21);
}

/* Tabla sencilla: primera fila, la cabecera */
const tabla = filas => `<table class="tab-a"><tr>${filas[0].map(x=>`<th>${x}</th>`).join("")}</tr>${filas.slice(1).map(f=>`<tr>${f.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;

/* Ruffini: hace la cuenta a partir de los coeficientes y de a (divisor x − a) */
function ruffini(coef, a){
  const m = v => v==null ? "" : String(v).replace("-","−"), b = [coef[0]], p = [null];
  for(let k=1;k<coef.length;k++){ p[k] = b[k-1]*a; b[k] = coef[k]+p[k]; }
  const u = coef.length-1;
  return `<table class="ruf"><tr><td></td>${coef.map(v=>`<td>${m(v)}</td>`).join("")}</tr><tr><td>${m(a)}</td>${p.map(v=>`<td>${m(v)}</td>`).join("")}</tr><tr><td></td>${b.map((v,k)=>`<td${k===u?' class="rr"':""}>${m(v)}</td>`).join("")}</tr></table>`;
}
/* División de polinomios entera, como en el cuaderno: P y d son listas de coeficientes, de mayor a menor grado */
function division(P, d){
  const n = P.length, k = d.length, N = n-1, pot = g => g===0 ? "" : `<i>x</i>${g>1?`<sup>${g}</sup>`:""}`;
  const mon = (c, g, ini) => c===0 ? (ini==="hueco"?"0":"") : `${c<0?"−":ini===true?"":"+"}${Math.abs(c)===1&&g>0?"":String(Math.abs(c)).replace(".",",")}${pot(g)}`;
  const pol = L => L.map((c,j)=>[c,L.length-1-j]).filter(q=>q[0]).map((q,j)=>mon(q[0],q[1],j===0)).join(" ") || "0";
  const fila = (v, desde, hasta, cls) => `<tr class="${cls}">${v.map((c,j)=> j<desde||j>hasta ? "<td></td>" : `<td class="d">${mon(c, N-j, j===desde ? (c===0?"hueco":true) : cls==="re" ? "" : "hueco")}</td>`).join("")}`;
  let r = P.slice(), filas = [fila(r,0,N,"")+"</tr>"], q = [];
  for(let s=0; s<=n-k; s++){
    const f = r[s]/d[0]; q.push(f); if(f===0) continue;
    const m = r.map((_,j)=> j>=s&&j<s+k ? -f*d[j-s]+0 : 0);
    filas.push(fila(m,s,s+k-1,"re")+"</tr>");
    r = r.map((c,j)=>c+m[j]);
    let t = s+1; while(t<=n-k && r[t]===0) t++;
    while(t>n-k && t<N && r[t]===0) t++;
    filas.push(fila(r,t,N,t>n-k?"rs":"")+"</tr>");
  }
  filas[0] = filas[0].replace("</tr>", `<td class="dv" rowspan="1">${pol(d)}</td></tr>`);
  filas[1] = filas[1].replace("</tr>", `<td class="co" rowspan="${filas.length-1}">${pol(q)}</td></tr>`);
  return `<table class="divi">${filas.join("")}</table>`;
}
/* Dos móviles: se encuentran (uno desde cada extremo) o uno alcanza al otro */
function moviles(izq, der, pie, alcance){
  const f = (x1,x2,y,c) => { const s = x2>x1?1:-1; return `<path d="M${x1} ${y}H${x2-s*4}" style="stroke:${c};stroke-width:4"/><path d="M${x2} ${y}l${-s*13} -8v16z" style="fill:${c}"/>`; };
  return svg(520, 150, alcance
    ? t(68,24,izq,{a:"start",z:18,c:AZ}) + f(60,455,40,AZ) + t(68,76,der,{a:"start",z:18,c:RO}) + f(60,455,92,RO) + `<path d="M60 30v74M460 30v74" style="stroke:${TI};stroke-width:2.5"/>` + t(260,132,pie,{z:18})
    : t(40,40,izq,{a:"start",z:18,c:AZ}) + f(40,240,62,AZ) + t(480,40,der,{a:"end",z:18,c:RO}) + f(480,250,62,RO) + `<path d="M40 88H480M40 78v20M480 78v20" style="stroke:${TI};stroke-width:2.5;fill:none"/>` + t(260,122,pie,{z:18}), "Esquema de los dos móviles", 27);
}
/* Sistema con llave, en TeX: sis("x+y=5", "x-y=1") */
const sis = (a,b) => `$\\left\\{\\begin{aligned}${[a,b].map(s=>s.replace("=","&=")).join(/frac/.test(a + b) ? "\\\\[10pt]" : "\\\\")}\\end{aligned}\\right.$`;
return {balanza, area, rect, rectas, tabla, ruffini, sis, division, moviles};
})();
