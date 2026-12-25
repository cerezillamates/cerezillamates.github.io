/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Qué es una potencia */
{e: [
 ["Calcula $4 \\cdot 4 \\cdot 4$", "$64$"],
 ["Descompón 36 en factores primos", "$2^2 \\cdot 3^2$"],
 ["Calcula $2,5 \\cdot 1000$", "$2\\,500$"],
 ["¿Cuál es el área de un cuadrado de 6 cm de lado?", "36 cm²"]],
m: [
 ["Calcula $4^3$.", ["$4 \\cdot 3$", "$12$"], 1, ["$4 \\cdot 4 \\cdot 4$", "$64$"], "El exponente dice cuántas veces se repite el 4."],
 ["Calcula $7^0 + 7^1$.", ["$0 + 7$", "$7$"], 1, ["$1 + 7$", "$8$"], "Todo número distinto de 0, elevado a 0, da 1."],
 ["Escribe $60\\,000$ con una potencia de 10.", ["Tiene 4 ceros.", "$60 \\cdot 10^4$"], 2, ["$6 \\cdot 10^4$"], "Los 4 ceros ya están en la potencia: delante queda el 6."]]},
/* 2. Operaciones con potencias */
{e: [
 ["Calcula $3^3$", "$27$"],
 ["Escribe como potencia $5 \\cdot 5 \\cdot 5 \\cdot 5$", "$5^4$"],
 ["Calcula $2^4$", "$16$"],
 ["Calcula $8^0$", "$1$"]],
m: [
 ["Escribe como una sola potencia $2^3 \\cdot 2^5$.", ["$2^{3 \\cdot 5}$", "$2^{15}$"], 1, ["$2^{3 + 5}$", "$2^8$"], "Son 3 doses y otros 5 doses multiplicando: 8 en total."],
 ["Escribe como una sola potencia $3^2 \\cdot 3^4$.", ["$9^{2 + 4}$", "$9^6$"], 1, ["$3^{2 + 4}$", "$3^6$"], "La base no cambia: todos los factores son treses."],
 ["Calcula $2^3 + 2^4$.", ["$2^{3 + 4}$", "$2^7 = 128$"], 1, ["$8 + 16$", "$24$"], "Sumar exponentes es para multiplicar. Aquí se calcula cada potencia."]]},
/* 3. Raíz cuadrada y operaciones combinadas */
{e: [
 ["Calcula $9^2$", "$81$"],
 ["Calcula $12 - 2 \\cdot 5$", "$2$"],
 ["Calcula $(-3) \\cdot 4 + 10$", "$-2$"],
 ["¿Qué número al cuadrado da 64?", "8"]],
m: [
 ["Calcula $\\sqrt{36}$.", ["$36 : 2$", "$18$"], 1, ["Busco el número que al cuadrado da 36.", "$6$"], "La raíz no es la mitad: $18^2$ es 324."],
 ["Calcula $2 \\cdot 3^2$.", ["$6^2$", "$36$"], 1, ["$2 \\cdot 9$", "$18$"], "El exponente es solo del 3. Primero, la potencia."],
 ["Calcula $\\sqrt{9 + 16}$.", ["$3 + 4$", "$7$"], 1, ["$\\sqrt{25}$", "$5$"], "La raíz hace de paréntesis: primero se suma lo de dentro."]]}
];
