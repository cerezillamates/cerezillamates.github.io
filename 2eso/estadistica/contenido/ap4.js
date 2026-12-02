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
      pasos:["Cuento: amarillo 4, marrón 3, azul 2, verde 1.", "La moda es el que más se repite: amarillo.",
             "Es una variable cualitativa: no se pueden sumar colores. No hay media ni mediana."],
      res:"$Mo =$ <b>amarillo</b>. No hay media." },
    { nivel:"Aplicación", min:5,
      enun:"Kilos de basura que tira una familia en 8 días: 6, 8, 5, 9, 8, 6, 10, 4. Calcula la media, la mediana, la moda y el rango.",
      pasos:["$\\bar{x} = \\dfrac{6 + 8 + 5 + 9 + 8 + 6 + 10 + 4}{8} = \\dfrac{56}{8} = 7$",
             "Ordeno: 4, 5, 6, 6, 8, 8, 9, 10. $N = 8$ es par → lugares 4.º y 5.º → $Me = \\dfrac{6 + 8}{2} = 7$",
             "El 6 y el 8 salen 2 veces: es <b>bimodal</b> → $Mo = 6$ y $Mo = 8$",
             "Rango: $10 - 4 = 6$"],
      res:"Media 7 kg, mediana 7 kg, modas 6 y 8 kg, rango 6 kg." },
    { nivel:"Práctica", min:6,
      enun:"Personas que viven en cada casa de una calle: 1 persona: 4 casas; 2: 6; 3: 5; 4: 3; 5: 2. Calcula la media, la mediana y la moda.",
      pasos:[tm([1,2,3,4,5],[4,6,5,3,2]),
             "Media: $\\bar{x} = \\dfrac{\\sum x_i \\cdot n_i}{N} = \\dfrac{53}{20} = 2,65$ personas",
             "Mediana: $N = 20$ es par → lugares 10.º y 11.º. En la $N_i$: el 10.º es un 2 (lugares 5 al 10) y el 11.º un 3 (lugares 11 al 15) → $Me = \\dfrac{2 + 3}{2} = 2,5$",
             "Moda: la $n_i$ más grande es 6 → $Mo = 2$"],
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
      res:"Por ejemplo <b>4, 4, 5, 8 y 9</b> farolas (también 4, 4, 5, 7, 10 o 4, 4, 5, 6, 11)." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"La media", cuerpo:[
      {def:["La <b>media</b> $\\bar{x}$ es lo que le tocaría a cada dato si lo repartiéramos todo a partes iguales."], etq:"Definición"},
      {formula:"\\bar{x} = \\dfrac{\\text{suma de todos los datos}}{N}"},
      {cols:[
        [{ej:{enun:"Incidencias del autobús urbano en una semana: lunes 5, martes 6, miércoles 2, jueves 5, viernes 8.",
          pasos:["Sumo todos los datos: $5 + 6 + 2 + 5 + 8 = 26$", "Divido entre el número de datos, $N = 5$: $\\bar{x} = \\dfrac{26}{5} = 5,2$"],
          res:"De media, 5,2 incidencias al día.", lineal:true}}],
        [{html:EST.barras(["L","M","X","J","V"],[5,6,2,5,8],{eje:"incidencias", linea:5.2, lineaT:"media 5,2", titulo:"incidencias del autobús"})}]
      ]},
      {p:"Lo que sobra por encima de la línea llena lo que falta por debajo. La media puede tener decimales aunque los datos no los tengan."}
    ]},
    { titulo:"La mediana", cuerpo:[
      {def:["La <b>mediana</b> $Me$ es el dato que queda en el centro cuando los datos están <b>ordenados</b>: la mitad está por debajo y la mitad por encima."], etq:"Definición"},
      {html:`<ol class="lista"><li>Ordeno los datos de menor a mayor.</li><li>Si $N$ es <b>impar</b>, la mediana es el dato del lugar $\\dfrac{N + 1}{2}$.</li><li>Si $N$ es <b>par</b>, hay dos datos en el centro: la mediana es su media.</li></ol>`},
      {cols:[
        [{ej:{etq:"N impar", enun:"Minutos hasta el trabajo de 5 personas: 45, 58, 16, 29, 38.", pasos:["Ordeno. Lugar $\\dfrac{5 + 1}{2} = 3$."+EST.fila([16,29,38,45,58],[2],true)], res:"$Me = 38$ min", lineal:true}}],
        [{ej:{etq:"N par", enun:"Retraso del autobús en 6 días: 4, 0, 7, 3, 2, 8.", pasos:["Ordeno. En el centro, el 3.º y el 4.º."+EST.fila([0,2,3,4,7,8],[2,3],true), "$Me = \\dfrac{3 + 4}{2} = 3,5$"], res:"$Me = 3,5$ min", lineal:true}}]
      ]}
    ]},
    { titulo:"La moda", cuerpo:[
      {def:["La <b>moda</b> $Mo$ es el dato que más se repite."], etq:"Definición"},
      {ej:{enun:"Plazas libres en una estación de bicis, contadas 11 veces a lo largo del día: 1, 2, 2, 3, 4, 5, 6, 7, 7, 7, 8.",
        pasos:["El 7 sale 3 veces, más que ningún otro."+EST.fila([1,2,2,3,4,5,6,7,7,7,8],[7,8,9])], res:"$Mo = 7$ plazas", lineal:true}},
      {p:"Si dos datos empatan, hay dos modas: es <b>bimodal</b>. Si no se repite ninguno, no hay moda. Con palabras (transporte, color del contenedor) solo hay moda."}
    ]},
    { titulo:"Con una tabla de frecuencias", cuerpo:[
      {p:"Cuando los datos vienen en una tabla, cada valor $x_i$ sale $n_i$ veces."},
      {def:[`<ol class="lista"><li>Añado la columna $N_i$ y la columna $x_i \\cdot n_i$.</li><li>Media: $\\bar{x} = \\dfrac{\\sum x_i \\cdot n_i}{N}$ (la suma de la última columna entre $N$).</li><li>Mediana: calculo el lugar del centro y lo busco en la columna $N_i$. O, con el % acumulado, el primer valor que llega al 50 % (si es justo el 50 %, la media de ese valor y el siguiente).</li><li>Moda: el valor con la $n_i$ más grande.</li></ol>`], etq:"Método"}
    ]},
    { titulo:"Con una tabla: ejemplo", cuerpo:[
      {ej:{enun:"Árboles por calle en 20 calles: 0 (3 calles), 1 (6), 2 (7), 3 (3), 4 (1).",
        pasos:[tm([0,1,2,3,4],[3,6,7,3,1], true),
               "Media: $\\dfrac{33}{20} = 1,65$ árboles",
               "Mediana: $N = 20$ es par → lugares 10.º y 11.º. En la $N_i$: hasta el 1 llego al lugar 9 y hasta el 2, al 16. Los dos están en el 2 → $Me = 2$",
               "Con el % acumulado: 15 %, 45 %, 80 %… El primero que llega al 50 % es el del 2 → $Me = 2$ ✓", "Moda: la $n_i$ más grande es 7 → $Mo = 2$"],
        res:"Media 1,65, mediana 2 y moda 2 árboles."}}
    ]},
    { titulo:"El dato que falta", cuerpo:[
      {def:["Media · $N$ = suma de todos los datos. Calculo la suma que necesito y le resto la que ya tengo."], etq:"Método"},
      {ej:{enun:"Un barrio ha reciclado 6, 7, 5 y 8 kg de papel en cuatro semanas. ¿Cuántos kilos tiene que reciclar la quinta para tener de media 7 kg?",
        pasos:["Con 5 semanas y media 7, la suma tiene que ser $7 \\cdot 5 = 35$ kg.", "Ya lleva $6 + 7 + 5 + 8 = 26$ kg.", "Le faltan $35 - 26 = 9$ kg."],
        res:"Tiene que reciclar 9 kg.", lineal:true}}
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
        {comp:{q:"Kilos de basura: 4, 6, 8, 10. Media =", sol:7, explic:"$\\dfrac{28}{4} = 7$", pista:"Suma y divide entre 4."}},
        {comp:{q:"Minutos de espera: 3, 9, 5, 1, 7. Mediana =", sol:5, explic:"Ordenados: 1, 3, 5, 7, 9.", pista:"¡Ordena primero!"}},
        {comp:{q:"Bicis aparcadas: 2, 4, 6, 10. Mediana =", sol:5, explic:"$\\dfrac{4 + 6}{2} = 5$", pista:"$N$ par: media de los dos del centro."}},
        {comp:{q:"Contenedores llenos: 1, 3, 3, 5, 3, 2. Moda =", sol:3, explic:"El 3 sale 3 veces.", pista:"El que más se repite."}}
      ]}
    ]}
  ]
});
})();
