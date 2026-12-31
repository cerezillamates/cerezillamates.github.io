/* Polinomios, 2.º ESO (bloque de Álgebra): curso, título y lista de apartados (el contenido está en contenido/apN.js).
   lineal: los pasos van uno debajo de otro, como se resuelve una ecuación en la pizarra */
window.TEMA = window.TEMA || {};
TEMA.info = {
  curso: "2.º ESO", cursoUrl: "2eso.html",
  num: 6, tema: "Polinomios", lineal: true,
  apartados: [
    {num:1, corto:"Lenguaje algebraico", titulo:"Lenguaje algebraico", desc:"Del español al álgebra y valor numérico.", listo:true},
    {num:2, corto:"Monomios", titulo:"Monomios", desc:"Coeficiente, parte literal y grado. Operaciones.", listo:true},
    {num:3, corto:"Polinomios", titulo:"Polinomios", desc:"Grado, valor numérico, suma, resta y producto.", listo:true},
    {num:4, corto:"Identidades", titulo:"Identidades notables y factor común", desc:"Cuadrado de una suma y de una resta, suma por diferencia, factor común y descomponer en factores.", listo:true}
  ],
  /* Sesiones de clase: fichas | en clase | actividades. F = ficha (fichas.js) y detrás de ella, los ejercicios que le siguen:
     L = los ejemplos de esa pantalla de la explicación, E = ejercicio de clase. A = actividad (assets/v2/retos-banco.js) */
  /* D = ejercicio con dibujos (ap1.js, lista «dibujos») */
  sesiones: [
    {ap:1, titulo:"Del español al álgebra", orden:"F1 L1 L2 L3 | E1 E2 E4 | A1"},
    {ap:1, titulo:"Valor numérico", orden:"F2 L4 L5 | E3 E5 E6 | A2 A3"},
    {ap:1, titulo:"Contar y descubrir precios con dibujos", orden:"F3 D1 D2 | D3 D4 D5 D6"},
    {ap:2, titulo:"Sumar y restar monomios", orden:"F1 L1 L2 L3 | E1 E2 E3 | A1 A2"},
    {ap:2, titulo:"Multiplicar y dividir monomios", orden:"F1 L4 L5 | E4 E5 E6 | A3"},
    {ap:3, titulo:"Valor numérico, suma y resta", orden:"F1 L1 L2 L3 | E1 E2 | A1 A2"},
    {ap:3, titulo:"Producto de polinomios", orden:"F1 L4 L5 L6 | E3 E4 E5 E6 | A3"},
    {ap:4, titulo:"Identidades notables", orden:"F1 L1 L2 L3 | E1 E2 | A1 A2"},
    {ap:4, titulo:"Factor común", orden:"F2 L4 L5 | E3 E4 E5 E6 | A3"}
  ]
};
