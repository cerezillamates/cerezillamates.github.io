/* 2.º ESO · Estadística · Apartado 4: Media, mediana y moda
   Datos sueltos y en tabla; mediana con N impar (lugar (N+1)/2) y N par (media de los dos del centro); el dato que falta.
   Ejemplos del manual de la Gymkana: incidencias del autobús, plazas libres de la estación de bicis, tiempo al trabajo. */
(function(){
const F = EST.F;
function tm(xs, ns){ // tabla con Nᵢ y xᵢ·nᵢ
  let acc = 0, S = 0; const N = ns.reduce((a,b)=>a+b,0);
  const filas = xs.map((x,i)=>{ acc += ns[i]; S += x*ns[i]; return [x, ns[i], acc, F(x*ns[i])]; });
  return EST.tabla(["$x_i$","$n_i$","$N_i$","$x_i \\cdot n_i$"], filas, ["Total", N, "", F(S)]);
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
    { nivel:"Aplicación", min:5,
      enun:"Minutos de retraso del autobús en 6 días: 4, 0, 7, 3, 2, 8. Calcula la media, la mediana y la moda.",
      pasos:["Media: $\\bar{x} = \\dfrac{4 + 0 + 7 + 3 + 2 + 8}{6} = \\dfrac{24}{6} = 4$ min",
             "Ordeno: 0, 2, 3, 4, 7, 8. $N = 6$ es par: la mediana es la media de los dos del centro (3.º y 4.º) → $Me = \\dfrac{3 + 4}{2} = 3,5$ min",
             "Moda: ningún dato se repite → <b>no hay moda</b>."],
      res:"Media 4 min, mediana 3,5 min y no hay moda." },
    { nivel:"Aplicación", min:4,
      enun:"Contenedor que más se ha llenado cada día durante 10 días: amarillo, azul, marrón, amarillo, verde, amarillo, marrón, azul, amarillo, marrón. ¿Cuál es la moda? ¿Se puede calcular la media?",
      pasos:["Cuento: amarillo 4, marrón 3, azul 2, verde 1.", "La moda es el que más se repite: amarillo.",
             "Es una variable cualitativa: no se pueden sumar colores. No hay media ni mediana."],
      res:"$Mo =$ <b>amarillo</b>. No hay media." },
    { nivel:"Aplicación", min:5,
      enun:"Las notas de Lucía en Matemáticas son 6, 8, 5, 9, 7, 8, 6. Calcula la media, la mediana, la moda y el rango.",
      pasos:["$\\bar{x} = \\dfrac{49}{7} = 7$",
             "Ordeno: 5, 6, 6, 7, 8, 8, 9 → lugar 4 → $Me = 7$",
             "El 6 y el 8 salen 2 veces: es <b>bimodal</b> → $Mo = 6$ y $Mo = 8$",
             "Rango: $9 - 5 = 4$"],
      res:"Media 7, mediana 7, modas 6 y 8, rango 4." },
    { nivel:"Práctica", min:6,
      enun:"Personas que viven en cada casa de una calle: 1 persona: 4 casas; 2: 6; 3: 5; 4: 3; 5: 2. Calcula la media, la mediana y la moda.",
      pasos:[tm([1,2,3,4,5],[4,6,5,3,2]),
             "Media: $\\bar{x} = \\dfrac{\\sum x_i \\cdot n_i}{N} = \\dfrac{53}{20} = 2,65$ personas",
             "Mediana: $N = 20$ es par → lugares 10.º y 11.º. En la $N_i$: el 10.º es un 2 (lugares 5 al 10) y el 11.º un 3 (lugares 11 al 15) → $Me = \\dfrac{2 + 3}{2} = 2,5$",
             "Moda: la $n_i$ más grande es 6 → $Mo = 2$"],
      res:"Media 2,65 personas, mediana 2,5 y moda 2." },
    { nivel:"Práctica", min:5,
      enun:"Viajes en autobús a la semana de 25 alumnos: 0 viajes: 5 alumnos; 1: 4; 2: 7; 3: 6; 4: 3. Calcula la media, la mediana y la moda.",
      pasos:[tm([0,1,2,3,4],[5,4,7,6,3]),
             "$\\bar{x} = \\dfrac{48}{25} = 1,92$ viajes",
             "$N = 25$ es impar → lugar $\\dfrac{25 + 1}{2} = 13$. En la $N_i$, el 13 cae en el 2 (lugares 10 al 16) → $Me = 2$",
             "$Mo = 2$ (7 alumnos)"],
      res:"Media 1,92 viajes, mediana 2 y moda 2." },
    { nivel:"Práctica", min:4,
      enun:"Cuatro semanas el instituto ha reciclado 12, 15, 10 y 13 kg de papel. ¿Cuántos kg tiene que reciclar la quinta semana para que la media sea 13 kg?",
      pasos:["Para una media de 13 con 5 semanas, la suma tiene que ser $13 \\cdot 5 = 65$ kg.",
             "Ya lleva $12 + 15 + 10 + 13 = 50$ kg.",
             "Le faltan $65 - 50 = 15$ kg."],
      res:"Tiene que reciclar <b>15 kg</b>." },
    { nivel:"Problema", min:5,
      enun:"Contamos 11 veces a lo largo del día las plazas libres de una estación de bicis: 1, 2, 2, 3, 4, 5, 6, 7, 7, 7, 8. Calcula la media, la mediana y la moda. ¿Qué dice cada una?",
      pasos:["$\\bar{x} = \\dfrac{52}{11} \\approx 4,73$ plazas",
             "Ya están ordenados. $N = 11$ → lugar 6 → $Me = 5$",
             "$Mo = 7$: es lo que más veces se ha visto.",
             "La mitad de las veces había 5 plazas libres o menos."],
      res:"Media 4,73, mediana 5 y moda 7 plazas." },
    { nivel:"Problema", min:5,
      enun:"En 2.º A (20 alumnos) tardan de media 12 minutos en llegar. En 2.º B (25 alumnos), 15 minutos. ¿Cuál es la media de los 45 alumnos? ¿Por qué no es 13,5?",
      pasos:["Minutos de 2.º A: $12 \\cdot 20 = 240$. Minutos de 2.º B: $15 \\cdot 25 = 375$.",
             "Media de todos: $\\dfrac{240 + 375}{45} = \\dfrac{615}{45} \\approx 13,67$ min",
             "No es $\\dfrac{12 + 15}{2} = 13,5$ porque 2.º B tiene más alumnos y pesa más."],
      res:"La media es <b>13,67 min</b>." },
    { nivel:"Reto", min:6,
      enun:"Escribe 5 números enteros que tengan media 6, mediana 5 y moda 4.",
      pasos:["Suma: $6 \\cdot 5 = 30$.", "Ordenados: el del centro es 5 → _ , _ , 5, _ , _.",
             "La moda 4 tiene que salir 2 veces → 4, 4, 5, _ , _.",
             "Los dos últimos suman $30 - 13 = 17$, distintos y mayores que 5: por ejemplo 8 y 9."],
      res:"Por ejemplo <b>4, 4, 5, 8, 9</b> (también 4, 4, 5, 7, 10 o 4, 4, 5, 6, 11)." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"La media", cuerpo:[
      {p:"La media es lo que tocaría a cada uno si lo repartiésemos todo a partes iguales."},
      {formula:"\\bar{x} = \\dfrac{\\text{suma de todos los datos}}{N}"},
      {ej:{enun:"Incidencias diarias del autobús urbano una semana: lunes 5, martes 6, miércoles 2, jueves 5, viernes 8.",
        pasos:["$\\bar{x} = \\dfrac{5 + 6 + 2 + 5 + 8}{5} = \\dfrac{26}{5} = 5,2$"], res:"De media, 5,2 incidencias al día."}},
      {nota:["La media puede ser un número que no está entre los datos, y puede tener decimales aunque los datos no los tengan."]}
    ]},
    { titulo:"La moda", cuerpo:[
      {def:["La <b>moda</b> $Mo$ es el dato que más se repite."], etq:"Moda"},
      {ej:{enun:"Plazas libres en una estación de bicis, contadas 11 veces: 1, 2, 2, 3, 4, 5, 6, 7, 7, 7, 8.",
        pasos:["El 7 sale 3 veces, más que ningún otro."], res:"$Mo = 7$"}},
      {p:"Si dos datos empatan, hay dos modas (<b>bimodal</b>). Si no se repite ninguno, no hay moda. En una variable cualitativa, la moda es la única que se puede calcular."}
    ]},
    { titulo:"La mediana", cuerpo:[
      {def:["La <b>mediana</b> $Me$ es el dato del centro cuando los datos están <b>ordenados</b>: deja la mitad por debajo y la mitad por encima."], etq:"Mediana"},
      {cols:[
        [{ej:{etq:"N impar", enun:"Minutos hasta el trabajo de 5 personas: 45, 58, 16, 29, 38.",
          pasos:["Ordeno: 16, 29, 38, 45, 58.", "El del centro: lugar $\\dfrac{5 + 1}{2} = 3$"], res:"$Me = 38$ min"}}],
        [{ej:{etq:"N par", enun:"Retraso del autobús en 6 días: 4, 0, 7, 3, 2, 8.",
          pasos:["Ordeno: 0, 2, 3, 4, 7, 8.", "Hay dos en el centro: 3 y 4. Hago su media: $\\dfrac{3 + 4}{2} = 3,5$"], res:"$Me = 3,5$ min"}}]
      ]}
    ]},
    { titulo:"Con una tabla de frecuencias", cuerpo:[
      {formula:"\\bar{x} = \\dfrac{\\sum x_i \\cdot n_i}{N}"},
      {ej:{enun:"Árboles por calle: 0 (3 calles), 1 (6), 2 (7), 3 (3), 4 (1).",
        pasos:[tm([0,1,2,3,4],[3,6,7,3,1]),
               "Media: $\\dfrac{33}{20} = 1,65$ árboles",
               "Mediana: $N = 20$ → lugares 10.º y 11.º. Con la $N_i$: los dos están en el 2 (lugares 10 al 16) → $Me = 2$",
               "Moda: la $n_i$ más grande, 7 → $Mo = 2$"],
        res:"Media 1,65, mediana 2 y moda 2."}}
    ]},
    { titulo:"El dato que falta", cuerpo:[
      {ej:{enun:"Ana tiene un 6, un 7, un 5 y un 8. ¿Qué nota necesita en el quinto examen para tener de media un 7?",
        pasos:["Media 7 con 5 notas → la suma tiene que ser $7 \\cdot 5 = 35$", "Ya tiene $6 + 7 + 5 + 8 = 26$", "Le falta $35 - 26 = 9$"], res:"Necesita un <b>9</b>."}},
      {def:["Media por $N$ = suma de todos los datos."], etq:"Método"}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Calcular la mediana sin ordenar</b>: el del centro de la lista desordenada no es la mediana."], etq:"Error 1"},
      {aviso:["<b>En una tabla, dividir entre el número de filas</b>: se divide entre $N$, el total de datos."], etq:"Error 2"},
      {aviso:["<b>Dar como moda la frecuencia</b>: la moda es el dato (2 árboles), no cuántas veces sale (7)."], etq:"Error 3"}
    ]},
    { titulo:"Resumen", cuerpo:[
      {resumen:[{lista:["Media: sumo todos y divido entre $N$. Con tabla, $\\dfrac{\\sum x_i \\cdot n_i}{N}$.",
        "Mediana: ordeno. $N$ impar: el del centro. $N$ par: la media de los dos del centro.",
        "Moda: el que más se repite. Con palabras, solo hay moda.",
        "El dato que falta: media · $N$ = suma."]}]},
      {estudio:[
        {comp:{q:"Datos: 4, 6, 8, 10. Media =", sol:7, explic:"$\\dfrac{28}{4} = 7$", pista:"Suma y divide entre 4."}},
        {comp:{q:"Datos: 3, 9, 5, 1, 7. Mediana =", sol:5, explic:"Ordenados: 1, 3, 5, 7, 9.", pista:"¡Ordena primero!"}},
        {comp:{q:"Datos: 2, 4, 6, 10. Mediana =", sol:5, explic:"$\\dfrac{4 + 6}{2} = 5$", pista:"$N$ par: media de los dos del centro."}},
        {comp:{q:"Datos: 1, 3, 3, 5, 3, 2. Moda =", sol:3, explic:"El 3 sale 3 veces.", pista:"El que más se repite."}}
      ]}
    ]}
  ]
});
})();
