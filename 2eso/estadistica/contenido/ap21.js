/* 2.º ESO · Estadística · BATERÍA PARA EL TRABAJO FINAL (en este tema no hay examen)
   20 ejercicios en el orden del trabajo: preparar la encuesta, limpiar los datos, tabla, gráficos, medidas y conclusiones.
   Contextos de los cuatro grupos (ODS 11). Ninguno repite los de la explicación ni los de clase. */
(function(){
const F = EST.F;
function tf(xs, ns, acum){ const N = ns.reduce((a,b)=>a+b,0); let acc = 0;
  return EST.tabla(["$x_i$","$n_i$"].concat(acum?["$N_i$"]:[],["$f_i$","%"]), xs.map((x,i)=>{ acc += ns[i]; return [x, ns[i]].concat(acum?[acc]:[],[F(ns[i]/N,4), F(ns[i]/N*100,2)+" %"]); }), ["Total",N].concat(acum?[""]:[],["1","100 %"])); }
const P = "1. Preparar la encuesta", L = "2. Ordenar y limpiar", T = "3. La tabla", G = "4. Los gráficos", M = "5. Las medidas", C = "6. Concluir";
const sol = [22,27,31,33,29,36,34,28,31,38,26,32,30,35,33,29,31,37,24,32];

TEMA.registrar({
  num: "B", pref: "B", seccion: "Batería para el trabajo final", bateria: true,
  titulo: "Batería para el trabajo final",

  casa: [
    { nivel:P, enun:"Un grupo pregunta: «¿Usas mucho el autobús?». ¿Qué problema tiene la pregunta? Escríbela mejor y di el tipo de variable.",
      pasos:["«Mucho» no significa lo mismo para todos: unos dirán sí con 2 viajes y otros con 10.", "Mejor: «¿Cuántos días a la semana usas el autobús?» (de 0 a 7).", "Se cuenta: cuantitativa discreta."],
      res:"«¿Cuántos días a la semana usas el autobús?»: cuantitativa discreta." },
    { nivel:P, enun:"El grupo 3 quiere estudiar la basura de clase. ¿Qué variables pueden recoger? ¿Cómo las miden? ¿Durante cuántos días?",
      pasos:["Variable: gramos de basura de cada tipo (orgánico, papel, envases, resto). Cuantitativa continua.", "Se mide: una báscula de cocina, siempre a la misma hora.", "Varios días seguidos (por ejemplo, 10 días de clase), para que un día raro no lo cambie todo."],
      res:"Gramos de cada tipo, con báscula, a la misma hora y unos 10 días." },
    { nivel:P, enun:"El grupo 1 quiere saber cuánto tardan en llegar los alumnos del instituto. Solo preguntan en su clase. ¿Es buena muestra? ¿Cómo lo harías?",
      pasos:["En una clase todos son de la misma edad y quizá de la misma zona: no se parece a todo el instituto.", "Mejor: unos 30 alumnos, de todos los cursos, elegidos al azar (por ejemplo, 5 por curso, sorteando con la lista)."],
      res:"No es representativa. Mejor 30 alumnos de todos los cursos, al azar." },
    { nivel:L, enun:"Temperaturas al sol apuntadas por el grupo 2 (°C): 24, 25, 23, 250, 26, (vacío), 24. ¿Qué datos hay que arreglar? ¿Cuántos datos quedan?",
      pasos:["250 °C es imposible: se olvidó la coma, era 25,0.", "El hueco vacío no se inventa: se quita.", "Quedan 6 datos: 24, 25, 23, 25, 26, 24."],
      res:"Se corrige el 250 (era 25) y se quita el vacío: $N = 6$." },
    { nivel:L, enun:"Respuestas a «¿Cómo vienes?»: andando, bus, a pie, coche, autobús, andando, Bus, bici, a pie, coche. Ordénalas y cuenta.",
      pasos:["«Andando» y «a pie» son lo mismo. «Bus», «Bus» y «autobús», también.", "Andando: 4. Autobús: 3. Coche: 2. Bici: 1.", "Compruebo: $4 + 3 + 2 + 1 = 10$ ✓"],
      res:"Andando 4, autobús 3, coche 2 y bici 1." },
    { nivel:L, enun:"El grupo 3 apunta: 350 g, 0,4 kg, 500 g, 0,25 kg. ¿Qué pasa? Calcula la media.",
      pasos:["Hay dos unidades. Lo paso todo a gramos: 0,4 kg = 400 g y 0,25 kg = 250 g.", "$\\bar{x} = \\dfrac{350 + 400 + 500 + 250}{4} = \\dfrac{1500}{4} = 375$ g"],
      res:"Todo en gramos: la media es <b>375 g</b>." },
    { nivel:T, enun:"Farolas fundidas en 15 calles (grupo 4): 0, 1, 0, 2, 0, 1, 3, 0, 1, 0, 2, 1, 0, 0, 1. Haz la tabla con $n_i$, $N_i$, $f_i$ y %.",
      pasos:["Cuento cada valor y compruebo que suman 15.", tf([0,1,2,3],[7,5,2,1],true)],
      res:"En casi la mitad de las calles (46,67 %) no hay ninguna fundida." },
    { nivel:T, enun:"Temperaturas al sol (°C) a las 12 durante 20 días: "+sol.join(", ")+". Agrúpalas de 5 en 5 desde 20 y haz la tabla con $n_i$ y %.",
      pasos:["Intervalos: [20, 25), [25, 30), [30, 35), [35, 40).", "Cuento: [20, 25) → 22, 24. [25, 30) → 27, 29, 28, 26, 29. [30, 35) → 9 datos. [35, 40) → 36, 38, 35, 37.",
             EST.tabla(["°C","$n_i$","%"],[["[20, 25)",2,"10 %"],["[25, 30)",5,"25 %"],["[30, 35)",9,"45 %"],["[35, 40)",4,"20 %"]],["Total",20,"100 %"])],
      res:"El 45 % de los días estuvo entre 30 y 35 °C." },
    { nivel:T, enun:"Opinión de 30 vecinos sobre el parque: mal 4, regular 9, bien 12, muy bien 5. Haz la tabla con %. ¿Qué % opina «bien» o mejor?",
      pasos:[tf(["Mal","Regular","Bien","Muy bien"],[4,9,12,5],true), "«Bien» o mejor: $12 + 5 = 17$ → $\\dfrac{17}{30} \\cdot 100 \\approx 56,67\\,\\%$"],
      res:"El <b>56,67 %</b> opina «bien» o «muy bien»." },
    { nivel:T, enun:"En 2.º A vienen en bici 6 de 24 alumnos y en 3.º A, 9 de 30. ¿Dónde se usa más la bici?",
      pasos:["2.º A: $\\dfrac{6}{24} = 0,25$ → 25 %", "3.º A: $\\dfrac{9}{30} = 0,30$ → 30 %"],
      res:"En <b>3.º A</b> (30 % frente a 25 %)." },
    { nivel:G, enun:"Basura de clase en una semana: orgánico 900 g, papel 600 g, envases 300 g y resto 200 g. Calcula los % y los ángulos y dibuja el diagrama de sectores.",
      pasos:["Total: 2000 g. Orgánico $\\dfrac{900}{2000} = 0,45$ → 45 %; papel 30 %; envases 15 %; resto 10 %.", "Ángulos: $0,45 \\cdot 360° = 162°$, 108°, 54° y 36°.", EST.sectores(["Orgánico","Papel","Envases","Resto"],[900,600,300,200])],
      res:"45 % (162°), 30 % (108°), 15 % (54°) y 10 % (36°)." },
    { nivel:G, enun:"Dibuja el diagrama de barras y el polígono de las farolas fundidas (0: 7 calles; 1: 5; 2: 2; 3: 1).",
      pasos:[EST.barras(["0","1","2","3"],[7,5,2,1],{poligono:true, titulo:"farolas fundidas por calle"})],
      res:"El gráfico de arriba." },
    { nivel:G, enun:"Dibuja el histograma de las temperaturas al sol del ejercicio B.8.",
      pasos:["Barras pegadas: los intervalos van seguidos.", EST.histo(["20","25","30","35","40"],[2,5,9,4],{titulo:"temperatura al sol (°C)"})],
      res:"El histograma de arriba." },
    { nivel:G, enun:"Un grupo hace un diagrama de sectores con la temperatura de cada hora del día y no le pone título. ¿Qué está mal?",
      pasos:["Los sectores son para repartir un total (los alumnos, la basura). Las temperaturas no se suman.", "Para ver cómo cambia con las horas: un polígono (una línea).", "Todo gráfico lleva título y el nombre de los ejes."],
      res:"Tiene que ser un <b>polígono</b> con título y ejes." },
    { nivel:M, enun:"Con la tabla de las farolas (0: 7; 1: 5; 2: 2; 3: 1), calcula la media, la mediana, la moda y el rango.",
      pasos:["Media: $\\dfrac{0 \\cdot 7 + 1 \\cdot 5 + 2 \\cdot 2 + 3 \\cdot 1}{15} = \\dfrac{12}{15} = 0,8$ farolas",
             "$N = 15$ → lugar 8. $N_i$: 7, 12… → el 8.º está en el 1 → $Me = 1$",
             "$Mo = 0$. Rango: $3 - 0 = 3$"],
      res:"Media 0,8, mediana 1, moda 0 y rango 3." },
    { nivel:M, enun:"Temperatura a las 12 durante 10 días. Al sol: 31, 33, 30, 34, 32, 35, 31, 33, 32, 29. A la sombra de los árboles: 25, 26, 24, 26, 25, 27, 25, 26, 24, 22. Calcula la media y el rango de cada uno. ¿Cuántos grados más hace al sol?",
      pasos:["Sol: $\\bar{x} = \\dfrac{320}{10} = 32$ °C; rango $35 - 29 = 6$ °C", "Sombra: $\\bar{x} = \\dfrac{250}{10} = 25$ °C; rango $27 - 22 = 5$ °C", "$32 - 25 = 7$ °C"],
      res:"Al sol hace de media <b>7 °C más</b>. Los árboles refrescan el patio." },
    { nivel:M, enun:"Kilos de basura de la clase en 5 días: 1,8; 2,1; 1,6; 2,0 y 6,5 (el día que se limpió el armario). Calcula la media y la mediana. ¿Cuál pondrías en la presentación?",
      pasos:["$\\bar{x} = \\dfrac{14}{5} = 2,8$ kg", "Ordeno: 1,6; 1,8; 2,0; 2,1; 6,5 → $Me = 2$ kg", "El 6,5 es un día raro: sube la media."],
      res:"La <b>mediana</b> (2 kg), explicando que hubo un día raro." },
    { nivel:M, enun:"Vuestros minutos están en B2:B31 y el transporte en C2:C31 de la hoja de cálculo. Escribe las fórmulas de la media, la mediana, la moda, el rango y cuántos vienen en bici.",
      pasos:["<code>=PROMEDIO(B2:B31)</code> · <code>=MEDIANA(B2:B31)</code> · <code>=MODA(B2:B31)</code>", "<code>=MAX(B2:B31)-MIN(B2:B31)</code>", "<code>=CONTAR.SI(C2:C31;\"bici\")</code>"],
      res:"Las fórmulas de arriba." },
    { nivel:C, enun:"Resultados de un grupo (40 alumnos): andando 45 %, autobús 25 %, coche 20 %, bici 10 %; tardan de media 14 min y la mediana es 12 min. ¿Verdadero o falso? <b>a)</b> «La mayoría viene en coche». <b>b)</b> «La mitad tarda 12 minutos o menos». <b>c)</b> «Vienen 8 alumnos en coche».",
      pasos:["<b>a)</b> Falso: lo más frecuente es andando (moda).", "<b>b)</b> Verdadero: eso dice la mediana.", "<b>c)</b> Verdadero: el 20 % de 40 es $0,2 \\cdot 40 = 8$."],
      res:"a) Falso, b) verdadero y c) verdadero." },
    { nivel:C, enun:"De 50 alumnos, 20 vienen andando, 12 en autobús, 10 en coche y 8 en bici. Propuesta: con un aparcabicis, 4 de los que vienen en coche vendrían en bici. ¿Qué % vendría en coche y en bici?",
      pasos:["Coche: $10 - 4 = 6$ → $\\dfrac{6}{50} = 0,12$ → 12 % (antes 20 %)", "Bici: $8 + 4 = 12$ → $\\dfrac{12}{50} = 0,24$ → 24 % (antes 16 %)"],
      res:"Coche del 20 % al <b>12 %</b>; bici del 16 % al <b>24 %</b>." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Cómo usar la batería", cuerpo:[
      {p:"En este tema no hay examen: se evalúa el trabajo final. Estos 20 ejercicios van en el orden del trabajo."},
      {html:EST.tabla(["Pasos del trabajo","Ejercicios"],[["1. Preparar la encuesta","B.1 a B.3"],["2. Ordenar y limpiar","B.4 a B.6"],["3. La tabla","B.7 a B.10"],["4. Los gráficos","B.11 a B.14"],["5. Las medidas","B.15 a B.18"],["6. Concluir","B.19 y B.20"]], null, "tw")},
      {html:`<p><a class="btn main" href="tareas.html?ap=21">Abrir la batería</a></p>`}
    ]}
  ]
});
})();
