/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Potencias de enteros y de fracciones */
{e: [
 ["Calcula $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2$", "$32$"],
 ["Calcula $(-3) \\cdot (-3) \\cdot (-3)$", "$-27$"],
 ["Calcula $\\dfrac{2}{5} \\cdot \\dfrac{2}{5}$", "$\\dfrac{4}{25}$"],
 ["¿Cuál es el cuadrado de 12?", "$144$"]],
m: [
 ["Calcula $-3^2$", ["$9$"], 1, ["$-(3 \\cdot 3) = -9$"], "Sin paréntesis, el menos no se eleva. $(-3)^2$ sí es 9."],
 ["Calcula $\\left(\\dfrac{2}{5}\\right)^3$", ["$\\dfrac{2 \\cdot 3}{5 \\cdot 3}$", "$\\dfrac{6}{15}$"], 1, ["$\\dfrac{2^3}{5^3}$", "$\\dfrac{8}{125}$"], "Elevar al cubo no es multiplicar por 3."]]},
/* 2. Propiedades de las potencias */
{e: [
 ["Calcula $(-2)^4$", "$16$"],
 ["Calcula $-2^4$", "$-16$"],
 ["Escribe 8 y 81 como potencias de un número primo.", "$8 = 2^3$ y $81 = 3^4$"],
 ["Calcula $\\left(\\dfrac{1}{3}\\right)^2$", "$\\dfrac{1}{9}$"]],
m: [
 ["Escribe como una sola potencia $5^3 \\cdot 5^4$", ["$25^7$"], 1, ["$5^7$"], "La base se copia. Solo se suman los exponentes."],
 ["Calcula $3^2 + 3^3$", ["$3^5$", "$243$"], 1, ["$9 + 27$", "$36$"], "Con sumas no hay propiedad: calculo cada potencia y sumo."],
 ["Escribe como una sola potencia $\\left(2^3\\right)^2$", ["$2^{3 + 2} = 2^5$"], 1, ["$2^{3 \\cdot 2} = 2^6$"], "En la potencia de una potencia, los exponentes se multiplican."]]},
/* 3. Notación científica */
{e: [
 ["Calcula $4,7 \\cdot 1\\,000$", "$4\\,700$"],
 ["¿Cuántos ceros tiene un millón?", "Seis: $1\\,000\\,000 = 10^6$"],
 ["Escribe como una sola potencia $10^4 \\cdot 10^3$", "$10^7$"],
 ["Calcula $10^8 : 10^5$", "$10^3 = 1\\,000$"]],
m: [
 ["Escribe 45 000 en notación científica.", ["$45 \\cdot 10^3$"], 1, ["$4,5 \\cdot 10^4$"], "Vale lo mismo, pero el número de delante tiene que ser menor que 10."],
 ["Calcula $\\left(3 \\cdot 10^4\\right) \\cdot \\left(2 \\cdot 10^5\\right)$", ["$6 \\cdot 10^{4 \\cdot 5}$", "$6 \\cdot 10^{20}$"], 1, ["$6 \\cdot 10^{4 + 5}$", "$6 \\cdot 10^9$"], "Al multiplicar potencias de 10, los exponentes se suman."]]},
/* 4. Raíces y operaciones combinadas */
{e: [
 ["¿Qué números al cuadrado dan 49?", "$7$ y $-7$"],
 ["Factoriza 144", "$144 = 2^4 \\cdot 3^2$"],
 ["Escribe como una sola potencia $\\left(3^2\\right)^4$", "$3^8$"],
 ["Calcula $5 + 2 \\cdot 3^2$", "$5 + 2 \\cdot 9 = 23$"]],
m: [
 ["Calcula $\\sqrt{36 + 64}$", ["$\\sqrt{36} + \\sqrt{64}$", "$6 + 8 = 14$"], 1, ["$\\sqrt{100}$", "$10$"], "La raíz de una suma no es la suma de las raíces: primero sumo lo de dentro."],
 ["Calcula $\\sqrt{-25}$", ["$-5$"], 1, ["No existe."], "$(-5)^2$ es 25, no $-25$. Ningún número al cuadrado da negativo."]]}
];
