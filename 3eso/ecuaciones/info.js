/* Ecuaciones, 3.º ESO (bloque de Álgebra): curso, título y lista de apartados (el contenido está en contenido/apN.js).
   lineal: los pasos van uno debajo de otro, como se resuelve una ecuación en la pizarra */
window.TEMA = window.TEMA || {};
TEMA.info = {
  curso: "3.º ESO", cursoUrl: "3eso.html",
  num: 5, tema: "Ecuaciones", lineal: true,
  apartados: [
    {num:1, corto:"Primer grado", titulo:"Ecuaciones de primer grado", desc:"Paréntesis, denominadores y ecuaciones factorizadas.", listo:true},
    {num:2, corto:"Segundo grado", titulo:"Ecuaciones de segundo grado", desc:"Incompletas, completas y discriminante.", listo:true},
    {num:3, corto:"Problemas", titulo:"Problemas con ecuaciones", desc:"De primer y de segundo grado.", listo:true}
  ],
  /* Sesiones de clase: fichas | en clase | actividades. F = ficha (fichas.js) y detrás de ella, los ejercicios que le siguen:
     L = los ejemplos de esa pantalla de la explicación, E = ejercicio de clase. A = actividad (assets/v2/retos-banco.js) */
  sesiones: [
    {ap:1, titulo:"Paréntesis y denominadores", orden:"F1 L1 L2 | E1 E2 E3 | A1 A2"},
    {ap:1, titulo:"Cuántas soluciones y producto igual a 0", orden:"F2 L3 L4 | E4 E5 E6 | A3"},
    {ap:2, titulo:"Incompletas y con la fórmula", orden:"F1 L1 L2 | E1 E2 | A1 A2"},
    {ap:2, titulo:"El discriminante y ordenar", orden:"F2 E4 F1 L4 | E3 E5 E6 | A3"},
    {ap:3, titulo:"Números, geometría y mezclas", orden:"F1 L1 L3 L4 | E1 E2 E3 | A1 A2"},
    {ap:3, titulo:"Móviles", orden:"F2 L5 L6 | E4 E5 E6 | A3"}
  ]
};
