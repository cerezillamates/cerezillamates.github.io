/* 3.º ESO · Estadística · BATERÍA PARA EL TRABAJO FINAL (en este tema no hay examen)
   Tipo test (bateria.html): 20 preguntas en el orden del trabajo. No se pasa hasta acertar; pista y retroalimentación.
   0,5 a la primera, 0,25 a la segunda, 0 después. Al final, nota y código para Moodle.
   Cuartiles con el método de clase. No repite los ejercicios de la explicación ni los de clase. */
(function(){
const P = "1. Pregunta y datos", L = "2. Ordenar y limpiar", T = "3. La tabla", G = "4. Los gráficos", M = "5. Las medidas", C = "6. Concluir y proponer";
const min10 = "Minutos que tardan 10 alumnos: 8, 10, 12, 12, 14, 15, 15, 18, 20, 55 (el de 55 vive en una aldea).";
const temp = EST.tabla(["°C","$x_i$","$n_i$","$N_i$","$x_i \\cdot n_i$","$x_i^2 \\cdot n_i$"],[
  ["[20, 24)",22,2,2,44,968],["[24, 28)",26,5,7,130,3380],["[28, 32)",30,9,16,270,8100],["[32, 36)",34,6,22,204,6936],["[36, 40)",38,2,24,76,2888]],["Total","",24,"",724,22272]);
const tempQ = "Temperatura al sol a las 12 durante 24 días:"+temp;
const bas = "Gramos de basura de clase en 12 días: 320, 410, 280, 500, 350, 390, 300, 450, 380, 600, 340, 360.";

TEMA.registrar({
  num: "B", pref: "B", seccion: "Batería para el trabajo final", bateria: true,
  titulo: "Batería para el trabajo final",

  test: [
    { sec:P, q:"Un grupo pregunta: «¿Haces mucho deporte?». ¿Qué pregunta es mejor para calcular la media y la desviación típica?",
      opciones:["«¿Haces mucho, normal o poco deporte?»","«¿Cuántos minutos de deporte haces a la semana?»","«¿Te gusta el deporte?»"], ok:1,
      retro:["Es cualitativa ordinal: no tiene media ni σ.",null,"Es una opinión, no una cantidad."],
      pista:"La media y la σ solo se calculan con números que se miden o se cuentan.",
      explic:"Los minutos a la semana son cuantitativa continua: se pueden calcular la media, la σ y los cuartiles." },
    { sec:P, q:"El instituto tiene 600 alumnos. Sorteáis 30, 5 de cada curso. ¿Qué porcentaje de la población es la muestra?", sol:5, unidad:"%",
      pista:"$\\dfrac{30}{600}$ y después por 100.",
      explic:"$\\dfrac{30}{600} \\cdot 100 = 5\\,\\%$" },
    { sec:L, q:"Temperaturas apuntadas (°C): 24, 25, 23, 250, 26, 24. El 250 era 25. ¿Cuál es la media después de corregirlo?", sol:24.5, unidad:"°C",
      pista:"Cambia el 250 por 25, suma los 6 datos y divide entre 6.", pista2:"$24 + 25 + 23 + 25 + 26 + 24 = 147$",
      explic:"$\\dfrac{147}{6} = 24,5$ °C. Con el error salía $\\dfrac{372}{6} = 62$ °C: por eso hay que limpiar antes de calcular." },
    { sec:L, q:"Respuestas a «¿Cuánto tardas en llegar?»: 15 min, 0,5 h, 1 h, 20 min, 45 min. ¿Cuál es la media en minutos?", sol:34, unidad:"min",
      pista:"Pasa las horas a minutos: 0,5 h = 30 min.", pista2:"Datos: 15, 30, 60, 20, 45.",
      explic:"$\\dfrac{15 + 30 + 60 + 20 + 45}{5} = \\dfrac{170}{5} = 34$ min" },
    { sec:L, q:min10+" Con el método de clase, $Q_1 = 12$ y $Q_3 = 18$. ¿A partir de qué valor un dato es atípico por arriba?", sol:27,
      pista:"$RI = Q_3 - Q_1$. El límite de arriba es $Q_3 + 1,5 \\cdot RI$.",
      explic:"$RI = 18 - 12 = 6$. Límite: $18 + 1,5 \\cdot 6 = 27$. El 55 es atípico." },
    { sec:L, q:min10+" El 55 es atípico. ¿Qué hacéis con él?",
      opciones:["Lo quitamos","Lo dejamos, lo explicamos y damos la mediana","Lo cambiamos por la media"], ok:1,
      retro:["Es un dato real: si lo quitas, escondes que hay alumnos que viven lejos.",null,"Inventar un dato nunca vale."],
      pista:"¿Es un error al apuntarlo o es un dato verdadero?",
      explic:"Es real: se deja. Un dato atípico no es un error: al limpiar solo se quitan los datos imposibles. Como sube mucho la media, se da también la mediana: $Me = \\dfrac{14 + 15}{2} = 14,5$ min." },
    { sec:T, q:"Bancos en 16 calles."+EST.datos([["Bancos $x_i$",0,1,2,3,4],["Calles $n_i$",3,6,4,2,1]])+"¿Qué porcentaje de calles tiene 2 bancos o menos?", sol:81.25, tol:0.011, unidad:"%",
      pista:"«2 o menos» es la frecuencia acumulada $N_i$ del 2.", pista2:"$3 + 6 + 4 = 13$ calles de 16.",
      explic:"$N_i = 13$ → $\\dfrac{13}{16} = 0,8125$ → 81,25 %" },
    { sec:T, q:tempQ+"¿Cuántos días hubo menos de 32 °C?", sol:16,
      pista:"Es la frecuencia acumulada $N_i$ del intervalo [28, 32).",
      explic:"$2 + 5 + 9 = 16$ días: la $N_i$ de [28, 32)." },
    { sec:T, q:"Ruido en la calle, opinión de 40 vecinos."+EST.datos([["Ruido","Poco","Normal","Bastante","Mucho"],["$n_i$",6,14,12,8]])+"¿Qué porcentaje nota «bastante» o «mucho» ruido?", sol:50, unidad:"%",
      pista:"Suma los dos y divide entre 40.",
      explic:"$12 + 8 = 20$ → $\\dfrac{20}{40} = 0,5$ → 50 %" },
    { sec:G, q:tempQ+"¿Qué gráfico usáis en el vídeo?",
      opciones:["Diagrama de barras separadas","Histograma con su polígono","Diagrama de sectores"], ok:1,
      retro:["Los datos están en intervalos seguidos: las barras van pegadas.",null,"Las temperaturas no se reparten como un total."],
      pista:"Datos agrupados en intervalos.",
      explic:"Intervalos → histograma (barras pegadas) y el polígono por las marcas de clase."+EST.histo(["20","24","28","32","36","40"],[2,5,9,6,2],{poligono:true, titulo:"temperatura (°C)"}) },
    { sec:G, q:min10+" En el diagrama de caja, el 55 se dibuja como un punto suelto. ¿Hasta qué valor llega el bigote de arriba?", sol:20,
      pista:"El bigote llega al mayor dato que no es atípico (el límite era 27).",
      explic:"El mayor dato que no pasa de 27 es 20."+EST.caja(8,12,14.5,18,20,{titulo:"minutos (el 55, punto aparte)"}) },
    { sec:M, q:tempQ+"Calcula la media (con dos decimales).", sol:30.17, tol:0.011, unidad:"°C",
      pista:"$\\bar{x} = \\dfrac{\\sum x_i \\cdot n_i}{N}$: la suma está en la tabla.",
      explic:"$\\bar{x} = \\dfrac{724}{24} \\approx 30,17$ °C" },
    { sec:M, q:tempQ+"Calcula la desviación típica σ (con dos decimales).", sol:4.24, tol:0.025, unidad:"°C",
      pista:"$\\sigma^2 = \\dfrac{\\sum x_i^2 \\cdot n_i}{N} - \\bar{x}^2$ y después la raíz.", pista2:"$\\dfrac{22\\,272}{24} = 928$. Usa la media sin redondear, $\\dfrac{724}{24}$: $\\bar{x}^2 \\approx 910,03$.",
      explic:"$\\sigma^2 = 928 - \\left(\\dfrac{724}{24}\\right)^2 \\approx 928 - 910,03 = 17,97$ → $\\sigma = \\sqrt{17,97} \\approx 4,24$ °C" },
    { sec:M, q:"Con $\\bar{x} \\approx 30,17$ °C y $\\sigma \\approx 4,24$ °C, ¿cuánto vale el coeficiente de variación? (con dos decimales)", sol:0.14, tol:0.006,
      pista:"$CV = \\dfrac{\\sigma}{\\bar{x}}$",
      explic:"$CV = \\dfrac{4,24}{30,17} \\approx 0,14$: menos del 30 %, dispersión pequeña." },
    { sec:M, q:bas+" Calcula $Q_3$ con el método de clase.", sol:430, unidad:"g",
      pista:"Ordena. $12 \\cdot 0,75 = 9$ es entero: media del lugar 9.º y el 10.º.", pista2:"Ordenados: 280, 300, 320, 340, 350, 360, 380, 390, 410, 450, 500, 600.",
      explic:"9.º = 410 y 10.º = 450 → $Q_3 = \\dfrac{410 + 450}{2} = 430$ g" },
    { sec:M, q:bas+" $Q_1 = 330$ g y $Q_3 = 430$ g. ¿Qué dato es atípico?", sol:600, unidad:"g",
      pista:"$RI = 100$. Calcula $Q_1 - 1,5 \\cdot RI$ y $Q_3 + 1,5 \\cdot RI$.",
      explic:"Límites: $330 - 150 = 180$ y $430 + 150 = 580$. Solo el <b>600</b> se sale." },
    { sec:M, q:"Vuestros 30 minutos están en A5:A34 de la plantilla de Excel. ¿Qué fórmula da nuestra desviación típica σ?",
      opciones:["<code>=DESVEST(A5:A34)</code>","<code>=DESVESTP(A5:A34)</code>","<code>=VAR.P(A5:A34)</code>"], ok:1,
      retro:["DESVEST divide entre $N - 1$: es la $s_x$ de la calculadora.",null,"VAR.P es la varianza $\\sigma^2$, no la σ."],
      pista:"Es la de toda la población (P).",
      explic:"<code>=DESVESTP</code> divide entre $N$: es nuestra σ (la $\\sigma_x$ de la calculadora)." },
    { sec:M, q:"Con la calculadora, datos 2, 4, 6, 8. Salen $\\sigma_x \\approx 2,24$ y $s_x \\approx 2,58$. ¿Cuál ponéis en el trabajo?",
      opciones:["$\\sigma_x \\approx 2,24$","$s_x \\approx 2,58$"], ok:0,
      retro:[null,"La $s_x$ divide entre $N - 1$; en clase usamos la σ de la población."],
      pista:"Compruébalo a mano: $\\sigma^2 = \\dfrac{\\sum x_i^2}{N} - \\bar{x}^2$.",
      explic:"$\\bar{x} = 5$ y $\\sigma^2 = \\dfrac{120}{4} - 25 = 5$ → $\\sigma = \\sqrt5 \\approx 2,24$: es $\\sigma_x$." },
    { sec:C, q:"Resultados de un grupo: media 19,5 min, mediana 16 min, $Q_3 = 25$ min y $\\sigma = 9,2$ min. ¿Qué conclusión es correcta?",
      opciones:["Casi todos tardan unos 19,5 minutos","La mitad tarda 16 minutos o menos","El 75 % tarda más de 25 minutos"], ok:1,
      retro:["$CV = \\dfrac{9,2}{19,5} \\approx 0,47$: los datos están muy separados de la media.",null,"Por encima de $Q_3$ queda el 25 %, no el 75 %."],
      pista:"¿Qué dice la mediana? ¿Y cuánto queda por encima de $Q_3$?",
      explic:"La mediana deja la mitad por debajo: la mitad tarda 16 minutos o menos." },
    { sec:C, q:"De 60 alumnos, 15 vienen en coche. Propuesta: con un carril bici, 6 de ellos vendrían en bici. ¿Qué porcentaje vendría entonces en coche?", sol:15, unidad:"%",
      pista:"Después vienen en coche $15 - 6$ alumnos. ¿Qué % es de 60?",
      explic:"$15 - 6 = 9$ → $\\dfrac{9}{60} = 0,15$ → 15 % (antes, 25 %)" }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"La batería", cuerpo:[
      {p:"En este tema no hay examen: se evalúa el trabajo final. La batería son 20 preguntas en el orden del trabajo."},
      {html:EST.tabla(["Pasos del trabajo","Preguntas"],[["1. Pregunta y datos","1 y 2"],["2. Ordenar y limpiar","3 a 6"],["3. La tabla","7 a 9"],["4. Los gráficos","10 y 11"],["5. Las medidas","12 a 18"],["6. Concluir y proponer","19 y 20"]], null, "tw")},
      {def:["No se pasa a la siguiente hasta acertar. 0,5 puntos a la primera, 0,25 a la segunda y 0 después. Al terminar sale la nota y un código: se pega en la tarea de Moodle."], etq:"Cómo funciona"},
      {html:`<p><a class="btn main" href="bateria.html">Abrir la batería</a></p>`}
    ]}
  ]
});
})();
