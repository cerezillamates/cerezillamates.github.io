/* Para empezar y ¿dónde está el error? (formato: 3eso/sucesiones/sesion.js) */
window.SESION = [
/* 1. Suma de una progresión geométrica */
{e: [
 ["Calcula $2^5 - 1$", "$31$"],
 ["¿Cuál es la razón de 5, 15, 45…?", "$3$"],
 ["Suma 1, 2, 4, 8 y 16", "$31$"],
 ["Calcula $(-2)^4$", "$16$"]],
m: [
 ["Suma los 4 primeros términos de 5, 10, 20…", ["$S_4 = \\dfrac{5 \\cdot 2^4 - 1}{2 - 1}$", "$S_4 = 79$"], 1, ["$S_4 = \\dfrac{5 \\cdot (2^4 - 1)}{2 - 1}$", "$S_4 = 5 \\cdot 15 = 75$"], "El 5 multiplica a todo el paréntesis."],
 ["Suma los 6 primeros términos de 1, 3, 9…", ["$S_6 = \\dfrac{3^6 - 1}{3}$"], 1, ["$S_6 = \\dfrac{3^6 - 1}{3 - 1} = 364$"], "En el denominador va la razón menos 1."]]},
/* 2. Mediana exacta y forma de los datos */
{e: [
 ["Halla la mediana de 3, 9, 5, 1 y 7", "$5$"],
 ["Acumula las frecuencias 4, 6, 10 y 5", "4, 10, 20, 25"],
 ["Con 50 datos, ¿qué lugar busco para la mediana?", "El 25"],
 ["Resuelve $\\dfrac{x}{10} = \\dfrac{3}{5}$", "$x = 6$"]],
m: [
 ["$[20, 30)$ es el intervalo mediano. La $N_i$ pasa de 10 a 30 y busco el 15. Halla la mediana.", ["$\\dfrac{x}{10} = \\dfrac{5}{20}$", "$x = 2,5$", "$Me \\approx 2,5$"], 3, ["$Me \\approx 20 + 2,5 = 22,5$"], "La $x$ se cuenta desde el principio del intervalo."],
 ["La media es 8 y la mediana, 5. ¿Qué forma tienen los datos?", ["La media es mayor.", "Asimetría negativa."], 2, ["Asimetría positiva."], "Los datos muy grandes tiran de la media hacia arriba."]]}
];
