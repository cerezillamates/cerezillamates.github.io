/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Ecuaciones de primer grado */
{e: [
 ["Halla el mcm de 2, 3 y 5", "30"],
 ["Quita el paréntesis: $-2 \\cdot (x - 3)$", "$-2x + 6$"],
 ["Simplifica $10 \\cdot \\dfrac{x + 1}{2}$", "$5 \\cdot (x + 1)$"],
 ["Resuelve $7x = 0$", "$x = 0$"]],
m: [
 ["Resuelve $\\dfrac{x}{3} - \\dfrac{x - 1}{2} = 1$", ["$2x - 3x - 3 = 6$", "$x = -9$"], 1, ["$2x - 3x + 3 = 6$", "$x = -3$"], "El menos de delante cambia los dos signos del numerador."],
 ["Resuelve $2 \\cdot (x + 3) = 2x + 6$", ["$2x - 2x = 6 - 6$", "$0 = 0$", "No tiene solución."], 3, ["Tiene infinitas soluciones."], "$0 = 0$ se cumple siempre: valen todos los números."]]},
/* 2. Ecuaciones de segundo grado */
{e: [
 ["Calcula $(-1)^2 - 4 \\cdot 2 \\cdot (-3)$", "$1 + 24 = 25$"],
 ["Saca factor común en $5x^2 - 8x$", "$x \\cdot (5x - 8)$"],
 ["Desarrolla $(x + 1)^2$", "$x^2 + 2x + 1$"],
 ["Resuelve $4x - 12 = 0$", "$x = 3$"]],
m: [
 ["Resuelve $(x + 1)^2 = 4$", ["$x + 1 = 2$", "$x = 1$"], 1, ["$x + 1 = \\pm 2$", "$x = 1 \\quad \\text{y} \\quad x = -3$"], "Falta la raíz negativa."],
 ["Resuelve $x^2 - 3x = 10$", ["$x \\cdot (x - 3) = 10$", "$x = 10 \\quad \\text{y} \\quad x - 3 = 10$"], 2, ["$x^2 - 3x - 10 = 0$", "$x = 5 \\quad \\text{y} \\quad x = -2$"], "Eso solo vale cuando el producto es 0. Primero igualo a 0."]]},
/* 3. Problemas con ecuaciones */
{e: [
 ["Escribe con letras: el cuadrado de un número, más ese número.", "$x^2 + x$"],
 ["Un rectángulo mide $x$ de ancho y 3 más de largo. ¿Cuál es su área?", "$x \\cdot (x + 3)$"],
 ["¿Qué distancia recorre un coche a 90 km/h en $t$ horas?", "$90t$"],
 ["Resuelve $x^2 = 49$", "$x = \\pm 7$"]],
m: [
 ["Un rectángulo tiene 40 cm² de área y el largo mide 3 cm más que el ancho. Halla el ancho.", ["$x^2 + 3x - 40 = 0$", "$x = 5 \\quad \\text{y} \\quad x = -8$", "Mide 5 cm o −8 cm."], 3, ["Mide 5 cm."], "Una longitud no puede ser negativa."],
 ["Dos coches están a 320 km y salen a la vez, uno hacia el otro, a 90 y a 70 km/h. ¿Cuándo se cruzan?", ["$90t = 70t$", "$t = 0$"], 1, ["$90t + 70t = 320$", "$t = 2$: a las 2 horas."], "Entre los dos recorren los 320 km."]]}
];
