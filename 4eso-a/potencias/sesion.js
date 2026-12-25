/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Potencias */
{e: [
 ["Calcula $(-5)^2$", "$25$"],
 ["Descompón 72 en factores primos", "$2^3 \\cdot 3^2$"],
 ["Calcula $\\left(\\dfrac{2}{3}\\right)^2$", "$\\dfrac{4}{9}$"],
 ["Escribe $0,01$ como potencia de 10", "$10^{-2}$"]],
m: [
 ["Calcula $4^{-2}$.", ["$-4^2$", "$-16$"], 1, ["$\\dfrac{1}{4^2}$", "$\\dfrac{1}{16}$"], "El menos del exponente da la vuelta a la fracción. No cambia el signo."],
 ["Calcula $-5^2$.", ["$(-5) \\cdot (-5)$", "$25$"], 1, ["$-(5 \\cdot 5)$", "$-25$"], "Sin paréntesis, el exponente es solo del 5."],
 ["Escribe como una sola potencia $2^6 : 2^{-2}$.", ["$2^{6 - 2}$", "$2^4$"], 1, ["$2^{6 - (-2)}$", "$2^8$"], "El segundo exponente es negativo: restar $-2$ es sumar 2."]]},
/* 2. Raíces */
{e: [
 ["Calcula $\\sqrt{121}$", "$11$"],
 ["Descompón 50 en factores primos", "$2 \\cdot 5^2$"],
 ["Escribe como una sola potencia $(2^3)^2$", "$2^6$"],
 ["¿Qué número al cubo da 27?", "3"]],
m: [
 ["Calcula $\\sqrt{20} + \\sqrt{5}$.", ["$\\sqrt{20 + 5}$", "$\\sqrt{25} = 5$"], 1, ["$2\\sqrt{5} + \\sqrt{5}$", "$3\\sqrt{5} \\approx 6,71$"], "Solo se junta lo de dentro al multiplicar o dividir."],
 ["Saca los factores que puedas de $\\sqrt{48}$.", ["$\\sqrt{2^4 \\cdot 3}$", "$2^4\\sqrt{3} = 16\\sqrt{3}$"], 2, ["$2^2\\sqrt{3} = 4\\sqrt{3}$"], "Salen de dos en dos: de $2^4$ sale $2^2$."],
 ["Calcula $27^{\\frac{2}{3}}$.", ["$27 \\cdot \\dfrac{2}{3}$", "$18$"], 1, ["$\\sqrt[3]{27^2} = \\sqrt[3]{3^6}$", "$3^2 = 9$"], "Un exponente en fracción es una raíz: el de abajo es el índice."]]}
];
