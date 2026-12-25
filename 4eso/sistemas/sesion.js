/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Sistemas no lineales */
{e: [
 ["Despeja $y$ en $x + y = 8$", "$y = 8 - x$"],
 ["Desarrolla $(7 - x)^2$", "$49 - 14x + x^2$"],
 ["Resuelve $x^2 - 3x - 10 = 0$", "$x = 5$ y $x = -2$"],
 ["Quita el paréntesis: $x(6 - x)$", "$6x - x^2$"]],
m: [
 ["Resuelve $\\left\\{\\begin{aligned}x + y &= 7\\\\x \\cdot y &= 12\\end{aligned}\\right.$", ["$x(7 - x) = 12$: $x = 3$ y $x = 4$", "La solución es $(3, 4)$."], 2, ["Las soluciones son $(3, 4)$ y $(4, 3)$."], "Con cada $x$ se calcula su $y$: hay dos soluciones."],
 ["Resuelve $\\left\\{\\begin{aligned}x^2 + y^2 &= 25\\\\x + y &= 7\\end{aligned}\\right.$", ["Hago la raíz de la primera: $x + y = 5$.", "No tiene solución."], 1, ["Sustituyo: $x^2 + (7 - x)^2 = 25$.", "$(3, 4)$ y $(4, 3)$"], "La raíz de una suma no es la suma de las raíces."]]},
/* 2. Inecuaciones de primer grado */
{e: [
 ["Resuelve $3 - 2x = 9$", "$x = -3$"],
 ["Escribe como intervalo $x \\le 5$", "$(-\\infty, 5]$"],
 ["¿Es verdad que $-4 > -6$?", "Sí"],
 ["Cambia de signo los dos lados: $2 < 5$", "$-2 > -5$"]],
m: [
 ["Resuelve $4 - 3x \\ge 10$.", ["$-3x \\ge 6$", "$x \\ge -2$"], 2, ["$x \\le -2$", "$(-\\infty, -2]$"], "Al dividir entre $-3$ se da la vuelta al signo. Prueba con $x = 0$."],
 ["Resuelve $2(x + 1) < 2x - 3$.", ["$2x + 2 < 2x - 3$", "$2 < -3$", "Vale cualquier número."], 3, ["No tiene solución."], "$2 < -3$ es falso, valga lo que valga la $x$."],
 ["Una furgoneta carga 500 kg como máximo y cada caja pesa 35 kg. ¿Cuántas cajas puede llevar?", ["$35x \\le 500$", "$x \\le 14,29$", "15 cajas."], 3, ["14 cajas."], "15 cajas pesan 525 kg: se pasa."]]},
/* 3. Inecuaciones de segundo grado */
{e: [
 ["Resuelve $x^2 - 4 = 0$", "$x = 2$ y $x = -2$"],
 ["¿Hacia dónde se abre la parábola $y = -x^2 + 3$?", "Hacia abajo"],
 ["Factoriza $x^2 - 3x$", "$x(x - 3)$"],
 ["¿Qué signo tiene $(x - 1)(x + 2)$ si $x = 0$?", "Negativo: vale $-2$"]],
m: [
 ["Resuelve $x^2 > 9$.", ["$x > 3$", "$(3, +\\infty)$"], 1, ["$x < -3$ o $x > 3$", "$(-\\infty, -3) \\cup (3, +\\infty)$"], "Prueba con $x = -4$: su cuadrado es 16."],
 ["Resuelve $x^2 - 5x < 0$.", ["Divido entre $x$: $x < 5$.", "$(-\\infty, 5)$"], 1, ["Raíces 0 y 5: la parábola va por debajo entre las dos.", "$(0, 5)$"], "No se divide entre $x$: puede ser negativa. Prueba con $x = -1$."],
 ["Resuelve $\\dfrac{x - 4}{x + 1} \\le 0$.", ["Cambia de signo en $-1$ y en 4.", "$[-1, 4]$"], 2, ["$(-1, 4]$"], "El $-1$ anula el denominador: nunca entra."]]},
/* 4. Sistemas de inecuaciones */
{e: [
 ["Halla $(-2, 5) \\cap [1, 7]$", "$[1, 5)$"],
 ["Resuelve $2x - 1 > 3$", "$x > 2$"],
 ["¿Cumple el punto $(0, 0)$ que $x + y < 3$?", "Sí: $0 < 3$"],
 ["Di dos puntos de la recta $x + y = 4$", "Por ejemplo, $(4, 0)$ y $(0, 4)$"]],
m: [
 ["Halla los números que cumplen a la vez $x > 3$ y $x < 1$.", ["Junto los dos trozos.", "$(-\\infty, 1) \\cup (3, +\\infty)$"], 1, ["Busco lo común: no hay nada.", "No tiene solución."], "Ningún número es mayor que 3 y menor que 1."],
 ["Representa la solución de $x + 2y \\ge 4$.", ["Dibujo la recta $x + 2y = 4$.", "Pinto el lado de $(0, 0)$."], 2, ["Con $(0, 0)$ sale $0 \\ge 4$, falso: pinto el otro lado."], "Antes de pintar se prueba un punto."],
 ["Representa la solución de $x - y < 2$.", ["Dibujo la recta con línea continua.", "Pinto el lado de $(0, 0)$."], 1, ["Dibujo la recta a trazos.", "Pinto el lado de $(0, 0)$."], "Con $<$, los puntos de la recta no entran."]]}
];
