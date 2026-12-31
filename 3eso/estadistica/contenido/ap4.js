/* 3.º ESO · Estadística · Apartado 4: Media, mediana y moda (medidas de centralización)
   Datos sueltos y en tabla; mediana con N impar (lugar (N+1)/2) y N par (media de los dos del centro);
   media ponderada y el dato que falta para una media. */
(function(){
const F = EST.F;
function tm(xs, ns, nota){ // tabla con xᵢ·nᵢ y Nᵢ
  let acc = 0, S = 0; const N = ns.reduce((a,b)=>a+b,0);
  const filas = xs.map((x,i)=>{ acc += ns[i]; S += x*ns[i]; return [x, ns[i], acc, F(x*ns[i])]; });
  return nota ? EST.tablaNota(["$x_i$","$n_i$","$N_i$","$x_i \\cdot n_i$"], filas, ["Total", N, "", F(S)], ["","","voy sumando: para buscar la mediana","cada valor por su $n_i$"], ["","$N$","","esta suma entre $N$ da la media"]) : EST.tabla(["$x_i$","$n_i$","$N_i$","$x_i \\cdot n_i$"], filas, ["Total", N, "", F(S)]);
}
const tres = `<div class="est-fr">
  <div><b>Media $\\bar{x}$</b><span>reparto a partes iguales</span><i>sumo y divido entre $N$</i></div>
  <div><b>Mediana $Me$</b><span>el del centro</span><i>con los datos ordenados</i></div>
  <div><b>Moda $Mo$</b><span>el que más se repite</span><i>puede haber dos (bimodal)</i></div></div>`;

TEMA.registrar({
  num: 4,
  titulo: "Media, mediana y moda",
  videos: [
    {t:"Media, moda y mediana súper fácil", url:"https://www.youtube.com/watch?v=0DA7Wtz1ddg"},
    {t:"Medidas de tendencia central", url:"https://www.youtube.com/watch?v=dfxCsCZ1c3A"}
  ],

  clase: [
    { nivel:"Aplicación", min:5,
      enun:"Minutos que tarda Pablo en llegar al instituto cada día de una semana: 8, 7, 9, 6, 8, 7, 8. Calcula la media (con dos decimales), la mediana, la moda y el rango.",
      pasos:["$\\bar{x} = \\dfrac{53}{7} \\approx 7,57$ min", "Ordeno: 6, 7, 7, 8, 8, 8, 9 → lugar 4 → $Me = 8$ min", "$Mo = 8$ (3 veces). Rango: $9 - 6 = 3$ min"],
      res:"Media 7,57 min, mediana 8, moda 8 y rango 3." },
    { nivel:"Aplicación", min:5,
      enun:"Bicis aparcadas en la puerta del instituto durante 10 días: 12, 8, 15, 10, 8, 14, 9, 12, 8, 14. Calcula la media, la mediana, la moda y el rango.",
      pasos:["$\\bar{x} = \\dfrac{110}{10} = 11$ bicis", "Ordeno: 8, 8, 8, 9, 10, 12, 12, 14, 14, 15. $N = 10$ → lugares 5.º y 6.º → $Me = \\dfrac{10 + 12}{2} = 11$", "$Mo = 8$. Rango: $15 - 8 = 7$"],
      res:"Media 11, mediana 11, moda 8 y rango 7." },
    { nivel:"Práctica", min:6,
      enun:"Veces que usan el autobús a la semana 26 alumnos. Calcula la media, la mediana y la moda."+EST.datos([["Veces $x_i$",0,1,2,3,4],["Alumnos $n_i$",6,9,7,3,1]]),
      pasos:[EST.tablaFrec({valores:[0,1,2,3,4], ns:[6,9,7,3,1], cols:["n","N","xn"], X:"veces a la semana que usa el autobús", nombre:"alumnos",
        menos:["no lo usan nunca","lo usan 1 vez o menos","lo usan 2 veces o menos","lo usan 3 o menos","en total"],
        fin:["Media: $\\bar{x} = \\frac{36}{26} \\approx 1,38$ veces",
             "$N = 26$ es par → lugares 13.º y 14.º. La $N_i$ va 6, 15…: del 7.º al 15.º son 1. Los dos son 1: $Me = 1$",
             "Moda: la $n_i$ más grande es 9, la del 1: $Mo = 1$"]})],
      res:"Media 1,38, mediana 1 y moda 1." },
    { nivel:"Práctica", min:5,
      enun:"Veces que reciclan al mes 30 familias. Calcula la mediana con el % acumulado. Lucía dice que es 4, porque el 4 es el primero que llega al 50 %. ¿Tiene razón?"+EST.datos([["Veces $x_i$",2,3,4,5,6],["Familias $n_i$",4,6,5,9,6]]),
      pasos:[EST.tablaFrec({valores:[2,3,4,5,6], ns:[4,6,5,9,6], cols:["n","N","%","F%"], X:"veces al mes que recicla una familia", nombre:"familias",
        menos:["reciclan 2 veces","reciclan 3 veces o menos","reciclan 4 veces o menos","reciclan 5 o menos","en total"],
        fin:["El 4 llega <b>justo</b> al 50 %: la mitad recicla 4 veces o menos y la otra mitad, 5 o más.",
             "La mediana está entre los dos: $Me = \\frac{4 + 5}{2} = 4,5$. Con los lugares: 15.º y 16.º son 4 y 5 ✓"]})],
      res:"No: si el % acumulado es justo el 50 %, se hace la media con el siguiente. $Me = 4,5$." },
    { nivel:"Práctica", min:4,
      enun:"Un pueblo ha recogido 3, 1, 2 y 2 toneladas de vidrio en cuatro meses. ¿Cuántas tiene que recoger el quinto mes para que la media sea 2,4 toneladas?",
      pasos:["Suma necesaria: $2,4 \\cdot 5 = 12$ t", "Ya lleva $3 + 1 + 2 + 2 = 8$ t", "Le faltan $12 - 8 = 4$ t"],
      res:"Tiene que recoger <b>4 toneladas</b>." },
    { nivel:"Práctica", min:5,
      enun:"Un barrio se puntúa en el ODS 11. ¿Cuál es su nota?"+EST.datos([["Aspecto","Zonas verdes","Transporte","Limpieza","Ruido"],["Nota",7,6,8,9],["Cuenta","40 %","35 %","10 %","15 %"]]),
      pasos:[EST.desliza({cab:["Aspecto","Nota","Peso","Nota · peso"],
        filas:[[["Zonas verdes",1],["7",1],["0,4",2],["$0,4 \\cdot 7 = 2,8$",3]],
               [["Transporte",1],["6",1],["0,35",2],["$0,35 \\cdot 6 = 2,1$",4]],
               [["Limpieza",1],["8",1],["0,1",2],["$0,1 \\cdot 8 = 0,8$",4]],
               [["Ruido",1],["9",1],["0,15",2],["$0,15 \\cdot 9 = 1,35$",4]]],
        total:[["Total",1],"",["1",2],["7,05",5,"dz-c"]],
        pasos:["Primero escribo los datos en una tabla.",
               "$X$ = nota de cada aspecto. No todos cuentan lo mismo: es una media ponderada.",
               "Paso cada % a decimal. Los pesos suman 1 (el 100 %) ✓",
               "Cada nota por su peso: $0,4 \\cdot 7 = 2,8$",
               "Igual en el resto.",
               "Sumo: $2,8 + 2,1 + 0,8 + 1,35 = 7,05$"]})],
      res:"La nota del barrio es <b>7,05</b>." },
    { nivel:"Reto", min:5,
      enun:"En una calle, 9 casas gastan 120 litros de agua al día cada una y un hotel gasta 1920 litros. Calcula la media y la mediana. ¿Cuál describe mejor lo que gasta una casa?",
      pasos:["Media: $\\dfrac{9 \\cdot 120 + 1920}{10} = \\dfrac{3000}{10} = 300$ L", "Mediana: los lugares 5.º y 6.º son 120 → $Me = 120$ L", "El hotel es un dato atípico: sube mucho la media."],
      res:"La <b>mediana</b> (120 L): es lo que gasta casi todo el mundo." },
    { nivel:"Problema", min:6,
      enun:"Zona verde de dos barrios de un distrito. Un concejal dice: «En el distrito hay de media 8,5 m² por habitante». ¿Tiene razón?"+EST.datos([["Barrio","Habitantes","m² por habitante"],["Norte",1200,6],["Sur",800,11]]),
      pasos:[EST.desliza({cab:["Barrio","Habitantes","m² por habitante","m² de zona verde"],
        filas:[[["Norte",1],["1200",1],["6",1],["$1200 \\cdot 6 = 7200$",3]],
               [["Sur",1],["800",1],["11",1],["$800 \\cdot 11 = 8800$",3]]],
        total:[["Total",1],["2000",4],"",["16 000",4]],
        pasos:["Primero escribo los datos en una tabla.",
               "$X$ = m² de zona verde por habitante. El concejal ha hecho $\\frac{6 + 11}{2} = 8,5$, como si los dos barrios tuvieran la misma gente.",
               "Pero el Norte tiene más habitantes: pesa más.",
               "Zona verde de cada barrio: habitantes por m² de cada uno.",
               "Sumo: 2000 habitantes y 16 000 m².",
               "Media: $\\frac{16\\,000}{2000} = 8$ m² por habitante. No es 8,5."]})],
      res:"No: la media es <b>8 m²</b>. Hay que ponderar por los habitantes de cada barrio." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"La media", cuerpo:[
      {def:["La <b>media</b> $\\bar{x}$ es lo que le tocaría a cada dato si lo repartiéramos todo a partes iguales."], etq:"Definición"},
      {formula:"\\bar{x} = \\dfrac{\\text{suma de todos los datos}}{N}"},
      {cols:[
        [{ej:{enun:"Kilos de basura que tira una familia cada día de la semana: 6, 8, 5, 9, 7, 8, 6. Calcula la media.",
          pasos:["Sumo todos los datos: $6 + 8 + 5 + 9 + 7 + 8 + 6 = 49$", "Divido entre el número de datos, $N = 7$: $\\bar{x} = \\dfrac{49}{7} = 7$"],
          res:"La media es 7 kg al día.", lineal:true}}],
        [{html:EST.barras(["L","M","X","J","V","S","D"],[6,8,5,9,7,8,6],{eje:"kg", linea:7, lineaT:"media 7 kg", titulo:"basura de una familia"})}]
      ]},
      {p:"Lo que sobra por encima de la línea llena lo que falta por debajo. Por eso la media siempre está entre el dato menor y el mayor."}
    ]},
    { titulo:"La mediana", cuerpo:[
      {p:"La mediana es el dato del centro cuando los datos están <b>ordenados</b>."},
      {cols:[
        [{html:EST.desliza({datos:[8,5,9,6,7,6,8], cab:null,
          filas:[["1.º","2.º","3.º","4.º","5.º","6.º","7.º"],[["5",1],["6",1],["6",1],["7",1,"",[2,3]],["8",1],["8",1],["9",1]]],
          pasos:["Minutos de espera del autobús en 7 días.",
                 "Ordeno de menor a mayor.",
                 "$N = 7$ es impar: el centro es el lugar $\\frac{7 + 1}{2} = 4$.",
                 "$Me = 7$ min: 3 datos por debajo y 3 por encima."]})}],
        [{html:EST.desliza({datos:[15,13,16,14,13,16,14,15], cab:null,
          filas:[["1.º","2.º","3.º","4.º","5.º","6.º","7.º","8.º"],[["13",1],["13",1],["14",1],["14",1,"",[2,3]],["15",1,"",[2,3]],["15",1],["16",1],["16",1]]],
          pasos:["Temperatura (°C) a las 8 h en 8 días.",
                 "Ordeno de menor a mayor.",
                 "$N = 8$ es par: en el centro hay dos, el 4.º y el 5.º.",
                 "$Me = \\frac{14 + 15}{2} = 14,5$ °C: la media de los dos."]})}]
      ]},
      {def:["<b>Mediana</b> $Me$: con los datos ordenados, el del centro. $N$ impar: el del lugar $\\frac{N + 1}{2}$. $N$ par: la media de los dos del centro."], etq:"Definición"}
    ]},
    { titulo:"La moda", cuerpo:[
      {def:["La <b>moda</b> $Mo$ es el dato que más se repite."], etq:"Definición"},
      {cols:[
        [{ej:{enun:"Medio de transporte de 20 alumnos: a pie 9, bus 5, coche 4 y bici 2. ¿Cuál es la moda?", pasos:["El que más se repite es «a pie» (9 veces): la barra más alta."], res:"$Mo$ = a pie", lineal:true}}],
        [{html:EST.barras(["a pie","bus","coche","bici"],[9,5,4,2],{resalta:0, titulo:"transporte"})}]
      ]},
      {p:"Si dos datos empatan, hay dos modas: es <b>bimodal</b>. Si no se repite ninguno, no hay moda."},
      {p:"En una variable cualitativa (palabras) no se puede sumar: no hay media. Si las palabras no tienen orden, solo hay moda; si lo tienen, también mediana."}
    ]},
    { titulo:"Con una tabla de frecuencias", cuerpo:[
      {p:"Personas que viven en 25 viviendas. Cada valor $x_i$ sale $n_i$ veces."},
      {html:EST.desliza({cab:["$x_i$","$n_i$","$N_i$","% acum.","$x_i \\cdot n_i$"],
        filas:[["1",["3",0,"",[1]],["3",5],["12 %",6],["$1 \\cdot 3 = 3$",1]],
               ["2","5",["8",5,"",[7]],["32 %",6],["$2 \\cdot 5 = 10$",2]],
               ["3",["8",0,"",[8]],["16",5,"",[7]],["64 %",6,"",[7]],["$3 \\cdot 8 = 24$",2]],
               ["4","6",["22",5],["88 %",6],["$4 \\cdot 6 = 24$",2]],
               ["5","3",["25",5],["100 %",6],["$5 \\cdot 3 = 15$",2]]],
        total:["Total","$N = 25$","","",["76",3]],
        zz:[[5,[[0,1,"d"],[0,2,"i"],[1,1,"d"],[1,2,"i"],[2,1,"d"],[2,2,"i"],[3,1,"d"],[3,2,"i"],[4,1,"d"],[4,2,"i"]]]],
        pasos:["Busco la media, la mediana y la moda.",
               "Cada valor por las veces que sale: $1 \\cdot 3 = 3$ personas.",
               "Igual en las demás filas.",
               "Sumo: 76 personas en total.",
               "<b>Media</b>: $\\bar{x} = \\frac{76}{25} = 3,04$ personas por vivienda.",
               "Para la mediana voy sumando las $n_i$: la $N_i$.",
               "Y el % acumulado: cada $N_i$ entre 25, por 100.",
               "$N = 25$ es impar: lugar $\\frac{25 + 1}{2} = 13$. Hasta el 2 llego al 8; hasta el 3, al 16: <b>$Me = 3$</b>. Con el %: el primero que llega al 50 % es el 64 %, el del 3 ✓",
               "<b>Moda</b>: la $n_i$ más grande es 8, la del 3: $Mo = 3$.",
               "Media 3,04, mediana 3 y moda 3 personas."]})},
      {def:["Con el % acumulado, la mediana es el primer valor que <b>llega al 50 %</b>. Si es justo el 50 %, la media de ese valor y el siguiente."], etq:"Método"},
      {aviso:["Se divide entre $N$, no entre el número de filas.","La moda es el valor (3 personas), no las veces que sale (8)."], etq:"Error típico"}
    ]},
    { titulo:"La media ponderada", cuerpo:[
      {def:["Cuando cada dato cuenta distinto, multiplico cada dato por lo que cuenta (su % en decimal) y sumo. Los pesos suman 1 (el 100 %)."], etq:"Método"},
      {formula:"\\bar{x} = \\text{peso}_1 \\cdot x_1 + \\text{peso}_2 \\cdot x_2 + \\dots"},
      {ej:{enun:"Los vecinos puntúan el autobús: frecuencia 7, puntualidad 9 y limpieza 10. La frecuencia cuenta el 60 %, la puntualidad el 30 % y la limpieza el 10 %. ¿Qué nota tiene?",
        pasos:["$0,6 \\cdot 7 = 4,2$ · $0,3 \\cdot 9 = 2,7$ · $0,1 \\cdot 10 = 1$", "$4,2 + 2,7 + 1 = 7,9$"],
        res:"La nota del autobús es 7,9."}}
    ]},
    { titulo:"El dato que falta", cuerpo:[
      {def:["Media · $N$ = suma de todos los datos. Calculo la suma que necesito y le resto la que ya tengo."], etq:"Método"},
      {ej:{enun:"Los kilómetros de carril bici de cuatro pueblos tienen de media 9 km. En la tabla se leen tres: 5, 8 y 12 km. El cuarto está borrado. ¿Cuántos kilómetros tiene ese pueblo?",
        pasos:["Son 4 pueblos y la media es 9: la suma es $9 \\cdot 4 = 36$ km.", "Los tres que se leen suman $5 + 8 + 12 = 25$ km.", "El que falta: $36 - 25 = 11$ km"],
        res:"Ese pueblo tiene 11 km de carril bici."}}
    ]},
    { titulo:"¿Qué medida uso?", cuerpo:[
      {html:EST.tabla(["Si…","uso…"],[["la variable es cualitativa","la moda"],["hay datos muy distintos de los demás (atípicos)","la mediana"],["no hay datos raros","la media, que usa todos los datos"]], null, "tw")},
      {ej:{enun:"¿Qué medida usarías: media, mediana o moda? <b>a)</b> La talla de camiseta que más hay que pedir para una tienda <b>b)</b> Lo que cobra un trabajador normal de una empresa en la que el dueño gana 20 veces más <b>c)</b> Los minutos que tarda el autobús, si todos los días tarda parecido",
        pasos:["<b>a)</b> La talla que más se repite: la moda.", "<b>b)</b> El sueldo del dueño es un dato atípico y sube mucho la media: la mediana.", "<b>c)</b> No hay datos raros: la media, que usa todos los datos."],
        res:"a) La moda, b) la mediana y c) la media."}}
    ]},
    { titulo:"Resumen", soloEstudio:true, cuerpo:[
      {resumen:[{lista:["Media: suma de los datos entre $N$. Con tabla, $\\dfrac{\\sum x_i \\cdot n_i}{N}$.",
        "Mediana: ordeno. $N$ impar: lugar $\\dfrac{N + 1}{2}$. $N$ par: media de los dos del centro.",
        "Moda: el que más se repite. En cualitativas sin orden, solo hay moda.",
        "Ponderada: cada dato por su peso en decimal, y sumo.",
        "Con datos atípicos, mejor la mediana."]}]},
      {estudio:[
        {comp:{q:"Litros de lluvia por m² en 4 días: 12, 0, 5 y 3. Media =", sol:5, explic:"$\\dfrac{12 + 0 + 5 + 3}{4} = \\dfrac{20}{4} = 5$", pista:"El día sin lluvia también cuenta: divide entre 4."}},
        {comp:{q:"Datos: 3, 9, 5, 1, 7. Mediana =", sol:5, explic:"Ordenados: 1, 3, 5, 7, 9.", pista:"¡Ordena primero!"}},
        {comp:{q:"Datos: 2, 4, 6, 10. Mediana =", sol:5, explic:"$\\dfrac{4 + 6}{2} = 5$", pista:"$N$ par: media de los dos del centro."}},
        {comp:{q:"Un parque: limpieza 8 (cuenta el 70 %) y sombra 6 (el 30 %). Nota =", sol:7.4, explic:"$0,7 \\cdot 8 + 0,3 \\cdot 6 = 7,4$", pista:"Cada nota por su % en decimal."}}
      ]}
    ]}
  ]
});
})();
