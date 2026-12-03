/* 3.º ESO · Estadística · Apartado 3: Gráficos estadísticos
   Barras y polígono, sectores (el ángulo), histograma, pictograma, rosa de Nightingale y gráficos que engañan.
   Contexto ODS 11. Rehecho el 1-dic-2026: una idea por pantalla, cada gráfico con su ejemplo. */
(function(){
const F = EST.F;
const elige = EST.tabla(["Variable","Gráfico"],[
  ["Cualitativa (transporte, tipo de residuo)","barras o sectores"],
  ["Cuantitativa discreta (líneas de autobús, árboles)","barras y polígono"],
  ["Continua o en intervalos (minutos, m², kg)","histograma (barras pegadas)"],
  ["Cómo se reparte un total","sectores"],
  ["Cómo cambia algo con el tiempo","polígono (una línea)"]], null, "tw");
const tAng = (et, ni, g) => EST.tabla(["", "$n_i$", "cálculo", "ángulo"], et.map((e,i)=>[e, ni[i], `$${ni[i]} \\cdot ${g}°$`, `${ni[i]*g}°`]), ["Total", ni.reduce((a,b)=>a+b,0), "", "360°"]);
// dos barras con el eje vertical que empieza en «desde»
function engana(v, desde, hasta, et, suf){
  const h = 150, base = 120, esc = y => base - (y-desde)/(hasta-desde)*100;
  let s = `<line x1="46" y1="${base}" x2="210" y2="${base}" stroke="#1b2130" stroke-width="2"/><line x1="46" y1="12" x2="46" y2="${base}" stroke="#1b2130" stroke-width="2"/>`;
  [desde, hasta].forEach(t=>{ s += `<text x="40" y="${esc(t)+4}" font-size="11" text-anchor="end" fill="#525b6c">${F(t)}</text>`; });
  v.forEach((y,k)=>{ const x = 76 + k*70; s += `<rect x="${x}" y="${esc(y)}" width="40" height="${base-esc(y)}" fill="${k?"#d2232a":"#1c3dc2"}"/><text x="${x+20}" y="${esc(y)-5}" font-size="12" font-weight="700" text-anchor="middle">${F(y)}${suf||""}</text><text x="${x+20}" y="${base+16}" font-size="12" text-anchor="middle">${et[k]}</text>`; });
  return `<svg viewBox="0 0 230 ${h}" style="width:100%;max-width:13em;display:block;margin:.3em auto" role="img" aria-label="Gráfico de barras">${s}</svg>`;
}

TEMA.registrar({
  num: 3,
  titulo: "Gráficos estadísticos",
  videos: [
    {t:"Tipos de gráficos estadísticos", url:"https://www.youtube.com/watch?v=9G4HPNVA5w4"},
    {t:"Barras, sectores y pictogramas", url:"https://www.youtube.com/watch?v=GpJBsZcxAfs"}
  ],

  clase: [
    { nivel:"Aplicación", min:6,
      enun:"Cómo vienen al instituto 36 alumnos: andando 15, autobús 12, coche 6 y bici 3. Calcula el ángulo de cada sector y dibuja el diagrama.",
      pasos:["Los 36 alumnos son los 360°: cada alumno, $360° : 36 = 10°$", tAng(["Andando","Autobús","Coche","Bici"],[15,12,6,3],10),
             EST.sectores(["Andando","Autobús","Coche","Bici"],[15,12,6,3])],
      res:"150°, 120°, 60° y 30°." },
    { nivel:"Aplicación", min:5,
      enun:"Kilos de vidrio que ha reciclado el instituto cada mes."+EST.barras(["ene","feb","mar","abr","may"],[30,25,35,40,20],{eje:"kg", titulo:"vidrio reciclado"})+"<b>a)</b> ¿Qué mes se recicló más? <b>b)</b> ¿Cuántos kilos en total? <b>c)</b> ¿Qué porcentaje se recicló en ese mes?",
      pasos:["<b>a)</b> La barra más alta es abril: 40 kg.", "<b>b)</b> $30 + 25 + 35 + 40 + 20 = 150$ kg", "<b>c)</b> $\\dfrac{40}{150} \\cdot 100 \\approx 26,67\\,\\%$"],
      res:"a) Abril. b) 150 kg. c) El 26,67 %." },
    { nivel:"Práctica", min:6,
      enun:"Edad de 40 usuarios del carril bici: [10, 20) 8, [20, 30) 12, [30, 40) 10, [40, 50) 6 y [50, 60) 4. Dibuja el histograma y el polígono. ¿Qué porcentaje tiene menos de 30 años?",
      pasos:["Barras pegadas; el polígono une los centros de arriba.", EST.histo(["10","20","30","40","50","60"],[8,12,10,6,4],{poligono:true, titulo:"edad (años)"}),
             "Menos de 30: $8 + 12 = 20$ → $\\dfrac{20}{40} = 0,5$ → 50 %"],
      res:"El <b>50 %</b> tiene menos de 30 años." },
    { nivel:"Práctica", min:6,
      enun:"Minutos de espera en una parada."+EST.histo(["0","4","8","12","16"],[5,9,7,3],{titulo:"minutos de espera"})+"<b>a)</b> ¿Cuántas personas hay? <b>b)</b> ¿Qué % espera menos de 8 minutos? <b>c)</b> ¿Por dónde pasa el polígono de frecuencias?",
      pasos:["<b>a)</b> $5 + 9 + 7 + 3 = 24$ personas",
             "<b>b)</b> Menos de 8: $5 + 9 = 14$. $\\dfrac{14}{24} \\approx 0,5833$ → 58,33 %",
             "<b>c)</b> Por las marcas de clase, a la altura de cada barra: (2, 5), (6, 9), (10, 7) y (14, 3)."],
      res:"a) 24 personas. b) 58,33 %. c) Por los puntos medios de arriba de cada barra." },
    { nivel:"Práctica", min:4,
      enun:"¿Qué gráfico usarías? <b>a)</b> El tipo de residuo que más tiran 30 familias <b>b)</b> La temperatura de la plaza cada hora del día <b>c)</b> Los m² de zona verde por habitante de 50 barrios, en intervalos <b>d)</b> Las líneas de autobús que pasan por cada calle",
      pasos:[elige, "<b>a)</b> Sectores o barras. <b>b)</b> Polígono. <b>c)</b> Histograma. <b>d)</b> Barras."],
      res:"a) sectores o barras, b) polígono, c) histograma y d) barras." },
    { nivel:"Problema", min:4,
      enun:"En una encuesta a 80 vecinos, el sector «voy en bici» mide 54°. ¿Cuántos vecinos van en bici? ¿Qué porcentaje es?",
      pasos:["Qué parte del círculo es: $\\dfrac{54}{360} = 0,15$", "Vecinos: $0,15 \\cdot 80 = 12$", "Porcentaje: $0,15 \\cdot 100 = 15\\,\\%$"],
      res:"<b>12 vecinos</b>, el <b>15 %</b>." },
    { nivel:"Reto", min:5,
      enun:"El Ayuntamiento publica los viajeros del autobús urbano en dos meses con el eje vertical desde 9000:"+engana([9200,9800],9000,10000,["mayo","junio"])+"Dice: «¡Los viajeros se han triplicado!». ¿Es verdad? ¿Cuánto han subido en %?",
      pasos:["La barra roja parece el triple porque el eje empieza en 9000, no en 0.", "Han subido $9800 - 9200 = 600$ viajeros.", "$\\dfrac{600}{9200} \\cdot 100 \\approx 6,52\\,\\%$"],
      res:"<b>No</b>: han subido un <b>6,52 %</b>. El eje engaña." },
    { nivel:"Problema", min:7,
      enun:"Viajes en coche en un pueblo. En 2015, de 300 viajes, el sector «coche» medía 180°. En 2025, de 400 viajes, mide 144°. El Ayuntamiento dice que «ahora se usa menos el coche». ¿Es verdad?",
      pasos:["2015: $\\dfrac{180°}{360°} = 0,5$ → 50 %: $0,5 \\cdot 300 = 150$ viajes",
             "2025: $\\dfrac{144°}{360°} = 0,4$ → 40 %: $0,4 \\cdot 400 = 160$ viajes",
             "El % baja, pero el número de viajes en coche sube: hay más viajes en total."],
      res:"En proporción sí (del 50 % al 40 %), pero hay <b>más</b> viajes en coche: de 150 a 160." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"¿Qué gráfico elijo?", cuerpo:[ {p:"Depende del tipo de variable y de lo que quiero enseñar."}, {html:elige} ]},
    { titulo:"Diagrama de barras y polígono", cuerpo:[
      {cols:[
        [{def:["Una barra para cada valor, <b>separadas</b>. La altura de cada barra es su $n_i$.", "El <b>polígono de frecuencias</b> une las puntas de las barras."], etq:"Definición"},
         {p:"Líneas de autobús que pasan por 20 calles: 0 (3 calles), 1 (6), 2 (5), 3 (4), 4 (2)."}],
        [{html:EST.barras(["0","1","2","3","4"],[3,6,5,4,2],{poligono:true, titulo:"líneas de autobús por calle"})}]
      ], cols2:true}
    ]},
    { titulo:"Diagrama de sectores", cuerpo:[
      {def:["El círculo entero, 360°, son todos los datos. Cada valor se lleva un sector proporcional a su $n_i$."], etq:"Definición"},
      {formula:"\\text{ángulo} = \\dfrac{n_i}{N} \\cdot 360°"},
      {cols:[
        [{ej:{enun:"Cómo se mueven 40 vecinos: a pie 14, bus 12, coche 8, bici 6.",
          pasos:["Cada vecino: $360° : 40 = 9°$", "A pie $14 \\cdot 9° = 126°$; bus 108°; coche 72°; bici 54°", "Compruebo: suman 360°."], res:"126°, 108°, 72° y 54°.", lineal:true}}],
        [{html:EST.sectores(["A pie","Bus","Coche","Bici"],[14,12,8,6])}]
      ]}
    ]},
    { titulo:"Histograma", cuerpo:[
      {cols:[
        [{def:["Para datos en <b>intervalos</b>. Las barras van <b>pegadas</b>, porque los intervalos están seguidos.", "El polígono une los centros de arriba de las barras (las marcas de clase)."], etq:"Definición"},
         {p:"Minutos de espera de 30 personas en la parada: [0, 5) 6, [5, 10) 10, [10, 15) 8, [15, 20) 4, [20, 25) 2."}],
        [{html:EST.histo(["0","5","10","15","20","25"],[6,10,8,4,2],{poligono:true, titulo:"minutos de espera"})}]
      ], cols2:true}
    ]},
    { titulo:"Leer un gráfico", cuerpo:[
      {cols:[
        [{ej:{enun:"Bicis prestadas en la estación del pueblo cada día.", pasos:["Total: $20 + 25 + 15 + 30 + 10 = 100$ bicis", "El jueves: $\\dfrac{30}{100} = 0,3$ → 30 %", "Más de 20 bicis: martes y jueves."], res:"El jueves se prestó el 30 % de las bicis.", lineal:true}}],
        [{html:EST.barras(["L","M","X","J","V"],[20,25,15,30,10],{titulo:"bicis prestadas"})}]
      ]}
    ]},
    { titulo:"Otros gráficos", cuerpo:[
      {cols:[
        [{def:["<b>Pictograma</b>: cada dibujo vale una cantidad. Se entiende de un vistazo."], etq:"Pictograma"},
         {html:EST.picto(["Norte","Sur","Este","Oeste"],[450,300,150,250],50,{leyenda:"cada árbol = 50 árboles plantados"})}],
        [{def:["<b>Rosa de Nightingale</b>: un sector para cada mes; cuanto más largo el pétalo, más grande el valor. La inventó Florence Nightingale, enfermera y estadística, para mostrar de qué morían los soldados."], etq:"Rosa de Nightingale"},
         {html:(()=>{ const v=[3,3,4,5,6,8,10,10,7,5,4,3]; let s=""; v.forEach((r,k)=>{ const a0=(k*30-90)*Math.PI/180, a1=((k+1)*30-90)*Math.PI/180, R=r*8.5;
             s+=`<path d="M100,100 L${(100+R*Math.cos(a0)).toFixed(1)},${(100+R*Math.sin(a0)).toFixed(1)} A${R},${R} 0 0 1 ${(100+R*Math.cos(a1)).toFixed(1)},${(100+R*Math.sin(a1)).toFixed(1)} Z" fill="${r>=8?"#d2232a":"#1c3dc2"}" opacity=".85" stroke="#fff"/>`;
             s+=`<text x="${(100+96*Math.cos((a0+a1)/2)).toFixed(1)}" y="${(104+96*Math.sin((a0+a1)/2)).toFixed(1)}" font-size="10" text-anchor="middle" fill="#525b6c">${"EFMAMJJASOND"[k]}</text>`; });
           return `<svg viewBox="0 0 200 205" style="width:100%;max-width:11em;display:block;margin:.2em auto" role="img" aria-label="Rosa de Nightingale">${s}</svg><p style="text-align:center;font-size:.8em;color:var(--muted)">Esquema: turistas por mes, con el pico en verano</p>`; })()}]
      ]}
    ]},
    { titulo:"Más gráficos del concurso", cuerpo:[
      {def:["<b>Gráfico dinámico</b>: se mueve o se puede filtrar; enseña cómo cambian los datos con el tiempo (por ejemplo, las emisiones de CO₂ año a año).",
            "<b>Mapa con línea de tiempo</b>: un mapa que cambia con los años; dice qué pasó, dónde y cuándo.",
            "<b>Polígonos para comparar</b>: dos polígonos en el mismo gráfico (por ejemplo, el tiempo hasta el trabajo en 2012 y en 2022) se comparan mejor que dos histogramas.",
            "<b>Cajas para comparar</b>: dos cajas una al lado de la otra comparan la contaminación de dos ciudades."], etq:"Definición"},
      {p:"Se hacen con programas como Datawrapper, Tableau o GeoGebra (mira el trabajo final)."}
    ]},
    { titulo:"Leer datos reales: la vivienda en España", cuerpo:[
      {p:"Datos del manual del concurso (INE). Viviendas principales (donde vive alguien todo el año) y no principales (segundas residencias y vacías), en millones."},
      {cols:[
        [{html:EST.tabla(["","2001","2025"],[["Principales","14,15","19,52"],["No principales","6,84","7,52"],["% no principales","32,6 %","27,8 %"]])}],
        [{ej:{enun:"¿Hay menos viviendas no principales que en 2001?",
          pasos:["Las principales suben un $\\dfrac{19,52}{14,15} \\approx 1,38$ → un 38 %.", "Las no principales también suben (de 6,84 a 7,52), pero menos: un 10 %.", "Por eso su <b>porcentaje</b> baja: $\\dfrac{7,52}{19,52 + 7,52} \\approx 27,8\\,\\%$."],
          res:"No: hay más, pero pesan menos en el total.", lineal:true}}]
      ]},
      {aviso:["Un porcentaje que baja no quiere decir que el número baje. Mira siempre los dos."], etq:"Cuidado"}
    ]},
    { titulo:"Leer datos reales: índices y porcentajes", cuerpo:[
      {def:["Un <b>índice base 100</b> compara cada año con uno de partida: un índice 138 quiere decir un 38 % más que el año base."], etq:"Definición"},
      {ej:{enun:"Viviendas principales en España, índice con base 2001 = 100: en 2011 vale 128 y en 2025, 138.",
        pasos:["De 2001 a 2011 sube 28 puntos; de 2011 a 2025, solo 10.", "La mayor parte del aumento de estos 25 años fue en la primera década."], res:"Crecimiento rápido hasta 2011 y lento después.", lineal:true}},
      {p:"Viviendas no principales en 2025: Ávila 57 %, Teruel 55 %, Soria y Zamora 52 %; en el otro extremo, Bizkaia 9 % y Madrid 12 %. Con porcentajes se comparan provincias de tamaños muy distintos."}
    ]},
    { titulo:"Gráficos que engañan", cuerpo:[
      {cols:[
        [{html:engana([48,52],45,54,["2024","2025"]," %")}, {p:"Eje desde 45: parece que el reciclaje se ha triplicado."}],
        [{html:engana([48,52],0,60,["2024","2025"]," %")}, {p:"Eje desde 0: ha pasado del 48 % al 52 %."}]
      ]},
      {aviso:["Mira siempre dónde empieza el eje vertical antes de sacar conclusiones."], etq:"Cuidado"}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Barras pegadas en un diagrama de barras</b>, o separadas en un histograma."], etq:"Error 1"},
      {aviso:["<b>Sectores con una variable que no reparte un total</b> (la temperatura de cada hora): se usa un polígono."], etq:"Error 2"},
      {aviso:["<b>Olvidar el título y el nombre de los ejes.</b>"], etq:"Error 3"}
    ]},
    { titulo:"Resumen", cuerpo:[
      {resumen:[{lista:["Cualitativa: barras o sectores. Discreta: barras y polígono. Intervalos: histograma.",
        "Ángulo del sector: $\\dfrac{n_i}{N} \\cdot 360°$. Los ángulos suman 360°.",
        "La altura de cada barra es su $n_i$.",
        "Mira dónde empieza el eje vertical."]}]},
      {estudio:[
        {comp:{q:"10 de 40 vecinos van en bus. ¿Cuántos grados tiene su sector?", sol:90, unidad:"°", explic:"$\\dfrac{10}{40} \\cdot 360° = 90°$", pista:"La parte del total por 360°."}},
        {comp:{q:"Para el tipo de residuo uso un diagrama de…", opciones:["sectores","histograma"], ok:0, explic:"Es cualitativo.", pista:"El histograma es para intervalos."}},
        {comp:{q:"Los minutos de espera en intervalos se dibujan con un…", opciones:["diagrama de barras","histograma"], ok:1, explic:"Intervalos: histograma, barras pegadas.", pista:"¿Barras pegadas o separadas?"}}
      ]}
    ]}
  ]
});
})();
