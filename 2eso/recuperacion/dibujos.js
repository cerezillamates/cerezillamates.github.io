/* Dibujos de la 3.ª prueba: cuerpos con las aristas de detrás a trazos y gráficas. Se carga detrás de figuras.js.
   DIB.cuerpo(base, h, s, rótulos): base = puntos [x, fondo]; s = tamaño de la tapa respecto a la base (1 prisma, 0 pirámide, 0,5 tronco)
   DIB.graf({x:[a,b,paso], y:[a,b,paso], …, c:[curvas], cada una {l: puntos | s: puntos que suaviza, c: color, d: a trazos, f: color del relleno}, p:[[x, y, texto, dx, dy, color, hueco]]})
   DIB.recta(m, n, p, q): la recta y = mx + n con los dos puntos que la dibujan */
(function(){
"use strict";
var AZ = "#1c3dc2", RO = "#c81e25", VE = "#0f7a46", TI = "#1b2130";
function P(x, y, z){ return [x + .42 * z, y + .36 * z]; }
function cuerpo(B, h, s, rot, op){ op = op || {}; var n = B.length, cx = 0, cz = 0, V = [], C = [], i, E = {}, L = [];
  B.forEach(function(p){ cx += p[0] / n; cz += p[1] / n; }); B.forEach(function(p){ V.push([p[0], 0, p[1]]); });
  if(s) B.forEach(function(p){ V.push([cx + s * (p[0] - cx), h, cz + s * (p[1] - cz)]); }); else V.push([cx, h, cz]);
  C.push(B.map(function(p, i){ return i; })); if(s) C.push(B.map(function(p, i){ return n + i; }));
  for(i = 0; i < n; i++){ var j = (i + 1) % n; C.push(s ? [i, j, n + j, n + i] : [i, j, n]); }
  C.forEach(function(c){ var a = V[c[0]], b = V[c[1]], d = V[c[2]], u = [b[0]-a[0], b[1]-a[1], b[2]-a[2]], v = [d[0]-a[0], d[1]-a[1], d[2]-a[2]], N = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
    if(N[0]*(a[0]-cx) + N[1]*(a[1]-h*.3) + N[2]*(a[2]-cz) < 0) N = N.map(function(q){ return -q; });
    var ve = .42*N[0] + .36*N[1] - N[2] > 1e-9; c.forEach(function(p, k){ var q = c[(k + 1) % c.length], e = Math.min(p, q) + "," + Math.max(p, q); E[e] = E[e] || ve; }); });
  Object.keys(E).sort(function(a, b){ return E[a] - E[b]; }).forEach(function(e){ var k = e.split(","); L.push(["l", [k[0], k[1]].map(function(i){ return P.apply(null, V[i]); }), E[e] ? {c:"azul", w:3} : {d:1, w:2}]); });
  var A = {V: V.map(function(v){ return P.apply(null, v); }), c: P(cx, 0, cz), t: P(cx, h, cz), P: P};
  return G.f(L.concat(rot(A)), {mx: op.mx || 84, alto: op.alto || 290, alt: op.alt}); }
function el(x, y, r, a, b){ var L = [], i; for(i = 0; i <= 40; i++){ var t = (a + (b - a) * i / 40) * Math.PI / 180; L.push([x + r * Math.cos(t), y + r * .28 * Math.sin(t)]); } return L; }
/* tronco de cono de radios R y r y altura h; con punta, el cono que se le ha quitado, a trazos */
function tronco(R, r, h, rot, punta){ var L = [["l", el(0,0,R,180,360), {c:"azul",w:3}], ["l", el(0,0,R,0,180), {d:1,w:2}], ["l", el(0,h,r,0,360), {c:"azul",w:3}], ["l", [[-R,0],[-r,h]], {c:"azul",w:3}], ["l", [[R,0],[r,h]], {c:"azul",w:3}]];
  if(punta) L.push(["l", [[-r,h],[0,h+punta],[r,h]], {d:1,w:2}]); return G.f(L.concat(rot), {mx: 90, alto: 320, alt: "Tronco de cono"}); }
function semi(r, N){ var q = r * .28, L = [], i, F = []; for(i = 0; i <= 40; i++){ var t = (-90 + 180 * i / 40) * Math.PI / 180; F.push([r * Math.cos(t), r * Math.sin(t)]); } for(i = 0; i <= 60; i++){ var u = i * Math.PI / 30; L.push([q * Math.cos(u), r * Math.sin(u)]); }
  return G.f([["l", F, {c:"azul",w:3}], ["p", L, {}], ["l", [[0,-r],[0,r]], {c:"rojo"}], ["n", [0,-r],[0,r], N, -1, {c:"rojo"}]], {mx: 120, alto: 260, alt: "Semiesfera de " + N + " de diámetro"}); }
function tunel(){ var v = [13, 5], t = Math.atan2(v[1], v[0]) * 180 / Math.PI + 90; function a(r, d, p, q){ var L = [], i; for(i = 0; i <= 40; i++){ var u = (p + (q - p) * i / 40) * Math.PI / 180; L.push([d[0] + r * Math.cos(u), d[1] + r * Math.sin(u)]); } return L; }
  var z = [0,0], T = t * Math.PI / 180, p = [5 * Math.cos(T), 5 * Math.sin(T)];
  return G.f([["p", a(5,z,0,180).concat(a(4,z,180,0)), {}], ["l", a(5,v,0,t), {c:"azul",w:3}], ["l", [p, [p[0]+v[0], p[1]+v[1]]], {c:"azul",w:3}], ["l", [[5,0],[5+v[0],v[1]]], {c:"azul",w:3}], ["l", [[-4,-.0],[4,0]], {c:"rojo",d:1}], ["n", [-4,0],[4,0], "8 m", -1, {c:"rojo"}], ["l", [[-5,-1.3],[5,-1.3]], {}], ["n", [-5,-1.3],[5,-1.3], "10 m", 1], ["n", [5,0],[18,5], "20 m", 1]], {mx: 40, alto: 300, alt: "Túnel con forma de medio cilindro hueco: 8 m por dentro, 10 m por fuera y 20 m de largo"}); }
/* curva suave que pasa por los puntos y no se pasa de los máximos ni de los mínimos */
function suave(Q){ var n = Q.length, d = [], m = [], i, S = []; for(i = 0; i < n - 1; i++) d.push((Q[i+1][1] - Q[i][1]) / (Q[i+1][0] - Q[i][0])); m[0] = d[0]; m[n-1] = d[n-2];
  for(i = 1; i < n - 1; i++) m[i] = d[i-1] * d[i] <= 0 ? 0 : 2 * d[i-1] * d[i] / (d[i-1] + d[i]);
  for(i = 0; i < n - 1; i++){ var h = Q[i+1][0] - Q[i][0], k; for(k = 0; k < 14; k++){ var t = k / 14, a = t*t, b = a*t; S.push([Q[i][0] + t*h, (2*b-3*a+1)*Q[i][1] + (b-2*a+t)*h*m[i] + (3*a-2*b)*Q[i+1][1] + (b-a)*h*m[i+1]]); } } S.push(Q[n-1]); return S; }
function num(v){ return String(v).replace("-", "−").replace(".", ","); }
function graf(o){ var W = o.w || 640, H = o.h || 330, i0 = o.i || 56, ar = o.a || 34, ab = o.b || 46, de = 16, x = o.x, y = o.y, s = "", v; function X(a){ return +(i0 + (a - x[0]) / (x[1] - x[0]) * (W - i0 - de)).toFixed(1); } function Y(b){ return +(H - ab - (b - y[0]) / (y[1] - y[0]) * (H - ar - ab)).toFixed(1); }
  function t(a, b, q, c, an, z){ return '<text x="' + a + '" y="' + b + '" text-anchor="' + (an || "middle") + '" font-size="' + (z || 18) + '" class="tc-b"' + (c ? ' fill="' + c + '"' : "") + ">" + q + "</text>"; }
  for(v = x[0]; v <= x[1] + 1e-9; v += x[2]) s += '<path d="M' + X(v) + " " + Y(y[0]) + "V" + Y(y[1]) + '" stroke="#cfd5e3" stroke-width="1.2"/>'; for(v = y[0]; v <= y[1] + 1e-9; v += y[2]) s += '<path d="M' + X(x[0]) + " " + Y(v) + "H" + X(x[1]) + '" stroke="#cfd5e3" stroke-width="1.2"/>';
  var ex = Math.max(y[0], 0), ey = Math.max(x[0], 0); s += '<path d="M' + X(x[0]) + " " + Y(ex) + "H" + X(x[1]) + "M" + X(ey) + " " + Y(y[0]) + "V" + Y(y[1]) + '" stroke="' + TI + '" stroke-width="2.4" fill="none"/>';
  (o.xt || []).forEach(function(q){ var a = Array.isArray(q) ? q : [q, num(q)]; s += t(X(a[0]), Y(ex) + 21, a[1], "", "", o.z); }); (o.yt || []).forEach(function(q){ s += t(X(ey) - 8, Y(q) + 6, num(q), "", "end", o.z); });
  if(o.yl) s += t(6, 18, o.yl, "", "start"); if(o.xl) s += t(W - 8, H - 4, o.xl, "", "end");
  o.c.forEach(function(c){ var Q = c.s ? suave(c.s) : c.l; if(c.f){ s += '<polygon points="' + Q.map(function(p){ return X(p[0]) + "," + Y(p[1]); }).join(" ") + '" fill="' + c.f + '" fill-opacity=".2"/>'; return; } s += '<polyline points="' + Q.map(function(p){ return X(p[0]) + "," + Y(p[1]); }).join(" ") + '" fill="none" stroke="' + (c.c || RO) + '" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"' + (c.d ? ' stroke-dasharray="9 9"' : "") + '/>'; });
  (o.p || []).forEach(function(p){ s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5.5" fill="' + (p[6] ? "#fff" : TI) + '"' + (p[6] ? ' stroke="' + TI + '" stroke-width="2.6"' : "") + '/>' + (p[2] ? t(X(p[0]) + (p[3] || 0), Y(p[1]) + (p[4] || 0), p[2], p[5]) : ""); });
  return '<svg class="tc-graf" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + o.alt + '">' + s + "</svg>"; }
function recta(m, n, p, q, eq){ var L = 6, Z = []; [[-L, -L*m+n], [L, L*m+n]].concat(m ? [[(L-n)/m, L], [(-L-n)/m, -L]] : []).forEach(function(a){ if(Math.abs(a[0]) <= L + 1e-9 && Math.abs(a[1]) <= L + 1e-9 && !Z.some(function(b){ return Math.abs(b[0]-a[0]) + Math.abs(b[1]-a[1]) < 1e-6; })) Z.push(a); });
  return graf({w:300, h:300, i:8, a:8, b:8, x:[-6,6,1], y:[-6,6,1], xt:[-5,5], yt:[-5,5], z:17, c:[{l:Z, c:AZ}], p:[p, q], alt:"Recta " + eq + ", que pasa por (" + num(p[0]) + ", " + num(p[1]) + ") y (" + num(q[0]) + ", " + num(q[1]) + ")"}); }
/* cuadro: la primera fila es la cabecera */
window.TABLA = window.TABLA || function(F){ return '<table class="r-cua">' + F.map(function(f, i){ return "<tr>" + f.map(function(c, j){ var e = i ? "td" : "th"; return "<" + e + ">" + (j ? c : "<b>" + c + "</b>") + "</" + e + ">"; }).join("") + "</tr>"; }).join("") + "</table>"; };
window.DIB = {cuerpo: cuerpo, tronco: tronco, semi: semi, tunel: tunel, graf: graf, recta: recta, el: el, AZ: AZ, RO: RO, VE: VE};
})();
