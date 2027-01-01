/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Potencias */
{e: [
 ["Calcula $(-2)^5$", "$-32$"],
 ["Calcula $\\left(\\dfrac{1}{3}\\right)^{-2}$", "$9$"],
 ["Descompón 45 en factores primos", "$3^2 \\cdot 5$"],
 ["Calcula $10^{-2}$", "$0,01$"]],
m: [
 ["Simplifica $\\dfrac{a^3}{a^{-5}}$.", ["$a^{3 - 5}$", "$a^{-2}$"], 1, ["$a^{3 - (-5)}$", "$a^8$"], "El exponente de abajo se resta con su signo."],
 ["Simplifica $(2a^3)^2$.", ["$2a^{3 \\cdot 2}$", "$2a^6$"], 1, ["$2^2 \\cdot a^{3 \\cdot 2}$", "$4a^6$"], "El 2 también se eleva al cuadrado."],
 ["Escribe como una sola potencia $2^3 \\cdot 4^2$.", ["$8^{3 + 2}$", "$8^5$"], 1, ["$2^3 \\cdot (2^2)^2$", "$2^{3 + 4} = 2^7$"], "Los exponentes se suman si la base es la misma: primero, $4 = 2^2$."]]},
/* 2. Radicales */
{e: [
 ["Escribe como una sola potencia $(3^2)^4$", "$3^8$"],
 ["Descompón 72 en factores primos", "$2^3 \\cdot 3^2$"],
 ["Halla el mcm de 2 y 3", "6"],
 ["Reduce $5x - 2x + x$", "$4x$"]],
m: [
 ["Calcula $\\sqrt{27} - \\sqrt{12}$.", ["$\\sqrt{27 - 12}$", "$\\sqrt{15}$"], 1, ["$3\\sqrt{3} - 2\\sqrt{3}$", "$\\sqrt{3}$"], "Las raíces no se restan por dentro: se sacan factores y se restan las iguales."],
 ["Escribe con una sola raíz $\\sqrt{2} \\cdot \\sqrt[3]{2}$.", ["$\\sqrt[6]{2 \\cdot 2}$", "$\\sqrt[6]{4}$"], 1, ["$\\sqrt[6]{2^3 \\cdot 2^2}$", "$\\sqrt[6]{2^5} = \\sqrt[6]{32}$"], "Al cambiar el índice cambia también el exponente de dentro."],
 ["Calcula $(\\sqrt{3} + \\sqrt{2})^2$.", ["$3 + 2$", "$5$"], 1, ["$3 + 2\\sqrt{3}\\sqrt{2} + 2$", "$5 + 2\\sqrt{6}$"], "Es una identidad notable: falta el doble del primero por el segundo."]]},
/* 3. Radicales con letras */
{e: [
 ["Saca factores de $\\sqrt{x^5}$", "$x^2\\sqrt{x}$"],
 ["Mete el 2 dentro: $2\\sqrt{3}$", "$\\sqrt{12}$"],
 ["Calcula el mcm de 4 y 6", "$12$"],
 ["Escribe como una sola raíz $\\sqrt{\\sqrt[3]{5}}$", "$\\sqrt[6]{5}$"]],
m: [
 ["Mete la $a$ dentro: $a\\sqrt[3]{a}$", ["$\\sqrt[3]{a \\cdot a}$", "$\\sqrt[3]{a^2}$"], 1, ["$\\sqrt[3]{a^3 \\cdot a}$", "$\\sqrt[3]{a^4}$"], "Al entrar en la raíz, se eleva al índice."],
 ["Opera: $\\sqrt{x} \\cdot \\sqrt[3]{x}$", ["$\\sqrt[6]{x \\cdot x}$", "$\\sqrt[6]{x^2} = \\sqrt[3]{x}$"], 1, ["$\\sqrt[6]{x^3 \\cdot x^2}$", "$\\sqrt[6]{x^5}$"], "Si el índice se multiplica, el exponente también."]]},
/* 4. Racionalizar */
{e: [
 ["Calcula $\\sqrt{5} \\cdot \\sqrt{5}$", "$5$"],
 ["Calcula $(\\sqrt{7} + 2)(\\sqrt{7} - 2)$", "$7 - 4 = 3$"],
 ["Simplifica $\\dfrac{6\\sqrt{2}}{4}$", "$\\dfrac{3\\sqrt{2}}{2}$"],
 ["Escribe $\\sqrt[3]{5^2}$ como potencia", "$5^{\\frac{2}{3}}$"]],
m: [
 ["Racionaliza $\\dfrac{3}{\\sqrt{5}}$.", ["Multiplico abajo por $\\sqrt{5}$.", "$\\dfrac{3}{5}$"], 1, ["Multiplico arriba y abajo por $\\sqrt{5}$.", "$\\dfrac{3\\sqrt{5}}{5}$"], "Si solo se multiplica abajo, la fracción cambia."],
 ["Racionaliza $\\dfrac{2}{\\sqrt{3} + 1}$.", ["Multiplico por $\\sqrt{3} + 1$.", "$\\dfrac{2(\\sqrt{3} + 1)}{4 + 2\\sqrt{3}}$"], 1, ["Multiplico por el conjugado, $\\sqrt{3} - 1$.", "$\\dfrac{2(\\sqrt{3} - 1)}{3 - 1} = \\sqrt{3} - 1$"], "Con el mismo signo la raíz no se va del denominador."]]},
/* 5. Logaritmos */
{e: [
 ["¿A qué exponente se eleva el 2 para que dé 32?", "A 5"],
 ["Escribe $\\dfrac{1}{9}$ como potencia de 3", "$3^{-2}$"],
 ["Calcula $25^{\\frac{1}{2}}$", "$5$"],
 ["¿Qué número positivo al cuadrado da 64?", "8"]],
m: [
 ["Calcula $\\log_2 8$.", ["$8 : 2$", "$4$"], 1, ["$2^x = 8 = 2^3$", "$3$"], "No es dividir: es el exponente al que se eleva el 2 para que dé 8."],
 ["Calcula $\\log 20 + \\log 5$.", ["$\\log (20 + 5)$", "$\\log 25$"], 1, ["$\\log (20 \\cdot 5)$", "$\\log 100 = 2$"], "La suma de logaritmos es el logaritmo del producto."],
 ["Halla $x$ en $\\log_x 64 = 2$.", ["$2^x = 64$", "$x = 6$"], 1, ["$x^2 = 64$", "$x = 8$"], "La base es la $x$: es ella la que se eleva a 2."]]}
];
