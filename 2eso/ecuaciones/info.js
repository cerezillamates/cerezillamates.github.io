/* Ecuaciones, 2.º ESO (bloque de Álgebra): curso, título y lista de apartados (el contenido está en contenido/apN.js).
   lineal: los pasos van uno debajo de otro, como se resuelve una ecuación en la pizarra */
window.TEMA = window.TEMA || {};
TEMA.info = {
  curso: "2.º ESO", cursoUrl: "2eso.html",
  num: 6, tema: "Ecuaciones", lineal: true,
  apartados: [
    {num:1, corto:"Primer grado", titulo:"Ecuaciones de primer grado", desc:"La balanza, la x en los dos miembros y los paréntesis.", listo:true},
    {num:2, corto:"Denominadores", titulo:"Ecuaciones con denominadores", desc:"El m.c.m. y el signo menos delante de la fracción.", listo:true},
    {num:3, corto:"Segundo grado", titulo:"Ecuaciones de segundo grado", desc:"Incompletas y completas con la fórmula.", listo:true},
    {num:4, corto:"Problemas", titulo:"Problemas con ecuaciones", desc:"De números, edades, dinero y geometría.", listo:true}
  ],
  /* Sesiones de clase: fichas | en clase | actividades. F = ficha (fichas.js) y detrás de ella, los ejercicios que le siguen:
     L = los ejemplos de esa pantalla de la explicación, E = ejercicio de clase. A = actividad (assets/v2/retos-banco.js) */
  sesiones: [
    {ap:1, titulo:"La balanza", orden:"F2 L1 L2 L3 | E1 E2 | A1 A2"},
    {ap:1, titulo:"Con paréntesis", orden:"F1 L4 L5 | E3 E4 E5 E6 | A3"},
    {ap:2, titulo:"Quitar denominadores", orden:"F1 L1 L3 | E1 E2 | A1 A2"},
    {ap:2, titulo:"El menos delante de la fracción", orden:"F1 L4 L5 | E3 E4 E5 E6 | A3"},
    {ap:3, titulo:"Incompletas, sin la fórmula", orden:"F1 L2 L3 | E1 E2 | A1"},
    {ap:3, titulo:"La fórmula", orden:"F1 L4 F2 E5 | E3 E4 E6 | A2 A3"},
    {ap:4, titulo:"De números y de dinero", orden:"F1 L1 | E1 E2 E3 | A1"},
    {ap:4, titulo:"De edades y de geometría", orden:"F2 L3 L4 L5 | E4 E5 E6 | A2 A3"}
  ]
};
