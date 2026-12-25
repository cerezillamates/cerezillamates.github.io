/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Ecuaciones */
{e: [
 ["Factoriza $x^3 - 9x$", "$x(x + 3)(x - 3)$"],
 ["Resuelve $t^2 - 3t - 4 = 0$", "$t = 4$ y $t = -1$"],
 ["Desarrolla $(x + 1)^2$", "$x^2 + 2x + 1$"],
 ["Halla el mcm de $x$ y $x + 3$", "$x(x + 3)$"]],
m: [
 ["Resuelve $x^4 - 3x^2 - 4 = 0$.", ["$t = 4$ y $t = -1$", "$x = 2$, $x = -2$, $x = 1$ y $x = -1$"], 2, ["$x^2 = 4$: $x = 2$ y $x = -2$. $x^2 = -1$: nada."], "Un cuadrado no puede ser negativo."],
 ["Resuelve $\\dfrac{x}{x - 2} = \\dfrac{2}{x - 2}$.", ["Quito los denominadores: $x = 2$.", "La solución es 2."], 2, ["No tiene solución."], "Con $x = 2$ los denominadores valen 0: hay que comprobar."],
 ["Resuelve $\\sqrt{x + 3} = x + 1$.", ["$x + 3 = x^2 + 1$", "$x = 2$ y $x = -1$"], 1, ["$x + 3 = x^2 + 2x + 1$", "$x = 1$ y $x = -2$. Compruebo: solo $x = 1$."], "El cuadrado de $x + 1$ es una identidad notable."]]},
/* 2. Exponenciales y logarítmicas */
{e: [
 ["Escribe 27 como potencia de 3", "$3^3$"],
 ["Separa los exponentes: $3^{x + 2}$", "$9 \\cdot 3^x$"],
 ["Escribe $2\\log x$ con el 2 dentro", "$\\log x^2$"],
 ["Resuelve $t^2 - 10t + 9 = 0$", "$t = 1$ y $t = 9$"]],
m: [
 ["Resuelve $2 \\cdot 3^x = 18$.", ["$6^x = 18$", "$x = \\dfrac{\\log 18}{\\log 6} \\approx 1,61$"], 1, ["$3^x = 9$", "$x = 2$"], "El exponente es solo del 3: primero se divide entre 2."],
 ["Resuelve $9^x - 10 \\cdot 3^x + 9 = 0$.", ["$t = 1$ y $t = 9$", "$x = 1$ y $x = 9$"], 2, ["$3^x = 1$: $x = 0$. $3^x = 9$: $x = 2$."], "$t$ es $3^x$: falta deshacer el cambio."],
 ["Resuelve $\\log (x + 9) - \\log x = 1$.", ["$x + 9 - x = 10$", "$9 = 10$: no tiene solución."], 1, ["$\\dfrac{x + 9}{x} = 10$", "$x + 9 = 10x$: $x = 1$"], "La resta de logaritmos es el logaritmo del cociente."]]},
/* 3. Sistemas y método de Gauss */
{e: [
 ["Resuelve $2z = -6$", "$z = -3$"],
 ["Halla $y$ en $y + 3z = 1$ si $z = 2$", "$y = -5$"],
 ["Suma $(2x - y + z) + (x + y - 4z)$", "$3x - 3z$"],
 ["¿Cuántas soluciones tiene $0 \\cdot z = 5$?", "Ninguna"]],
m: [
 ["Al escalonar un sistema con tres incógnitas, la última fila queda $0 = 0$. ¿Cuántas soluciones tiene?", ["Esa fila no dice nada.", "No tiene solución."], 2, ["Tiene infinitas: S.C.I."], "No tendría solución si quedara $0 = 5$."],
 ["Haz un 0 en la segunda fila: $F_1 = (1 \\; 2 \\; {-1} \\mid 3)$ y $F_2 = (2 \\; 1 \\; 1 \\mid 5)$.", ["$F_2 - 2F_1$", "$(0 \\; {-3} \\; 3 \\mid 5)$"], 2, ["$(0 \\; {-3} \\; 3 \\mid {-1})$"], "El término independiente también cambia: $5 - 2 \\cdot 3 = -1$."],
 ["¿Dónde se cortan $y = x^2$ e $y = x + 2$?", ["$x^2 = x + 2$: $x = 2$ y $x = -1$", "Se cortan en 2 y $-1$."], 2, ["Se cortan en $(2, 4)$ y $(-1, 1)$."], "Un punto tiene dos coordenadas: falta la $y$ de cada uno."]]},
/* 4. Problemas con sistemas */
{e: [
 ["Escribe con símbolos: A y B suman 50", "$x + y = 50$"],
 ["Escribe con símbolos: A es el doble que B", "$x = 2y$"],
 ["¿Cuánto es el 40 % de $y$?", "$0,4y$"],
 ["¿Cuánto cuestan $x$ litros a 7 €/L?", "$7x$ euros"]],
m: [
 ["A supera en 5 a B. Escribe la ecuación.", ["A es $x$ y B es $y$.", "$x + 5 = y$"], 2, ["$x = y + 5$"], "A es el mayor: para igualarlo hay que sumarle 5 a B."],
 ["Mezclo $x$ litros de 6 €/L con $y$ litros de 3 €/L. Salen 30 litros a 4 €/L.", ["$x + y = 30$", "$6x + 3y = 4$"], 2, ["$6x + 3y = 4 \\cdot 30$", "$x = 10$ e $y = 20$"], "4 € es lo que cuesta un litro. Los 30 cuestan 120 €."],
 ["Los hombres, $x$, son el 40 % de las mujeres, $y$. Escribe la ecuación.", ["El 40 % es $0,4$.", "$0,4x = y$"], 2, ["$x = 0,4y$"], "El 40 % se calcula de las mujeres."]]}
];
