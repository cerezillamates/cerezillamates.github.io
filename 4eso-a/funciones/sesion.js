/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Características de una función */
{e: [
 ["Escribe como intervalo: de 0 a 8, los dos incluidos", "$[0, 8]$"],
 ["Halla el valor de $\\dfrac{6}{x - 1}$ para $x = 4$", "$2$"],
 ["Resuelve $2x - 8 = 0$", "$x = 4$"],
 ["Calcula $\\dfrac{210 - 60}{5 - 2}$", "$50$"]],
m: [
 ["Halla el dominio de $y = \\dfrac{3}{x - 5}$.", ["$x - 5 = 0$ cuando $x = 5$.", "El dominio es $x = 5$."], 2, ["El dominio son todos los números menos el 5."], "El 5 es el que no vale: el denominador sería 0."],
 ["Halla el corte con el eje Y de $y = 2x - 6$.", ["$0 = 2x - 6$", "Corta en $(3, 0)$."], 1, ["$y = 2 \\cdot 0 - 6$", "Corta en $(0, -6)$."], "En el eje Y, la $x$ vale 0. Con $y = 0$ sale el corte con el eje X."],
 ["Halla la tasa de variación media entre los puntos $(1, 3)$ y $(4, 9)$.", ["$\\dfrac{4 - 1}{9 - 3}$", "$0,5$"], 1, ["$\\dfrac{9 - 3}{4 - 1}$", "$2$"], "Arriba, lo que cambia la $y$. Abajo, lo que cambia la $x$."]]},
/* 2. Rectas */
{e: [
 ["Halla el valor de $-2x + 5$ para $x = 3$", "$-1$"],
 ["Calcula $\\dfrac{7 - 1}{2 - 5}$", "$-2$"],
 ["Despeja $y$ en $3x + y = 4$", "$y = 4 - 3x$"],
 ["¿En qué eje está el punto $(0, -3)$?", "En el eje Y"]],
m: [
 ["Halla la pendiente de la recta que pasa por $(2, 1)$ y $(4, 7)$.", ["$m = \\dfrac{7 - 1}{2 - 4}$", "$m = -3$"], 1, ["$m = \\dfrac{7 - 1}{4 - 2}$", "$m = 3$"], "El mismo orden arriba y abajo: primero el segundo punto en los dos."],
 ["Halla la recta de pendiente 2 que pasa por $(3, 1)$.", ["$y = 2x + n$", "$n = 1$: $y = 2x + 1$"], 2, ["$1 = 2 \\cdot 3 + n$", "$n = -5$: $y = 2x - 5$"], "$n$ es la $y$ cuando la $x$ es 0, y aquí el 1 sale con $x = 3$."],
 ["Una tarifa cobra 10 € al mes y $0,20$ € por minuto. Escribe la función.", ["Fijo, 10 €. Por minuto, $0,20$ €.", "$y = 10x + 0,20$"], 2, ["$y = 0,20x + 10$"], "La $x$ son los minutos: multiplica a lo que cuesta cada uno."]]},
/* 3. Parábolas */
{e: [
 ["Calcula $-\\dfrac{6}{2 \\cdot (-1)}$", "$3$"],
 ["Resuelve $x^2 - 4x = 0$", "$x = 0$ y $x = 4$"],
 ["Halla el valor de $-x^2 + 2$ para $x = 3$", "$-7$"],
 ["¿Cuál es el corte con el eje Y de $y = x^2 - 5x + 6$?", "$(0, 6)$"]],
m: [
 ["Halla el vértice de $y = x^2 + 4x + 1$.", ["$x_v = \\dfrac{4}{2} = 2$", "$y_v = 13$: $V(2, 13)$"], 1, ["$x_v = -\\dfrac{4}{2} = -2$", "$y_v = 4 - 8 + 1 = -3$: $V(-2, -3)$"], "La fórmula lleva un menos delante."],
 ["Halla el valor de $y = -x^2 + 1$ para $x = -3$.", ["$y = 9 + 1$", "$y = 10$"], 1, ["$y = -9 + 1$", "$y = -8$"], "Primero $(-3)^2 = 9$. Después, el menos de delante."],
 ["La altura de un balón es $h = 10t - 5t^2$. ¿Qué altura máxima alcanza?", ["$t_v = -\\dfrac{10}{-10} = 1$", "La altura máxima es 1 m."], 2, ["$h = 10 \\cdot 1 - 5 \\cdot 1^2 = 5$", "La altura máxima es 5 m."], "1 es el segundo en que llega arriba. La altura es la $h$."]]},
/* 4. Proporcionalidad inversa y exponencial */
{e: [
 ["Calcula $12 : 0,5$", "$24$"],
 ["Calcula $3 \\cdot 2^4$", "$48$"],
 ["¿Por qué número multiplico para bajar un 20 %?", "Por $0,8$"],
 ["Calcula $5 \\cdot 2^0$", "$5$"]],
m: [
 ["Un premio de 600 € se reparte entre $x$ personas. Escribe lo que le toca a cada una.", ["Entre 2, a 300 €. Entre 3, a 200 €.", "$y = 600x$"], 2, ["$y = \\dfrac{600}{x}$"], "El producto es siempre 600: es inversa. Con más personas toca a menos."],
 ["Hay 100 bacterias y cada hora se duplican. Escribe la función.", ["Cada hora, el doble.", "$y = 100 + 2x$"], 2, ["$y = 100 \\cdot 2^x$"], "Duplicar es multiplicar por 2 cada hora, no sumar 2."],
 ["Un coche de $10\\,000$ € pierde un 10 % cada año. ¿Cuánto vale a los 3 años?", ["En 3 años pierde un 30 %.", "Vale $7\\,000$ €."], 1, ["$10\\,000 \\cdot 0,9^3$", "Vale $7\\,290$ €."], "Cada año, el 10 % es de lo que vale ese año."]]}
];
