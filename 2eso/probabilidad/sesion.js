/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Experimentos y sucesos */
{e: [
 ["¿Qué números pares hay en un dado?", "2, 4 y 6"],
 ["¿Qué números primos hay del 1 al 10?", "2, 3, 5 y 7"],
 ["Escribe los divisores de 6.", "1, 2, 3 y 6"],
 ["¿Cuántas cartas tiene la baraja española?", "40"]],
m: [
 ["Se lanza un dado. Escribe el suceso «mayor que 4».", ["$\\{4, 5, 6\\}$"], 1, ["$\\{5, 6\\}$"], "El 4 no es mayor que 4."],
 ["Se lanza un dado. Escribe el contrario de «salir 6».", ["«Salir 1»."], 1, ["«No salir 6»: $\\{1, 2, 3, 4, 5\\}$"], "El contrario tiene todos los resultados que no están en el suceso."]]},
/* 2. La regla de Laplace */
{e: [
 ["Simplifica $\\dfrac{10}{40}$", "$\\dfrac{1}{4}$"],
 ["Escribe $\\dfrac{3}{8}$ en decimal.", "$0,375$"],
 ["¿Cuántas cartas de oros hay en la baraja española?", "10"],
 ["Calcula $1 - \\dfrac{2}{5}$", "$\\dfrac{3}{5}$"]],
m: [
 ["En una bolsa hay 3 bolas rojas y 5 azules. ¿Qué probabilidad hay de sacar una roja?", ["$P(\\text{roja}) = \\dfrac{3}{5}$"], 1, ["$P(\\text{roja}) = \\dfrac{3}{8}$"], "Abajo van todas las bolas, también las rojas."],
 ["Una moneda ha salido cara 5 veces seguidas. ¿Qué probabilidad hay de que ahora salga cruz?", ["Más de la mitad: ya le toca."], 1, ["$P(\\text{cruz}) = \\dfrac{1}{2}$"], "La moneda no recuerda lo que ha salido."]]},
/* 3. Unión e intersección */
{e: [
 ["Escribe los múltiplos de 5 del 1 al 20.", "5, 10, 15 y 20"],
 ["Calcula $\\dfrac{3}{10} + \\dfrac{5}{10} - \\dfrac{1}{10}$", "$\\dfrac{7}{10}$"],
 ["Simplifica $\\dfrac{14}{30}$", "$\\dfrac{7}{15}$"],
 ["¿Cuántas figuras de copas hay en la baraja española?", "3"]],
m: [
 ["Se lanza un dado. $A = \\{1, 2, 3\\}$ y $B = \\{3, 4\\}$. Halla $A \\cup B$.", ["$A \\cup B = \\{3\\}$"], 1, ["$A \\cup B = \\{1, 2, 3, 4\\}$"], "El 3 es la intersección. En la unión van los de los dos sucesos."],
 ["Se saca una carta de una baraja española de 40. ¿Qué probabilidad hay de que sea de oros o figura?", ["$P = \\dfrac{10}{40} + \\dfrac{12}{40} = \\dfrac{22}{40}$"], 1, ["$P = \\dfrac{10}{40} + \\dfrac{12}{40} - \\dfrac{3}{40} = \\dfrac{19}{40}$"], "Las 3 figuras de oros se han contado dos veces."]]},
/* 4. Dos experimentos a la vez */
{e: [
 ["¿De cuántas formas se combinan 3 camisetas y 2 pantalones?", "$3 \\cdot 2 = 6$"],
 ["¿Qué probabilidad hay de sacar un 6 con un dado?", "$\\dfrac{1}{6}$"],
 ["Calcula $\\dfrac{1}{2} \\cdot \\dfrac{1}{2}$", "$\\dfrac{1}{4}$"],
 ["En una bolsa hay 4 bolas verdes y 6 blancas. ¿Qué probabilidad hay de sacar una verde?", "$\\dfrac{4}{10} = \\dfrac{2}{5}$"]],
m: [
 ["Se lanzan dos monedas. ¿Qué probabilidad hay de sacar una cara y una cruz?", ["Tres casos: dos caras, dos cruces o una de cada.", "$P = \\dfrac{1}{3}$"], 1, ["Cuatro casos: CC, CX, XC y XX.", "$P = \\dfrac{2}{4} = \\dfrac{1}{2}$"], "Una cara y una cruz sale de dos formas."],
 ["Se lanzan dos dados. ¿Cuántos resultados hay?", ["$6 + 6 = 12$"], 1, ["$6 \\cdot 6 = 36$"], "Cada número del primero va con los 6 del segundo."]]}
];
