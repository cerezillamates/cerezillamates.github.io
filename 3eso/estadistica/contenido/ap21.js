/* 3.º ESO · Estadística · BATERÍA PARA EL TRABAJO FINAL (en este tema no hay examen)
   20 ejercicios en el orden del trabajo: preparar, limpiar, tabla, gráficos, medidas (con cuartiles, σ y CV) y conclusiones.
   Cuartiles con el método de clase. Ninguno repite los de la explicación ni los de clase. */
(function(){
const F = EST.F;
function tf(xs, ns, acum){ const N = ns.reduce((a,b)=>a+b,0); let acc = 0;
  return EST.tabla(["$x_i$","$n_i$"].concat(acum?["$N_i$"]:[],["$f_i$","%"]), xs.map((x,i)=>{ acc += ns[i]; return [x, ns[i]].concat(acum?[acc]:[],[F(ns[i]/N,4), F(ns[i]/N*100,2)+" %"]); }), ["Total",N].concat(acum?[""]:[],["1","100 %"])); }
const P = "1. Preparar la encuesta", L = "2. Ordenar y limpiar", T = "3. La tabla", G = "4. Los gráficos", M = "5. Las medidas", C = "6. Concluir y el vídeo";
const tempT = EST.tabla(["°C","$x_i$","$n_i$","$N_i$","$f_i$","%","$x_i \\cdot n_i$","$x_i^2 \\cdot n_i$"],[
  ["[20, 24)",22,2,2,"0,0833","8,33 %",44,968],["[24, 28)",26,5,7,"0,2083","20,83 %",130,3380],["[28, 32)",30,9,16,"0,375","37,5 %",270,8100],
  ["[32, 36)",34,6,22,"0,25","25 %",204,6936],["[36, 40)",38,2,24,"0,0833","8,33 %",76,2888]],["Total","",24,"","1","100 %",724,22272]);

TEMA.registrar({
  num: "B", pref: "B", seccion: "Batería para el trabajo final", bateria: true,
  titulo: "Batería para el trabajo final",

  casa: [
    { nivel:P, enun:"Un grupo pregunta: «¿Haces mucho deporte?». ¿Qué problema tiene? Escribe una pregunta cuantitativa y otra cualitativa ordinal mejores.",
      pasos:["«Mucho» depende de cada uno: las respuestas no se pueden comparar.", "Cuantitativa continua: «¿Cuántos minutos de deporte haces a la semana?»", "Cualitativa ordinal: «¿Cuántos días haces deporte: ninguno, 1 o 2, 3 o 4, 5 o más?»"],
      res:"Hay que preguntar algo que se pueda medir o contar, o dar opciones con orden." },
    { nivel:P, enun:"El instituto tiene 600 alumnos en 6 cursos de 100. Queréis una muestra de 30. ¿Qué porcentaje es? ¿Cómo la elegís para que sea representativa?",
      pasos:["$\\dfrac{30}{600} \\cdot 100 = 5\\,\\%$", "Para que estén todos los cursos: 5 alumnos de cada curso ($6 \\cdot 5 = 30$).", "En cada curso, los 5 se sortean con la lista."],
      res:"El 5 %: 5 alumnos sorteados de cada curso." },
    { nivel:L, enun:"Temperaturas apuntadas (°C): 24, 25, 23, 250, 26, 24. Calcula la media con el 250 y después de corregirlo (era 25). ¿Qué ha pasado?",
      pasos:["Con el error: $\\bar{x} = \\dfrac{372}{6} = 62$ °C: imposible.", "Corregido: $\\bar{x} = \\dfrac{24 + 25 + 23 + 25 + 26 + 24}{6} = \\dfrac{147}{6} = 24,5$ °C"],
      res:"Un solo dato mal escrito cambia la media de 24,5 a 62 °C: hay que limpiar antes de calcular." },
    { nivel:L, enun:"Respuestas a «¿Cuánto tardas en llegar?»: 15 min, 0,5 h, 1 h, 20 min, 45 min. Ponlo todo en minutos y calcula la media.",
      pasos:["0,5 h = 30 min y 1 h = 60 min.", "Datos: 15, 30, 60, 20, 45.", "$\\bar{x} = \\dfrac{170}{5} = 34$ min"],
      res:"Media: <b>34 min</b>. En la encuesta, pon la unidad: «en minutos»." },
    { nivel:L, enun:"Minutos que tardan 10 alumnos: 8, 10, 12, 12, 14, 15, 15, 18, 20, 55. El de 55 vive en una aldea. ¿Es atípico? ¿Lo quitáis?",
      pasos:["$Q_1$: $10 \\cdot 0,25 = 2,5$ → lugar 3.º → 12. $Q_3$: $10 \\cdot 0,75 = 7,5$ → lugar 8.º → 18.", "$RI = 18 - 12 = 6$. Límite de arriba: $18 + 1,5 \\cdot 6 = 27$.", "55 pasa de 27: es atípico.", "Pero es un dato <b>real</b>: no se quita. Se explica y se usa la mediana: $Me = \\dfrac{14 + 15}{2} = 14,5$ min."],
      res:"Es atípico, pero es real: se deja y se da la mediana (14,5 min)." },
    { nivel:T, enun:"Bancos en 16 calles (grupo 4): 0, 2, 1, 1, 3, 0, 2, 1, 4, 1, 2, 0, 1, 3, 1, 2. Haz la tabla con $n_i$, $N_i$, $f_i$ y %.",
      pasos:[tf([0,1,2,3,4],[3,6,4,2,1],true), "Compruebo: las $n_i$ suman 16 ✓"],
      res:"Lo más frecuente es 1 banco (37,5 %)." },
    { nivel:T, enun:"Temperatura al sol (°C) a las 12 durante 24 días, agrupada: [20, 24) 2, [24, 28) 5, [28, 32) 9, [32, 36) 6 y [36, 40) 2. Haz la tabla con marcas de clase, $N_i$, $f_i$, % y las columnas para la media y la varianza.",
      pasos:["Marca de clase: el centro, $\\dfrac{20 + 24}{2} = 22$, y así todas.", tempT],
      res:"La tabla de arriba: la usamos en B.9 y B.12." },
    { nivel:T, enun:"Ruido en la calle, opinión de 40 vecinos: poco 6, normal 14, bastante 12, mucho 8. Haz la tabla con $N_i$. ¿Qué % nota «bastante» o «mucho»?",
      pasos:[tf(["Poco","Normal","Bastante","Mucho"],[6,14,12,8],true), "«Bastante» o «mucho»: $12 + 8 = 20$ → $\\dfrac{20}{40} = 0,5$ → 50 %"],
      res:"El <b>50 %</b> nota bastante o mucho ruido." },
    { nivel:G, enun:"Dibuja el histograma y el polígono de las temperaturas de B.7.",
      pasos:["Barras pegadas; el polígono une las marcas de clase.", EST.histo(["20","24","28","32","36","40"],[2,5,9,6,2],{poligono:true, titulo:"temperatura al sol (°C)"})],
      res:"El gráfico de arriba." },
    { nivel:G, enun:"Dibuja el diagrama de caja de los minutos de B.5 (8, 10, 12, 12, 14, 15, 15, 18, 20, 55), con el 55 como dato atípico.",
      pasos:["$Q_1 = 12$, $Me = 14,5$, $Q_3 = 18$.", "El bigote de arriba llega al mayor dato que no es atípico: 20. El 55 se dibuja como un punto suelto.", EST.caja(8,12,14.5,18,20,{titulo:"minutos (el 55, punto aparte)"})],
      res:"Caja de 12 a 18, mediana 14,5, bigotes de 8 a 20 y el 55 aparte." },
    { nivel:G, enun:"¿Qué gráfico usa cada grupo? <b>1)</b> Cómo vienen al instituto <b>2)</b> Temperatura al sol, 24 días agrupados <b>3)</b> Gramos de basura de cada tipo en una semana <b>4)</b> Bancos por calle",
      pasos:["<b>1)</b> Sectores o barras: cualitativa.", "<b>2)</b> Histograma y polígono: intervalos.", "<b>3)</b> Sectores: reparto de un total.", "<b>4)</b> Barras: discreta. Y una caja para comparar calles."],
      res:"1) sectores, 2) histograma, 3) sectores y 4) barras." },
    { nivel:M, enun:"Con la tabla de B.7, calcula la media, la desviación típica y el CV. ¿Es grande la dispersión?",
      pasos:["$\\bar{x} = \\dfrac{724}{24} \\approx 30,17$ °C", "$\\sigma^2 = \\dfrac{22\\,272}{24} - 30,17^2 = 928 - 910,03 \\approx 17,97$", "$\\sigma = \\sqrt{17,97} \\approx 4,24$ °C", "$CV = \\dfrac{4,24}{30,17} \\approx 0,14$ → 14 %, menos del 30 %"],
      res:"$\\bar{x} \\approx 30,17$ °C, $\\sigma \\approx 4,24$ °C y CV 0,14: dispersión pequeña." },
    { nivel:M, enun:"Gramos de basura de clase en 12 días: 320, 410, 280, 500, 350, 390, 300, 450, 380, 600, 340, 360. Calcula los cuartiles y el rango intercuartílico. ¿Hay algún día atípico?",
      pasos:["Ordeno: 280, 300, 320, 340, 350, 360, 380, 390, 410, 450, 500, 600", "$Q_1$: $12 \\cdot 0,25 = 3$ → media del 3.º y el 4.º: $\\dfrac{320 + 340}{2} = 330$", "$Me$: $12 \\cdot 0,5 = 6$ → $\\dfrac{360 + 380}{2} = 370$", "$Q_3$: $12 \\cdot 0,75 = 9$ → $\\dfrac{410 + 450}{2} = 430$",
             "$RI = 100$. Límites: $330 - 150 = 180$ y $430 + 150 = 580$. El 600 pasa."],
      res:"$Q_1 = 330$, $Me = 370$, $Q_3 = 430$ g. El día de <b>600 g</b> es atípico." },
    { nivel:M, enun:"Temperatura a las 12 durante 8 días. Al sol: 32, 34, 31, 35, 33, 30, 34, 35. A la sombra: 25, 26, 24, 27, 25, 26, 24, 27. Calcula la media, la σ y el CV de cada uno.",
      pasos:["Sol: $\\bar{x} = \\dfrac{264}{8} = 33$. $\\sigma^2 = \\dfrac{8736}{8} - 33^2 = 1092 - 1089 = 3$ → $\\sigma \\approx 1,73$. $CV \\approx 0,05$",
             "Sombra: $\\bar{x} = \\dfrac{204}{8} = 25,5$. $\\sigma^2 = \\dfrac{5212}{8} - 25,5^2 = 651,5 - 650,25 = 1,25$ → $\\sigma \\approx 1,12$. $CV \\approx 0,04$",
             "Diferencia de medias: $33 - 25,5 = 7,5$ °C"],
      res:"Los dos son muy regulares; a la sombra hace de media <b>7,5 °C menos</b>." },
    { nivel:M, enun:"Vuestros minutos están en B2:B31 de la plantilla de Excel. Escribe las fórmulas de la media, la mediana, la desviación típica, el rango y el % de alumnos que tardan 20 minutos o más.",
      pasos:["<code>=PROMEDIO(B2:B31)</code> · <code>=MEDIANA(B2:B31)</code>", "<code>=DESVEST.P(B2:B31)</code>: la de toda la población, nuestra σ.", "<code>=MAX(B2:B31)-MIN(B2:B31)</code>", "<code>=CONTAR.SI(B2:B31;\">=20\")/30</code> con formato %"],
      res:"Las fórmulas de arriba (DESVEST.P, no DESVEST)." },
    { nivel:M, enun:"Con la calculadora, datos 2, 4, 6, 8. Sale $\\sigma_x \\approx 2,24$ y $s_x \\approx 2,58$. ¿Cuál ponéis en el trabajo? Compruébalo a mano.",
      pasos:["A mano: $\\bar{x} = 5$ y $\\sigma^2 = \\dfrac{4 + 16 + 36 + 64}{4} - 25 = 30 - 25 = 5$ → $\\sigma = \\sqrt5 \\approx 2,24$", "Es $\\sigma_x$. La $s_x$ divide entre $N - 1$: es otra."],
      res:"$\\sigma_x \\approx 2,24$." },
    { nivel:M, enun:"Con la tabla de los bancos de B.6 (0: 3; 1: 6; 2: 4; 3: 2; 4: 1), calcula la media, la mediana, la moda, la σ y el CV.",
      pasos:["$\\bar{x} = \\dfrac{0 + 6 + 8 + 6 + 4}{16} = \\dfrac{24}{16} = 1,5$ bancos", "$N = 16$ → lugares 8.º y 9.º. Con $N_i$ (3, 9…) los dos están en el 1 → $Me = 1$. $Mo = 1$",
             "$\\sigma^2 = \\dfrac{0 + 6 + 16 + 18 + 16}{16} - 1,5^2 = 3,5 - 2,25 = 1,25$ → $\\sigma \\approx 1,12$", "$CV = \\dfrac{1,12}{1,5} \\approx 0,75$: dispersión grande"],
      res:"Media 1,5, mediana 1, moda 1, $\\sigma \\approx 1,12$ y CV 0,75: unas calles tienen muchos bancos y otras ninguno." },
    { nivel:C, enun:"Resultados de un grupo: media 19,5 min, mediana 16 min, $Q_3 = 25$ min, $\\sigma = 9,2$ min. ¿Verdadero o falso? <b>a)</b> «La mitad tarda 16 minutos o menos». <b>b)</b> «Casi todos tardan 19,5 minutos». <b>c)</b> «Un 25 % tarda 25 minutos o más».",
      pasos:["<b>a)</b> Verdadero: es la mediana.", "<b>b)</b> Falso: $CV = \\dfrac{9,2}{19,5} \\approx 0,47$, los datos están muy separados de la media.", "<b>c)</b> Verdadero: por encima de $Q_3$ queda el 25 %."],
      res:"a) Verdadero, b) falso y c) verdadero." },
    { nivel:C, enun:"De 60 alumnos, 15 vienen en coche y 3 en bici. Propuesta: con un carril bici, 6 de los del coche vendrían en bici. ¿Cómo cambian los porcentajes?",
      pasos:["Coche: antes $\\dfrac{15}{60} = 25\\,\\%$; después $\\dfrac{9}{60} = 15\\,\\%$", "Bici: antes $\\dfrac{3}{60} = 5\\,\\%$; después $\\dfrac{9}{60} = 15\\,\\%$"],
      res:"Coche del 25 % al <b>15 %</b>; bici del 5 % al <b>15 %</b>." },
    { nivel:C, enun:"Tenéis menos de 5 minutos y sois 4. Escribe el guion del vídeo: qué se ve, qué se dice y quién lo dice.",
      pasos:["0:00–0:30 (alumno 1): la pregunta y una imagen del pueblo.", "0:30–1:30 (alumno 2): cómo recogimos y limpiamos los datos.", "1:30–3:00 (alumno 3): tabla y gráficos, uno a uno.", "3:00–4:00 (alumno 4): las medidas y qué significan aquí.", "4:00–4:45 (todos): tres conclusiones con números y la propuesta."],
      res:"Cada uno habla algo más de un minuto y el vídeo dura menos de 5." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Cómo usar la batería", cuerpo:[
      {p:"En este tema no hay examen: se evalúa el trabajo final. Estos 20 ejercicios van en el orden del trabajo."},
      {html:EST.tabla(["Pasos del trabajo","Ejercicios"],[["1. Preparar la encuesta","B.1 y B.2"],["2. Ordenar y limpiar","B.3 a B.5"],["3. La tabla","B.6 a B.8"],["4. Los gráficos","B.9 a B.11"],["5. Las medidas","B.12 a B.17"],["6. Concluir y el vídeo","B.18 a B.20"]], null, "tw")},
      {html:`<p><a class="btn main" href="tareas.html?ap=21">Abrir la batería</a></p>`}
    ]}
  ]
});
})();
