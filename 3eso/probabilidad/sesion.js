/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Sucesos y operaciones */
{e: [
 ["Escribe los divisores de 12.", "1, 2, 3, 4, 6 y 12"],
 ["¿Cuántos reyes hay en la baraja española?", "4"],
 ["¿Qué números del 1 al 10 son pares y mayores que 6?", "8 y 10"],
 ["¿Cuántos resultados hay al lanzar dos monedas?", "4"]],
m: [
 ["Se lanza un dado. $A$ = «par» y $B$ = «mayor que 3». Halla $A \\cup B$", ["$A \\cup B = \\{4, 6\\}$"], 1, ["$A \\cup B = \\{2, 4, 5, 6\\}$"], "$\\{4, 6\\}$ es la intersección. La unión lleva los que están en uno o en otro."],
 ["Al lanzar un dado, ¿son contrarios «salir 1» y «salir 6»?", ["Sí: no pueden salir a la vez."], 1, ["No. Solo son incompatibles."], "El contrario de «salir 1» es «no salir 1»: 2, 3, 4, 5 y 6."]]},
/* 2. Laplace y propiedades de la probabilidad */
{e: [
 ["Simplifica $\\dfrac{12}{40}$", "$\\dfrac{3}{10}$"],
 ["Calcula $1 - 0,35$", "$0,65$"],
 ["¿Cuántas figuras hay en la baraja española?", "12"],
 ["¿Cuántos resultados hay al lanzar dos dados?", "$6 \\cdot 6 = 36$"]],
m: [
 ["Se saca una carta de la baraja española. Halla la probabilidad de que sea oros o rey.", ["$\\dfrac{10}{40} + \\dfrac{4}{40} = \\dfrac{14}{40}$"], 1, ["$\\dfrac{10}{40} + \\dfrac{4}{40} - \\dfrac{1}{40} = \\dfrac{13}{40}$"], "El rey de oros se ha contado dos veces."],
 ["Se lanzan dos dados y se suman. ¿Qué probabilidad hay de que salga 7?", ["Las sumas van de 2 a 12: 11 casos.", "$P = \\dfrac{1}{11}$"], 1, ["De los 36 casos, 6 suman 7.", "$P = \\dfrac{6}{36} = \\dfrac{1}{6}$"], "Las sumas no son igual de probables."]]},
/* 3. Experimentos compuestos */
{e: [
 ["Calcula $\\dfrac{3}{5} \\cdot \\dfrac{2}{4}$", "$\\dfrac{6}{20} = \\dfrac{3}{10}$"],
 ["En una urna hay 5 bolas rojas y 3 verdes. ¿Qué probabilidad hay de sacar una verde?", "$\\dfrac{3}{8}$"],
 ["Calcula $0,3^2$", "$0,09$"],
 ["Calcula $1 - \\dfrac{1}{8}$", "$\\dfrac{7}{8}$"]],
m: [
 ["Una urna tiene 4 bolas rojas y 2 azules. Se sacan dos sin devolución. ¿Qué probabilidad hay de que las dos sean rojas?", ["$\\dfrac{4}{6} \\cdot \\dfrac{4}{6} = \\dfrac{4}{9}$"], 1, ["$\\dfrac{4}{6} \\cdot \\dfrac{3}{5}$", "$\\dfrac{12}{30} = \\dfrac{2}{5}$"], "Al sacar una roja quedan 5 bolas, 3 de ellas rojas."],
 ["La probabilidad de encestar es 0,7. En dos tiros independientes, ¿qué probabilidad hay de encestar al menos uno?", ["$0,7 + 0,7 = 1,4$"], 1, ["$1 - 0,3 \\cdot 0,3 = 0,91$"], "Una probabilidad no pasa de 1. Se hace con el contrario: fallar los dos."]]},
/* 4. Tablas de contingencia */
{e: [
 ["De 32 personas, 10 llevan gafas. ¿Qué probabilidad hay de elegir a una con gafas?", "$\\dfrac{10}{32} = \\dfrac{5}{16}$"],
 ["De 40 personas, 24 van en tren. ¿Cuántas no?", "16"],
 ["¿Cuánto es el 30 % de 40?", "12"],
 ["Simplifica $\\dfrac{24}{34}$", "$\\dfrac{12}{17}$"]],
m: [
 ["Llevan gafas 6 de las 16 chicas y 4 de los 16 chicos. Si es chica, ¿qué probabilidad hay de que lleve gafas?", ["$\\dfrac{6}{32} = \\dfrac{3}{16}$"], 1, ["$\\dfrac{6}{16} = \\dfrac{3}{8}$"], "Ya sé que es chica: solo cuento las 16 chicas."],
 ["Con los mismos datos, si lleva gafas, ¿qué probabilidad hay de que sea chica?", ["$\\dfrac{6}{16} = \\dfrac{3}{8}$"], 1, ["$\\dfrac{6}{10} = \\dfrac{3}{5}$"], "Ahora el total son los 10 que llevan gafas."]]}
];
