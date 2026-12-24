/* Polinomios, 3.º ESO (bloque de Álgebra): curso, título y lista de apartados (el contenido está en contenido/apN.js).
   lineal: los pasos van uno debajo de otro, como se resuelve una ecuación en la pizarra */
window.TEMA = window.TEMA || {};
TEMA.info = {
  curso: "3.º ESO", cursoUrl: "3eso.html",
  num: 4, tema: "Polinomios", lineal: true,
  apartados: [
    {num:1, corto:"Polinomios", titulo:"Operaciones con polinomios", desc:"Suma, resta, producto y operaciones combinadas.", listo:true},
    {num:2, corto:"Identidades", titulo:"Identidades notables", desc:"Desarrollar y reconocer cuadrados y suma por diferencia.", listo:true},
    {num:3, corto:"División", titulo:"División de polinomios y Ruffini", desc:"División, regla de Ruffini y teorema del resto.", listo:true},
    {num:4, corto:"Factorizar", titulo:"Factorización y fracciones algebraicas", desc:"Factor común, identidades, raíces y simplificar.", listo:true}
  ],
  /* Sesiones de clase: fichas | en clase | actividades. F = ficha (fichas.js) y detrás de ella, los ejercicios que le siguen:
     L = los ejemplos de esa pantalla de la explicación, E = ejercicio de clase. A = actividad (assets/v2/retos-banco.js) */
  sesiones: [
    {ap:1, titulo:"Suma, resta y producto", orden:"F1 L1 L2 L3 | E1 E2 E3 | A1 A2"},
    {ap:1, titulo:"Operaciones combinadas", orden:"F1 L4 | E4 E5 E6 | A3"},
    {ap:2, titulo:"Desarrollar identidades", orden:"F1 L1 L2 L3 | E1 E2 | A1"},
    {ap:2, titulo:"Reconocer y usar identidades", orden:"F2 L4 | E3 E4 E5 E6 | A2 A3"},
    {ap:3, titulo:"División de polinomios", orden:"F1 L1 L2 | E1 E2 | A1"},
    {ap:3, titulo:"Ruffini y teorema del resto", orden:"F1 L3 F2 L4 | E3 E4 E5 E6 | A2 A3"},
    {ap:4, titulo:"Factorizar con identidades y con la fórmula", orden:"F1 L1 L2 | E1 E2 | A1"},
    {ap:4, titulo:"Ruffini y fracciones algebraicas", orden:"F1 L3 F2 L4 L5 | E3 E4 E5 E6 | A2 A3"}
  ]
};
