/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Números reales */
{e: [
 ["Calcula $\\sqrt{144}$", "$12$"],
 ["Escribe $\\dfrac{7}{6}$ como decimal", "$1,1\\overline{6}$"],
 ["Simplifica $\\dfrac{45}{90}$", "$\\dfrac{1}{2}$"],
 ["¿Cuál es mayor, $1,\\overline{4}$ o $1,44$?", "$1,\\overline{4}$"]],
m: [
 ["Escribe $1,2\\overline{3}$ como fracción.", ["Resto 1 y divido entre 99.", "$\\dfrac{123 - 1}{99} = \\dfrac{122}{99}$"], 1, ["Resto 12 y divido entre 90.", "$\\dfrac{123 - 12}{90} = \\dfrac{37}{30}$"], "Antes del periodo va 12. Abajo, un 9 por la cifra que se repite y un 0 por la otra."],
 ["¿Es irracional $\\sqrt{2,25}$?", ["Lleva una raíz.", "Es irracional."], 2, ["Vale $1,5$: es racional."], "Primero se calcula. Aquí la raíz sale exacta."],
 ["Representa $\\sqrt{13}$ en la recta.", ["Busco dos números que sumen 13: 10 y 3.", "Los catetos miden 10 y 3."], 1, ["Busco dos cuadrados que sumen 13: 9 y 4.", "Los catetos miden 3 y 2."], "La hipotenusa mide $\\sqrt{3^2 + 2^2}$, que es $\\sqrt{13}$."]]},
/* 2. Intervalos y semirrectas */
{e: [
 ["Di un número entre $1,4$ y $1,5$", "Por ejemplo, $1,45$"],
 ["¿Es verdad que $-3 \\ge -1$?", "No: $-3$ es menor"],
 ["Escribe con símbolos: $x$ es mayor o igual que 2", "$x \\ge 2$"],
 ["Ordena de menor a mayor: $\\sqrt{2}$, $1,4$ y $-1$", "$-1 < 1,4 < \\sqrt{2}$"]],
m: [
 ["Escribe como intervalo $x < 3$.", ["Son todos los menores que 3.", "$(3, -\\infty)$"], 2, ["$(-\\infty, 3)$"], "Se escribe de izquierda a derecha, como en la recta."],
 ["Halla $[-2, 3) \\cap [1, 6]$.", ["Cojo todo lo pintado.", "$[-2, 6]$"], 1, ["Cojo lo pintado dos veces.", "$[1, 3)$"], "Todo lo pintado es la unión. El 3 no entra: no está en el primero."],
 ["Halla $(-\\infty, 2) \\cap (2, 5)$.", ["Los dos se tocan en el 2.", "$\\{2\\}$"], 2, ["$\\varnothing$"], "El 2 no entra en ninguno: no tienen nada en común."]]},
/* 3. Aproximaciones y errores */
{e: [
 ["Redondea $2,8461$ a las centésimas", "$2,85$"],
 ["Calcula $|7,5 - 7,8|$", "$0,3$"],
 ["Escribe como una sola potencia $10^5 \\cdot 10^{-8}$", "$10^{-3}$"],
 ["Escribe $0,035$ como porcentaje", "El 3,5 %"]],
m: [
 ["Algo pesa 50 kg y se anota 48 kg. Halla el error relativo.", ["$E_a = |50 - 48| = 2$", "$E_r$ es el 2 %."], 2, ["$E_r = \\dfrac{2}{50} = 0,04$", "$E_r$ es el 4 %."], "2 son los kilos de error. Para el relativo se divide entre el valor real."],
 ["Calcula $(6 \\cdot 10^5) : (8 \\cdot 10^{-3})$.", ["$0,75 \\cdot 10^{5 - 3}$", "$7,5 \\cdot 10^1$"], 1, ["$0,75 \\cdot 10^{5 - (-3)}$", "$7,5 \\cdot 10^7$"], "Los exponentes se restan con su signo: $5 - (-3) = 8$."],
 ["Calcula $8 \\cdot 10^4 - 5 \\cdot 10^3$.", ["Resto los números y los exponentes.", "$3 \\cdot 10^1$"], 1, ["$8 \\cdot 10^4 - 0,5 \\cdot 10^4$", "$7,5 \\cdot 10^4$"], "Para restar hace falta el mismo exponente, y ese se deja igual."]]},
/* 4. Porcentajes */
{e: [
 ["Escribe $0,07$ como porcentaje", "El 7 %"],
 ["Calcula el 10 % de 45 €", "$4,50$ €"],
 ["¿Qué tanto por ciento de 40 es 10?", "El 25 %"],
 ["Resuelve $0,8x = 16$", "$x = 20$"]],
m: [
 ["Un libro rebajado un 20 % cuesta 16 €. ¿Cuánto costaba?", ["El 20 % de 16 es 3,2.", "16 + 3,2 = 19,20 €"], 1, ["16 € es el 80 % del precio.", "$\\dfrac{16}{0,8} = 20$ €"], "La rebaja era el 20 % del precio de antes, no de los 16 €."],
 ["El 50 % de una clase hace deporte y, de ellos, el 40 % juega al fútbol. ¿Qué tanto por ciento de la clase juega al fútbol?", ["De los que hacen deporte, el 40 %.", "Juega el 40 %."], 2, ["$0,5 \\cdot 0,4 = 0,2$", "Juega el 20 %."], "El 40 % es de los que hacen deporte, no de toda la clase."],
 ["Un precio baja un 10 % y después otro 10 %. ¿Cuánto baja en total?", ["$0,9 \\cdot 0,9 = 0,81$", "Baja un 81 %."], 2, ["Baja un 19 %."], "El 81 % es lo que queda. Baja lo que falta hasta el 100 %."]]}
];
