/* 2.º ESO · Estadística · AMPLIACIÓN Y RETOS
   Problemas para pensar con la media, la mediana, la moda y el rango. */
(function(){
TEMA.registrar({
  num: "★", pref: "★", seccion: "Ampliación y retos",
  titulo: "Ampliación y razonamiento",

  clase: [
    { nivel:"Reto", min:5, enun:"Cuatro calles seguidas tienen 1 farola más cada una que la anterior, y la media es 12,5 farolas. ¿Cuántas tiene cada calle?",
      pasos:["Suma: $12,5 \\cdot 4 = 50$.", "Si el primero es $n$, los cuatro son $n$, $n + 1$, $n + 2$ y $n + 3$: suman $4n + 6$.",
             "$4n + 6 = 50 \\Rightarrow 4n = 44 \\Rightarrow n = 11$", "Otra forma: la media 12,5 está justo entre los dos del centro, 12 y 13."],
      res:"Las calles tienen <b>11, 12, 13 y 14</b> farolas." },
    { nivel:"Reto", min:5, enun:"En 10 días el instituto recoge de media 6 kg de envases. Sin el día que más se recogió, la media de los otros 9 es 5,8 kg. ¿Cuánto se recogió ese día?",
      pasos:["Suma de los 10 días: $6 \\cdot 10 = 60$.", "Suma de los otros 9: $5,8 \\cdot 9 = 52,2$.", "Lo de ese día: $60 - 52,2 = 7,8$"],
      res:"Ese día se recogieron <b>7,8 kg</b>." },
    { nivel:"Reto", min:5, enun:"Las temperaturas mínimas de 4 días fueron 2, 4, 4 y 10 °C. La semana siguiente fueron 3 °C más altas cada día. ¿Qué les pasa a la media, la mediana, la moda y el rango? Compruébalo.",
      pasos:["Antes: media $\\dfrac{20}{4} = 5$, mediana 4, moda 4, rango 8.",
             "Después: 5, 7, 7, 13. Media $\\dfrac{32}{4} = 8$, mediana 7, moda 7, rango $13 - 5 = 8$.",
             "Todos se mueven 3 a la derecha: el centro sube 3, pero lo separados que están no cambia."],
      res:"Media, mediana y moda <b>suben 3</b>. El rango <b>no cambia</b>." },
    { nivel:"Reto", min:5, enun:"Barrio A: 10 calles con una media de 6 árboles. Barrio B: 30 calles con una media de 8. ¿Cuál es la media de las 40 calles? ¿Puede ser mayor que 8?",
      pasos:["No es $\\dfrac{6 + 8}{2} = 7$: el barrio B tiene más calles y pesa más.", "$\\dfrac{6 \\cdot 10 + 8 \\cdot 30}{40} = \\dfrac{300}{40} = 7,5$",
             "La media de todos siempre queda entre 6 y 8."],
      res:"La media de las 40 calles es <b>7,5</b> árboles. No puede pasar de 8." },
    { nivel:"Reto", min:5, enun:"Quieres hacer un pictograma de los árboles de cuatro calles: 90, 150, 60 y 120. ¿Cuánto debe valer cada dibujo para que no haya trozos? ¿Cuántos dibujos lleva cada calle?",
      pasos:["Busco un número que divida a 90, 150, 60 y 120: 10, 15 o 30 (el mayor es 30).", "Con 30: $90 : 30 = 3$, $150 : 30 = 5$, $60 : 30 = 2$ y $120 : 30 = 4$ dibujos."],
      res:"Cada dibujo = <b>30 árboles</b>: 3, 5, 2 y 4 dibujos." },
    { nivel:"Reto", min:6, enun:"Inventa los minutos de espera del autobús de 6 días con media 5, mediana 4 y rango 9.",
      pasos:["Suma: $5 \\cdot 6 = 30$.", "Mediana 4 con 6 datos: los dos del centro suman 8, por ejemplo 4 y 4.",
             "Rango 9: el menor y el mayor se llevan 9, por ejemplo 1 y 10.", "1, _ , 4, 4, _ , 10: los que faltan suman $30 - 19 = 11$ → 2 y 9."],
      res:"Por ejemplo <b>1, 2, 4, 4, 9 y 10</b> minutos." }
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
