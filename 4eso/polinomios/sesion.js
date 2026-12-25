/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Operaciones y Ruffini */
{e: [
 ["Desarrolla $(2x - 5)^2$", "$4x^2 - 20x + 25$"],
 ["Reduce $3x^2 - (x^2 - 4x)$", "$2x^2 + 4x$"],
 ["Halla el valor de $x^3 - 2x$ para $x = -1$", "$1$"],
 ["Calcula $(x - 2)(x + 3)$", "$x^2 + x - 6$"]],
m: [
 ["Opera $5x - (x - 3)^2$.", ["$5x - x^2 - 6x + 9$", "$-x^2 - x + 9$"], 1, ["$5x - (x^2 - 6x + 9)$", "$-x^2 + 11x - 9$"], "El menos cambia el signo de los tres términos: hace falta el paréntesis."],
 ["Divide $x^3 + 8$ entre $x + 2$ por Ruffini.", ["A la izquierda, $-2$.", "Coeficientes: 1 y 8."], 2, ["Coeficientes: 1, 0, 0 y 8.", "Cociente $x^2 - 2x + 4$ y resto 0."], "Faltan los términos en $x^2$ y en $x$: van con un 0."],
 ["Halla $k$ para que $x^2 + kx + 6$ sea divisible entre $x + 3$.", ["$P(3) = 9 + 3k + 6 = 0$", "$k = -5$"], 1, ["$P(-3) = 9 - 3k + 6 = 0$", "$k = 5$"], "$x + 3$ se anula en $x = -3$."]]},
/* 2. Factorizar polinomios */
{e: [
 ["Saca factor común en $6x^3 - 4x^2$", "$2x^2(3x - 2)$"],
 ["Resuelve $x^2 - 5x + 6 = 0$", "$x = 2$ y $x = 3$"],
 ["Escribe como un cuadrado $x^2 + 10x + 25$", "$(x + 5)^2$"],
 ["Halla el resto de dividir $x^3 - 3x + 2$ entre $x - 1$", "$0$"]],
m: [
 ["Factoriza $x^4 - 16$.", ["$(x^2 + 4)(x^2 - 4)$", "Ya está."], 2, ["$(x^2 + 4)(x + 2)(x - 2)$"], "$x^2 - 4$ todavía se puede partir. $x^2 + 4$ no tiene raíces."],
 ["Factoriza $3x^2 - 12x + 9$.", ["Raíces: 1 y 3.", "$(x - 1)(x - 3)$"], 2, ["$3(x - 1)(x - 3)$"], "Falta el coeficiente de $x^2$, que es 3."],
 ["Escribe los factores de un polinomio con raíces 0, 2 y $-5$.", ["Cada raíz da un factor.", "$x(x + 2)(x - 5)$"], 2, ["$x(x - 2)(x + 5)$"], "El factor es $x - a$: tiene que ser 0 en la raíz."]]},
/* 3. Fracciones algebraicas */
{e: [
 ["Simplifica $\\dfrac{6x^3}{4x}$", "$\\dfrac{3x^2}{2}$"],
 ["Factoriza $x^2 - 9$", "$(x + 3)(x - 3)$"],
 ["Calcula $\\dfrac{2}{3} + \\dfrac{1}{4}$", "$\\dfrac{11}{12}$"],
 ["Calcula $\\dfrac{3}{5} : \\dfrac{2}{7}$", "$\\dfrac{21}{10}$"]],
m: [
 ["Simplifica $\\dfrac{x^2 + 4}{x + 2}$.", ["Quito $x$ con $x^2$, y 2 con 4.", "$x + 2$"], 1, ["Arriba no se puede factorizar.", "No se simplifica."], "Solo se quitan factores: lo que multiplica a todo, no los sumandos."],
 ["Calcula $\\dfrac{3}{x} - \\dfrac{x + 1}{x^2}$.", ["$\\dfrac{3x - x + 1}{x^2}$", "$\\dfrac{2x + 1}{x^2}$"], 1, ["$\\dfrac{3x - (x + 1)}{x^2}$", "$\\dfrac{2x - 1}{x^2}$"], "El menos afecta a todo el numerador: hace falta el paréntesis."]]}
];
