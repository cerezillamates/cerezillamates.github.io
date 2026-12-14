/* 2.º ESO · Estadística · BATERÍA PARA EL TRABAJO FINAL (en este tema no hay examen)
   Tipo test (bateria.html): 20 preguntas en el orden del trabajo. No se pasa hasta acertar; pista y retroalimentación.
   0,5 a la primera, 0,25 a la segunda, 0 después. Al final, nota y código para Moodle.
   Contextos de los cuatro grupos (ODS 11). No repite los ejercicios de la explicación ni los de clase. */
(function(){
const P = "1. Preparar la encuesta", L = "2. Ordenar y limpiar", T = "3. La tabla", G = "4. Los gráficos", M = "5. Las medidas", C = "6. Concluir";
const far = "Farolas fundidas en 15 calles: 0, 1, 0, 2, 0, 1, 3, 0, 1, 0, 2, 1, 0, 0, 1.";
const farT = EST.tabla(["$x_i$","$n_i$","$N_i$"],[[0,7,7],[1,5,12],[2,2,14],[3,1,15]],["Total",15,""]);

TEMA.registrar({
  num: "B", pref: "B", seccion: "Batería para el trabajo final", bateria: true,
  titulo: "Batería para el trabajo final",

  test: [
    { sec:P, q:"Un grupo pregunta: «¿Usas mucho el autobús?». ¿Cuál es la mejor forma de preguntarlo?",
      opciones:["«¿Usas mucho o poco el autobús?»","«¿Cuántos días a la semana usas el autobús?»","«¿Te gusta ir en autobús?»"], ok:1,
      retro:["«Mucho» y «poco» no significan lo mismo para todos.",null,"Eso es otra pregunta: si te gusta, no cuánto lo usas."],
      pista:"Busca la pregunta que se contesta con un número que se pueda contar.",
      explic:"«¿Cuántos días a la semana…?» se contesta con 0, 1, 2… 7: todos responden de la misma forma." },
    { sec:P, q:"El grupo 3 quiere estudiar la basura de clase. ¿Cómo recoge los datos?",
      opciones:["Pesa la papelera un día","Pesa la basura de cada tipo a la misma hora durante 10 días","Pregunta a cada alumno cuánta basura tira"], ok:1,
      retro:["Un solo día puede ser raro (un examen, una fiesta…).",null,"Nadie sabe cuántos gramos tira: hay que medirlo."],
      pista:"Se mide con la báscula, y no basta con un día.",
      explic:"Medir (no preguntar), siempre a la misma hora y varios días, para que un día raro no lo cambie todo." },
    { sec:P, q:"El grupo 1 quiere saber cuánto tardan en llegar los alumnos del instituto. ¿Qué muestra eligen?",
      opciones:["Los alumnos de su clase","Los 30 primeros que llegan por la mañana","30 alumnos sorteados, 5 de cada curso"], ok:2,
      retro:["Todos son de la misma edad y quizá de la misma zona.","Los que llegan antes no están elegidos al azar: quizá viven más cerca.",null],
      pista:"Tiene que estar elegida al azar y tener alumnos de todos los grupos.",
      explic:"Sorteando 5 de cada curso hay alumnos de todo el instituto, elegidos al azar: es representativa." },
    { sec:L, q:"Temperaturas al sol (°C): 24, 25, 23, 250, 26, (vacío), 24. Arregla lo que está mal. ¿Cuántos datos quedan para calcular?", sol:6,
      pista:"250 °C es imposible: se olvidó la coma, era 25. El hueco vacío no se inventa.",
      explic:"El 250 era 25 y se corrige. El vacío se quita. Quedan 24, 25, 23, 25, 26, 24: $N = 6$." },
    { sec:L, q:"Respuestas a «¿Cómo vienes?»: andando, bus, a pie, coche, autobús, andando, Bus, bici, a pie, coche. ¿Cuántos vienen andando?", sol:4,
      pista:"«Andando» y «a pie» son lo mismo: júntalas.",
      explic:"andando (2) + a pie (2) = 4. Autobús 3 (bus, autobús, Bus), coche 2 y bici 1." },
    { sec:L, q:"El grupo 3 apunta: 350 g, 0,4 kg, 500 g, 0,25 kg. ¿Cuál es la media en gramos?", sol:375, unidad:"g",
      pista:"Primero, todo en gramos: 0,4 kg = 400 g.", pista2:"Datos: 350, 400, 500 y 250 g. Súmalos y divide entre 4.",
      explic:"$\\dfrac{350 + 400 + 500 + 250}{4} = \\dfrac{1500}{4} = 375$ g" },
    { sec:T, q:far+" ¿Cuál es la frecuencia absoluta $n_i$ del 0?", sol:7,
      pista:"Cuenta cuántas veces sale el 0. Tacha cada uno al contarlo.",
      explic:"El 0 sale 7 veces."+farT },
    { sec:T, q:far+" ¿Qué porcentaje de calles no tiene ninguna farola fundida? (con dos decimales)", sol:46.67, tol:0.011, unidad:"%",
      pista:"7 de las 15 calles tienen 0 farolas fundidas. $f_i = \\dfrac{n_i}{N}$ y después por 100.",
      explic:"$\\dfrac{7}{15} \\approx 0,4667$ → 46,67 %" },
    { sec:T, q:"Opinión de 30 vecinos sobre el parque."+EST.datos([["Opinión","Mal","Regular","Bien","Muy bien"],["$n_i$",4,9,12,5]])+"¿Qué porcentaje opina «bien» o «muy bien»? (con dos decimales)", sol:56.67, tol:0.011, unidad:"%",
      pista:"Suma los de «bien» y «muy bien» y divide entre 30.", pista2:"$12 + 5 = 17$ vecinos. Ahora $\\dfrac{17}{30} \\cdot 100$.",
      explic:"$12 + 5 = 17$ → $\\dfrac{17}{30} \\cdot 100 \\approx 56,67\\,\\%$" },
    { sec:T, q:"En 2.º A vienen en bici 6 de 24 alumnos y en 3.º A, 9 de 30. ¿Dónde se usa más la bici?",
      opciones:["En 2.º A","En 3.º A","Igual en las dos"], ok:1,
      retro:["Las clases tienen distinto número de alumnos: compara los porcentajes.",null,"Calcula el % de cada clase: no salen iguales."],
      pista:"Para comparar grupos distintos se usan los %, no las $n_i$.",
      explic:"2.º A: $\\dfrac{6}{24} = 25\\,\\%$. 3.º A: $\\dfrac{9}{30} = 30\\,\\%$. Más en 3.º A." },
    { sec:G, q:"Basura de clase en una semana."+EST.datos([["Residuo","Orgánico","Papel","Envases","Resto"],["Gramos",900,600,300,200]])+"¿Cuántos grados tiene el sector del papel?", sol:108, unidad:"°",
      pista:"Primero el total de gramos. El papel es una parte del total; esa parte de 360°.", pista2:"Total 2000 g. $\\dfrac{600}{2000} = 0,3$ y $0,3 \\cdot 360°$.",
      explic:"$\\dfrac{600}{2000} = 0,3$ → $0,3 \\cdot 360° = 108°$"+EST.sectores(["Orgánico","Papel","Envases","Resto"],[900,600,300,200]) },
    { sec:G, q:"Temperaturas al sol a las 12 durante 20 días, agrupadas:"+EST.histo(["20","25","30","35","40"],[2,5,9,4],{titulo:"temperatura (°C)"})+" ¿Cuántos días hubo 30 °C o más?", sol:13,
      pista:"30 °C o más son las dos últimas barras: [30, 35) y [35, 40).",
      explic:"$9 + 4 = 13$ días" },
    { sec:G, q:"Un grupo quiere enseñar cómo cambia la temperatura del patio cada hora del día. ¿Qué gráfico usa?",
      opciones:["Un diagrama de sectores","Un polígono (una línea)","Un pictograma"], ok:1,
      retro:["Los sectores reparten un total; las temperaturas no se suman.",null,"El pictograma es para contar cosas con dibujos."],
      pista:"Quieres ver cómo sube y baja con el tiempo.",
      explic:"Para ver cómo cambia algo con el tiempo, un polígono: los puntos unidos con una línea." },
    { sec:M, q:far+" Calcula la media de farolas fundidas por calle.", sol:0.8,
      pista:"Usa la tabla: 0 sale 7 veces, 1 sale 5, 2 sale 2 y 3 sale 1. Multiplica cada valor por su $n_i$ y suma.", pista2:"$0 \\cdot 7 + 1 \\cdot 5 + 2 \\cdot 2 + 3 \\cdot 1 = 12$. Divide entre 15.",
      explic:"$\\bar{x} = \\dfrac{0 + 5 + 4 + 3}{15} = \\dfrac{12}{15} = 0,8$ farolas"+farT },
    { sec:M, q:far+" ¿Cuál es la mediana?", sol:1,
      pista:"$N = 15$ es impar: la mediana está en el lugar 8. Mira la columna $N_i$.",
      explic:"Lugar 8. En la $N_i$: los lugares 1 al 7 son 0 y del 8 al 12 son 1 → $Me = 1$. (La moda es 0, no la mediana.)" },
    { sec:M, q:"Temperatura a las 12 durante 10 días. Al sol: 31, 33, 30, 34, 32, 35, 31, 33, 32, 29. A la sombra de los árboles: 25, 26, 24, 26, 25, 27, 25, 26, 24, 22. ¿Cuántos grados más hace de media al sol?", sol:7, unidad:"°C",
      pista:"Calcula la media de cada lista y réstalas.", pista2:"Al sol suman 320 y a la sombra 250.",
      explic:"Sol: $\\dfrac{320}{10} = 32$ °C. Sombra: $\\dfrac{250}{10} = 25$ °C. $32 - 25 = 7$ °C" },
    { sec:M, q:"Kilos de basura de la clase en 5 días: 1,8; 2,1; 1,6; 2,0 y 6,5 (el día que se limpió el armario). ¿Qué medida pones en la presentación?",
      opciones:["La media, 2,8 kg","La mediana, 2 kg","La moda"], ok:1,
      retro:["El 6,5 es un día raro y sube la media.",null,"Ningún dato se repite: no hay moda."],
      pista:"¿Hay algún dato muy distinto de los demás?",
      explic:"El 6,5 es un dato atípico. Ordenados: 1,6; 1,8; 2,0; 2,1; 6,5 → $Me = 2$ kg representa mejor un día normal." },
    { sec:M, q:"El transporte de 30 alumnos está en C2:C31 de la hoja de cálculo. ¿Qué fórmula cuenta los que vienen en bici?",
      opciones:["<code>=CONTAR(C2:C31;\"bici\")</code>","<code>=CONTAR.SI(C2:C31;\"bici\")</code>","<code>=SUMA(C2:C31;\"bici\")</code>"], ok:1,
      retro:["CONTAR solo cuenta las celdas con números.",null,"SUMA suma números; «bici» es una palabra."],
      pista:"Es la función que cuenta las celdas que cumplen algo.",
      explic:"<code>=CONTAR.SI(C2:C31;\"bici\")</code> cuenta las celdas que dicen «bici»." },
    { sec:C, q:"Un grupo obtiene este resultado con 40 alumnos."+EST.datos([["Transporte","Andando","Autobús","Coche","Bici"],["%","45 %","25 %","20 %","10 %"]])+"¿Qué conclusión es correcta?",
      opciones:["La mayoría viene en coche","Casi la mitad viene andando","Vienen 20 alumnos en coche"], ok:1,
      retro:["El coche es el 20 %: no es la mayoría.",null,"El 20 % de 40 no es 20."],
      pista:"Mira el porcentaje más alto y calcula el 20 % de 40.",
      explic:"Lo más frecuente es andando, el 45 %: casi la mitad. En coche vienen $0,2 \\cdot 40 = 8$ alumnos." },
    { sec:C, q:"De 50 alumnos, 10 vienen en coche. Propuesta: con un aparcabicis, 4 de ellos vendrían en bici. ¿Qué porcentaje vendría entonces en coche?", sol:12, unidad:"%",
      pista:"Después de la propuesta vienen en coche $10 - 4$ alumnos. ¿Qué % es de 50?",
      explic:"$10 - 4 = 6$ → $\\dfrac{6}{50} = 0,12$ → 12 % (antes, 20 %)" }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"La batería", cuerpo:[
      {p:"En este tema no hay examen: se evalúa el trabajo final. La batería son 20 preguntas en el orden del trabajo."},
      {html:EST.tabla(["Pasos del trabajo","Preguntas"],[["1. Preparar la encuesta","1 a 3"],["2. Ordenar y limpiar","4 a 6"],["3. La tabla","7 a 10"],["4. Los gráficos","11 a 13"],["5. Las medidas","14 a 18"],["6. Concluir","19 y 20"]], null, "tw")},
      {def:["No se pasa a la siguiente hasta acertar. 0,5 puntos a la primera, 0,25 a la segunda y 0 después. Al terminar sale la nota y un código: se pega en la tarea de Moodle."], etq:"Cómo funciona"},
      {html:`<p><a class="btn main" href="bateria.html">Abrir la batería</a></p>`}
    ]}
  ]
});
})();
