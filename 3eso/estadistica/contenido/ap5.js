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

// datos del ejemplo de todo el apartado
const KG = [3,4,5,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,18,19], INT = [[0,5],[5,10],[10,15],[15,20]], NS = [2,6,8,4];
// recta con los datos apilados, cada intervalo de un color
const recta = (()=>{ const col = ["#0e7490","#1c3dc2","#be123c","#b45309"], X = v => 20 + v*22, y0 = 92; let s = "", cuenta = {};
  KG.forEach(v=>{ cuenta[v] = (cuenta[v]||0) + 1; const k = INT.findIndex(([a,b])=>v>=a && v<b); s += `<circle cx="${X(v)}" cy="${y0 - 10 - (cuenta[v]-1)*13}" r="5.5" style="fill:${col[k]}"/>`; });
  s += `<line x1="${X(0)}" y1="${y0}" x2="${X(20)+8}" y2="${y0}" style="stroke:#1b2130;stroke-width:1.5"/>`;
  for(let v=0; v<=20; v++) s += `<line x1="${X(v)}" x2="${X(v)}" y1="${y0-3}" y2="${y0+3}" style="stroke:#1b2130"/>` + (v%5===0 ? `<text x="${X(v)}" y="${y0+17}" text-anchor="middle" font-size="13" font-weight="700" style="fill:#1b2130">${v}</text>` : "");
  INT.forEach(([a,b],k)=>{ const y = y0 + 32; s += `<line x1="${X(a)+5}" x2="${X(b)-5}" y1="${y}" y2="${y}" style="stroke:${col[k]};stroke-width:4"/><circle cx="${X(a)}" cy="${y}" r="5" style="fill:${col[k]}"/><circle cx="${X(b)}" cy="${y}" r="4.5" style="fill:#fff;stroke:${col[k]};stroke-width:2"/><text x="${(X(a)+X(b))/2}" y="${y+18}" text-anchor="middle" font-size="13" font-weight="800" style="fill:${col[k]}">[${a}, ${b})</text>`; });
  return `<svg viewBox="0 0 480 150" style="width:100%;max-width:24em;display:block;margin:.1em auto;font-family:var(--f-b)" role="img" aria-label="Datos en la recta agrupados en intervalos">${s}</svg>`; })();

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
        menos:["esperan menos de 5 min","esperan menos de 10 min","esperan menos de 15 min","esperan menos de 20 min","en total"],
        fin:["Media: $\\bar{x} = \\frac{227,5}{25} = 9,1$ min",
             "Modal: la $n_i$ más grande (10) → [5, 10)",
             "Mediano: $\\frac{N}{2} = 12,5$. La $N_i$ va 6, 16…: el 16 es el primero que llega a 12,5 → [5, 10)"]})],
      res:"Media 9,1 min; intervalo modal y mediano [5, 10)." },
    { nivel:"Aplicación", min:6,
      enun:"Kilos de basura que tiran 30 familias a la semana:"+EST.histo(["0","4","8","12","16"],[3,9,12,6],{titulo:"kg a la semana"})+" Haz la tabla y calcula la media, el intervalo modal y el mediano.",
      pasos:[EST.tablaFrec({intervalos:[[0,4],[4,8],[8,12],[12,16]], ns:[3,9,12,6], cols:["n","N","m","xn"], xi:"kg $I_i$", X:"kilos de basura a la semana",
        escribe:"$X$ = kilos de basura a la semana. Leo la altura de cada barra: es la $n_i$ de su intervalo.", nombre:"familias",
        menos:["tiran menos de 4 kg","tiran menos de 8 kg","tiran menos de 12 kg","en total"],
        fin:["Media: $\\bar{x} = \\frac{264}{30} = 8,8$ kg", "Modal: [8, 12). Mediano: $\\frac{30}{2} = 15$; la $N_i$ va 3, 12, 24… → [8, 12)"]})],
      res:"Media 8,8 kg; modal y mediano [8, 12)." },
    { nivel:"Práctica", min:8,
      enun:"Decibelios medidos en 24 calles: 52, 55, 57, 58, 60, 61, 61, 63, 64, 65, 65, 66, 67, 68, 68, 69, 70, 71, 72, 73, 75, 76, 78, 82. Agrúpalos de 5 en 5 desde 50 y haz la tabla. ¿Qué porcentaje de calles tiene 70 dB o más?",
      pasos:[EST.tablaFrec({datos:[52,55,57,58,60,61,61,63,64,65,65,66,67,68,68,69,70,71,72,73,75,76,78,82], intervalos:[[50,55],[55,60],[60,65],[65,70],[70,75],[75,80],[80,85]], cols:["n","N","F%"], xi:"dB $I_i$", X:"ruido de cada calle (dB)", nombre:"calles",
        menos:["tienen menos de 55 dB","tienen menos de 60 dB","tienen menos de 65 dB","tienen menos de 70 dB","tienen menos de 75 dB","tienen menos de 80 dB","en total"],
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
      pasos:[EST.desliza({cab:["Minutos","$x_i$","Con parque $n_i$","$x_i \\cdot n_i$","Sin parque $n_i$","$x_i \\cdot n_i$"],
        filas:[[["$[0, 30)$",1],["15",2],["2",1],["30",3],["7",1],["105",5]],
               [["$[30, 60)$",1],["45",2],["6",1],["270",3],["8",1,"",[7]],["360",5]],
               [["$[60, 90)$",1],["75",2],["8",1,"",[7]],["600",3],["4",1],["300",5]],
               [["$[90, 120)$",1],["105",2],["4",1],["420",3],["1",1],["105",5]]],
        total:[["Total",1],"",["20",1],["1320",4],["20",1],["870",6]],
        pasos:["Primero escribo los datos en una tabla.",
               "$X$ = minutos de deporte al día. Dos grupos de 20 chicos.",
               "Marcas de clase: 15, 45, 75 y 105.",
               "Con parque: cada marca por su $n_i$.",
               "Suman 1320. Media con parque: $\\frac{1320}{20} = 66$ min",
               "Sin parque: cada marca por su $n_i$.",
               "Suman 870. Media sin parque: $\\frac{870}{20} = 43,5$ min",
               "Intervalo mediano (lugares 10.º y 11.º). Con parque: $2 + 6 = 8$ no llega y $8 + 8 = 16$ sí → [60, 90). Sin parque: $7 + 8 = 15$ ya llega → [30, 60)."]})],
      res:"Con parque hacen de media 66 min frente a 43,5, y el intervalo mediano es más alto: [60, 90) frente a [30, 60)." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Agrupar en intervalos", cuerpo:[
      {p:"Kilos de basura que tiran 20 familias en una semana. Salen 16 valores distintos: una fila para cada uno sería una tabla enorme. Los agrupo de 5 en 5."},
      {html:recta},
      {html:EST.tablaFrec({datos:KG, intervalos:INT, cols:["n"], xi:"kg $I_i$", nombre:"familias",
        ini:"$X$ = kilos de basura a la semana. El menor es 3 y el mayor 19: hago intervalos de 5 desde 0."})},
      {def:["$[a, b)$: los datos desde $a$ hasta $b$, sin llegar a $b$. <b>$a$ entra y $b$ no</b>: el 10 va en $[10, 15)$."], etq:"Definición"}
    ]},
    { titulo:"La media con intervalos", cuerpo:[
      {p:"Con intervalos no sé cada dato. Cada intervalo cuenta como su centro, la <b>marca de clase</b> $x_i$."},
      {html:EST.tablaFrec({intervalos:INT, ns:NS, cols:["n","m","xn"], xi:"kg $I_i$", X:"kilos de basura a la semana", nombre:"familias",
        fin:["Media: $\\bar{x} = \\frac{220}{20} = 11$ kg", "Con los datos sueltos sale $\\frac{214}{20} = 10,7$ kg: al agrupar se pierde un poco."]})},
      {formula:"x_i = \\dfrac{a + b}{2} \\qquad \\bar{x} = \\dfrac{\\sum x_i \\cdot n_i}{N}"}
    ]},
    { titulo:"Intervalo modal e intervalo mediano", cuerpo:[
      {p:"Las mismas 20 familias. La moda y la mediana ya no son un número: son un intervalo."},
      {html:EST.tablaFrec({intervalos:INT, ns:NS, cols:["n","N","%","F%"], xi:"kg $I_i$", X:"kilos de basura a la semana", nombre:"familias",
        menos:["tiran menos de 5 kg","tiran menos de 10 kg","tiran menos de 15 kg","en total"],
        lado:EST.histo(["0","5","10","15","20"],NS,{titulo:"kg a la semana"}),
        fin:["<b>Intervalo modal</b>: el de la $n_i$ más grande, la barra más alta: [10, 15).",
             "<b>Intervalo mediano</b>: el primero que llega al 50 %. El 40 % no llega; el 80 % sí: [10, 15)."]})},
      {aviso:["El intervalo mediano no es el del centro de la tabla: se busca con la $N_i$ o el % acumulado."], etq:"Error típico"}
    ]},
    { titulo:"Ampliación (para casa): la mediana exacta", cuerpo:[
      {cols:[
        [{html:ojiva([0,5,10,15,20],[2,8,16,20],10,"Me")}],
        [{ej:{etq:"Las mismas 20 familias", enun:"¿Qué valor deja 10 familias por debajo?",
          pasos:["Dibujo la $N_i$ en el extremo derecho de cada intervalo y uno los puntos.",
                 "10 está entre $N_i = 8$ (en 10 kg) y $N_i = 16$ (en 15 kg).",
                 "Triángulos semejantes: $\\frac{x}{5} = \\frac{10 - 8}{16 - 8} = \\frac{2}{8}$, así que $x = 1,25$",
                 "$Me \\approx 10 + 1,25 = 11,25$ kg"],
          res:"$Me \\approx 11,25$ kg"}}]
      ]}
    ]},
    { titulo:"Resumen", soloEstudio:true, cuerpo:[
      {resumen:[{lista:["$[a, b)$: entra $a$, no entra $b$. Marca de clase: $x_i = \\dfrac{a + b}{2}$.",
        "Media: $\\dfrac{\\sum x_i \\cdot n_i}{N}$ con las marcas. Es una aproximación.",
        "Modal: la $n_i$ más grande. Mediano: el primero que llega al 50 %."]}]},
      {estudio:[
        {comp:{q:"Intervalo [20, 30). Marca de clase =", sol:25, explic:"$\\dfrac{20 + 30}{2} = 25$", pista:"El centro."}},
        {comp:{q:"Marcas 5 y 15, con frecuencias 2 y 2. Media =", sol:10, explic:"$\\dfrac{10 + 30}{4} = 10$", pista:"$\\sum x_i \\cdot n_i$ entre $N$."}},
        {comp:{q:"$N = 40$ y las $N_i$ son 8, 18, 30, 40. ¿Qué intervalo es el mediano?", opciones:["el 2.º","el 3.º"], ok:1, explic:"$\\dfrac{40}{2} = 20$: 18 no llega y 30 sí → el 3.º.", pista:"Busca la primera $N_i$ que llega a 20."}}
      ]}
    ]}
  ]
});
})();
