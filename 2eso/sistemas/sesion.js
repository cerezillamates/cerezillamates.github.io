/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Sistemas de ecuaciones */
{e: [
 ["¿Cumplen $x = 2$, $y = 3$ la ecuación $4x - y = 5$?", "Sí: $8 - 3 = 5$"],
 ["Despeja la $y$ en $x + y = 7$", "$y = 7 - x$"],
 ["Reduce $3x - (5 - x)$", "$4x - 5$"],
 ["Resuelve $5x - 4 = 11$", "$x = 3$"]],
m: [
 ["Resuelve $\\left\\{\\begin{aligned}x + y &= 6\\\\2x - y &= 3\\end{aligned}\\right.$", ["$y = 6 - x$", "$2x - 6 - x = 3$", "$x = 9$"], 2, ["$2x - (6 - x) = 3$", "$3x = 9$", "$x = 3 \\qquad y = 3$"], "Al sustituir, la expresión va entre paréntesis."],
 ["Resuelve $\\left\\{\\begin{aligned}x + y &= 10\\\\x - y &= 4\\end{aligned}\\right.$", ["$2x = 14$", "$x = 7$", "La solución es 7."], 3, ["$7 + y = 10$", "La solución es $x = 7$, $y = 3$."], "La solución de un sistema son dos números."]]},
/* 2. Problemas con sistemas */
{e: [
 ["Hay $x$ gallinas e $y$ conejos. ¿Cuántas patas hay?", "$2x + 4y$"],
 ["3 cafés y 2 zumos cuestan 8 €. Escribe la ecuación.", "$3x + 2y = 8$"],
 ["Resuelve $2x + 3 = 15$", "$x = 6$"],
 ["Dos números suman 9 y uno es el doble del otro. ¿Cuáles son?", "6 y 3"]],
m: [
 ["En un garaje hay 10 vehículos, coches y motos, con 34 ruedas. ¿Cuántos hay de cada?", ["$x + y = 10$", "$x + y = 34$"], 2, ["$4x + 2y = 34$", "$x = 7$, $y = 3$: 7 coches y 3 motos."], "Cada coche tiene 4 ruedas y cada moto, 2."],
 ["Un padre tiene el triple de la edad de su hijo. Dentro de 12 años tendrá el doble. ¿Qué edades tienen?", ["$x = 3y$", "$x + 12 = 2y$"], 2, ["$x + 12 = 2 \\cdot (y + 12)$", "$3y + 12 = 2y + 24$", "El hijo tiene 12 años y el padre, 36."], "Dentro de 12 años, el hijo también tendrá 12 más."]]}
];
