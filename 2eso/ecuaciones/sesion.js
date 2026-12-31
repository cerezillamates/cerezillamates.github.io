/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Ecuaciones de primer grado */
{e: [
 ["¿Es $x = 5$ solución de $3x - 4 = 11$?", "Sí: $3 \\cdot 5 - 4 = 11$"],
 ["Reduce $5x - 8 - 2x + 3$", "$3x - 5$"],
 ["Quita el paréntesis: $-2 \\cdot (x - 4)$", "$-2x + 8$"],
 ["Calcula $\\dfrac{-12}{-3}$", "$4$"]],
m: [
 ["Resuelve $5x - 3 = 2x + 9$", ["$5x + 2x = 9 - 3$", "$7x = 6$", "$x = \\dfrac{6}{7}$"], 1, ["$5x - 2x = 9 + 3$", "$3x = 12$", "$x = 4$"], "Al pasar al otro miembro, lo que resta suma y lo que suma resta."],
 ["Resuelve $-4x = 20$", ["$x = \\dfrac{20}{4}$", "$x = 5$"], 1, ["$x = \\dfrac{20}{-4}$", "$x = -5$"], "El número que multiplica pasa dividiendo con su signo."]]},
/* 2. Ecuaciones con denominadores */
{e: [
 ["Halla el mcm de 4 y 6", "12"],
 ["Calcula $12 \\cdot \\dfrac{x}{4}$", "$3x$"],
 ["Quita el paréntesis: $-3 \\cdot (x + 5)$", "$-3x - 15$"],
 ["Resuelve $3x - 7 = 8$", "$x = 5$"]],
m: [
 ["Resuelve $\\dfrac{x}{2} + 3 = \\dfrac{x}{5}$", ["$5x + 3 = 2x$", "$3x = -3$", "$x = -1$"], 1, ["$5x + 30 = 2x$", "$3x = -30$", "$x = -10$"], "El 3 también se multiplica por 10."],
 ["Resuelve $\\dfrac{x}{2} - \\dfrac{x - 4}{3} = 2$", ["$3x - 2x - 8 = 12$", "$x = 20$"], 1, ["$3x - 2x + 8 = 12$", "$x = 4$"], "El menos de delante de la fracción cambia los dos signos del numerador."]]},
/* 3. Ecuaciones de segundo grado */
{e: [
 ["¿Qué números al cuadrado dan 25?", "$5$ y $-5$"],
 ["Saca factor común en $x^2 - 7x$", "$x \\cdot (x - 7)$"],
 ["Calcula $(-6)^2 - 4 \\cdot 1 \\cdot 5$", "$36 - 20 = 16$"],
 ["Resuelve $2x - 10 = 0$", "$x = 5$"]],
m: [
 ["Resuelve $x^2 - 5x = 0$", ["$x^2 = 5x$", "$x = 5$"], 2, ["$x \\cdot (x - 5) = 0$", "$x = 0 \\quad \\text{o} \\quad x = 5$"], "Al dividir entre $x$ se pierde la solución 0."],
 ["Resuelve $x^2 - 6x + 5 = 0$", ["$x = \\dfrac{-6 \\pm \\sqrt{36 - 20}}{2} = \\dfrac{-6 \\pm 4}{2}$", "$x = -1 \\quad \\text{y} \\quad x = -5$"], 1, ["$x = \\dfrac{6 \\pm \\sqrt{36 - 20}}{2} = \\dfrac{6 \\pm 4}{2}$", "$x = 5 \\quad \\text{y} \\quad x = 1$"], "Si $b = -6$, entonces $-b = 6$."]]},
/* 4. Problemas con ecuaciones */
{e: [
 ["Escribe con letras: el doble de un número, menos 3.", "$2x - 3$"],
 ["Ana tiene $x$ años. ¿Cuántos tendrá dentro de 6?", "$x + 6$"],
 ["Dos números suman 30. Si uno es $x$, ¿cuál es el otro?", "$30 - x$"],
 ["Resuelve $x + 3x = 28$", "$x = 7$"]],
m: [
 ["Marta tiene 12 años y su madre, 40. ¿Dentro de cuántos años tendrá la madre el triple?", ["$40 + x = 3 \\cdot 12$", "$x = -4$"], 1, ["$40 + x = 3 \\cdot (12 + x)$", "$40 + x = 36 + 3x$", "$x = 2$: dentro de 2 años."], "Los años pasan para las dos."],
 ["El largo de un rectángulo mide 3 cm más que el ancho y el perímetro, 26 cm. Halla los lados.", ["$x + x + 3 = 26$", "$x = 11{,}5$"], 1, ["$2x + 2 \\cdot (x + 3) = 26$", "$4x = 20 \\qquad x = 5$", "Mide 5 cm de ancho y 8 cm de largo."], "El perímetro es la suma de los cuatro lados."]]}
];
