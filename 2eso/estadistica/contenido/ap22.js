/* 2.º ESO · Estadística · AUTOEVALUACIÓN
   Test, verdadero/falso y respuesta numérica con corrección automática. */
(function(){
const VF = ["Verdadero","Falso"];
TEMA.registrar({
  num: "A", pref: "A", seccion: "Autoevaluación", autoeval: true,
  titulo: "Autoevaluación",
  laminas: [
    { portada:true, cuerpo:[
      {nota:["Si fallas, lee la pista y vuelve a intentarlo: el marcador cuenta lo que aciertas a la primera. Al terminar verás tu nota. Puedes repetir cuantas veces quieras."], etq:"Cómo funciona"}
    ]},
    { titulo:"Población, muestra y variables", cuerpo:[
      {comp:{q:"Preguntamos a 50 de los 400 alumnos. Los 400 son la…", opciones:["población","muestra"], ok:0, explic:"La población son todos los que queremos estudiar.", pista:"¿Todos o una parte?"}},
      {comp:{q:"«El número de bancos de un parque» es una variable…", opciones:["cualitativa","cuantitativa discreta","cuantitativa continua"], ok:1, explic:"Se cuenta.", pista:"¿Se cuenta o se mide?"}},
      {comp:{q:"«El nivel de contaminación: bajo, medio, alto» es…", opciones:["nominal","ordinal"], ok:1, explic:"Tiene orden.", pista:"¿Se puede ordenar?"}},
      {comp:{q:"El código postal es una variable cuantitativa.", opciones:VF, ok:1, explic:"Es una etiqueta: no tiene sentido sumarlo. Es cualitativa.", pista:"¿Tiene sentido la media de dos códigos postales?"}},
      {comp:{q:"Preguntar en la parada si la gente usa el autobús da una muestra representativa.", opciones:VF, ok:1, explic:"En la parada solo está quien usa el autobús.", pista:"¿Se parece a todo el pueblo?"}}
    ]},
    { titulo:"Tablas y gráficos", cuerpo:[
      {comp:{q:"Un valor sale 8 veces de 40 datos. $f_i =$", sol:0.2, explic:"$\\dfrac{8}{40} = 0,2$", pista:"$n_i$ entre $N$."}},
      {comp:{q:"$f_i = 0,15$. ¿Qué porcentaje es?", sol:15, unidad:"%", explic:"$0,15 \\cdot 100 = 15\\,\\%$", pista:"Por 100."}},
      {comp:{q:"Las $n_i$ son 3, 7 y 5. $N_i$ del tercer valor =", sol:15, explic:"$3 + 7 + 5 = 15$", pista:"Ve sumando."}},
      {comp:{q:"N = 50 y el valor 2 tiene el 30 %. Su $n_i$ =", sol:15, explic:"$0,30 \\cdot 50 = 15$", pista:"El 30 % de 50."}},
      {comp:{q:"12 de 36 alumnos. ¿Cuántos grados tiene su sector?", sol:120, unidad:"°", explic:"$360° : 36 = 10°$ y $12 \\cdot 10° = 120°$", pista:"Grados de cada alumno por 12."}},
      {comp:{q:"Para los minutos agrupados en intervalos uso…", opciones:["un diagrama de barras","un histograma"], ok:1, explic:"Intervalos: histograma, barras pegadas.", pista:"¿Barras pegadas o separadas?"}},
      {comp:{q:"Si el eje vertical empieza en 45, las diferencias parecen más grandes.", opciones:VF, ok:0, explic:"Por eso el eje tiene que empezar en 0.", pista:"Piensa en el gráfico del reciclaje."}}
    ]},
    { titulo:"Media, mediana, moda y rango", cuerpo:[
      {comp:{q:"Datos: 3, 5, 7, 9. Media =", sol:6, explic:"$\\dfrac{24}{4} = 6$", pista:"Suma y divide."}},
      {comp:{q:"Datos: 8, 2, 6, 4, 10. Mediana =", sol:6, explic:"Ordenados: 2, 4, 6, 8, 10.", pista:"¡Ordena!"}},
      {comp:{q:"Datos: 1, 3, 5, 9. Mediana =", sol:4, explic:"$\\dfrac{3 + 5}{2} = 4$", pista:"$N$ par: media de los dos del centro."}},
      {comp:{q:"Datos: 2, 5, 5, 7, 5, 1. Moda =", sol:5, explic:"El 5 sale 3 veces.", pista:"El que más se repite."}},
      {comp:{q:"Datos: 14, 6, 21, 9. Rango =", sol:15, explic:"$21 - 6 = 15$", pista:"Mayor menos menor."}},
      {comp:{q:"Tabla: $x_i$ 1, 2, 3 con $n_i$ 2, 5, 3. Media =", sol:2.1, explic:"$\\dfrac{2 + 10 + 9}{10} = 2,1$", pista:"$\\sum x_i \\cdot n_i$ entre $N$."}},
      {comp:{q:"Lleva 5, 6 y 7. ¿Qué nota necesita en el cuarto examen para tener media 6,5?", sol:8, explic:"$6,5 \\cdot 4 = 26$ y $26 - 18 = 8$", pista:"Media por $N$ = suma."}},
      {comp:{q:"Datos: 3, 4, 4, 5, 34. ¿Qué representa mejor a la mayoría?", opciones:["la media","la mediana"], ok:1, explic:"La media es 10 por el 34; la mediana es 4.", pista:"¿Hay un dato atípico?"}},
      {comp:{q:"En la hoja de cálculo, la media se calcula con…", opciones:["=MEDIA()","=PROMEDIO()","=MEDIANA()"], ok:1, explic:"PROMEDIO.", pista:"No es MEDIANA."}}
    ]}
  ]
});
})();
