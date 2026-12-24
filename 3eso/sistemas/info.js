/* Sistemas de ecuaciones, 3.º ESO (bloque de Álgebra): curso, título y lista de apartados (el contenido está en contenido/apN.js).
   lineal: los pasos van uno debajo de otro, como se resuelve una ecuación en la pizarra */
window.TEMA = window.TEMA || {};
TEMA.info = {
  curso: "3.º ESO", cursoUrl: "3eso.html",
  num: 6, tema: "Sistemas de ecuaciones", lineal: true,
  apartados: [
    {num:1, corto:"Sistemas", titulo:"Sistemas de ecuaciones", desc:"Los tres métodos, la gráfica y cuántas soluciones hay.", listo:true},
    {num:2, corto:"Problemas", titulo:"Problemas con sistemas", desc:"Precios, edades, mezclas y móviles.", listo:true}
  ],
  /* Sesiones de clase: fichas | en clase | actividades. F = ficha (fichas.js) y detrás de ella, los ejercicios que le siguen:
     L = los ejemplos de esa pantalla de la explicación, E = ejercicio de clase. A = actividad (assets/v2/retos-banco.js) */
  sesiones: [
    {ap:1, titulo:"Los tres métodos", orden:"F1 L1 L2 L3 | E1 E2 | A1 A2"},
    {ap:1, titulo:"Cuántas soluciones y denominadores", orden:"F2 E4 F1 L5 | E3 E5 E6 | A3"},
    {ap:2, titulo:"Cantidades y edades", orden:"F1 L1 L3 | E1 E2 E3 | A1"},
    {ap:2, titulo:"Mezclas y porcentajes", orden:"F2 L4 L5 | E4 E5 E6 | A2 A3"}
  ]
};
