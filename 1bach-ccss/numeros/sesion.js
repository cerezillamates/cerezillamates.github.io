/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Intervalos y valor absoluto */
{e: [
 ["Escribe como intervalo $-2 \\le x < 5$", "$[-2, 5)$"],
 ["¿Qué números están a distancia 4 del 1?", "$-3$ y $5$"],
 ["Resuelve $2x - 1 = -7$", "$x = -3$"],
 ["¿Cuál es mayor, $\\sqrt{5}$ o $2,3$?", "$2,3$"]],
m: [
 ["Resuelve $|x - 2| < 5$.", ["$x - 2 < 5$", "$x < 7$"], 1, ["$-5 < x - 2 < 5$", "$(-3, 7)$"], "También hay un tope por la izquierda. Prueba con $x = -10$."],
 ["Resuelve $|x + 1| > 4$.", ["$-4 < x + 1 < 4$", "$(-5, 3)$"], 1, ["$x + 1 < -4$ o $x + 1 > 4$", "$(-\\infty, -5) \\cup (3, +\\infty)$"], "Con «mayor que» son los que están lejos: los de fuera."],
 ["Halla $A - B$ con $A = [1, 6]$ y $B = (4, 9)$.", ["Quito de $A$ lo que también está en $B$.", "$[1, 4)$"], 2, ["$[1, 4]$"], "El 4 no está en $B$: no se quita."]]},
/* 2. Radicales */
{e: [
 ["Escribe $\\sqrt[3]{a^2}$ como potencia", "$a^{\\frac{2}{3}}$"],
 ["Calcula $\\dfrac{1}{2} + \\dfrac{1}{3}$", "$\\dfrac{5}{6}$"],
 ["Descompón 48 en factores primos", "$2^4 \\cdot 3$"],
 ["Calcula $(\\sqrt{5} + 2)(\\sqrt{5} - 2)$", "$1$"]],
m: [
 ["Escribe con una sola raíz $\\sqrt{a} \\cdot \\sqrt[3]{a}$.", ["$\\sqrt[6]{a \\cdot a}$", "$\\sqrt[6]{a^2}$"], 1, ["$a^{\\frac{1}{2} + \\frac{1}{3}} = a^{\\frac{5}{6}}$", "$\\sqrt[6]{a^5}$"], "Al poner índice 6 cambia también el exponente de dentro."],
 ["Calcula $\\sqrt{50} - \\sqrt{8}$.", ["Resto lo de dentro.", "$\\sqrt{42}$"], 1, ["$5\\sqrt{2} - 2\\sqrt{2}$", "$3\\sqrt{2}$"], "Primero se sacan factores. Después se restan las raíces iguales."],
 ["Racionaliza $\\dfrac{6}{\\sqrt[3]{2}}$.", ["Multiplico arriba y abajo por $\\sqrt[3]{2}$.", "$3\\sqrt[3]{2}$"], 1, ["Multiplico arriba y abajo por $\\sqrt[3]{2^2}$.", "$3\\sqrt[3]{4}$"], "La raíz es cúbica: para llegar a $2^3$ faltan dos doses."]]},
/* 3. Logaritmos */
{e: [
 ["Escribe $\\dfrac{1}{8}$ como potencia de 2", "$2^{-3}$"],
 ["Escribe $\\sqrt{10}$ como potencia de 10", "$10^{\\frac{1}{2}}$"],
 ["¿A qué exponente se eleva el 3 para que dé 81?", "A 4"],
 ["Calcula $\\log 1000$", "$3$"]],
m: [
 ["Si $\\log a = 2$ y $\\log b = 3$, calcula $\\log \\dfrac{a^2}{b}$.", ["$(2 \\cdot 2) : 3$", "$1,33$"], 1, ["$2 \\cdot 2 - 3$", "$1$"], "El logaritmo de un cociente es una resta."],
 ["Calcula $\\log_3 \\dfrac{1}{9}$.", ["$3^x = 3^{-2}$", "Un logaritmo no puede ser negativo: no existe."], 2, ["$x = -2$"], "Lo que no puede ser negativo es lo de dentro. El resultado, sí."],
 ["Halla $A$ si $\\log A = 2 + \\log 3$.", ["$A = 2 + 3$", "$A = 5$"], 1, ["$\\log A = \\log 100 + \\log 3$", "$A = 100 \\cdot 3 = 300$"], "El 2 se escribe como $\\log 100$, y la suma pasa a producto."]]}
];
