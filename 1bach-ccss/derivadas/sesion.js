/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Tasa de variación y derivada */
{e: [
 ["Halla $f(4) - f(1)$ si $f(x) = x^2$", "$15$"],
 ["¿Cuál es la pendiente de $y = -2x + 7$?", "$-2$"],
 ["Desarrolla $(1 + h)^2$", "$1 + 2h + h^2$"],
 ["Calcula $\\lim\\limits_{h \\to 0} (6 + h)$", "$6$"]],
m: [
 ["Halla la tasa de variación media de $f(x) = x^2 + 1$ en $[1, 3]$.", ["$f(3) - f(1) = 10 - 2 = 8$", "La TVM es 8."], 2, ["$8 : (3 - 1) = 4$"], "Falta dividir entre lo que avanza la $x$."],
 ["Halla $f\\kern.14em{}'(3)$ con la definición si $f(x) = x^2$.", ["$f(3 + h) = 9 + h^2$", "$f\\kern.14em{}'(3) = \\lim\\limits_{h \\to 0} \\dfrac{h^2}{h} = 0$"], 1, ["$f(3 + h) = 9 + 6h + h^2$", "$f\\kern.14em{}'(3) = \\lim\\limits_{h \\to 0} \\dfrac{6h + h^2}{h} = 6$"], "$(3 + h)^2$ es una identidad notable."],
 ["$f(2) = 5$ y la tangente en $x = 2$ es horizontal. Halla $f\\kern.14em{}'(2)$.", ["La altura en $x = 2$ es 5.", "$f\\kern.14em{}'(2) = 5$"], 2, ["$f\\kern.14em{}'(2) = 0$"], "$f\\kern.14em{}'(2)$ es la pendiente de la tangente, no la altura."]]},
/* 2. Reglas de derivación */
{e: [
 ["Escribe $\\dfrac{1}{x^3}$ como potencia", "$x^{-3}$"],
 ["Escribe $\\sqrt{x}$ como potencia", "$x^{\\frac{1}{2}}$"],
 ["¿Cuál es la derivada de $y = 5x$?", "$y\\kern.14em{}' = 5$"],
 ["Desarrolla $(2x + 1)^2$", "$4x^2 + 4x + 1$"]],
m: [
 ["Deriva $y = x^2 \\cdot e^x$.", ["$y\\kern.14em{}' = 2x \\cdot e^x$"], 1, ["$y\\kern.14em{}' = 2x \\cdot e^x + x^2 \\cdot e^x$"], "La derivada de un producto no es el producto de las derivadas."],
 ["Deriva $y = (5x + 1)^3$.", ["$y\\kern.14em{}' = 3(5x + 1)^2$"], 1, ["$y\\kern.14em{}' = 3(5x + 1)^2 \\cdot 5$", "$y\\kern.14em{}' = 15(5x + 1)^2$"], "Falta multiplicar por la derivada de lo de dentro."],
 ["Deriva $y = \\dfrac{x}{x + 1}$.", ["$y\\kern.14em{}' = \\dfrac{(x + 1) + x}{(x + 1)^2} = \\dfrac{2x + 1}{(x + 1)^2}$"], 1, ["$y\\kern.14em{}' = \\dfrac{(x + 1) - x}{(x + 1)^2} = \\dfrac{1}{(x + 1)^2}$"], "En el cociente, los dos productos se restan."]]},
/* 3. Recta tangente */
{e: [
 ["Deriva $y = x^3 - 4x$", "$y\\kern.14em{}' = 3x^2 - 4$"],
 ["Halla la recta de pendiente 3 que pasa por $(1, 2)$", "$y = 3x - 1$"],
 ["¿Qué pendiente tiene una recta paralela a $y = 5x + 2$?", "$5$"],
 ["Resuelve $2x - 3 = 5$", "$x = 4$"]],
m: [
 ["Halla la recta tangente a $f(x) = x^2$ en $x = 3$.", ["$f(3) = 9$", "$y - 9 = 2x \\cdot (x - 3)$"], 2, ["$f\\kern.14em{}'(3) = 6$", "$y - 9 = 6(x - 3)$: $y = 6x - 9$"], "La pendiente es un número: en la derivada se sustituye $x = 3$."],
 ["¿Dónde es horizontal la tangente a $f(x) = x^2 - 6x$?", ["$x^2 - 6x = 0$", "En $x = 0$ y en $x = 6$."], 1, ["$2x - 6 = 0$", "En $x = 3$."], "Se iguala a 0 la derivada, no la función."],
 ["La tangente a $f(x)$ en $x = 1$ es $y = 4x - 1$. Halla $f(1)$ y $f\\kern.14em{}'(1)$.", ["$f\\kern.14em{}'(1) = 4$", "$f(1) = -1$"], 2, ["$f(1) = 4 \\cdot 1 - 1 = 3$"], "$f(1)$ es la altura de la tangente en $x = 1$, no en $x = 0$."]]},
/* 4. Crecimiento, extremos y optimización */
{e: [
 ["Resuelve $3x^2 - 12 = 0$", "$x = 2$ y $x = -2$"],
 ["¿Qué signo tiene $2x - 6$ si $x = 1$?", "Negativo"],
 ["Deriva $y = \\dfrac{1}{x}$", "$y\\kern.14em{}' = -\\dfrac{1}{x^2}$"],
 ["Halla $f(2)$ si $f(x) = x^3 - 12x$", "$-16$"]],
m: [
 ["Halla el mínimo de $f(x) = x^2 - 4x$.", ["$f\\kern.14em{}'(x) = 2x - 4 = 0 \\qquad x = 2$", "El mínimo está en $(2, 0)$."], 2, ["$f(2) = -4$: está en $(2, -4)$."], "La otra coordenada se halla en $f$. En $f\\kern.14em{}'$ siempre sale 0."],
 ["¿Tiene un extremo $f(x) = x^3$ en $x = 0$?", ["$f\\kern.14em{}'(0) = 0$", "Sí, porque la derivada vale 0."], 2, ["No: $f\\kern.14em{}'(x) = 3x^2$ es positiva a los dos lados."], "Para que haya extremo, la derivada tiene que cambiar de signo."],
 ["Halla el máximo absoluto de $f(x) = x^2$ en $[-1, 3]$.", ["$f\\kern.14em{}'(x) = 2x = 0 \\qquad x = 0$", "El máximo es $f(0) = 0$."], 2, ["$f(-1) = 1$, $f(0) = 0$ y $f(3) = 9$: el máximo es 9."], "También se compara con los extremos del intervalo."]]},
/* 5. Segunda derivada y curvatura */
{e: [
 ["Deriva $y = 4x^3 - 6x^2$", "$y\\kern.14em{}' = 12x^2 - 12x$"],
 ["Resuelve $12x^2 - 24x = 0$", "$x = 0$ y $x = 2$"],
 ["¿Cómo se llama el punto donde cambia la curvatura?", "Punto de inflexión"],
 ["¿Dónde es negativo $6x - 6$?", "En $x < 1$"]],
m: [
 ["$f\\kern.14em{}'(2) = 0$ y $f\\kern.14em{}''(2) = 6$. ¿Qué hay en $x = 2$?", ["La segunda derivada es positiva.", "Hay un máximo."], 2, ["Hay un mínimo."], "Positiva es convexa, $\\cup$: el punto queda abajo."],
 ["¿Tiene un punto de inflexión $f(x) = x^4$ en $x = 0$?", ["$f\\kern.14em{}''(0) = 0$", "Sí, porque la segunda derivada vale 0."], 2, ["No: $f\\kern.14em{}''(x) = 12x^2$ es positiva a los dos lados."], "Para que haya inflexión, tiene que cambiar de signo."],
 ["Halla el punto de inflexión de $f(x) = x^3 - 3x^2$.", ["$f\\kern.14em{}''(x) = 6x - 6 = 0 \\qquad x = 1$", "El punto es $(1, 0)$."], 2, ["$f(1) = -2$: el punto es $(1, -2)$."], "La otra coordenada se halla en la función, no en la segunda derivada."]]}
];
