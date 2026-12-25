/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Racionales e irracionales */
{e: [
 ["Escribe $\\dfrac{3}{8}$ como decimal", "$0,375$"],
 ["Simplifica $\\dfrac{48}{100}$", "$\\dfrac{12}{25}$"],
 ["Calcula $\\sqrt{81}$", "$9$"],
 ["¿Cuál es mayor, $1,7$ o $1,68$?", "$1,7$"]],
m: [
 ["Pasa $0,\\overline{36}$ a fracción.", ["$\\dfrac{36}{100}$", "$\\dfrac{9}{25}$"], 1, ["$\\dfrac{36}{99}$", "$\\dfrac{4}{11}$"], "Es periódico: un 9 por cada cifra del periodo."],
 ["¿Es irracional $\\sqrt{49}$?", ["Lleva una raíz.", "Es irracional."], 2, ["$\\sqrt{49} = 7$", "Es racional."], "Primero se calcula. Solo es irracional si la raíz no sale exacta."],
 ["Escribe como intervalo $-1 < x \\le 4$.", ["El $-1$ no entra y el 4 sí.", "$[-1, 4)$"], 2, ["$(-1, 4]$"], "Corchete donde el extremo entra, que es en el 4."]]},
/* 2. Aproximaciones y errores */
{e: [
 ["Redondea $2,748$ a las décimas", "$2,7$"],
 ["Calcula $6 : 150$", "$0,04$"],
 ["Escribe $0,04$ como porcentaje", "El 4 %"],
 ["¿Es racional $0,121212\\ldots$?", "Sí, es periódico"]],
m: [
 ["Redondea $3,996$ a las centésimas.", ["Quito el 6: sumo 1 al 9.", "$3,910$"], 2, ["$4,00$"], "99 centésimas y una más son 100 centésimas: una unidad."],
 ["Un cable mide 80 m y se anota 76 m. Halla el error relativo.", ["$E_a = 80 - 76 = 4$", "$E_r = \\dfrac{4}{76} \\approx 0,053$"], 2, ["$E_r = \\dfrac{4}{80} = 0,05$"], "Se divide entre el valor real, no entre el aproximado."],
 ["Fallo en 1 cm al medir un bolígrafo de 15 cm y en 2 cm al medir una pared de 4 m. ¿Qué medida es mejor?", ["La del bolígrafo: 1 cm es menos que 2 cm."], 1, ["Relativos: $\\dfrac{1}{15} \\approx 0,067$ y $\\dfrac{2}{400} = 0,005$.", "La de la pared."], "Para comparar medidas se usa el error relativo."]]},
/* 3. Notación científica */
{e: [
 ["Calcula $10^5$", "$100\\,000$"],
 ["Calcula $10^{-3}$", "$0,001$"],
 ["Escribe como una sola potencia $10^6 \\cdot 10^{-2}$", "$10^4$"],
 ["Calcula $4,5 \\cdot 1000$", "$4\\,500$"]],
m: [
 ["Escribe $0,00052$ en notación científica.", ["Muevo la coma 4 lugares.", "$5,2 \\cdot 10^4$"], 2, ["$5,2 \\cdot 10^{-4}$"], "$5,2 \\cdot 10^4$ es $52\\,000$. En un número pequeño, el exponente es negativo."],
 ["Calcula $(5 \\cdot 10^4) \\cdot (6 \\cdot 10^3)$.", ["$30 \\cdot 10^7$", "Ya está en notación científica."], 2, ["$3 \\cdot 10^8$"], "Delante va una sola cifra antes de la coma: 30 es $3 \\cdot 10$."],
 ["Calcula $4 \\cdot 10^5 + 3 \\cdot 10^4$.", ["Sumo los números y sumo los exponentes.", "$7 \\cdot 10^9$"], 1, ["$4 \\cdot 10^5 + 0,3 \\cdot 10^5$", "$4,3 \\cdot 10^5$"], "Para sumar hace falta el mismo exponente, y ese se deja igual."]]}
];
