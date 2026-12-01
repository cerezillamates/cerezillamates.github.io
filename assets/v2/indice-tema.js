/* indice-tema.js — portada de un tema en una sola pantalla, con un dibujo por apartado.
   Cada apartado: Explicar (proyectar) · Ejercicios (clase) · Apuntes (estudiar).
   Debajo, el trabajo, el repaso, la autoevaluación, los retos y los vídeos.
   La página define antes:
     window.INDICE = { dib:{1:"muestra",…}, extra:[{t, d, dib, b:[[texto, href, clase]]}], nota:"…" }
   y carga info.js (TEMA.info). Los vídeos se leen de contenido/apN.js. */
(function(){
  const I = window.INDICE || {}, info = TEMA.info, L = info.apartados.filter(a=>a.listo);
  const A = "var(--ind)", R = "var(--rose)", G = "var(--ok)", T = "var(--ink)";
  const svg = (c) => `<svg viewBox="0 0 120 72" aria-hidden="true" class="ix-dib">${c}</svg>`;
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
    trabajo: svg(`<rect x="8" y="6" width="104" height="50" rx="4" fill="#fff" stroke="${T}" stroke-width="2.5"/><path d="M60 56v10M44 68h32" stroke="${T}" stroke-width="2.5"/>
      ${[[22,18],[34,30],[46,12]].map(([x,h])=>`<rect x="${x}" y="${48-h}" width="9" height="${h}" fill="${A}"/>`).join("")}<circle cx="84" cy="31" r="14" fill="${R}"/><path d="M84 31V17A14 14 0 0 1 97 36z" fill="${G}"/>`),
    repaso: svg(`<rect x="28" y="4" width="64" height="64" rx="5" fill="#fff" stroke="${T}" stroke-width="2.5"/>${[0,1,2].map(k=>`<path d="M37 ${20+k*17}l5 5 9-10" fill="none" stroke="${G}" stroke-width="3"/><path d="M58 ${21+k*17}h24" stroke="${T}" stroke-width="3" opacity=".5"/>`).join("")}`),
    autoeval: svg(`<circle cx="60" cy="36" r="28" fill="none" stroke="${G}" stroke-width="5"/><path d="M45 37l10 10 21-22" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round"/>`),
    retos: svg(`<path d="M60 6l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z" fill="${R}"/><text x="60" y="44" font-size="17" font-weight="800" fill="#fff" text-anchor="middle">?</text>`),
    videos: svg(`<rect x="14" y="10" width="92" height="52" rx="8" fill="${T}"/><path d="M52 24v24l22-12z" fill="#fff"/>`)
  };
  const dib = k => DIB[k] || "";
  const btn = b => `<a class="ix-b ${b[2]||""}" href="${b[1]}"${/\.xlsx$/.test(b[1])?" download":""}>${b[0]}</a>`;

  let h = `<header class="ix-cab"><nav class="migas"><a href="../../index.html">Inicio</a><span>›</span><a href="../../${info.cursoUrl}">${info.curso}</a></nav>
    <h1>${info.tema}<small>${info.curso}</small></h1>${I.nota?`<p class="ix-nota">${I.nota}</p>`:""}<details class="ix-vid"><summary class="ix-b">Vídeos</summary><div id="ix-vlist">Cargando…</div></details></header>
  <section class="ix-aps">${L.map(a=>`<article class="ix-ap">
      <a class="ix-top" href="apuntes.html?ap=${a.num}&modo=proyectar">${dib((I.dib||{})[a.num])}<span class="ix-n">${a.num}</span><h2>${a.titulo}</h2></a>
      <p>${a.desc}</p>
      <div class="ix-bs">${btn(["Explicar",`apuntes.html?ap=${a.num}&modo=proyectar`,"main"])}${btn(["Ejercicios",`clase.html?ap=${a.num}`,"verde"])}${btn(["Apuntes",`apuntes.html?ap=${a.num}`])}</div>
    </article>`).join("")}</section>
  <section class="ix-extra">${(I.extra||[]).map(x=>`<article class="ix-ap ix-x${x.ancho?" ancho":""}">
      <div class="ix-top">${dib(x.dib)}<h2>${x.t}</h2></div><p>${x.d}</p><div class="ix-bs">${x.b.map(btn).join("")}</div></article>`).join("")}
  </section>`;
  const raiz = document.getElementById("indice"); raiz.innerHTML = h;

  /* vídeos de cada apartado */
  const vids = {}; let n = 0;
  const reg0 = TEMA.registrar; TEMA.registrar = ap => { vids[ap.num] = ap.videos || []; };
  L.forEach(a=>{ const sc = document.createElement("script"); sc.src = `contenido/ap${a.num}.js`;
    sc.onload = sc.onerror = () => { if(++n === L.length){ TEMA.registrar = reg0;
      document.getElementById("ix-vlist").innerHTML = L.filter(a=>(vids[a.num]||[]).length).map(a=>`<p><b>${a.num}. ${a.corto||a.titulo}</b> ${vids[a.num].map(v=>`<a href="${v.url}" target="_blank" rel="noopener">${v.t}</a>`).join(" · ")}</p>`).join("") || "Sin vídeos todavía."; } };
    document.head.appendChild(sc); });
})();
