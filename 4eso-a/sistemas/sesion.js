/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Resolver un sistema */
{e: [
 ["Despeja $y$ en $2x + y = 7$", "$y = 7 - 2x$"],
 ["Halla el valor de $3x - 1$ para $x = 2$", "$5$"],
 ["Resuelve $3(4 - y) + y = 2$", "$y = 5$"],
 ["Suma $(3x + 2y) + (x - 2y)$", "$4x$"]],
m: [
 ["Resuelve $\\left\\{\\begin{aligned}x + y &= 5\\\\x - y &= 1\\end{aligned}\\right.$", ["Sumo: $2x = 6$.", "La solución es $x = 3$."], 2, ["$x = 3$, y en la primera, $y = 2$.", "La solución es $(3, 2)$."], "Hay dos incógnitas: también hay que hallar la $y$."],
 ["Resuelve $\\left\\{\\begin{aligned}2x + y &= 8\\\\2x - 3y &= 0\\end{aligned}\\right.$", ["Resto: $-2y = 8$.", "$y = -4$"], 1, ["Resto: $y - (-3y) = 4y = 8$.", "$y = 2$ y $x = 3$"], "Al restar cambian todos los signos de la segunda ecuación."],
 ["Al restar dos ecuaciones sale $0 = -3$. ¿Cuántas soluciones tiene el sistema?", ["Han desaparecido las dos letras.", "Tiene infinitas soluciones."], 2, ["No tiene solución: S.I."], "$0 = -3$ nunca es verdad. Hay infinitas cuando sale $0 = 0$."]]},
/* 2. Problemas con sistemas */
{e: [
 ["Dos números suman 10 y se diferencian en 4. ¿Cuáles son?", "7 y 3"],
 ["Hay $x$ gallinas e $y$ conejos. ¿Cuántas patas hay?", "$2x + 4y$"],
 ["Algo cuesta $x$ euros y baja un 20 %. ¿Cuánto cuesta ahora?", "$0,8x$"],
 ["Ana tiene $x$ años. ¿Cuántos tenía hace 3?", "$x - 3$"]],
m: [
 ["Hay coches y motos: 30 vehículos y 100 ruedas. ¿Cuántos hay de cada uno?", ["$x + y = 30$", "$x + y = 100$"], 2, ["$4x + 2y = 100$", "20 coches y 10 motos."], "100 son ruedas: 4 por cada coche y 2 por cada moto."],
 ["Un número tiene $x$ decenas e $y$ unidades. ¿Cómo se escribe su valor?", ["Junto las dos cifras.", "$x + y$"], 2, ["$10x + y$"], "47 no es $4 + 7$: es $10 \\cdot 4 + 7$."],
 ["Hace 2 años, Ana tenía el triple de años que Luis. Escribe la ecuación.", ["Hace 2 años: Ana, $x - 2$; Luis, $y - 2$.", "$x - 2 = 3y - 2$"], 2, ["$x - 2 = 3(y - 2)$"], "El triple es de toda la edad que tenía Luis: hace falta el paréntesis."]]}
];
