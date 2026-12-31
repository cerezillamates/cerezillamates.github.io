/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Sistemas de ecuaciones */
{e: [
 ["Despeja la $y$ en $2x + y = 7$", "$y = 7 - 2x$"],
 ["Reduce $3x - (7 - 2x)$", "$5x - 7$"],
 ["¿Cumplen $x = 2$, $y = 3$ la ecuación $3x - y = 3$?", "Sí: $6 - 3 = 3$"],
 ["Multiplica por 3 la ecuación $x - 2y = 5$", "$3x - 6y = 15$"]],
m: [
 ["Resuelve $\\left\\{\\begin{aligned}2x + y &= 8\\\\x - y &= 1\\end{aligned}\\right.$", ["$3x = 9 \\qquad x = 3$", "$3 + y = 8$", "$y = 5$"], 2, ["$2 \\cdot 3 + y = 8$", "$y = 2$"], "El 3 va donde está la $x$, y la $x$ lleva un 2 delante."],
 ["Resuelve $\\left\\{\\begin{aligned}x + 2y &= 4\\\\2x + 4y &= 10\\end{aligned}\\right.$", ["Multiplico la primera por −2 y sumo:", "$0 = 2$", "Hay infinitas soluciones."], 3, ["No tiene solución."], "$0 = 2$ es falso: son dos rectas paralelas."]]},
/* 2. Problemas con sistemas */
{e: [
 ["Un hotel tiene $x$ habitaciones dobles e $y$ triples. ¿Cuántas camas tiene?", "$2x + 3y$"],
 ["¿Cuánto cuestan $x$ kg a 2 € e $y$ kg a 5 €?", "$2x + 5y$ euros"],
 ["Tengo $x$ años. ¿Cuántos tenía hace 5?", "$x - 5$"],
 ["¿Cuánto vale $x$ después de subir un 10 %?", "$1,10x$"]],
m: [
 ["Con arroz de 2 €/kg y de 6 €/kg se hacen 40 kg de mezcla a 3 €/kg. ¿Cuántos kilos hay de cada uno?", ["$x + y = 40$", "$2x + 6y = 3$"], 2, ["$2x + 6y = 120$", "30 kg del barato y 10 kg del caro."], "El dinero de toda la mezcla es $40 \\cdot 3 = 120$ €."],
 ["Luis y Eva suman 60 años. Hace 10 años, la edad de Luis era el triple que la de Eva. ¿Cuántos tienen?", ["$x + y = 60$", "$x - 10 = 3y$"], 2, ["$x - 10 = 3 \\cdot (y - 10)$", "Luis tiene 40 años y Eva, 20."], "Hace 10 años, Eva también tenía 10 menos."]]}
];
