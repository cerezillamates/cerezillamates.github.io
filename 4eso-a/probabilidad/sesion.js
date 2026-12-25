/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Contar casos */
{e: [
 ["Calcula $5 \\cdot 4 \\cdot 3$", "$60$"],
 ["¿Cuántos resultados hay al lanzar un dado y una moneda?", "12"],
 ["Calcula $\\dfrac{6 \\cdot 5 \\cdot 4}{3 \\cdot 2 \\cdot 1}$", "$20$"],
 ["¿Cuántas cifras distintas hay?", "10, del 0 al 9"]],
m: [
 ["¿Cuántos menús se hacen con 4 primeros, 5 segundos y 3 postres?", ["$4 + 5 + 3$", "$12$"], 1, ["$4 \\cdot 5 \\cdot 3$", "$60$"], "Cada primero va con todos los segundos y todos los postres: se multiplica."],
 ["¿Cuántos números de 3 cifras distintas se forman con 1, 2, 3, 4 y 5?", ["$5 \\cdot 5 \\cdot 5$", "$125$"], 1, ["$5 \\cdot 4 \\cdot 3$", "$60$"], "Son distintas: la que ya he usado no vuelve a salir."],
 ["¿Cuántas parejas se pueden hacer con 10 alumnos?", ["$10 \\cdot 9$", "$90$"], 2, ["$90 : 2 = 45$"], "Ana y Luis son la misma pareja que Luis y Ana: está contada dos veces."]]},
/* 2. Regla de Laplace */
{e: [
 ["Simplifica $\\dfrac{12}{40}$", "$\\dfrac{3}{10}$"],
 ["Calcula $1 - \\dfrac{3}{8}$", "$\\dfrac{5}{8}$"],
 ["¿Cuántos reyes hay en una baraja de 40 cartas?", "4"],
 ["Escribe los múltiplos de 3 del 1 al 10", "3, 6 y 9"]],
m: [
 ["Se lanzan dos monedas. ¿Qué probabilidad hay de que salga una cara y una cruz?", ["Dos caras, dos cruces o una de cada: 3 casos.", "$P = \\dfrac{1}{3}$"], 1, ["Cara y cara, cara y cruz, cruz y cara, cruz y cruz: 4 casos.", "$P = \\dfrac{2}{4} = \\dfrac{1}{2}$"], "Laplace solo vale con casos igual de probables. Una de cada sale de dos maneras."],
 ["De una baraja de 40 se saca una carta. ¿Qué probabilidad hay de que sea copa o rey?", ["$\\dfrac{10}{40} + \\dfrac{4}{40}$", "$\\dfrac{14}{40} = \\dfrac{7}{20}$"], 1, ["$\\dfrac{10}{40} + \\dfrac{4}{40} - \\dfrac{1}{40}$", "$\\dfrac{13}{40}$"], "El rey de copas está contado dos veces."]]},
/* 3. Experimentos compuestos */
{e: [
 ["Calcula $\\dfrac{3}{5} \\cdot \\dfrac{2}{4}$", "$\\dfrac{3}{10}$"],
 ["Calcula $\\dfrac{1}{6} + \\dfrac{1}{3}$", "$\\dfrac{1}{2}$"],
 ["En una bolsa hay 7 bolas y saco una. ¿Cuántas quedan?", "6"],
 ["Calcula $1 - 0,9 \\cdot 0,8$", "$0,28$"]],
m: [
 ["De una bolsa con 3 bolas rojas y 5 azules se sacan dos sin devolver. ¿Qué probabilidad hay de dos rojas?", ["$\\dfrac{3}{8} \\cdot \\dfrac{3}{8}$", "$\\dfrac{9}{64}$"], 1, ["$\\dfrac{3}{8} \\cdot \\dfrac{2}{7}$", "$\\dfrac{6}{56} = \\dfrac{3}{28}$"], "Sin devolver hay una roja menos y una bola menos."],
 ["Se lanza un dado dos veces. ¿Qué probabilidad hay de sacar al menos un 6?", ["$\\dfrac{1}{6} + \\dfrac{1}{6}$", "$\\dfrac{1}{3}$"], 1, ["$1 - \\dfrac{5}{6} \\cdot \\dfrac{5}{6}$", "$\\dfrac{11}{36}$"], "El doble 6 está contado dos veces. Lo contrario de «al menos uno» es «ninguno»."]]}
];
