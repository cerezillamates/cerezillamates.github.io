/* 2.º ESO · Estadística · AMPLIACIÓN Y RETOS
   Problemas para pensar con la media, la mediana, la moda y el rango. */
(function(){
TEMA.registrar({
  num: "★", pref: "★", seccion: "Ampliación y retos",
  titulo: "Ampliación y razonamiento",

  clase: [
    { nivel:"Reto", min:5, enun:"La media de cuatro números consecutivos es 12,5. ¿Cuáles son?",
      pasos:["Suma: $12,5 \\cdot 4 = 50$.", "Si el primero es $n$, los cuatro son $n$, $n + 1$, $n + 2$ y $n + 3$: suman $4n + 6$.",
             "$4n + 6 = 50 \\Rightarrow 4n = 44 \\Rightarrow n = 11$", "Otra forma: la media 12,5 está justo entre los dos del centro, 12 y 13."],
      res:"<b>11, 12, 13 y 14</b>." },
    { nivel:"Reto", min:6, enun:"Cinco números enteros positivos tienen media 6, mediana 7 y moda 8. ¿Cuáles pueden ser?",
      pasos:["Suma: $6 \\cdot 5 = 30$.", "Ordenados: _ , _ , 7, _ , _. La moda 8 tiene que salir dos veces: 7, 8, 8 al final.",
             "Los dos primeros suman $30 - 23 = 7$ y tienen que ser distintos (si no, habría otra moda): 1 y 6, 2 y 5 o 3 y 4."],
      res:"Por ejemplo <b>1, 6, 7, 8, 8</b> (también 2, 5, 7, 8, 8 o 3, 4, 7, 8, 8)." },
    { nivel:"Reto", min:5, enun:"La media de 10 notas es 6. Si quitamos la nota más alta, la media de las otras 9 es 5,8. ¿Cuál era la nota más alta?",
      pasos:["Suma de las 10: $6 \\cdot 10 = 60$.", "Suma de las 9: $5,8 \\cdot 9 = 52,2$.", "La que falta: $60 - 52,2 = 7,8$"],
      res:"Era un <b>7,8</b>." },
    { nivel:"Reto", min:5, enun:"Sumo 3 a todos los datos de una lista. ¿Qué les pasa a la media, la mediana, la moda y el rango? Compruébalo con 2, 4, 4, 10.",
      pasos:["Antes: media $\\dfrac{20}{4} = 5$, mediana 4, moda 4, rango 8.",
             "Después: 5, 7, 7, 13. Media $\\dfrac{32}{4} = 8$, mediana 7, moda 7, rango $13 - 5 = 8$.",
             "Todos se mueven 3 a la derecha: el centro sube 3, pero lo separados que están no cambia."],
      res:"Media, mediana y moda <b>suben 3</b>. El rango <b>no cambia</b>." },
    { nivel:"Reto", min:5, enun:"Clase A: media 6 con 10 alumnos. Clase B: media 8 con 30 alumnos. ¿Cuál es la media de los 40? ¿Puede ser mayor que 8?",
      pasos:["No es $\\dfrac{6 + 8}{2} = 7$: la B tiene más alumnos y pesa más.", "$\\dfrac{6 \\cdot 10 + 8 \\cdot 30}{40} = \\dfrac{300}{40} = 7,5$",
             "La media de todos siempre queda entre 6 y 8."],
      res:"La media de los 40 es <b>7,5</b>. No puede pasar de 8." },
    { nivel:"Reto", min:4, enun:"¿Puede la media de unos datos ser menor que todos ellos?",
      pasos:["Si todos los datos son mayores que un número, su suma es mayor que $N$ veces ese número.", "Por ejemplo, datos mayores que 5: 6, 7, 9 → la media es $\\dfrac{22}{3} \\approx 7,33$, mayor que 5.", "La media siempre está entre el dato menor y el mayor."],
      res:"<b>No</b>. Si te sale fuera, hay un error en la cuenta." },
    { nivel:"Reto", min:5, enun:"Quieres hacer un pictograma de los árboles de cuatro calles: 90, 150, 60 y 120. ¿Cuánto debe valer cada dibujo para que no haya trozos? ¿Cuántos dibujos lleva cada calle?",
      pasos:["Busco un número que divida a 90, 150, 60 y 120: 10, 15 o 30 (el mayor es 30).", "Con 30: $90 : 30 = 3$, $150 : 30 = 5$, $60 : 30 = 2$ y $120 : 30 = 4$ dibujos."],
      res:"Cada dibujo = <b>30 árboles</b>: 3, 5, 2 y 4 dibujos." },
    { nivel:"Reto", min:6, enun:"Inventa 6 datos con media 5, mediana 4 y rango 9.",
      pasos:["Suma: $5 \\cdot 6 = 30$.", "Mediana 4 con 6 datos: los dos del centro suman 8, por ejemplo 4 y 4.",
             "Rango 9: el menor y el mayor se llevan 9, por ejemplo 1 y 10.", "1, _ , 4, 4, _ , 10: los que faltan suman $30 - 19 = 11$ → 2 y 9."],
      res:"Por ejemplo <b>1, 2, 4, 4, 9, 10</b>." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Estrategias", cuerpo:[
      {def:["Si sé la media y cuántos datos hay, sé la <b>suma</b>: media · $N$."], etq:"1. La suma"},
      {def:["Escribo los datos ordenados con huecos: _ , _ , 7, _ , _. La mediana va en el centro."], etq:"2. Huecos"},
      {def:["Pruebo con números concretos y compruebo al final."], etq:"3. Un ejemplo"}
    ]}
  ]
});
})();
