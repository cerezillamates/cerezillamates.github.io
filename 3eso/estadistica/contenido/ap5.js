/* 3.º ESO · Estadística · Apartado 5: Datos agrupados en intervalos
   Intervalos [a, b), marca de clase, tabla con Nᵢ, media con las marcas, intervalo modal y mediano, hacer los intervalos.
   Contexto ODS 11. Rehecho el 1-dic-2026. */
(function(){
const F = EST.F;
// tabla agrupada: e = extremos, ns = frecuencias
function tg(e, ns, o={}){ let acc = 0, S = 0; const N = ns.reduce((a,b)=>a+b,0);
  return EST.tabla(["Intervalo","$x_i$","$n_i$","$N_i$"].concat(o.media===false?[]:["$x_i \\cdot n_i$"]), ns.map((n,i)=>{ const m = (e[i]+e[i+1])/2; acc += n; S += m*n;
    return [`[${F(e[i])}, ${F(e[i+1])})`, F(m), n, acc].concat(o.media===false?[]:[F(m*n)]); }), ["Total","",N,""].concat(o.media===false?[]:[F(S)])); }

// polígono de frecuencias acumuladas con los dos triángulos semejantes del intervalo donde cae «obj»
function ojiva(e, Ni, obj, etq){
  const W = 330, H = 236, x0 = 44, y0 = 195, sx = (W-60)/(e[e.length-1]-e[0]), sy = 175/Ni[Ni.length-1];
  const X = v => x0 + (v-e[0])*sx, Y = v => y0 - v*sy;
  const pts = [[e[0],0]].concat(Ni.map((n,i)=>[e[i+1],n]));
  const k = Ni.findIndex(n=>n>=obj), a = e[k], b = e[k+1], N0 = k ? Ni[k-1] : 0, N1 = Ni[k], x = a + (obj-N0)/(N1-N0)*(b-a);
  let s = `<line x1="${x0}" y1="${y0}" x2="${W-10}" y2="${y0}" stroke="#1b2130" stroke-width="1.5"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="10" stroke="#1b2130" stroke-width="1.5"/>`;
  e.forEach(v=>{ s += `<text x="${X(v)}" y="${y0+15}" font-size="14" text-anchor="middle" fill="#525b6c">${F(v)}</text>`; });
  Ni.forEach(n=>{ s += `<text x="${x0-5}" y="${Y(n)+4}" font-size="13" text-anchor="end" fill="#525b6c">${n}</text><line x1="${x0}" x2="${W-10}" y1="${Y(n)}" y2="${Y(n)}" stroke="#e5e7eb"/>`; });
  s += `<polygon points="${X(a)},${Y(N0)} ${X(b)},${Y(N0)} ${X(b)},${Y(N1)}" fill="#1c3dc2" opacity=".15" stroke="#1c3dc2" stroke-width="1.5"/>`;
  s += `<polygon points="${X(a)},${Y(N0)} ${X(x)},${Y(N0)} ${X(x)},${Y(obj)}" fill="#d2232a" opacity=".3" stroke="#d2232a" stroke-width="2"/>`;
  s += `<polyline points="${pts.map(([u,v])=>X(u)+","+Y(v)).join(" ")}" fill="none" stroke="#1b2130" stroke-width="2.5"/>` + pts.map(([u,v])=>`<circle cx="${X(u)}" cy="${Y(v)}" r="3.5" fill="#1b2130"/>`).join("");
  s += `<line x1="${x0}" y1="${Y(obj)}" x2="${X(x)}" y2="${Y(obj)}" stroke="#d2232a" stroke-dasharray="5 4" stroke-width="1.5"/><line x1="${X(x)}" y1="${Y(obj)}" x2="${X(x)}" y2="${y0}" stroke="#d2232a" stroke-dasharray="5 4" stroke-width="1.5"/>`;
  s += `<text x="${x0-5}" y="${Y(obj)+4}" font-size="14" font-weight="700" text-anchor="end" fill="#d2232a">${F(obj)}</text><text x="${X(x)}" y="${y0+34}" font-size="15" font-weight="800" text-anchor="middle" fill="#d2232a">${etq} ≈ ${F(x)}</text>`;
  return `<svg viewBox="0 0 ${W} ${H+12}" style="width:100%;max-width:22em;display:block;margin:.2em auto" role="img" aria-label="Polígono de frecuencias acumuladas">${s}</svg>`;
}

TEMA.registrar({
  num: 5,
  titulo: "Datos agrupados en intervalos",
  videos: [
    {t:"Tabla de frecuencias con datos agrupados", url:"https://www.youtube.com/watch?v=Xf79KM86qoQ"}
  ],

  clase: [
    { nivel:"Aplicación", min:6,
      enun:"Minutos de espera en la parada de 25 personas. Calcula la media, el intervalo modal y el intervalo mediano."+EST.datos([["Minutos $I_i$","[0, 5)","[5, 10)","[10, 15)","[15, 20)","[20, 25)"],["$n_i$",6,10,5,3,1]]),
      pasos:[EST.tablaFrec({intervalos:[[0,5],[5,10],[10,15],[15,20],[20,25]], ns:[6,10,5,3,1], cols:["n","N","m","xn"], xi:"Minutos $I_i$", X:"minutos de espera en la parada", nombre:"personas",
        menos:["esperan menos de 5 min","esperan menos de 10 min","menos de 15","menos de 20","en total"],
        fin:["Media: $\\bar{x} = \\frac{227,5}{25} = 9,1$ min",
             "Modal: la $n_i$ más grande (10) → [5, 10)",
             "Mediano: $\\frac{N}{2} = 12,5$. La $N_i$ va 6, 16…: el 16 es el primero que llega a 12,5 → [5, 10)"]})],
      res:"Media 9,1 min; intervalo modal y mediano [5, 10)." },
    { nivel:"Aplicación", min:6,
      enun:"Kilos de basura que tiran 30 familias a la semana:"+EST.histo(["0","4","8","12","16"],[3,9,12,6],{titulo:"kg a la semana"})+"Haz la tabla y calcula la media, el intervalo modal y el mediano.",
      pasos:[EST.tablaFrec({intervalos:[[0,4],[4,8],[8,12],[12,16]], ns:[3,9,12,6], cols:["n","N","m","xn"], xi:"kg $I_i$", X:"kilos de basura a la semana",
        escribe:"$X$ = kilos de basura a la semana. Leo la altura de cada barra: es la $n_i$ de su intervalo.", nombre:"familias",
        menos:["tiran menos de 4 kg","tiran menos de 8 kg","menos de 12 kg","en total"],
        fin:["Media: $\\bar{x} = \\frac{264}{30} = 8,8$ kg", "Modal: [8, 12). Mediano: $\\frac{30}{2} = 15$; la $N_i$ va 3, 12, 24… → [8, 12)"]})],
      res:"Media 8,8 kg; modal y mediano [8, 12)." },
    { nivel:"Práctica", min:8,
      enun:"Decibelios medidos en 24 calles: 52, 55, 57, 58, 60, 61, 61, 63, 64, 65, 65, 66, 67, 68, 68, 69, 70, 71, 72, 73, 75, 76, 78, 82. Agrúpalos de 5 en 5 desde 50 y haz la tabla. ¿Qué porcentaje de calles tiene 70 dB o más?",
      pasos:[EST.tablaFrec({datos:[52,55,57,58,60,61,61,63,64,65,65,66,67,68,68,69,70,71,72,73,75,76,78,82], intervalos:[[50,55],[55,60],[60,65],[65,70],[70,75],[75,80],[80,85]], cols:["n","N","F%"], xi:"dB $I_i$", X:"ruido de cada calle (dB)", nombre:"calles",
        menos:["con menos de 55 dB","con menos de 60 dB","con menos de 65 dB","con menos de 70 dB","con menos de 75 dB","con menos de 80 dB","en total"],
        fin:["Ojo con los extremos: el 55 va en [55, 60) y el 70, en [70, 75).", "70 dB o más es lo que queda después de [65, 70): $100 - 66,67 = 33,33$ %"]})],
      res:"Una de cada tres calles (33,33 %) tiene 70 dB o más." },
    { nivel:"Práctica", min:7,
      enun:"Kilómetros de 60 viajes en bici. Solo tenemos el % acumulado. Calcula las $n_i$, la media y el intervalo mediano."+EST.datos([["km $I_i$","[0, 10)","[10, 20)","[20, 30)","[30, 40)"],["$F_i$ (%)","15 %","45 %","80 %","100 %"]]),
      pasos:[EST.desliza({cab:["km $I_i$","$F_i$ (%)","%","$n_i$","$x_i$","$x_i \\cdot n_i$"],
        filas:[[["$[0, 10)$",1],["15 %",1],["15 %",2],["$0,15 \\cdot 60 = 9$",4],["5",5],["45",6]],
               [["$[10, 20)$",1],["45 %",1],["$45 - 15 = 30$ %",3],["18",4],["15",5],["270",6]],
               [["$[20, 30)$",1],["80 %",1,"",[8]],["$80 - 45 = 35$ %",3],["21",4],["25",5],["525",6]],
               [["$[30, 40)$",1],["100 %",1],["$100 - 80 = 20$ %",3],["12",4],["35",5],["420",6]]],
        total:[["Total",1],"",["100 %",3],["60",4],"",["1260",6]],
        zz:[[2,[[0,1,"d"],[0,2,"i"]]],[3,[[0,1,"d"],[1,1,"d"],[1,2,"i"]]],[3,[[1,1,"d"],[2,1,"d"],[2,2,"i"]]],[3,[[2,1,"d"],[3,1,"d"],[3,2,"i"]]]],
        pasos:["Primero escribo los datos en una tabla.",
               "$X$ = kilómetros de cada viaje. Son 60 viajes.",
               "El % de cada intervalo es lo que sube el % acumulado. El primero es igual: 15 %.",
               "Los demás: $45 - 15 = 30$, $80 - 45 = 35$, $100 - 80 = 20$.",
               "Cada $n_i$ es su % de 60: $0,15 \\cdot 60 = 9$; 18; 21; 12. Suman 60 ✓",
               "Marcas de clase: 5, 15, 25 y 35.",
               "Cada marca por su $n_i$. Suman 1260.",
               "Media: $\\bar{x} = \\frac{1260}{60} = 21$ km",
               "Intervalo mediano: el primero que llega al 50 % es el 80 %: [20, 30)."]})],
      res:"$n_i$: 9, 18, 21 y 12. Media 21 km. Intervalo mediano [20, 30)." },
    { nivel:"Práctica", min:4,
      enun:"De una tabla de los minutos de viaje en metro solo sabemos las marcas de clase, y que todos los intervalos tienen la misma amplitud. ¿Cuáles son los intervalos?"+EST.datos([["Marca $x_i$",15,25,35,45]]),
      pasos:[EST.desliza({cab:["Marca $x_i$","Intervalo $I_i$"],
        filas:[[["15",1],["$[10, 20)$",3]],[["25",1],["$[20, 30)$",4]],[["35",1],["$[30, 40)$",4]],[["45",1],["$[40, 50)$",4]]],
        pasos:["Primero escribo los datos en una tabla.",
               "$X$ = minutos de viaje en metro. La marca es el centro de cada intervalo.",
               "Entre dos marcas hay 10: la amplitud es 10. Cada intervalo va 5 a cada lado de su marca.",
               "15 → de $15 - 5 = 10$ a $15 + 5 = 20$: [10, 20)",
               "Igual en el resto."]})],
      res:"[10, 20), [20, 30), [30, 40) y [40, 50)." },
    { nivel:"Problema", min:7,
      enun:"m² de zona verde por habitante en 16 barrios: 2, 3, 5, 6, 8, 9, 9, 11, 12, 14, 15, 17, 18, 21, 23, 24. Agrupa de 5 en 5 desde 0 y calcula la media. Compárala con la media de los datos sueltos. ¿Por qué no coinciden?",
      pasos:[EST.tablaFrec({datos:[2,3,5,6,8,9,9,11,12,14,15,17,18,21,23,24], intervalos:[[0,5],[5,10],[10,15],[15,20],[20,25]], cols:["n","m","xn"], xi:"m² $I_i$", X:"m² de zona verde por habitante", nombre:"barrios",
        fin:["Media agrupada: $\\frac{200}{16} = 12,5$ m²", "Media de los datos sueltos: $\\frac{197}{16} \\approx 12,31$ m²",
             "Al agrupar hago como si todos los datos de un intervalo valieran su marca: es una aproximación."]})],
      res:"12,5 m² con intervalos y 12,31 m² con los datos: casi iguales, pero no exactas." },
    { nivel:"Reto", min:4,
      enun:"Pablo agrupa los kilos de basura en los intervalos [0, 10], [10, 20], [20, 30]. ¿Qué problema tiene? ¿Cómo se arregla?",
      pasos:["Con corchetes cerrados en los dos lados, un dato de 10 kg entra en [0, 10] y en [10, 20]: se contaría dos veces.", "Se arregla con intervalos cerrados por la izquierda y abiertos por la derecha: [0, 10), [10, 20), [20, 30)."],
      res:"Cada dato tiene que ir en un solo intervalo: [0, 10), [10, 20), [20, 30)." },
    { nivel:"Problema", min:8,
      enun:"Minutos de deporte al día de 20 chicos de un barrio con parque y 20 de otro sin parque. Compara las medias y los intervalos medianos."+EST.datos([["Minutos $I_i$","[0, 30)","[30, 60)","[60, 90)","[90, 120)"],["Con parque $n_i$",2,6,8,4],["Sin parque $n_i$",7,8,4,1]]),
      pasos:["<div class=\"cols\"><div>"+EST.tablaFrec({intervalos:[[0,30],[30,60],[60,90],[90,120]], ns:[2,6,8,4], cols:["n","N","m","xn"], xi:"Con parque", X:"minutos de deporte al día", nombre:"chicos",
        fin:["Con parque: $\\bar{x} = \\frac{1320}{20} = 66$ min. Los lugares 10.º y 11.º: la $N_i$ va 2, 8, 16 → [60, 90)"]})+"</div><div>"+EST.tablaFrec({intervalos:[[0,30],[30,60],[60,90],[90,120]], ns:[7,8,4,1], cols:["n","N","m","xn"], xi:"Sin parque", nombre:"chicos", ini:"Ahora el barrio sin parque.",
        fin:["Sin parque: $\\bar{x} = \\frac{870}{20} = 43,5$ min. La $N_i$ va 7, 15 → [30, 60)"]})+"</div></div>"],
      res:"Con parque hacen de media 66 min frente a 43,5, y el intervalo mediano es más alto: [60, 90) frente a [30, 60)." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Agrupar en intervalos", cuerpo:[
      {p:"Si hay muchos valores distintos (minutos, metros, kilos), una tabla con un valor por fila sería enorme. Los agrupamos en intervalos de la misma amplitud."},
      {def:["El intervalo $[a, b)$ tiene los datos desde $a$ hasta $b$, sin llegar a $b$: <b>$a$ entra y $b$ no</b>.", "La <b>marca de clase</b> $x_i$ es el centro del intervalo: representa a todos sus datos."], etq:"Definición"},
      {formula:"x_i = \\dfrac{a + b}{2}"},
      {p:"Ejemplo: en [10, 15) entran el 10 y el 14,9, pero no el 15. Su marca de clase es $\\dfrac{10 + 15}{2} = 12,5$."}
    ]},
    { titulo:"La tabla y la media", cuerpo:[
      {p:"m² de zona verde por habitante en 30 barrios. Cada intervalo cuenta como su <b>marca de clase</b>, el punto medio."},
      {html:EST.desliza({cab:["m²","$n_i$","$x_i$","$x_i \\cdot n_i$"],
        filas:[["[0, 5)",["3",0,"",[3]],["$\\frac{0 + 5}{2} = 2,5$",1],["$2,5 \\cdot 3 = 7,5$",3]],
               ["[5, 10)","8",["7,5",2],["60",4]],
               ["[10, 15)","11",["12,5",2],["137,5",4]],
               ["[15, 20)","6",["17,5",2],["105",4]],
               ["[20, 25)","2",["22,5",2],["45",4]]],
        total:["Total","$N = 30$","",["355",5]],
        pasos:["Con intervalos no sé cada dato: tomo el punto medio.",
               "Marca de clase del primero: $\\frac{0 + 5}{2} = 2,5$.",
               "Las demás van de 5 en 5: 7,5; 12,5; 17,5 y 22,5.",
               "Ahora, como con una tabla normal: $2,5 \\cdot 3 = 7,5$.",
               "Igual en el resto.",
               "Sumo: 355.",
               "<b>Media</b>: $\\bar{x} = \\frac{355}{30} \\approx 11,83$ m² por habitante."]})},
      {formula:"\\bar{x} = \\dfrac{\\sum x_i \\cdot n_i}{N}"}
    ]},
    { titulo:"Intervalo modal e intervalo mediano", cuerpo:[
      {def:["<b>Intervalo modal</b>: el de la $n_i$ más grande (la barra más alta).", "<b>Intervalo mediano</b>: el que tiene el dato del centro. Calculo $\\dfrac{N}{2}$ y busco la primera $N_i$ que llega a ese número; o el primer intervalo cuyo % acumulado llega al 50 %."], etq:"Definición"},
      {cols:[
        [{ej:{enun:"Zona verde de 30 barrios (la tabla anterior).", pasos:["Modal: la $n_i$ más grande es 11 → [10, 15).", "Mediano: $\\dfrac{30}{2} = 15$. La $N_i$ va 3, 11, 22…: 11 no llega a 15 y 22 sí → [10, 15)."], res:"Modal y mediano: [10, 15).", lineal:true}}],
        [{html:EST.histo(["0","5","10","15","20","25"],[3,8,11,6,2],{titulo:"m² de zona verde por habitante"})}]
      ]},
      {aviso:["El intervalo mediano no es el del centro de la tabla: se busca con la $N_i$."], etq:"Error típico"}
    ]},
    { titulo:"Comparar dos grupos con intervalos", cuerpo:[
      {ej:{enun:"Zona verde por habitante en 60 barrios de una ciudad (ejemplo del manual): 30 del centro y 30 de la periferia.",
        pasos:[EST.tabla(["m²","$x_i$","Centro","Periferia"],[["[0, 5)","2,5",14,4],["[5, 10)","7,5",10,8],["[10, 15)","12,5",5,11],["[15, 20)","17,5",1,7]],["Total","",30,30]),
               "Centro: $\\bar{x} = \\dfrac{2,5 \\cdot 14 + 7,5 \\cdot 10 + 12,5 \\cdot 5 + 17,5 \\cdot 1}{30} = \\dfrac{190}{30} \\approx 6,33$ m²",
               "Periferia: $\\bar{x} = \\dfrac{2,5 \\cdot 4 + 7,5 \\cdot 8 + 12,5 \\cdot 11 + 17,5 \\cdot 7}{30} = \\dfrac{330}{30} = 11$ m²",
               "Intervalo modal: centro [0, 5); periferia [10, 15)."],
        res:"En el centro hay casi la mitad de zona verde por habitante: hacen falta parques en el centro (meta 11.7).", lineal:true}}
    ]},
    { titulo:"Ampliación: la mediana exacta", cuerpo:[
      {p:"El intervalo mediano dice dónde está la mediana, pero no el valor exacto. Para calcularlo, dibujo el <b>polígono de frecuencias acumuladas</b>: une los puntos (extremo derecho de cada intervalo, $N_i$)."},
      {cols:[
        [{html:ojiva([0,5,10,15,20,25],[3,11,22,28,30],15,"Me")}],
        [{ej:{enun:"Zona verde de 30 barrios: $N_i$ = 3, 11, 22, 28, 30. Busco el valor que deja 15 barrios por debajo.",
          pasos:["15 está entre $N_i = 11$ (en 10 m²) y $N_i = 22$ (en 15 m²): en [10, 15).",
                 "Triángulo grande: base 5 (de 10 a 15) y altura $22 - 11 = 11$. Triángulo pequeño: base $x$ y altura $15 - 11 = 4$.",
                 "Son semejantes: $\\dfrac{x}{5} = \\dfrac{4}{11} \\Rightarrow x = \\dfrac{20}{11} \\approx 1,82$",
                 "$Me \\approx 10 + 1,82 = 11,82$ m²"],
          res:"$Me \\approx 11,82$ m²", lineal:true}}]
      ]}
    ]},
    { titulo:"Ampliación: cuartiles exactos", cuerpo:[
      {def:["Igual que la mediana, buscando $\\dfrac{N}{4}$ para $Q_1$ y $\\dfrac{3N}{4}$ para $Q_3$. Con letras, si el intervalo es $[L, L + a)$:"], etq:"Método"},
      {formula:"\\text{valor} = L + \\dfrac{\\text{lo que busco} - N_{i-1}}{n_i} \\cdot a"},
      {cols:[
        [{html:ojiva([0,5,10,15,20,25],[3,11,22,28,30],7.5,"Q₁")}],
        [{ej:{enun:"Zona verde de 30 barrios. $Q_1$: busco $\\dfrac{30}{4} = 7,5$. $Q_3$: busco $\\dfrac{3 \\cdot 30}{4} = 22,5$.",
          pasos:["$Q_1$: 7,5 está en [5, 10), entre $N_i$ 3 y 11 → $Q_1 = 5 + \\dfrac{7,5 - 3}{8} \\cdot 5 \\approx 7,81$ m²",
                 "$Q_3$: 22,5 está en [15, 20), entre $N_i$ 22 y 28 → $Q_3 = 15 + \\dfrac{22,5 - 22}{6} \\cdot 5 \\approx 15,42$ m²"],
          res:"$Q_1 \\approx 7,81$ y $Q_3 \\approx 15,42$ m²", lineal:true}}]
      ]}
    ]},
    { titulo:"Hacer los intervalos", cuerpo:[
      {def:[`<ol class="lista"><li>Miro el dato menor y el mayor.</li><li>Elijo una amplitud cómoda (5, 10…) y empiezo en un número redondo por debajo del menor.</li><li>Cuento los datos de cada intervalo. El extremo derecho va en el intervalo siguiente.</li></ol>`], etq:"Método"},
      {ej:{enun:"Kilos de basura de 20 familias en una semana: 3, 4, 5, 6, 6, 7, 8, 8, 9, 10, 10, 11, 12, 12, 13, 14, 15, 16, 18, 19.",
        pasos:["Del 3 al 19: intervalos de 5 desde 0.", "[0, 5) 2 · [5, 10) 7 · [10, 15) 7 · [15, 20) 4. El 10 va en [10, 15) y el 15, en [15, 20).",
               "Media con las marcas: $\\dfrac{2,5 \\cdot 2 + 7,5 \\cdot 7 + 12,5 \\cdot 7 + 17,5 \\cdot 4}{20} = \\dfrac{215}{20} = 10,75$ kg"],
        res:"Con los datos sueltos la media es 10,3 kg: al agrupar perdemos un poco de precisión.", lineal:true}}
    ]},
    { titulo:"Resumen", soloEstudio:true, cuerpo:[
      {resumen:[{lista:["$[a, b)$: entra $a$, no entra $b$. Marca de clase: $x_i = \\dfrac{a + b}{2}$.",
        "Media: $\\dfrac{\\sum x_i \\cdot n_i}{N}$ con las marcas. Es una aproximación.",
        "Modal: la $n_i$ más grande. Mediano: la primera $N_i$ que llega a $\\dfrac{N}{2}$.",
        "Se dibuja con un histograma."]}]},
      {estudio:[
        {comp:{q:"Intervalo [20, 30). Marca de clase =", sol:25, explic:"$\\dfrac{20 + 30}{2} = 25$", pista:"El centro."}},
        {comp:{q:"Marcas 5 y 15, con frecuencias 2 y 2. Media =", sol:10, explic:"$\\dfrac{10 + 30}{4} = 10$", pista:"$\\sum x_i \\cdot n_i$ entre $N$."}},
        {comp:{q:"$N = 40$ y las $N_i$ son 8, 18, 30, 40. ¿Qué intervalo es el mediano?", opciones:["el 2.º","el 3.º"], ok:1, explic:"$\\dfrac{40}{2} = 20$: 18 no llega y 30 sí → el 3.º.", pista:"Busca la primera $N_i$ que llega a 20."}}
      ]}
    ]}
  ]
});
})();
