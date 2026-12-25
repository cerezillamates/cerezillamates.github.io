/* 2.º ESO · Estadística · Apartado 4: Media, mediana y moda
   Datos sueltos y en tabla; mediana con N impar (lugar (N+1)/2) y N par (media de los dos del centro); el dato que falta.
   Ejemplos del manual de la Gymkana: incidencias del autobús, plazas libres de la estación de bicis, tiempo al trabajo. */
(function(){
const F = EST.F;
function tm(xs, ns, nota){ // tabla con Nᵢ y xᵢ·nᵢ
  let acc = 0, S = 0; const N = ns.reduce((a,b)=>a+b,0);
  const filas = xs.map((x,i)=>{ acc += ns[i]; S += x*ns[i]; return [x, ns[i], acc, F(x*ns[i])]; });
  return nota ? EST.tablaNota(["$x_i$","$n_i$","$N_i$","$x_i \\cdot n_i$"], filas, ["Total", N, "", F(S)], ["","","voy sumando: para buscar la mediana","cada valor por su $n_i$"], ["","$N$","","esta suma entre $N$ da la media"]) : EST.tabla(["$x_i$","$n_i$","$N_i$","$x_i \\cdot n_i$"], filas, ["Total", N, "", F(S)]);
}

TEMA.registrar({
  num: 4,
  titulo: "Media, mediana y moda",
  videos: [
    {t:"Media, moda y mediana súper fácil", url:"https://www.youtube.com/watch?v=0DA7Wtz1ddg"},
    {t:"Medidas de tendencia central", url:"https://www.youtube.com/watch?v=dfxCsCZ1c3A"}
  ],

  clase: [
    { nivel:"Aplicación", min:5,
      enun:"Temperatura máxima en el pueblo durante una semana (°C): 18, 21, 20, 23, 21, 19, 25. Calcula la media, la mediana y la moda.",
      pasos:["Media: $\\bar{x} = \\dfrac{18 + 21 + 20 + 23 + 21 + 19 + 25}{7} = \\dfrac{147}{7} = 21$ °C",
             "Ordeno: 18, 19, 20, 21, 21, 23, 25. $N = 7$ es impar: el del centro es el lugar $\\dfrac{7 + 1}{2} = 4$ → $Me = 21$ °C",
             "Moda: el 21 sale 2 veces → $Mo = 21$ °C"],
      res:"Media, mediana y moda: <b>21 °C</b>." },
    { nivel:"Aplicación", min:4,
      enun:"Contenedor que más se ha llenado cada día durante 10 días: amarillo, azul, marrón, amarillo, verde, amarillo, marrón, azul, amarillo, marrón. ¿Cuál es la moda? ¿Se puede calcular la media?",
      pasos:[EST.tablaFrec({datos:["amarillo","azul","marrón","amarillo","verde","amarillo","marrón","azul","amarillo","marrón"], valores:["amarillo","marrón","azul","verde"], cols:["n"], xi:"Contenedor", X:"contenedor que más se llena (cualitativa)", nombre:"días",
        fin:["La moda es el que más se repite: <b>amarillo</b>, 4 días.", "Es cualitativa: no se pueden sumar colores. No hay media ni mediana."]})],
      res:"$Mo =$ <b>amarillo</b>. No hay media." },
    { nivel:"Aplicación", min:5,
      enun:"Kilos de basura que tira una familia en 8 días: 6, 8, 5, 9, 8, 6, 10, 4. Calcula la media, la mediana, la moda y el rango.",
      pasos:["$\\bar{x} = \\dfrac{6 + 8 + 5 + 9 + 8 + 6 + 10 + 4}{8} = \\dfrac{56}{8} = 7$",
             "Ordeno: 4, 5, 6, 6, 8, 8, 9, 10. $N = 8$ es par → lugares 4.º y 5.º → $Me = \\dfrac{6 + 8}{2} = 7$",
             "El 6 y el 8 salen 2 veces: es <b>bimodal</b> → $Mo = 6$ y $Mo = 8$",
             "Rango: $10 - 4 = 6$"],
      res:"Media 7 kg, mediana 7 kg, modas 6 y 8 kg, rango 6 kg." },
    { nivel:"Práctica", min:6,
      enun:"Minutos que tarda en pasar el autobús en 9 días: 12, 7, 15, 7, 10, 9, 7, 14, 9. <b>a)</b> Calcula la media, la mediana y la moda. <b>b)</b> El décimo día tarda 20 minutos. ¿Cómo cambian las tres?",
      pasos:["<b>a)</b> Media: $\\dfrac{90}{9} = 10$ min. Ordeno: 7, 7, 7, 9, <b>9</b>, 10, 12, 14, 15 → $Me = 9$. $Mo = 7$",
             "<b>b)</b> Media: $\\dfrac{90 + 20}{10} = \\dfrac{110}{10} = 11$ min",
             "Ordeno: 7, 7, 7, 9, <b>9, 10</b>, 12, 14, 15, 20. Ahora $N = 10$ es par: $Me = \\dfrac{9 + 10}{2} = 9,5$",
             "El 7 sigue saliendo 3 veces: $Mo = 7$"],
      res:"a) 10, 9 y 7. b) La media sube a 11 y la mediana a 9,5; la moda sigue en 7." },
    { nivel:"Práctica", min:6,
      enun:"Personas que viven en cada casa de una calle. Calcula la media, la mediana y la moda."+EST.datos([["Personas $x_i$",1,2,3,4,5],["Casas $n_i$",4,6,5,3,2]]),
      pasos:[EST.tablaFrec({valores:[1,2,3,4,5], ns:[4,6,5,3,2], cols:["n","N","xn"], X:"personas que viven en cada casa", nombre:"casas",
        menos:["tienen 1 persona","tienen 2 personas o menos","tienen 3 o menos","tienen 4 o menos","en total"],
        fin:["Media: $\\bar{x} = \\frac{53}{20} = 2,65$ personas",
             "Mediana: $N = 20$ es par → lugares 10.º y 11.º. Hasta el 2 llego al 10 y hasta el 3, al 15: el 10.º es un 2 y el 11.º un 3. $Me = \\frac{2 + 3}{2} = 2,5$",
             "Moda: la $n_i$ más grande es 6, la del 2: $Mo = 2$"]})],
      res:"Media 2,65 personas, mediana 2,5 y moda 2." },
    { nivel:"Problema", min:5,
      enun:"En 2.º A (20 alumnos) tardan de media 12 minutos en llegar. En 2.º B (25 alumnos), 15 minutos. ¿Cuál es la media de los 45 alumnos? ¿Por qué no es 13,5?",
      pasos:["Minutos de 2.º A: $12 \\cdot 20 = 240$. Minutos de 2.º B: $15 \\cdot 25 = 375$.",
             "Media de todos: $\\dfrac{240 + 375}{45} = \\dfrac{615}{45} \\approx 13,67$ min",
             "No es $\\dfrac{12 + 15}{2} = 13,5$ porque 2.º B tiene más alumnos y pesa más."],
      res:"La media es <b>13,67 min</b>." },
    { nivel:"Reto", min:6,
      enun:"Cinco calles tienen de media 6 farolas, mediana 5 y moda 4. ¿Cuántas farolas puede tener cada calle?",
      pasos:["Suma: $6 \\cdot 5 = 30$.", "Ordenados: el del centro es 5 → _ , _ , 5, _ , _.",
             "La moda 4 tiene que salir 2 veces → 4, 4, 5, _ , _.",
             "Los dos últimos suman $30 - 13 = 17$, distintos y mayores que 5: por ejemplo 8 y 9."],
      res:"Por ejemplo <b>4, 4, 5, 8 y 9</b> farolas (también 4, 4, 5, 7, 10 o 4, 4, 5, 6, 11)." },
    { nivel:"Problema", min:8,
      enun:"Bicis que hay en 50 viviendas de un barrio. Calcula la media, la mediana y la moda."+EST.datos([["Bicis $x_i$",0,1,2,3],["%","30 %","26 %","24 %","20 %"]]),
      pasos:[EST.desliza({cab:["$x_i$","%","$F_i$ (%)","$n_i$","$x_i \\cdot n_i$"],
        filas:[[["0",1],["30 %",1],["30 %",4],["$0,30 \\cdot 50 = 15$",2,"",[8]],["0",5]],
               [["1",1],["26 %",1],["56 %",4,"",[7]],["13",3],["13",5]],
               [["2",1],["24 %",1],["80 %",4],["12",3],["24",5]],
               [["3",1],["20 %",1],["100 %",4],["10",3],["30",5]]],
        total:[["Total",1],["100 %",1],"",["50",3],["67",5]],
        fl:[[2,[0,1],[0,3]]],
        zz:[[4,[[0,1,"d"],[0,2,"i"],[1,1,"d"],[1,2,"i"],[2,1,"d"],[2,2,"i"],[3,1,"d"],[3,2,"i"]]]],
        pasos:["Primero escribo los datos en una tabla.",
               "$X$ = bicis que hay en cada vivienda. Son 50 viviendas.",
               "Paso cada % a $n_i$: el 30 % de 50 es $0,30 \\cdot 50 = 15$",
               "Igual en el resto: 13, 12 y 10. Suman 50 ✓",
               "Zigzag: voy sumando los % para la $F_i$ en %: 30, 56, 80, 100.",
               "Cada valor por su $n_i$. Suman 67.",
               "Media: $\\bar{x} = \\frac{67}{50} = 1,34$ bicis",
               "Mediana: el primero que llega al 50 % es el 56 %, el del 1: $Me = 1$",
               "Moda: la $n_i$ más grande es 15, la del 0: $Mo = 0$"]})],
      res:"Media 1,34 bicis, mediana 1 y moda 0." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"La media", cuerpo:[
      {def:["La <b>media</b> $\\bar{x}$ es lo que le tocaría a cada dato si lo repartiéramos todo a partes iguales."], etq:"Definición"},
      {formula:"\\bar{x} = \\dfrac{\\text{suma de todos los datos}}{N}"},
      {cols:[
        [{ej:{enun:"Incidencias del autobús urbano en una semana: lunes 5, martes 6, miércoles 2, jueves 5, viernes 8. Calcula la media.",
          pasos:["Sumo todos los datos: $5 + 6 + 2 + 5 + 8 = 26$", "Divido entre el número de datos, $N = 5$: $\\bar{x} = \\dfrac{26}{5} = 5,2$"],
          res:"De media, 5,2 incidencias al día.", lineal:true}}],
        [{html:EST.barras(["L","M","X","J","V"],[5,6,2,5,8],{eje:"incidencias", linea:5.2, lineaT:"media 5,2", titulo:"incidencias del autobús"})}]
      ]},
      {p:"Lo que sobra por encima de la línea llena lo que falta por debajo. La media puede tener decimales aunque los datos no los tengan."}
    ]},
    { titulo:"La mediana", cuerpo:[
      {p:"La mediana es el dato del centro cuando los datos están <b>ordenados</b>."},
      {cols:[
        [{html:EST.desliza({datos:[45,58,16,29,38], cab:null,
          filas:[["1.º","2.º","3.º","4.º","5.º"],[["16",1],["29",1],["38",1,"",[2,3]],["45",1],["58",1]]],
          pasos:["Minutos hasta el trabajo de 5 personas.",
                 "Ordeno de menor a mayor.",
                 "$N = 5$ es impar: el centro es el lugar $\\frac{5 + 1}{2} = 3$.",
                 "$Me = 38$ min: 2 datos por debajo y 2 por encima."]})}],
        [{html:EST.desliza({datos:[4,0,7,3,2,8], cab:null,
          filas:[["1.º","2.º","3.º","4.º","5.º","6.º"],[["0",1],["2",1],["3",1,"",[2,3]],["4",1,"",[2,3]],["7",1],["8",1]]],
          pasos:["Retraso del autobús en 6 días (min).",
                 "Ordeno de menor a mayor.",
                 "$N = 6$ es par: en el centro hay dos, el 3.º y el 4.º.",
                 "$Me = \\frac{3 + 4}{2} = 3,5$ min: la media de los dos."]})}]
      ]},
      {def:["<b>Mediana</b> $Me$: con los datos ordenados, el del centro. Si $N$ es impar, el del lugar $\\frac{N + 1}{2}$. Si $N$ es par, la media de los dos del centro."], etq:"Definición"}
    ]},
    { titulo:"La moda", cuerpo:[
      {def:["La <b>moda</b> $Mo$ es el dato que más se repite."], etq:"Definición"},
      {ej:{enun:"Plazas libres en una estación de bicis, contadas 11 veces a lo largo del día: 1, 2, 2, 3, 4, 5, 6, 7, 7, 7, 8. ¿Cuál es la moda?",
        pasos:["El 7 sale 3 veces, más que ningún otro."+EST.fila([1,2,2,3,4,5,6,7,7,7,8],[7,8,9])], res:"$Mo = 7$ plazas", lineal:true}},
      {p:"Si dos datos empatan, hay dos modas: es <b>bimodal</b>. Si no se repite ninguno, no hay moda. Con palabras que no tienen orden (transporte, color del contenedor) solo hay moda."}
    ]},
    { titulo:"Con una tabla de frecuencias", cuerpo:[
      {p:"Árboles por calle en 20 calles. Cada valor $x_i$ sale $n_i$ veces."},
      {html:EST.desliza({cab:["$x_i$","$n_i$","$N_i$","$x_i \\cdot n_i$"],
        filas:[["0",["3",0,"",[1]],["3",5],["$0 \\cdot 3 = 0$",1]],
               ["1","6",["9",5,"",[6]],["$1 \\cdot 6 = 6$",2]],
               ["2",["7",0,"",[7]],["16",5,"",[6]],["$2 \\cdot 7 = 14$",2]],
               ["3","3",["19",5],["$3 \\cdot 3 = 9$",2]],
               ["4","1",["20",5],["$4 \\cdot 1 = 4$",2]]],
        total:["Total","$N = 20$","",["33",3]],
        zz:[[5,[[0,1,"d"],[0,2,"i"],[1,1,"d"],[1,2,"i"],[2,1,"d"],[2,2,"i"],[3,1,"d"],[3,2,"i"],[4,1,"d"],[4,2,"i"]]]],
        pasos:["Busco la media, la mediana y la moda.",
               "Cada valor por las veces que sale: las 3 calles sin árboles suman $0 \\cdot 3 = 0$ árboles.",
               "Igual en las demás filas.",
               "Sumo: hay 33 árboles en total.",
               "<b>Media</b>: el total entre las 20 calles: $\\bar{x} = \\frac{33}{20} = 1,65$ árboles.",
               "Para la mediana voy sumando las $n_i$: es la $N_i$.",
               "$N = 20$ es par: busco los lugares 10.º y 11.º. Hasta el 1 llego al 9; hasta el 2, al 16. Los dos están en el 2: <b>$Me = 2$</b>.",
               "<b>Moda</b>: la $n_i$ más grande es 7, la del 2: $Mo = 2$.",
               "Media 1,65, mediana 2 y moda 2 árboles."]})},
      {formula:"\\bar{x} = \\dfrac{\\sum x_i \\cdot n_i}{N}"},
      {aviso:["Se divide entre $N$, el total de datos, no entre el número de filas.", "La moda es el valor (2 árboles), no las veces que sale (7)."], etq:"Error típico"}
    ]},
    { titulo:"El dato que falta", cuerpo:[
      {def:["Media · $N$ = suma de todos los datos. Calculo la suma que necesito y le resto la que ya tengo."], etq:"Método"},
      {ej:{enun:"Un barrio ha reciclado 6, 7, 5 y 8 kg de papel en cuatro semanas. ¿Cuántos kilos tiene que reciclar la quinta para tener de media 7 kg?",
        pasos:["Con 5 semanas y media 7, la suma tiene que ser $7 \\cdot 5 = 35$ kg.", "Ya lleva $6 + 7 + 5 + 8 = 26$ kg.", "Le faltan $35 - 26 = 9$ kg."],
        res:"Tiene que reciclar 9 kg.", lineal:true}}
    ]},
    { titulo:"Resumen", soloEstudio:true, cuerpo:[
      {resumen:[{lista:["Media: sumo todos y divido entre $N$. Con tabla, $\\dfrac{\\sum x_i \\cdot n_i}{N}$.",
        "Mediana: ordeno. $N$ impar: el del centro. $N$ par: la media de los dos del centro.",
        "Moda: el que más se repite. Con palabras sin orden, solo hay moda.",
        "El dato que falta: media · $N$ = suma."]}]},
      {estudio:[
        {comp:{q:"Kilos de basura: 4, 6, 8, 10. Media =", sol:7, explic:"$\\dfrac{28}{4} = 7$", pista:"Suma y divide entre 4."}},
        {comp:{q:"Minutos de espera: 3, 9, 5, 1, 7. Mediana =", sol:5, explic:"Ordenados: 1, 3, 5, 7, 9.", pista:"¡Ordena primero!"}},
        {comp:{q:"Bicis aparcadas: 2, 4, 6, 10. Mediana =", sol:5, explic:"$\\dfrac{4 + 6}{2} = 5$", pista:"$N$ par: media de los dos del centro."}},
        {comp:{q:"Contenedores llenos: 1, 3, 3, 5, 3, 2. Moda =", sol:3, explic:"El 3 sale 3 veces.", pista:"El que más se repite."}}
      ]}
    ]}
  ]
});
})();
