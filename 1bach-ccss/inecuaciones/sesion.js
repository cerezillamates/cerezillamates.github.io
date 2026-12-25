/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Primer y segundo grado */
{e: [
 ["Resuelve $x^2 - x - 6 = 0$", "$x = 3$ y $x = -2$"],
 ["Escribe como intervalo $x \\ge -1$", "$[-1, +\\infty)$"],
 ["¿Qué signo tiene $x - 4$ si $x = 1$?", "Negativo"],
 ["Resuelve $-3x > 6$", "$x < -2$"]],
m: [
 ["Resuelve $x^2 - x - 6 \\ge 0$.", ["Raíces: 3 y $-2$.", "$[-2, 3]$"], 2, ["$(-\\infty, -2] \\cup [3, +\\infty)$"], "Entre las raíces la parábola va por debajo del eje. Prueba con $x = 0$."],
 ["Resuelve $x^2 + 4 < 0$.", ["$x^2 < -4$", "$x < -2$"], 2, ["No tiene solución."], "Un cuadrado nunca es negativo."],
 ["Resuelve $x^2 < 4x$.", ["Divido entre $x$: $x < 4$.", "$(-\\infty, 4)$"], 1, ["$x(x - 4) < 0$", "$(0, 4)$"], "No se divide entre $x$: puede ser negativa. Prueba con $x = -1$."]]},
/* 2. Racionales y sistemas con una incógnita */
{e: [
 ["¿Qué valor no puede tomar $x$ en $\\dfrac{1}{x - 3}$?", "$3$"],
 ["Calcula $\\dfrac{2x}{x - 1} - 1$", "$\\dfrac{x + 1}{x - 1}$"],
 ["Halla $[-1, 4] \\cap (2, 7)$", "$(2, 4]$"],
 ["¿Qué signo tiene $\\dfrac{-2}{-5}$?", "Positivo"]],
m: [
 ["Resuelve $\\dfrac{2}{x} > 1$.", ["Multiplico por $x$: $2 > x$.", "$(-\\infty, 2)$"], 1, ["$\\dfrac{2 - x}{x} > 0$", "$(0, 2)$"], "Si $x$ es negativa, al multiplicar cambia el signo. Se deja un 0 a un lado."],
 ["Resuelve $\\dfrac{x + 1}{x - 3} \\ge 0$.", ["Cambia de signo en $-1$ y en 3.", "$(-\\infty, -1] \\cup [3, +\\infty)$"], 2, ["$(-\\infty, -1] \\cup (3, +\\infty)$"], "El 3 anula el denominador: nunca entra."],
 ["Un sistema da $x \\le 5$ y $x > 2$. ¿Cuál es la solución?", ["Junto las dos zonas pintadas.", "$\\mathbb{R}$"], 1, ["Me quedo con lo común.", "$(2, 5]$"], "Se tienen que cumplir las dos a la vez."]]},
/* 3. Con dos incógnitas */
{e: [
 ["¿Dónde corta a los ejes la recta $x + 2y = 6$?", "En $(6, 0)$ y $(0, 3)$"],
 ["¿Cumple el punto $(1, 1)$ que $2x + y \\le 5$?", "Sí: $3 \\le 5$"],
 ["¿Dónde se cortan $x + y = 6$ e $y = 2x$?", "En $(2, 4)$"],
 ["Escribe con símbolos: $x$ es, como mucho, 40", "$x \\le 40$"]],
m: [
 ["Representa $x \\le 3$ en el plano.", ["Dibujo una recta horizontal a la altura 3.", "Pinto por debajo."], 1, ["Dibujo la recta vertical $x = 3$.", "Pinto a la izquierda."], "$(3, 0)$, $(3, 1)$ y $(3, 2)$ cumplen $x = 3$: están uno encima de otro."],
 ["Una región cumple $x + y \\le 8$, $x + 2y \\le 10$, $x \\ge 0$ e $y \\ge 0$. ¿Es $(0, 8)$ un vértice?", ["Es el corte de $x + y = 8$ con el eje Y.", "Sí es un vértice."], 2, ["$0 + 2 \\cdot 8 = 16$ pasa de 10: no es de la región."], "Un vértice tiene que cumplir todas las inecuaciones."],
 ["Hay que comprar al menos el doble de bolis, $x$, que de lápices, $y$.", ["Al menos: $\\ge$.", "$2x \\ge y$"], 2, ["$x \\ge 2y$"], "Con 10 lápices hacen falta, como mínimo, 20 bolis."]]}
];
