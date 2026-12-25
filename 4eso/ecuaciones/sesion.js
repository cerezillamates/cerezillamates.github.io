/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Bicuadradas y por factorización */
{e: [
 ["Resuelve $x^2 = 9$", "$x = 3$ y $x = -3$"],
 ["Factoriza $x^3 - 5x^2$", "$x^2(x - 5)$"],
 ["Resuelve $t^2 - 10t + 9 = 0$", "$t = 1$ y $t = 9$"],
 ["¿Cuándo es 0 el producto $(x - 3)(x + 7)$?", "Con $x = 3$ y con $x = -7$"]],
m: [
 ["Resuelve $x^4 - 13x^2 + 36 = 0$.", ["$t = 4$ y $t = 9$", "Las soluciones son 4 y 9."], 2, ["$x^2 = 4$ y $x^2 = 9$", "Son 2, $-2$, 3 y $-3$."], "$t$ es $x^2$: falta deshacer el cambio."],
 ["Resuelve $x^3 = 4x$.", ["Divido los dos lados entre $x$.", "$x^2 = 4$: $x = 2$ y $x = -2$"], 1, ["$x^3 - 4x = 0 \\qquad x(x^2 - 4) = 0$", "$x = 0$, $x = 2$ y $x = -2$"], "Al dividir entre $x$ se pierde la solución $x = 0$."],
 ["Resuelve $(x - 1)(x + 2) = 4$.", ["$x - 1 = 4$ y $x + 2 = 4$", "$x = 5$ y $x = 2$"], 1, ["$x^2 + x - 6 = 0$", "$x = 2$ y $x = -3$"], "Igualar cada factor solo vale cuando el producto es 0."]]},
/* 2. Ecuaciones racionales */
{e: [
 ["Halla el mcm de $x$ y $x - 2$", "$x(x - 2)$"],
 ["Factoriza $x^2 - 1$", "$(x + 1)(x - 1)$"],
 ["¿Qué número anula $x + 4$?", "$-4$"],
 ["Resuelve $x^2 + x - 12 = 0$", "$x = 3$ y $x = -4$"]],
m: [
 ["Resuelve $\\dfrac{x^2}{x - 3} = \\dfrac{9}{x - 3}$.", ["$x^2 = 9$", "$x = 3$ y $x = -3$"], 2, ["Solo $x = -3$."], "Con $x = 3$ el denominador vale 0: no es solución."],
 ["Resuelve $\\dfrac{6}{x} + 1 = x$.", ["$6 + 1 = x^2$", "$x = \\pm\\sqrt{7}$"], 1, ["$6 + x = x^2$", "$x = 3$ y $x = -2$"], "Al quitar el denominador se multiplican todos los términos, también el 1."]]},
/* 3. Ecuaciones con radicales */
{e: [
 ["Desarrolla $(x - 3)^2$", "$x^2 - 6x + 9$"],
 ["Calcula $(2\\sqrt{x})^2$", "$4x$"],
 ["Resuelve $x^2 - 7x = 0$", "$x = 0$ y $x = 7$"],
 ["¿Puede ser $\\sqrt{x} = -2$?", "No: una raíz no es negativa"]],
m: [
 ["Resuelve $\\sqrt{x + 4} = x - 2$.", ["$x + 4 = x^2 - 4$", "$x^2 - x - 8 = 0$"], 1, ["$x + 4 = x^2 - 4x + 4$", "$x = 0$ y $x = 5$. Compruebo: solo $x = 5$."], "El cuadrado de $x - 2$ es una identidad notable."],
 ["Resuelve $\\sqrt{x} + 2 = x$.", ["$\\sqrt{x} = x - 2$", "$x = x^2 - 4x + 4$", "Soluciones: $x = 1$ y $x = 4$."], 3, ["$x = 1$ no vale: $\\sqrt{1} + 2$ es 3.", "Solución: $x = 4$."], "Al elevar al cuadrado pueden salir soluciones falsas: hay que comprobar."]]},
/* 4. Exponenciales y logarítmicas */
{e: [
 ["Escribe 125 como potencia de 5", "$5^3$"],
 ["Separa los exponentes: $2^{x + 2}$", "$4 \\cdot 2^x$"],
 ["Escribe con un solo logaritmo $\\log x + \\log 3$", "$\\log (3x)$"],
 ["Resuelve $t^2 - 6t + 8 = 0$", "$t = 2$ y $t = 4$"]],
m: [
 ["Resuelve $3^{x + 1} = 81$.", ["$3^{x + 1} = 3^4$", "$x = 4$"], 2, ["$x + 1 = 4$", "$x = 3$"], "El exponente es $x + 1$: eso es lo que vale 4."],
 ["Resuelve $2^x + 2^{x + 1} = 24$.", ["Sumo los exponentes.", "$2^{2x + 1} = 24$"], 1, ["$2^x + 2 \\cdot 2^x = 24$", "$3 \\cdot 2^x = 24$, $2^x = 8$ y $x = 3$"], "Los exponentes se suman al multiplicar, no al sumar."],
 ["Resuelve $\\log x + \\log (x + 3) = 1$.", ["$x(x + 3) = 10$", "$x = 2$ y $x = -5$", "Valen las dos."], 3, ["Solo vale $x = 2$."], "No existe el logaritmo de un número negativo."]]}
];
