/* 3.º ESO · Estadística · Apartado 7: Medidas de dispersión
   Rango, varianza σ² = Σxᵢ²·nᵢ/N − x̄², desviación típica σ = √σ² y coeficiente de variación CV = σ/x̄
   (< 30 %: dispersión pequeña). σ de la población: σx en la calculadora, DESVESTP en Excel. */
(function(){
const F = EST.F;
function td(xs, ns, o={}){ // tabla para la varianza (o.nota: con bocadillos)
  let S = 0, S2 = 0; const N = ns.reduce((a,b)=>a+b,0);
  const filas = xs.map((x,i)=>{ S += x*ns[i]; S2 += x*x*ns[i]; return (o.int?[o.int[i]]:[]).concat([F(x), ns[i], F(x*ns[i]), F(x*x*ns[i])]); });
  const cab = (o.int?["Intervalo"]:[]).concat(["$x_i$","$n_i$","$x_i \\cdot n_i$","$x_i^2 \\cdot n_i$"]);
  const tot = (o.int?["Total"]:[]).concat([o.int?"":"Total", N, F(S), F(S2)]);
  return o.nota ? EST.tablaNota(cab, filas, tot, ["","","cada $x_i$ por su $n_i$","$x_i$ al cuadrado, por $n_i$"], ["","$N$","entre $N$: la media","entre $N$, menos $\\bar{x}^2$: la varianza"]) : EST.tabla(cab, filas, tot);
}

TEMA.registrar({
  num: 7,
  titulo: "Medidas de dispersión",
  videos: [
    {t:"Varianza y desviación típica", url:"https://www.youtube.com/watch?v=oZRaDwnpXkY"}
  ],

  clase: [
    { min:6, nivel:"Aplicación", enun:"Contenedores de vidrio que se llenan cada día en el pueblo durante 5 días: 1, 2, 2, 3, 2. Calcula la media, la varianza y la desviación típica.",
      pasos:[EST.tablaFrec({datos:[1,2,2,3,2], cols:["n","xn","x2n"], X:"contenedores de vidrio que se llenan al día", nombre:"días",
        fin:["$\\bar{x} = \\frac{10}{5} = 2$", "$\\sigma^2 = \\frac{22}{5} - 2^2 = 4,4 - 4 = 0,4$", "$\\sigma = \\sqrt{0,4} \\approx 0,63$"]})],
      res:"$\\bar{x} = 2$, $\\sigma^2 = 0,4$ y $\\sigma \\approx 0,63$." },
    { min:6, nivel:"Aplicación", enun:"Coches por vivienda en 25 viviendas. Calcula la media, el rango, la varianza, la desviación típica y el CV."+EST.datos([["Coches $x_i$",0,1,2,3],["Viviendas $n_i$",4,10,8,3]]),
      pasos:[EST.tablaFrec({valores:[0,1,2,3], ns:[4,10,8,3], cols:["n","xn","x2n"], X:"coches de cada vivienda", nombre:"viviendas",
        fin:["$\\bar{x} = \\frac{35}{25} = 1,4$ coches. Rango: $3 - 0 = 3$",
             "$\\sigma^2 = \\frac{69}{25} - 1,4^2 = 2,76 - 1,96 = 0,8$ y $\\sigma = \\sqrt{0,8} \\approx 0,89$",
             "$CV = \\frac{0,89}{1,4} \\approx 0,64$ → 64 %: dispersión grande"]})],
      res:"$\\bar{x} = 1,4$, rango 3, $\\sigma^2 = 0,8$, $\\sigma \\approx 0,89$ y CV ≈ 64 %." },
    { nivel:"Práctica", min:8,
      enun:"Temperaturas máximas (°C) en el pueblo durante 20 días de primavera. Calcula la media, la desviación típica y el CV, e interpreta el resultado."+EST.datos([["°C $I_i$","[8, 10)","[10, 12)","[12, 14)","[14, 16)","[16, 18)"],["Días $n_i$",2,5,8,4,1]]),
      pasos:[EST.tablaFrec({intervalos:[[8,10],[10,12],[12,14],[14,16],[16,18]], ns:[2,5,8,4,1], cols:["n","m","xn","x2n"], xi:"°C $I_i$", X:"temperatura máxima del día", nombre:"días",
        fin:["$\\bar{x} = \\frac{254}{20} = 12,7$ °C",
             "$\\sigma^2 = \\frac{3308}{20} - 12,7^2 = 165,4 - 161,29 = 4,11$ y $\\sigma = \\sqrt{4,11} \\approx 2,03$ °C",
             "$CV = \\frac{2,03}{12,7} \\approx 0,16$ → 16 %: <b>dispersión pequeña</b>."]})],
      res:"Media 12,7 °C, $\\sigma \\approx 2,03$ °C y CV ≈ 16 %: temperaturas bastante parecidas." },
    { nivel:"Práctica", min:5,
      enun:"Alquiler en dos barrios. Barrio A: media 800 €, $\\sigma = 120$ €. Barrio B: media 500 €, $\\sigma = 100$ €. ¿En cuál son más parecidos los precios?",
      pasos:["Las medias son muy distintas: comparo el CV, no la $\\sigma$.",
             "A: $CV = \\dfrac{120}{800} = 0,15$ → 15 %",
             "B: $CV = \\dfrac{100}{500} = 0,2$ → 20 %"],
      res:"En el barrio <b>A</b>: aunque su $\\sigma$ es mayor, su CV es menor." },
    { min:6, nivel:"Práctica", enun:"Temperaturas máximas (°C) de una semana. ¿Dónde son más regulares?"+EST.datos([["Día","L","M","X","J","V","S","D"],["Málaga",18,19,20,19,18,20,19],["Madrid",12,15,20,24,22,16,17]]),
      pasos:["Málaga: $\\bar{x} = 19$, $\\sigma \\approx 0,76$, $CV = \\dfrac{0,76}{19} = 0,04$", "Madrid: $\\bar{x} = 18$, $\\sigma \\approx 3,89$, $CV = \\dfrac{3,89}{18} \\approx 0,22$", "Menor CV → más regular."],
      res:"En <b>Málaga</b> las temperaturas son mucho más regulares." },
    { nivel:"Problema", min:6,
      enun:"Agua que gastan 4 casas en un mes (m³): 3, 5, 7, 9. <b>a)</b> Calcula la media y la desviación típica. <b>b)</b> Si cada casa gasta 5 m³ más, ¿cuáles son? <b>c)</b> Si cada casa gasta el doble, ¿cuáles son? <b>d)</b> ¿Qué ocurre?",
      pasos:["<b>a)</b> $\\bar{x} = \\dfrac{24}{4} = 6$. $\\sigma^2 = \\dfrac{9 + 25 + 49 + 81}{4} - 36 = 41 - 36 = 5$ → $\\sigma \\approx 2,24$",
             "<b>b)</b> 8, 10, 12, 14: $\\bar{x} = 11$ y $\\sigma \\approx 2,24$",
             "<b>c)</b> 6, 10, 14, 18: $\\bar{x} = 12$ y $\\sigma \\approx 4,47$",
             "<b>d)</b> Al <b>sumar</b>, la media sube lo mismo y $\\sigma$ no cambia (los datos se mueven juntos). Al <b>multiplicar</b>, la media y $\\sigma$ se multiplican por 2."],
      res:"Sumar no cambia $\\sigma$; multiplicar la multiplica." },
    { min:6, nivel:"Reto", enun:"¿Puede la desviación típica de las temperaturas de una semana ser 0? ¿Y negativa?",
      pasos:["Es 0 cuando todos los datos son <b>iguales</b> (los 7 días la misma temperatura): no se separan nada de la media.", "Nunca es negativa: es una raíz cuadrada."],
      res:"Puede ser 0 (todos los datos iguales), pero nunca negativa." },
    { nivel:"Problema", min:8,
      enun:"Minutos de retraso de un tren en 6 días: 2, 4, 4, 5, 7, 8. Calcula la media, la varianza, la desviación típica y el CV. ¿Cuántos días están entre $\\bar{x} - \\sigma$ y $\\bar{x} + \\sigma$?",
      pasos:["$\\bar{x} = \\dfrac{30}{6} = 5$ min",
             "Cuadrados: $4 + 16 + 16 + 25 + 49 + 64 = 174$. $\\sigma^2 = \\dfrac{174}{6} - 5^2 = 29 - 25 = 4$",
             "$\\sigma = \\sqrt{4} = 2$ min. $CV = \\dfrac{2}{5} = 0,4$ → 40 %",
             "De $5 - 2 = 3$ a $5 + 2 = 7$: los días con 4, 4, 5 y 7"],
      res:"$\\bar{x} = 5$, $\\sigma^2 = 4$, $\\sigma = 2$, CV 40 %. <b>4 de los 6 días</b> están a menos de una $\\sigma$ de la media." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Misma media, distinta dispersión", cuerpo:[
      {p:"Minutos de espera en dos paradas durante 6 días. Las dos tienen de media 14 minutos."},
      {cols:[
        [{html:EST.barras(["L","M","X","J","V","S"],[12,14,15,16,13,14],{eje:"min", linea:14, lineaT:"media 14", titulo:"parada A", color:"#15803d"})}],
        [{html:EST.barras(["L","M","X","J","V","S"],[6,20,10,22,8,18],{eje:"min", linea:14, lineaT:"media 14", titulo:"parada B", color:"#be123c"})}]
      ]},
      {p:"En la A siempre se espera parecido; en la B, unos días muy poco y otros mucho. Las <b>medidas de dispersión</b> dicen cuánto se separan los datos de la media."}
    ]},
    { titulo:"Rango, varianza y desviación típica", cuerpo:[
      {def:["<b>Rango</b>: dato mayor menos dato menor.", "<b>Varianza</b> $\\sigma^2$: la media de los cuadrados de lo que se separa cada dato de la media.",
            "<b>Desviación típica</b> $\\sigma$: la raíz de la varianza. Está en las mismas unidades que los datos (minutos, kg…)."], etq:"Definición"},
      {formula:"\\sigma^2 = \\dfrac{\\sum x_i^2 \\cdot n_i}{N} - \\bar{x}^2 \\qquad \\sigma = \\sqrt{\\sigma^2}"}
    ]},
    { titulo:"Calculamos la desviación típica", cuerpo:[
      {p:"Coches por familia en 20 familias."},
      {html:EST.desliza({cab:["$x_i$","$n_i$","$x_i \\cdot n_i$","$x_i^2 \\cdot n_i$"],
        filas:[["0","3",["0",2],["0",6]],
               ["1",["9",0,"",[1,5]],["$1 \\cdot 9 = 9$",1],["$1^2 \\cdot 9 = 9$",5]],
               ["2","5",["10",2],["$2^2 \\cdot 5 = 20$",6]],
               ["3","2",["6",2],["18",6]],
               ["4","1",["4",2],["16",6]]],
        total:["Total","$N = 20$",["29",3],["63",7]],
        pasos:["Primero la media, como siempre.",
               "Cada valor por su $n_i$: $1 \\cdot 9 = 9$.",
               "Igual en el resto de filas.",
               "Suman 29.",
               "Media: $\\bar{x} = \\frac{29}{20} = 1,45$ coches.",
               "Nueva columna: cada $x_i$ <b>al cuadrado</b>, por su $n_i$: $1^2 \\cdot 9 = 9$.",
               "Segunda fila: $2^2 \\cdot 5 = 4 \\cdot 5 = 20$. Igual en el resto.",
               "Suman 63.",
               "Varianza: $\\sigma^2 = \\frac{63}{20} - 1,45^2 = 3,15 - 2,1025 = 1,0475$",
               "$\\sigma = \\sqrt{1,0475} \\approx 1,02$ coches: los datos se separan de la media, de media, 1 coche."]})},
      {aviso:["Se eleva al cuadrado solo $x_i$ y después se multiplica por $n_i$: no $(x_i \\cdot n_i)^2$.","No olvides restar $\\bar{x}^2$."], etq:"Error típico"}
    ]},
    { titulo:"La varianza con datos sueltos", cuerpo:[
      {p:"Sin tabla, se puede hacer como dice la definición: lo que se separa cada dato de la media, al cuadrado, y la media de esos cuadrados."},
      {formula:"\\sigma^2 = \\dfrac{(x_1 - \\bar{x})^2 + (x_2 - \\bar{x})^2 + \\dots + (x_N - \\bar{x})^2}{N}"},
      {ej:{enun:"Usuarios de una estación de bicis en 6 días (ejemplo del manual): 28, 55, 68, 47, 20, 80.",
        pasos:["$\\bar{x} = \\dfrac{298}{6} \\approx 49,67$",
               EST.tabla(["$x_i$","28","55","68","47","20","80"],[["$x_i - \\bar{x}$","−21,67","5,33","18,33","−2,67","−29,67","30,33"],["$(x_i - \\bar{x})^2$","469,59","28,41","335,99","7,13","880,31","919,91"]]),
               "$\\sigma^2 = \\dfrac{2641,33}{6} \\approx 440,22$ y $\\sigma = \\sqrt{440,22} \\approx 20,98$ usuarios"],
        res:"$\\sigma \\approx 20,98$: sale lo mismo que con la otra fórmula.", lineal:true}}
    ]},
    { titulo:"El coeficiente de variación", cuerpo:[
      {def:["El <b>coeficiente de variación</b> compara la desviación típica con la media. Si es menor que 0,30 (30 %), la dispersión es <b>pequeña</b>; si es mayor, <b>grande</b>. Para comparar dos grupos: el de menor CV es el más <b>regular</b>."], etq:"Definición"},
      {formula:"CV = \\dfrac{\\sigma}{\\bar{x}} \\qquad \\text{(por 100, en \\%)}"},
      {ej:{enun:"Paradas A y B: las dos con media 14 minutos. $\\sigma_A \\approx 1,29$ y $\\sigma_B \\approx 6,22$.",
        pasos:["A: $CV = \\dfrac{1,29}{14} \\approx 0,09$ → 9 %, dispersión pequeña", "B: $CV = \\dfrac{6,22}{14} \\approx 0,44$ → 44 %, dispersión grande"],
        res:"En la parada A se sabe mejor lo que se va a esperar.", lineal:true}},
      {p:"Otro del manual: el ruido de una calle con mucho tráfico tiene media 70 dB y $\\sigma = 2$ dB → $CV = \\dfrac{2}{70} \\cdot 100 \\approx 2,86\\,\\%$: casi siempre hay el mismo ruido."}
    ]},
    { titulo:"La desviación media", cuerpo:[
      {def:["La <b>desviación media</b> es la media de lo que se separa cada dato de la media, sin tener en cuenta el signo (en valor absoluto)."], etq:"Definición"},
      {formula:"DM = \\dfrac{|x_1 - \\bar{x}| + |x_2 - \\bar{x}| + \\dots + |x_N - \\bar{x}|}{N}"},
      {ej:{enun:"Minutos de retraso de un autobús en cinco trayectos: 5, 7, 9, 10, 12.",
        pasos:["$\\bar{x} = \\dfrac{43}{5} = 8,6$", "Distancias a la media: 3,6; 1,6; 0,4; 1,4; 3,4", "$DM = \\dfrac{10,4}{5} = 2,08$ min"],
        res:"De media, los retrasos se separan 2,08 min de la media.", lineal:true}},
      {p:"En el manual del concurso se llama MAD. Es más fácil de entender que $\\sigma$, pero en clase usamos sobre todo $\\sigma$."}
    ]},
    { titulo:"La forma de los datos", cuerpo:[
      {def:["<b>Simétricos</b>: el histograma es igual a los dos lados del centro; media y mediana casi iguales.", "<b>Asimetría positiva</b> (cola a la derecha): unos pocos datos muy grandes; la media es mayor que la mediana.", "<b>Asimetría negativa</b> (cola a la izquierda): unos pocos datos muy pequeños; la media es menor que la mediana."], etq:"Definición"},
      {cols:[
        [{ej:{enun:"Minutos esperando el autobús: 0,5; 0,7; 1; 1,2; 1,5; 2; 5; 10.", pasos:["Media ≈ 2,74 y mediana 1,35: la media es mayor.", "La mayoría espera menos de 2 minutos, y el 5 y el 10 alargan la cola derecha."], res:"Asimetría positiva.", lineal:true}}],
        [{p:"La <b>curtosis</b> mide si los datos están muy apiñados en el centro (pico alto y estrecho) o repartidos (forma aplanada). Solo hace falta saber qué significa."}]
      ]}
    ]},
    { titulo:"Si sumo o multiplico todos los datos", cuerpo:[
      {def:["Si sumo un número a todos los datos, la media sube ese número y $\\sigma$ <b>no cambia</b>: los datos se mueven juntos.", "Si multiplico todos por un número, la media y $\\sigma$ <b>se multiplican</b> por él."], etq:"Propiedad"},
      {html:EST.tabla(["Agua (m³)","$\\bar{x}$","$\\sigma$"],[["2, 4, 6, 8","5","2,24"],["7, 9, 11, 13 (+5)","10","2,24"],["6, 12, 18, 24 (·3)","15","6,71"]])}
    ]},
    { titulo:"Resumen", soloEstudio:true, cuerpo:[
      {resumen:[{lista:["Rango: mayor − menor.", "Varianza: $\\sigma^2 = \\dfrac{\\sum x_i^2 \\cdot n_i}{N} - \\bar{x}^2$. Desviación típica: $\\sigma = \\sqrt{\\sigma^2}$.",
        "$CV = \\dfrac{\\sigma}{\\bar{x}}$: menos del 30 %, dispersión pequeña. Menor CV, más regular.", "Sumar a todos: $\\sigma$ igual. Multiplicar: $\\sigma$ se multiplica."]}]},
      {estudio:[
        {comp:{q:"Kilos de basura: 2, 4, 6, 8. $\\sigma$ = (con dos decimales)", sol:2.24, tol:0.011, explic:"$\\sigma^2 = \\dfrac{120}{4} - 25 = 5$ → $\\sqrt5 \\approx 2,24$", pista:"Media 5; suma de cuadrados 120."}},
        {comp:{q:"$\\bar{x} = 20$ min y $\\sigma = 5$ min. $CV =$", sol:0.25, explic:"$\\dfrac{5}{20} = 0,25$", pista:"$\\sigma$ entre la media."}},
        {comp:{q:"$CV = 0,45$. La dispersión es…", opciones:["pequeña","grande"], ok:1, explic:"Más del 30 %.", pista:"Compara con 0,30."}}
      ]}
    ]}
  ]
});
})();
