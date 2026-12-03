/* 2.º ESO · Estadística · Apartado 3: Gráficos estadísticos
   Barras y polígono, sectores (ángulo con 360° : N), pictograma, histograma y gráficos que engañan.
   Pictograma de árboles plantados y sectores de residuos: ejemplos del manual de la Gymkana (ODS 11). */
(function(){
const F = EST.F;
const elige = EST.tabla(["Variable","Gráfico"],[
  ["Cualitativa (transporte, opinión)","barras o sectores"],
  ["Cuantitativa discreta (árboles, hermanos)","barras y polígono"],
  ["Cuantitativa continua en intervalos (minutos, kg)","histograma"],
  ["Cómo cambia algo con el tiempo (temperatura por horas)","polígono (línea)"],
  ["Para que se entienda de un vistazo","pictograma"]], null, "tw");
// dos barras con el eje que empieza en 45: parece que una es el triple que la otra
function engana(desde){
  const v = [48,52], max = 54, h = 150, base = 120, esc = y => base - (y-desde)/(max-desde)*100;
  let s = `<line x1="40" y1="${base}" x2="200" y2="${base}" stroke="#1b2130" stroke-width="2"/><line x1="40" y1="12" x2="40" y2="${base}" stroke="#1b2130" stroke-width="2"/>`;
  [desde, Math.round((desde+max)/2), max].forEach(t=>{ s += `<text x="34" y="${esc(t)+4}" font-size="11" text-anchor="end" fill="#525b6c">${t}</text>`; });
  v.forEach((y,k)=>{ const x = 70 + k*70; s += `<rect x="${x}" y="${esc(y)}" width="40" height="${base-esc(y)}" fill="${k?"#d2232a":"#1c3dc2"}"/><text x="${x+20}" y="${esc(y)-5}" font-size="12" font-weight="700" text-anchor="middle">${y} %</text><text x="${x+20}" y="${base+16}" font-size="12" text-anchor="middle">${k?"2025":"2024"}</text>`; });
  return `<svg viewBox="0 0 220 ${h}" style="width:100%;max-width:13em;display:block;margin:.3em auto" role="img" aria-label="Gráfico de barras">${s}</svg>`;
}

TEMA.registrar({
  num: 3,
  titulo: "Gráficos estadísticos",
  videos: [
    {t:"Tipos de gráficos estadísticos", url:"https://www.youtube.com/watch?v=9G4HPNVA5w4"},
    {t:"Barras, sectores y pictogramas", url:"https://www.youtube.com/watch?v=GpJBsZcxAfs"}
  ],

  clase: [
    { nivel:"Aplicación", min:4,
      enun:"Bicis aparcadas en la puerta del instituto cada día de la semana."+EST.barras(["L","M","X","J","V"],[12,15,9,18,6],{titulo:"bicis aparcadas"})+"<b>a)</b> ¿Qué día hubo más? <b>b)</b> ¿Cuántas bicis en total? <b>c)</b> ¿Qué % de las bicis de la semana fueron del viernes?",
      pasos:["<b>a)</b> La barra más alta es la del jueves: 18 bicis.",
             "<b>b)</b> $12 + 15 + 9 + 18 + 6 = 60$ bicis",
             "<b>c)</b> $\\dfrac{6}{60} = 0,10$ → 10 %"],
      res:"a) El jueves. b) 60 bicis. c) El 10 %." },
    { nivel:"Práctica", min:5,
      enun:"Pictograma de los árboles plantados este año en cada zona del pueblo:"+EST.picto(["Norte","Sur","Este","Oeste"],[90,60,120,30],20,{leyenda:"cada árbol = 20 árboles"})+"¿Cuántos se plantaron en cada zona? ¿Y en total?",
      pasos:["Cada dibujo vale 20 y medio dibujo vale 10.",
             "Norte: 4 y medio → $4 \\cdot 20 + 10 = 90$ · Sur: $3 \\cdot 20 = 60$ · Este: $6 \\cdot 20 = 120$ · Oeste: 1 y medio → $20 + 10 = 30$",
             "Total: $90 + 60 + 120 + 30 = 300$"],
      res:"Norte 90, Sur 60, Este 120 y Oeste 30: <b>300 árboles</b>." },
    { nivel:"Práctica", min:5,
      enun:"Viajeros que suben al autobús en la parada del instituto: 7 h: 12, 8 h: 30, 9 h: 8, 10 h: 5, 11 h: 6. Dibuja las barras y el polígono. ¿Cuál es la hora punta?",
      pasos:[EST.barras(["7 h","8 h","9 h","10 h","11 h"],[12,30,8,5,6],{poligono:true, eje:"viajeros"}),
             "El pico del polígono está a las 8 h: es cuando se entra al instituto."],
      res:"La hora punta es a las <b>8 h</b> (30 viajeros)." },
    { nivel:"Práctica", min:6,
      enun:"Plazas libres en 5 estaciones de bicis del pueblo a las 9 h."+EST.barras(["Centro","Plaza","Estación","Parque","Mercado"],[12,6,9,3,6],{titulo:"plazas libres"})+"<b>a)</b> ¿Cuántas plazas libres hay en total? <b>b)</b> ¿Qué % de ellas está en el Centro? <b>c)</b> ¿Qué ángulo tendría el Centro en un diagrama de sectores?",
      pasos:["<b>a)</b> $12 + 6 + 9 + 3 + 6 = 36$ plazas",
             "<b>b)</b> $\\dfrac{12}{36} \\approx 0,3333$ → 33,33 %",
             "<b>c)</b> Cada plaza: $360° : 36 = 10°$. Centro: $12 \\cdot 10° = 120°$"],
      res:"a) 36 plazas. b) 33,33 %. c) 120°." },
    { nivel:"Problema", min:5,
      enun:"Minutos que tardan unos alumnos en llegar al instituto:"+EST.histo(["0","10","20","30","40"],[6,9,4,1],{titulo:"minutos"})+"<b>a)</b> ¿Cuántos alumnos hay? <b>b)</b> ¿Cuántos tardan menos de 20 minutos? ¿Qué %?",
      pasos:["En el histograma las barras van <b>pegadas</b>: los intervalos están seguidos.",
             "<b>a)</b> $6 + 9 + 4 + 1 = 20$ alumnos",
             "<b>b)</b> Menos de 20 min: [0, 10) y [10, 20) → $6 + 9 = 15$ alumnos. $\\dfrac{15}{20} = 0,75$ → 75 %"],
      res:"a) 20 alumnos. b) 15 alumnos, el 75 %." },
    { nivel:"Problema", min:5,
      enun:"Un periódico publica este gráfico del % de basura que se recicla en el pueblo."+engana(45)+"Dice: «¡El reciclaje se ha disparado!». ¿Es verdad?",
      pasos:["El eje vertical <b>no empieza en 0</b>, empieza en 45: la barra roja parece el triple de la azul.",
             "De verdad ha pasado del 48 % al 52 %: solo 4 puntos más.",
             "Con el eje desde 0, las dos barras serían casi iguales."+engana(0)],
      res:"<b>No</b>: el gráfico engaña porque el eje empieza en 45. Ha subido solo 4 puntos." },
    { nivel:"Reto", min:6,
      enun:"La basura de una semana del instituto es: orgánico 40 %, papel 20 %, envases 15 %, vidrio 10 % y otros 15 %. Calcula el ángulo de cada sector.",
      pasos:["El 100 % son 360°. El 1 % son $360° : 100 = 3,6°$",
             "Orgánico $40 \\cdot 3,6° = 144°$ · papel $20 \\cdot 3,6° = 72°$ · envases $15 \\cdot 3,6° = 54°$ · vidrio $10 \\cdot 3,6° = 36°$ · otros 54°",
             "Compruebo: $144 + 72 + 54 + 36 + 54 = 360°$ ✓",
             EST.sectores(["Orgánico","Papel","Envases","Vidrio","Otros"],[40,20,15,10,15])],
      res:"144°, 72°, 54°, 36° y 54°." },
    { nivel:"Problema", min:7,
      enun:"En el diagrama de sectores de cómo vienen 120 alumnos, «andando» mide 150°, «autobús» 120° y «bici» 30°. El resto es «coche». ¿Cuántos grados mide «coche»? Haz la tabla con $n_i$ y %.",
      pasos:["Coche: $360° - 150° - 120° - 30° = 60°$",
             "Cada alumno: $360° : 120 = 3°$. Para pasar de grados a alumnos, divido entre 3.",
             EST.tabla(["Transporte","Grados","$n_i$","%"],[["Andando","150°","$150 : 3 = 50$","41,67 %"],["Autobús","120°","40","33,33 %"],["Coche","60°","20","16,67 %"],["Bici","30°","10","8,33 %"]],["Total","360°",120,"100 %"]),
             "Compruebo: $50 + 40 + 20 + 10 = 120$ ✓"],
      res:"Coche 60°: 20 alumnos. Andando 50, autobús 40 y bici 10." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Diagrama de barras y polígono", cuerpo:[
      {cols:[
        [{def:["Una barra para cada valor, <b>separadas</b>. La altura es la $n_i$.", "El <b>polígono de frecuencias</b> une las puntas de las barras."], etq:"Barras"},
         {p:"Sirve para variables cualitativas y cuantitativas discretas."}],
        [{html:EST.barras(["0","1","2","3","4"],[3,6,7,3,1],{poligono:true, titulo:"árboles por calle"})}]
      ], cols2:true}
    ]},
    { titulo:"Diagrama de sectores", cuerpo:[
      {p:"Transporte de 40 alumnos. El círculo entero, 360°, son los 40 alumnos."},
      {cols:[
        [{html:EST.desliza({cab:["Transporte","$n_i$","Ángulo"],
          filas:[["Andando","18",["$18 \\cdot 9° = 162°$",2]],["Autobús","10",["$10 \\cdot 9° = 90°$",3]],["Coche","8",["$8 \\cdot 9° = 72°$",3]],["Bici","4",["$4 \\cdot 9° = 36°$",3]]],
          total:["Total","40",["360°",4]],
          pasos:["Primero, cuántos grados le tocan a cada alumno.",
                 "$360° : 40 = 9°$ cada alumno.",
                 "Andando van 18 alumnos: $18 \\cdot 9° = 162°$.",
                 "Igual con el resto: $n_i$ por 9°.",
                 "Compruebo: $162 + 90 + 72 + 36 = 360$ ✓"]})}],
        [{html:EST.sectores(["Andando","Autobús","Coche","Bici"],[18,10,8,4])}]
      ], cols2:true},
      {formula:"\\text{ángulo} = n_i \\cdot \\dfrac{360°}{N}"}
    ]},
    { titulo:"Pictogramas", cuerpo:[
      {cols:[
        [{def:["Cada dibujo vale una cantidad. Medio dibujo, la mitad."], etq:"Pictograma"},
         {p:"Árboles plantados en un año en cada distrito de una ciudad. Cada árbol dibujado son 50 árboles."},
         {p:"Se ve de un vistazo que el Norte es el que más ha plantado (450) y el Este el que menos (150)."}],
        [{html:EST.picto(["Norte","Sur","Este","Oeste"],[450,300,150,250],50,{leyenda:"cada árbol = 50 árboles"})}]
      ], cols2:true}
    ]},
    { titulo:"Histograma", cuerpo:[
      {cols:[
        [{def:["Para datos agrupados en <b>intervalos</b> (minutos, kilos, metros). Las barras van <b>pegadas</b> porque los intervalos están seguidos."], etq:"Histograma"},
         {p:"[10, 20) son los que tardan desde 10 minutos hasta menos de 20."},
         {p:"9 alumnos tardan entre 10 y 20 minutos: es el intervalo con más alumnos."}],
        [{html:EST.histo(["0","10","20","30","40"],[6,9,4,1],{titulo:"minutos hasta el instituto"})}]
      ], cols2:true}
    ]},
    { titulo:"¿Qué gráfico elijo?", cuerpo:[ {html:elige} ]},
    { titulo:"Gráficos que engañan", cuerpo:[
      {cols:[
        [{html:engana(45)}, {p:"Eje desde 45: parece que el reciclaje se ha triplicado."}],
        [{html:engana(0)}, {p:"Eje desde 0: ha subido del 48 % al 52 %."}]
      ]},
      {aviso:["Mira siempre dónde empieza el eje vertical antes de sacar conclusiones."], etq:"Cuidado"}
    ]},
    { titulo:"Leer datos reales", cuerpo:[
      {p:"Partículas contaminantes PM10 en 2025, en dos estaciones de la Comunidad de Madrid."},
      {cols:[
        [{html:EST.barras(["Getafe","Puerto de Cotos"],[22,7],{eje:"µg/m³", titulo:"PM10 en 2025"})}],
        [{ej:{enun:"¿Cuántas veces más partículas hay en Getafe?", pasos:["$\\dfrac{22}{7} \\approx 3,14$"], res:"Unas 3 veces más.", lineal:true}},
         {p:"Getafe está junto a carreteras y fábricas; el Puerto de Cotos, en la sierra."}]
      ]}
    ]},
    { titulo:"El % baja, pero el número sube", cuerpo:[
      {p:"Viviendas de España que no son de residencia habitual:"},
      {html:EST.tabla(["Año","Millones","% del total"],[["2001","6,84","32,6 %"],["2025","7,52","27,8 %"]])},
      {cols:[
        [{html:`<p style="text-align:center"><span class="boc">El número <b>sube</b>: de 6,84 a 7,52 millones</span></p>`}],
        [{html:`<p style="text-align:center"><span class="boc">El % <b>baja</b>: el resto de viviendas ha crecido más</span></p>`}]
      ]}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Barras pegadas en un diagrama de barras</b>: se pegan solo en el histograma."], etq:"Error 1"},
      {aviso:["<b>Sectores que no suman 360°</b>: comprueba siempre la suma."], etq:"Error 2"},
      {aviso:["<b>Olvidar los títulos de los ejes</b>: un gráfico sin nombre no se entiende."], etq:"Error 3"}
    ]},
    { titulo:"Resumen", cuerpo:[
      {resumen:[{lista:["Barras (separadas): cualitativas y discretas. El polígono une las puntas.",
        "Sectores: ángulo $= n_i \\cdot (360° : N)$. Suman 360°.",
        "Pictograma: cada dibujo vale una cantidad.",
        "Histograma: intervalos, barras pegadas.",
        "Mira dónde empieza el eje."]}]},
      {estudio:[
        {comp:{q:"20 alumnos en total. ¿Cuántos grados le tocan a cada alumno en el diagrama de sectores?", sol:18, unidad:"°", explic:"$360° : 20 = 18°$", pista:"360° entre $N$."}},
        {comp:{q:"10 de 40 alumnos vienen en coche. ¿Cuántos grados tiene su sector?", sol:90, unidad:"°", explic:"$360° : 40 = 9°$ y $10 \\cdot 9° = 90°$", pista:"Grados de cada alumno por 10."}},
        {comp:{q:"En un histograma las barras van separadas.", opciones:["Verdadero","Falso"], ok:1, explic:"Van pegadas.", pista:"¿Hay hueco entre [10, 20) y [20, 30)?"}},
        {comp:{q:"Cada dibujo vale 50. Hay 3 dibujos y medio. ¿Cuánto es?", sol:175, explic:"$3 \\cdot 50 + 25 = 175$", pista:"Medio dibujo es la mitad de 50."}}
      ]}
    ]}
  ]
});
})();
