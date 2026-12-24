/* Portada de un tema de ESO: cada apartado con su signo o dibujo y sus enlaces.
   La página define antes window.INDICE = {
     entrada:"…", signo:{num:"TeX" | {dib:"…"}}, extra:[{t, d, b:[[texto, enlace]]}], pie:"…" }
   y carga info.js (TEMA.info). Los vídeos se leen de contenido/apN.js. */
(function(){
  const I = window.INDICE || {}, info = TEMA.info, L = info.apartados.filter(a=>a.listo);
  /* dibujos de Estadística: signo:{1:{dib:"tabla"}} */
  const A = "var(--ind)", R = "var(--rose)", G = "var(--ok)", T = "var(--ink)";
  const svg = (c) => `<svg viewBox="0 0 120 72" aria-hidden="true">${c}</svg>`;
  const DIB = {
    muestra: svg(`${[0,1,2,3,4,5,6,7].map(k=>{const x=14+(k%4)*16,y=16+Math.floor(k/4)*26;return `<circle cx="${x}" cy="${y}" r="5" fill="${k%3===0?R:A}"/><path d="M${x-7} ${y+15}q7-10 14 0" fill="none" stroke="${k%3===0?R:A}" stroke-width="3"/>`;}).join("")}
      <ellipse cx="94" cy="36" rx="20" ry="24" fill="none" stroke="${R}" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="90" cy="30" r="5" fill="${R}"/><circle cx="100" cy="44" r="5" fill="${R}"/>`),
    tabla: svg(`<rect x="10" y="8" width="100" height="56" rx="5" fill="#fff" stroke="${A}" stroke-width="2.5"/><rect x="10" y="8" width="100" height="13" rx="5" fill="${A}"/>
      ${[35,60,85].map(x=>`<path d="M${x} 8v56" stroke="${A}" stroke-width="1.5"/>`).join("")}${[34,47].map(y=>`<path d="M10 ${y}h100" stroke="${A}" stroke-width="1.5" opacity=".5"/>`).join("")}
      <text x="22" y="31" font-size="9" fill="${T}" text-anchor="middle">x</text><text x="47" y="31" font-size="9" fill="${R}" text-anchor="middle">7</text><text x="72" y="31" font-size="9" fill="${T}" text-anchor="middle">7</text><text x="97" y="31" font-size="9" fill="${G}" text-anchor="middle">35 %</text>`),
    barras: svg(`<path d="M12 62h100M12 62V6" stroke="${T}" stroke-width="2"/>${[[22,30,A],[40,46,R],[58,20,A],[76,36,A],[94,12,A]].map(([x,h,c])=>`<rect x="${x-5}" y="${62-h}" width="10" height="${h}" fill="${c}" rx="1.5"/>`).join("")}
      <circle cx="104" cy="22" r="0"/>`),
    sectores: svg(`<circle cx="60" cy="36" r="28" fill="${A}"/><path d="M60 36V8A28 28 0 0 1 86 46z" fill="${R}"/><path d="M60 36L86 46A28 28 0 0 1 48 61z" fill="${G}"/>`),
    centro: svg(`<path d="M8 50h104" stroke="${T}" stroke-width="2"/>${[18,30,30,46,58,58,58,74,100].map((x,k,a)=>{const n=a.slice(0,k).filter(v=>v===x).length;return `<circle cx="${x}" cy="${43-n*11}" r="5" fill="${A}"/>`;}).join("")}
      <path d="M52 64l8-12 8 12z" fill="${R}"/><text x="60" y="71" font-size="0"> </text>`),
    histo: svg(`<path d="M10 62h102M10 62V6" stroke="${T}" stroke-width="2"/>${[[10,16],[30,36],[50,48],[70,28],[90,12]].map(([x,h],k)=>`<rect x="${x}" y="${62-h}" width="20" height="${h}" fill="${k===2?R:A}" stroke="#fff" stroke-width="1.5"/>`).join("")}
      <path d="M20 46L40 26L60 14L80 34L100 50" fill="none" stroke="${T}" stroke-width="2"/>`),
    caja: svg(`<path d="M8 62h104" stroke="${T}" stroke-width="1.5"/><path d="M14 30h20M80 30h26M14 22v16M106 22v16" stroke="${T}" stroke-width="2.5"/>
      <rect x="34" y="14" width="46" height="32" fill="#fff" stroke="${A}" stroke-width="3"/><path d="M52 14v32" stroke="${R}" stroke-width="3.5"/>
      <text x="34" y="60" font-size="9" fill="${A}" text-anchor="middle">Q₁</text><text x="52" y="60" font-size="9" fill="${R}" text-anchor="middle">Me</text><text x="80" y="60" font-size="9" fill="${A}" text-anchor="middle">Q₃</text>`),
    dispersion: svg(`<path d="M8 30h104M8 62h104" stroke="${T}" stroke-width="1.5" opacity=".6"/>${[44,52,60,68,76].map(x=>`<circle cx="${x}" cy="24" r="4.5" fill="${A}"/>`).join("")}
      ${[14,34,60,88,106].map(x=>`<circle cx="${x}" cy="56" r="4.5" fill="${R}"/>`).join("")}<path d="M60 6v58" stroke="${T}" stroke-dasharray="3 3"/>`),
    calculadora: svg(`<rect x="38" y="4" width="44" height="64" rx="6" fill="#fff" stroke="${T}" stroke-width="2.5"/><rect x="44" y="10" width="32" height="14" rx="2" fill="${A}"/>
      <text x="73" y="21" font-size="9" fill="#fff" text-anchor="end">σx</text>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${45+c*11}" y="${30+r*11}" width="8" height="7" rx="2" fill="${r===2&&c===2?R:T}" opacity="${r===2&&c===2?1:.55}"/>`).join("")).join("")}`),
  };
  const signo = a => { const s = (I.signo||{})[a.num]; if(!s) return a.num;
    if(s.dib) return DIB[s.dib] || a.num;
    try{ return katex.renderToString(s, {throwOnError:false, strict:false}); }catch(e){ return a.num; } };
  // los subapartados llevan delante el nombre de su grupo («Porcentajes: calcular el total»)
  const titulo = a => { const g = a.grupo ? a.grupo.replace(/^\S+\s/,"") : ""; return !g || a.titulo.startsWith(g) ? a.titulo : g+": "+a.titulo.replace(/^./,c=>c.toLowerCase()); };
  /* con info.sesiones: cada apartado con sus sesiones; en la sesión van la explicación, los ejercicios y las actividades */
  function porSesiones(){ const Z = info.sesiones, [c,dir] = location.pathname.split("/").slice(-3), N = window.RETO ? RETO.hechas : ()=>0;
    return `<section class="ex-ses" aria-label="Sesiones">${L.map(a=>{ const S = Z.filter(z=>z.ap===a.num);
      return `<article class="ex-gr"><div class="ex-sig" aria-hidden="true">${signo(a)}</div><h2><i>${a.num}</i>${titulo(a)}</h2>
        <div class="ex-ac"><a href="apuntes.html?ap=${a.num}">Apuntes</a>${info.sinCasa ? `<a href="clase.html?ap=${a.num}">Ejercicios resueltos</a>` : `<a href="tareas.html?ap=${a.num}">Tareas para casa</a>`}</div>
        <ol>${S.map((z,k)=>{ const A = z.orden.split(" ").filter(o=>o[0]==="A").map(o=>+o.slice(1)), h = N(c,dir,a.num,A);
          return `<li><a href="apuntes.html?ap=${a.num}&modo=sesion&s=${k+1}"><b>Sesión ${Z.indexOf(z)+1}</b><span>${z.titulo}</span>${A.length ? `<small>${A.length===1?"1 actividad":A.length+" actividades"}${h?` · ${h} superada${h>1?"s":""}`:""}</small>` : ""}</a></li>`; }).join("")}</ol></article>`; }).join("")}</section>`; }
  const casa = info.sinCasa ? "" : 1;
  const raiz = document.getElementById("indice");
  raiz.innerHTML = `<header class="ex-cab"><nav class="migas" aria-label="Estás en"><a href="../../index.html">Inicio</a><span>/</span><a href="../../${info.cursoUrl}">${info.curso}</a>${info.num ? `<span>/</span><span>Tema ${info.num}</span>` : ""}</nav>
      <div><h1>${info.tema}</h1>${I.entrada?`<p>${I.entrada}</p>`:""}</div>
      <details class="ex-vid" hidden><summary class="btn">Vídeos</summary><div></div></details></header>
    ${info.sesiones ? porSesiones() : `<section class="ex-aps" aria-label="Apartados">${L.map(a=>{ const ex = `apuntes.html?ap=${a.num}&modo=proyectar`; return `<article class="ex-ap">
      <a class="ex-sig" href="${ex}" tabindex="-1" aria-hidden="true">${signo(a)}</a>
      <h2><i>${a.num}</i><a href="${ex}">${titulo(a)}</a></h2>
      <div class="ex-ac"><a href="${ex}">Explicar</a><a href="clase.html?ap=${a.num}">Ejercicios</a><a href="apuntes.html?ap=${a.num}">Apuntes</a>${casa?`<a href="tareas.html?ap=${a.num}">Tareas</a>`:""}</div>
    </article>`; }).join("")}</section>`}
    ${(I.extra||[]).length ? `<section class="ex-otros">${I.extra.map(x=>`<article><h2>${x.t}</h2>${x.d ? `<p>${x.d}</p>` : ""}<div class="ex-ac">${x.b.map(b=>`<a href="${b[1]}"${/\.xlsx$/.test(b[1])?" download":""}>${b[0]}</a>`).join("")}</div></article>`).join("")}</section>` : ""}
    ${I.pie?`<p class="ex-pie">${I.pie}</p>`:""}`;

  /* vídeos de cada apartado */
  const vids = {}, pon = f => { if(!window[f]) window[f] = () => ""; }; let n = 0;
  ["curvas","despeje"].forEach(pon);
  TEMA.registrar = ap => { vids[ap.num] = ap.videos || []; };
  L.forEach(a=>{ const sc = document.createElement("script"); sc.src = `contenido/ap${a.num}.js`;
    sc.onload = sc.onerror = () => { if(++n < L.length) return;
      const h = L.filter(a=>(vids[a.num]||[]).length).map(a=>`<p><b>${a.num}. ${a.corto||a.titulo}</b><br>${vids[a.num].map(v=>`<a href="${v.url}" target="_blank" rel="noopener">${v.t}</a>`).join(" · ")}</p>`).join("");
      if(h){ const d = raiz.querySelector(".ex-vid"); d.hidden = false; d.querySelector("div").innerHTML = h; } };
    document.head.appendChild(sc); });
})();
