/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Potencias de exponente entero */
{e: [
 ["Calcula $(-2)^5$", "$-32$"],
 ["Calcula $\\left(\\dfrac{2}{3}\\right)^3$", "$\\dfrac{8}{27}$"],
 ["¿Cuál es la inversa de $\\dfrac{4}{5}$?", "$\\dfrac{5}{4}$"],
 ["Calcula $7^0$", "$1$"]],
m: [
 ["Calcula $2^{-3}$", ["$-8$"], 1, ["$\\dfrac{1}{2^3} = \\dfrac{1}{8}$"], "El exponente negativo da la vuelta. No cambia el signo."],
 ["Calcula $\\left(\\dfrac{3}{4}\\right)^{-2}$", ["$-\\dfrac{9}{16}$"], 1, ["$\\left(\\dfrac{4}{3}\\right)^2 = \\dfrac{16}{9}$"], "Le doy la vuelta a la fracción y el exponente queda positivo."]]},
/* 2. Una sola potencia */
{e: [
 ["Escribe como una sola potencia $3^5 \\cdot 3^2$", "$3^7$"],
 ["Escribe como una sola potencia $\\left(5^2\\right)^3$", "$5^6$"],
 ["Factoriza 36", "$36 = 2^2 \\cdot 3^2$"],
 ["Calcula $4^{-1}$", "$\\dfrac{1}{4}$"]],
m: [
 ["Escribe como una sola potencia $2^3 : 2^{-5}$", ["$2^{3 - 5} = 2^{-2}$"], 1, ["$2^{3 - (-5)} = 2^8$"], "Los exponentes se restan, y restar $-5$ es sumar 5."],
 ["Escribe como una sola potencia $4^3 \\cdot 2^5$", ["$8^8$"], 1, ["$\\left(2^2\\right)^3 \\cdot 2^5$", "$2^6 \\cdot 2^5 = 2^{11}$"], "Las bases tienen que ser iguales: $4 = 2^2$."]]},
/* 3. Notación científica */
{e: [
 ["Calcula $2,5 \\cdot 10^3$", "$2\\,500$"],
 ["Calcula $10^{-2}$", "$\\dfrac{1}{100} = 0,01$"],
 ["Escribe como una sola potencia $10^4 \\cdot 10^{-7}$", "$10^{-3}$"],
 ["Calcula $4 \\cdot 10^2 + 3 \\cdot 10^2$", "$7 \\cdot 10^2 = 700$"]],
m: [
 ["Escribe 0,00045 en notación científica.", ["$4,5 \\cdot 10^4$"], 1, ["$4,5 \\cdot 10^{-4}$"], "Es un número pequeño: el exponente es negativo."],
 ["Calcula $3 \\cdot 10^5 + 2 \\cdot 10^4$", ["$5 \\cdot 10^9$"], 1, ["$3 \\cdot 10^5 + 0,2 \\cdot 10^5$", "$3,2 \\cdot 10^5$"], "Para sumar, las dos con la misma potencia de 10."]]},
/* 4. Raíces y radicales */
{e: [
 ["Calcula $\\sqrt{81}$ y $\\sqrt[3]{27}$.", "$9$ y $3$"],
 ["Factoriza 72", "$72 = 2^3 \\cdot 3^2$"],
 ["Reduce $5x + 3x$", "$8x$"],
 ["Escribe como una sola potencia $\\left(3^2\\right)^5$", "$3^{10}$"]],
m: [
 ["Calcula $\\sqrt{9} + \\sqrt{16}$", ["$\\sqrt{25}$", "$5$"], 1, ["$3 + 4$", "$7$"], "La suma de raíces no es la raíz de la suma."],
 ["Saca factores de $\\sqrt{72}$", ["$\\sqrt{2^3 \\cdot 3^2}$", "$2 \\cdot 3 \\cdot \\sqrt{3} = 6\\sqrt{3}$"], 2, ["$\\sqrt{2^2 \\cdot 2 \\cdot 3^2}$", "$2 \\cdot 3 \\cdot \\sqrt{2} = 6\\sqrt{2}$"], "El 3 sale entero. Lo que se queda dentro es un 2."]]}
];
