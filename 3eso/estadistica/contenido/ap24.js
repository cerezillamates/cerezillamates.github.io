/* 3.º ESO · Estadística · AMPLIACIÓN Y RETOS
   Problemas para pensar con la media, la mediana, la moda y la dispersión. */
(function(){
TEMA.registrar({
  num: "★", pref: "★", seccion: "Ampliación y retos",
  titulo: "Ampliación y razonamiento",

  clase: [
    { nivel:"Reto", min:6, enun:"Cinco calles tienen de media 6 árboles, mediana 7 y moda 8. ¿Cuántos árboles puede tener cada calle?",
      pasos:["Suma: $6 \\cdot 5 = 30$.", "Ordenados: _ , _ , 7, _ , _. La moda 8 tiene que salir al menos dos veces: 7, 8, 8 en los lugares 3.º, 4.º y 5.º.", "Los dos primeros suman $30 - 23 = 7$ y tienen que ser distintos y menores que 7 (si no, habría otra moda): 1 y 6, 2 y 5 o 3 y 4."],
      res:"Por ejemplo, <b>1, 6, 7, 8 y 8</b> árboles (también 2, 5, 7, 8, 8 o 3, 4, 7, 8, 8)." },
    { nivel:"Reto", min:5, enun:"En las 10 paradas de una línea se espera de media 6 minutos. Sin la parada de más espera, la media de las otras 9 es 5,8 minutos. ¿Cuánto se espera en esa parada?",
      pasos:["Suma de las 10: $6 \\cdot 10 = 60$.", "Suma de las 9: $5,8 \\cdot 9 = 52,2$.", "La que falta: $60 - 52,2 = 7,8$"],
      res:"En esa parada se esperan <b>7,8 minutos</b>." },
    { nivel:"Reto", min:5, enun:"En un autobús van 12 viajeros con una edad media de 30 años. Baja uno de 41 años y sube otro de 53. ¿Cuál es la nueva edad media?",
      pasos:["La suma de las edades sube $53 - 41 = 12$ años.", "La media sube $\\dfrac{12}{12} = 1$ año."],
      res:"La nueva media es <b>31 años</b>." },
    { nivel:"Reto", min:6, enun:"Inventa las temperaturas de 5 días con media 10 °C y desviación típica 0. ¿Y las de 2 días con media 10 °C y desviación típica 3?",
      pasos:["$\\sigma = 0$: todos iguales → 10, 10, 10, 10, 10.", "Dos datos simétricos: $10 - 3$ y $10 + 3$ → 7 y 13. Media 10 y $\\sigma = \\sqrt{\\dfrac{49 + 169}{2} - 100} = \\sqrt9 = 3$ ✓"],
      res:"10, 10, 10, 10 y 10 °C; y 7 y 13 °C." },
    { min:6, nivel:"Reto", enun:"Siete pisos de una calle tienen un alquiler mediano de 600 €. Al más caro le suben el alquiler 140 €. ¿Cambia la mediana? ¿Y la media?",
      pasos:["La mediana es el piso del lugar 4: no cambia.", "La suma sube 140 €: la media sube $\\dfrac{140}{7} = 20$ €."], res:"La mediana sigue en 600 €; la media sube 20 €." },
    { min:6, nivel:"Reto", enun:"Encuesta sobre un carril bici nuevo: en el diagrama de sectores, «sí» mide 126° y «no» 198°. El resto son «no sabe» y son 8 vecinos. ¿Cuántos vecinos han contestado?",
      pasos:["«No sabe»: $360° - 126° - 198° = 36°$.", "36° son 8 vecinos → $360°$ son $8 \\cdot 10 = 80$ vecinos."], res:"Han contestado <b>80 vecinos</b>." }
  ],

  laminas: [
    { portada:true, cuerpo:[ {html:`<p class="gancho">Problemas para pensar: la estadística también es razonar.</p>`} ]},
    { titulo:"Estrategias", cuerpo:[
      {prop:[{lista:["<b>Media → suma</b>: si conoces la media y cuántos datos hay, conoces la suma ($\\bar{x} \\cdot N$).",
        "<b>Mediana → lugar</b>: piensa qué dato ocupa el centro; los extremos no le afectan.",
        "<b>Sumar o multiplicar todos</b>: la media sigue el cambio; σ solo cambia al multiplicar.",
        "<b>Prueba con ejemplos sencillos</b> (todos iguales, dos datos simétricos…)."]}], etq:"Para pensar"}
    ]}
  ]
});
})();
