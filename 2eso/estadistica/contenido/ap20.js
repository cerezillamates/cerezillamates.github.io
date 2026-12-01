/* 2.º ESO · Estadística · REPASO PARA EL CONTROL
   Clase: modelo de control (10 puntos). Ejercicios de repaso: un ejemplo de cada tipo de problema que puede salir. */
(function(){
const F = EST.F;
function tf(xs, ns, acum){ const N = ns.reduce((a,b)=>a+b,0); let acc = 0;
  return EST.tabla(["$x_i$","$n_i$"].concat(acum?["$N_i$"]:[],["$f_i$","%"]), xs.map((x,i)=>{ acc += ns[i]; return [x, ns[i]].concat(acum?[acc]:[],[F(ns[i]/N,4), F(ns[i]/N*100,2)+" %"]); }), ["Total",N].concat(acum?[""]:[],["1","100 %"])); }
function tm(xs, ns){ let acc = 0, S = 0; const N = ns.reduce((a,b)=>a+b,0);
  return EST.tabla(["$x_i$","$n_i$","$N_i$","$x_i \\cdot n_i$"], xs.map((x,i)=>{ acc += ns[i]; S += x*ns[i]; return [x, ns[i], acc, F(x*ns[i])]; }), ["Total",N,"",F(S)]); }

TEMA.registrar({
  num: "R", pref: "R", seccion: "Repaso para el control",
  titulo: "Repaso para el control",

  clase: [
    { nivel:"1 p", min:4,
      enun:"Para saber cuántas horas de deporte hacen a la semana los 480 alumnos de un instituto, se pregunta a 60. ¿Cuál es la población? ¿Y la muestra? ¿Cuál es la variable y de qué tipo es?",
      pasos:["Población: los 480 alumnos.", "Muestra: los 60 alumnos a los que se pregunta.", "Variable: horas de deporte a la semana. Se mide: cuantitativa continua."],
      res:"480 alumnos, 60 alumnos y horas de deporte (cuantitativa continua)." },
    { nivel:"1 p", min:3,
      enun:"Di el tipo de cada variable: <b>a)</b> La calle donde vives <b>b)</b> El número de farolas fundidas de una calle <b>c)</b> El ruido de tu calle: poco, normal o mucho <b>d)</b> Los litros de agua que gasta una casa al día",
      pasos:["<b>a)</b> Cualitativa nominal", "<b>b)</b> Cuantitativa discreta (se cuenta)", "<b>c)</b> Cualitativa ordinal (tiene orden)", "<b>d)</b> Cuantitativa continua (se mide)"],
      res:"a) nominal, b) discreta, c) ordinal y d) continua." },
    { nivel:"2 p", min:7,
      enun:"Días a la semana que 20 familias sacan el reciclaje: 2, 1, 3, 0, 2, 4, 1, 2, 3, 2, 1, 4, 0, 2, 3, 1, 2, 4, 3, 1. Haz la tabla de frecuencias con $n_i$, $N_i$, $f_i$ y %.",
      pasos:["Cuento cada valor. $N = 20$.", tf([0,1,2,3,4],[2,5,6,4,3],true), "Compruebo: las $n_i$ suman 20 y los % suman 100 ✓"],
      res:"La tabla de arriba. Lo más frecuente es 2 días (30 %)." },
    { nivel:"1,5 p", min:5,
      enun:"Medio de transporte de 36 alumnos: andando 15, autobús 9, coche 8 y bici 4. Calcula el ángulo de cada sector y dibuja el diagrama de sectores.",
      pasos:["$360° : 36 = 10°$ cada alumno", "Andando 150°, autobús 90°, coche 80° y bici 40°", "Compruebo: $150 + 90 + 80 + 40 = 360°$ ✓", EST.sectores(["Andando","Autobús","Coche","Bici"],[15,9,8,4])],
      res:"150°, 90°, 80° y 40°." },
    { nivel:"2 p", min:6,
      enun:"Con la tabla del ejercicio 3 (0 días: 2 familias; 1: 5; 2: 6; 3: 4; 4: 3), calcula la media, la mediana, la moda y el rango.",
      pasos:[tm([0,1,2,3,4],[2,5,6,4,3]),
             "Media: $\\bar{x} = \\dfrac{41}{20} = 2,05$ días",
             "Mediana: $N = 20$ → lugares 10.º y 11.º. Los dos en el 2 (lugares 8 al 13) → $Me = 2$",
             "Moda: $Mo = 2$ (6 familias). Rango: $4 - 0 = 4$ días"],
      res:"Media 2,05 días, mediana 2, moda 2 y rango 4." },
    { nivel:"1 p", min:3,
      enun:"Carlos tiene un 6, un 8 y un 7. ¿Qué nota necesita en el cuarto examen para tener de media un 7,5?",
      pasos:["Media 7,5 con 4 notas → la suma tiene que ser $7,5 \\cdot 4 = 30$", "Ya tiene $6 + 8 + 7 = 21$", "Le falta $30 - 21 = 9$"],
      res:"Necesita un <b>9</b>." },
    { nivel:"1,5 p", min:5,
      enun:"Kilos de basura que tiran 7 casas en una semana: 2, 3, 2, 4, 3, 2, 20. Calcula la media y la mediana. ¿Cuál representa mejor lo que tira una casa normal? ¿Por qué?",
      pasos:["$\\bar{x} = \\dfrac{36}{7} \\approx 5,14$ kg",
             "Ordeno: 2, 2, 2, 3, 3, 4, 20 → lugar 4 → $Me = 3$ kg",
             "El 20 es un dato atípico (quizá una obra): sube la media, pero no la mediana."],
      res:"La <b>mediana</b> (3 kg): seis de siete casas tiran 4 kg o menos." }
  ],

  casa: [
    { nivel:"Población y muestra", enun:"Para conocer la opinión de los 2500 vecinos sobre el parque nuevo, se pregunta a 250 elegidos al azar. ¿Población? ¿Muestra? ¿Variable y tipo?",
      pasos:["Población: los 2500 vecinos.", "Muestra: los 250 vecinos.", "Variable: opinión sobre el parque. Con palabras (mal, bien…): cualitativa ordinal."], res:"2500 vecinos, 250 vecinos y la opinión (cualitativa ordinal)." },
    { nivel:"¿Representativa?", enun:"Para saber si los jóvenes del pueblo usan la bici, preguntamos a los que están en el aparcabicis. ¿Es representativa? ¿Cómo lo harías mejor?",
      pasos:["No: en el aparcabicis solo hay gente que usa la bici.", "Mejor: sortear jóvenes de todos los barrios y edades."], res:"No es representativa." },
    { nivel:"Tabla cualitativa", enun:"Color del contenedor que más se llena en 20 días: amarillo 8, azul 5, marrón 4 y verde 3. Haz la tabla con $n_i$, $f_i$ y %.",
      pasos:[tf(["Amarillo","Azul","Marrón","Verde"],[8,5,4,3]), "No tiene orden: no se acumula."], res:"Amarillo 40 %, azul 25 %, marrón 20 % y verde 15 %." },
    { nivel:"Tabla con huecos", enun:"Bicis por familia ($N = 40$). $x_i$: 0, 1, 2, 3. $n_i$: 8, ?, ?, 4. %: 20 %, 45 %, ?, 10 %.",
      pasos:["% que falta: $100 - 20 - 45 - 10 = 25\\,\\%$", "$x = 1$: $0,45 \\cdot 40 = 18$", "$x = 2$: $0,25 \\cdot 40 = 10$", "Compruebo: $8 + 18 + 10 + 4 = 40$ ✓"], res:"Faltan 18, 10 y el 25 %." },
    { nivel:"Leer un histograma", enun:"Minutos que tardan unos alumnos en llegar:"+EST.histo(["0","5","10","15","20"],[4,10,8,3],{titulo:"minutos"})+"¿Cuántos alumnos hay? ¿Qué % tarda 10 minutos o más?",
      pasos:["$4 + 10 + 8 + 3 = 25$ alumnos", "10 minutos o más: $8 + 3 = 11$ → $\\dfrac{11}{25} = 0,44$ → 44 %"], res:"25 alumnos; el 44 % tarda 10 minutos o más." },
    { nivel:"Media, mediana y moda en tabla", enun:"Veces que 25 alumnos han ido a la biblioteca este mes: 3, 1, 2, 0, 2, 3, 1, 4, 2, 1, 0, 2, 3, 2, 1, 5, 2, 1, 3, 2, 0, 1, 2, 4, 2. Haz la tabla y calcula la media, la mediana y la moda.",
      pasos:[tm([0,1,2,3,4,5],[3,6,9,4,2,1]), "$\\bar{x} = \\dfrac{49}{25} = 1,96$ veces", "$N = 25$ → lugar 13. En la $N_i$, el 13 cae en el 2 (lugares 10 al 18) → $Me = 2$", "$Mo = 2$ (9 alumnos)"],
      res:"Media 1,96, mediana 2 y moda 2." },
    { nivel:"El dato que falta", enun:"Un equipo ha marcado 3, 1, 2 y 2 goles. ¿Cuántos tiene que marcar en el quinto partido para tener de media 2,4?",
      pasos:["Suma necesaria: $2,4 \\cdot 5 = 12$", "Lleva $3 + 1 + 2 + 2 = 8$", "Le faltan $12 - 8 = 4$"], res:"<b>4 goles</b>." },
    { nivel:"Comparar dos grupos", enun:"Minutos de espera en dos paradas durante 5 días. Parada A: 6, 7, 5, 6, 6. Parada B: 1, 12, 3, 10, 4. Calcula la media y el rango. ¿En cuál sabes mejor lo que vas a esperar?",
      pasos:["A: $\\bar{x} = \\dfrac{30}{5} = 6$ min, rango $7 - 5 = 2$ min", "B: $\\bar{x} = \\dfrac{30}{5} = 6$ min, rango $12 - 1 = 11$ min"], res:"Misma media; en la <b>A</b> se espera siempre parecido (menos rango)." },
    { nivel:"Hoja de cálculo", enun:"Los datos están en A2:A31. Escribe las fórmulas para $N$, la media, la mediana, la moda y el rango.",
      pasos:["<code>=CONTAR(A2:A31)</code>", "<code>=PROMEDIO(A2:A31)</code>", "<code>=MEDIANA(A2:A31)</code>", "<code>=MODA(A2:A31)</code>", "<code>=MAX(A2:A31)-MIN(A2:A31)</code>"], res:"Las cinco fórmulas de arriba." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"¿Qué me piden?", cuerpo:[
      {html:EST.tabla(["Si me piden…","hago…"],[
        ["población, muestra, tipo","todos / la parte. Palabras: cualitativa (nominal u ordinal). Números: se cuenta → discreta; se mide → continua."],
        ["la tabla","$n_i$, $N_i$ (si hay orden), $f_i = \\dfrac{n_i}{N}$ y % $= f_i \\cdot 100$"],
        ["un gráfico","barras (separadas), sectores ($360° : N$ cada dato), histograma (pegadas)"],
        ["la media","$\\bar{x} = \\dfrac{\\sum x_i \\cdot n_i}{N}$"],
        ["mediana y moda","ordeno; el del centro. Moda: la que más se repite"],
        ["el dato que falta","media · $N$ = suma"],
        ["qué medida es mejor","con atípicos, la mediana"]], null, "tw")}
    ]},
    { titulo:"Antes de entregar el control", cuerpo:[
      {def:[{lista:[
        "¿Las $n_i$ suman $N$? ¿Los % suman 100? ¿Los ángulos, 360°?",
        "¿He <b>ordenado</b> los datos antes de la mediana?",
        "¿La media está entre el dato menor y el mayor?",
        "¿He dado la solución en una frase, con unidades?"
      ]}], etq:"Lista de comprobación"}
    ]}
  ]
});
})();
