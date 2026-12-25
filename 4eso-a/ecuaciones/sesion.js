/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Ecuaciones de primer grado */
{e: [
 ["Reduce $7x - 2 - 3x + 5$", "$4x + 3$"],
 ["Quita el paréntesis: $-2(x - 3)$", "$-2x + 6$"],
 ["Halla el mcm de 3, 4 y 6", "12"],
 ["Factoriza $4x + 12$", "$4(x + 3)$"]],
m: [
 ["Resuelve $8 - (x + 3) = 2x$.", ["$8 - x + 3 = 2x$", "$11 = 3x$"], 1, ["$8 - x - 3 = 2x$", "$5 = 3x \\qquad x = \\dfrac{5}{3}$"], "El menos cambia también el signo del 3."],
 ["Resuelve $\\dfrac{x}{2} + 1 = \\dfrac{x + 5}{3}$.", ["$3x + 1 = 2(x + 5)$", "$x = 9$"], 1, ["$3x + 6 = 2(x + 5)$", "$x = 4$"], "El mcm, 6, multiplica a todos los términos, también al 1."],
 ["Resuelve $2(x + 3) = 2x + 6$.", ["$2x + 6 = 2x + 6$", "$0 = 0$", "No tiene solución."], 3, ["Tiene infinitas: vale cualquier número."], "$0 = 0$ siempre es verdad. No habría solución si saliera $0 = 5$."]]},
/* 2. Ecuaciones de segundo grado */
{e: [
 ["Calcula $(-4)^2 - 4 \\cdot 1 \\cdot 3$", "$4$"],
 ["Factoriza $x^2 - 5x$", "$x(x - 5)$"],
 ["Desarrolla $(x + 1)^2$", "$x^2 + 2x + 1$"],
 ["Resuelve $2x + 6 = 0$", "$x = -3$"]],
m: [
 ["Resuelve $x^2 = 36$.", ["$x = \\sqrt{36}$", "$x = 6$"], 1, ["$x = \\pm\\sqrt{36}$", "$x = 6$ y $x = -6$"], "$(-6)^2$ también es 36."],
 ["Resuelve $x^2 = 4x$.", ["Divido los dos lados entre $x$.", "$x = 4$"], 1, ["$x^2 - 4x = 0 \\qquad x(x - 4) = 0$", "$x = 0$ y $x = 4$"], "Al dividir entre $x$ se pierde la solución $x = 0$."],
 ["Resuelve $x^2 - 5x - 6 = 0$.", ["$x = \\dfrac{5 \\pm \\sqrt{25 - 24}}{2}$", "$x = 3$ y $x = 2$"], 1, ["$x = \\dfrac{5 \\pm \\sqrt{25 + 24}}{2} = \\dfrac{5 \\pm 7}{2}$", "$x = 6$ y $x = -1$"], "$c$ es $-6$: menos por menos, más."]]},
/* 3. Problemas con ecuaciones */
{e: [
 ["Escribe: el doble de un número, menos 3", "$2x - 3$"],
 ["Juan tiene $x$ años. ¿Cuántos tendrá dentro de 10?", "$x + 10$"],
 ["Resuelve $x(x + 2) = 0$", "$x = 0$ y $x = -2$"],
 ["¿Cuál es el área de un rectángulo de $x$ por $x + 4$?", "$x(x + 4)$"]],
m: [
 ["Una madre tiene 40 años y su hija, 10. ¿Dentro de cuántos años tendrá el triple que su hija?", ["$40 + x = 3 \\cdot 10$", "$x = -10$"], 1, ["$40 + x = 3(10 + x)$", "$10 = 2x$", "Dentro de 5 años."], "La hija también cumple años."],
 ["Un rectángulo mide 4 cm más de largo que de ancho y tiene 21 cm² de área. Halla sus lados.", ["$x(x + 4) = 21$", "$x = 3$ y $x = -7$", "Miden 3 cm y $-7$ cm."], 3, ["El ancho mide 3 cm y el largo, 7 cm."], "Una longitud no es negativa: se quita. El largo es $x + 4$."]]},
/* 4. Inecuaciones de primer grado */
{e: [
 ["Resuelve $3x - 4 = 11$", "$x = 5$"],
 ["¿Cuál es mayor, $-7$ o $-3$?", "$-3$"],
 ["Escribe como intervalo $x > 2$", "$(2, +\\infty)$"],
 ["Di un número que cumpla $x < -1$", "Por ejemplo, $-2$"]],
m: [
 ["Resuelve $-2x < 8$.", ["$x < -4$", "$(-\\infty, -4)$"], 1, ["$x > -4$", "$(-4, +\\infty)$"], "Al dividir entre un negativo se da la vuelta al signo. Prueba con $x = 0$."],
 ["Halla los números que cumplen a la vez $x > 1$ y $x \\ge 4$.", ["Me quedo con la primera.", "$(1, +\\infty)$"], 1, ["Las dos se cumplen a partir del 4.", "$[4, +\\infty)$"], "El 2 cumple la primera, pero no la segunda."],
 ["Tengo 50 € y los cuadernos cuestan 3 €. ¿Cuántos puedo comprar, como mucho?", ["$3x \\le 50$", "$x \\le 16,67$", "Como mucho, 17."], 3, ["Como mucho, 16."], "Aquí no se redondea: 17 cuadernos cuestan 51 €."]]}
];
