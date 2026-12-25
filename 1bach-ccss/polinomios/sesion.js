/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Operaciones y división */
{e: [
 ["Desarrolla $(3x - 1)^2$", "$9x^2 - 6x + 1$"],
 ["Calcula $x^2 \\cdot (2x - 5)$", "$2x^3 - 5x^2$"],
 ["Calcula $\\dfrac{6x^4}{2x^2}$", "$3x^2$"],
 ["Quita el paréntesis: $-(x^2 - 3x + 2)$", "$-x^2 + 3x - 2$"]],
m: [
 ["Calcula $(x^2 + 1) - 2(x^2 - 3)$.", ["$x^2 + 1 - 2x^2 - 6$", "$-x^2 - 5$"], 1, ["$x^2 + 1 - 2x^2 + 6$", "$-x^2 + 7$"], "$-2 \\cdot (-3)$ es $+6$."],
 ["El divisor es $x - 2$, el cociente $x + 3$ y el resto 5. Halla el dividendo.", ["$(x - 2)(x + 3)$", "$x^2 + x - 6$"], 1, ["$(x - 2)(x + 3) + 5$", "$x^2 + x - 1$"], "Falta sumar el resto."],
 ["Escribe los coeficientes de $x^4 - 3x^2 + 5$ para aplicar Ruffini.", ["Cojo los números que veo.", "Son 1, $-3$ y 5."], 1, ["Uno por cada grado, del 4 al 0.", "Son 1, 0, $-3$, 0 y 5."], "Faltan los términos en $x^3$ y en $x$: van con un 0."]]},
/* 2. Teorema del resto */
{e: [
 ["Halla $P(-2)$ si $P(x) = x^3 + x$", "$-10$"],
 ["Resuelve $8 + 4k - 6 = 0$", "$k = -\\dfrac{1}{2}$"],
 ["¿Qué número anula $x + 5$?", "$-5$"],
 ["Dos números suman 5 y se diferencian en 3. ¿Cuáles son?", "4 y 1"]],
m: [
 ["Halla el resto de dividir $P(x) = x^3 - 2x + 3$ entre $x + 1$.", ["$P(1) = 1 - 2 + 3 = 2$", "El resto es 2."], 1, ["$P(-1) = -1 + 2 + 3 = 4$", "El resto es 4."], "$x + 1$ se anula en $x = -1$."],
 ["Al dividir $x^2 + kx + 1$ entre $x - 2$, el resto es 7. Halla $k$.", ["$4 + 2k + 1 = 0$", "$k = -2,5$"], 1, ["$4 + 2k + 1 = 7$", "$k = 1$"], "Se iguala al resto que dan. A 0, solo si es divisible."],
 ["Si $P(3) = 0$, ¿qué factor tiene seguro $P(x)$?", ["3 es una raíz.", "El factor es $x + 3$."], 2, ["El factor es $x - 3$."], "El factor tiene que valer 0 cuando $x = 3$."]]},
/* 3. Factorizar */
{e: [
 ["Saca factor común en $4x^3 - 8x^2$", "$4x^2(x - 2)$"],
 ["Resuelve $2x^2 - 5x + 2 = 0$", "$x = 2$ y $x = \\dfrac{1}{2}$"],
 ["Escribe los divisores de 6, con su signo", "$\\pm 1$, $\\pm 2$, $\\pm 3$ y $\\pm 6$"],
 ["Factoriza $9x^2 - 1$", "$(3x + 1)(3x - 1)$"]],
m: [
 ["Factoriza $3x^2 - 3x - 6$.", ["Raíces: 2 y $-1$.", "$(x - 2)(x + 1)$"], 2, ["$3(x - 2)(x + 1)$"], "Falta el coeficiente de $x^2$, que es 3."],
 ["Halla un polinomio de grado 2 con raíces 1 y $-3$ y con $P(0) = 6$.", ["$P(x) = (x - 1)(x + 3)$", "$P(x) = x^2 + 2x - 3$"], 1, ["$P(x) = a(x - 1)(x + 3)$", "$P(0) = -3a = 6$: $a = -2$"], "Con esas raíces hay muchos: el otro dato da el número de delante."],
 ["Factoriza $x^3 + x$.", ["$x(x^2 + 1)$", "$x(x + 1)(x - 1)$"], 2, ["Ya está: $x^2 + 1$ no tiene raíces."], "$(x + 1)(x - 1)$ es $x^2 - 1$, no $x^2 + 1$."]]},
/* 4. Fracciones algebraicas */
{e: [
 ["Factoriza $x^2 - 2x$", "$x(x - 2)$"],
 ["Halla el mcm de $x - 1$ y $x^2 - 1$", "$x^2 - 1$"],
 ["Calcula $\\dfrac{2}{x} \\cdot \\dfrac{x^2}{6}$", "$\\dfrac{x}{3}$"],
 ["Calcula $\\dfrac{1}{2} - \\dfrac{1}{5}$", "$\\dfrac{3}{10}$"]],
m: [
 ["Simplifica $\\dfrac{x^2 - 4}{x^2 - 2x}$.", ["Quito el $x^2$ de arriba y el de abajo.", "$\\dfrac{-4}{-2x} = \\dfrac{2}{x}$"], 1, ["$\\dfrac{(x + 2)(x - 2)}{x(x - 2)}$", "$\\dfrac{x + 2}{x}$"], "$x^2$ es un sumando. Solo se quitan factores."],
 ["Calcula $\\dfrac{2}{x - 1} - \\dfrac{x + 1}{x}$.", ["$\\dfrac{2x - (x + 1)(x - 1)}{x(x - 1)}$", "$\\dfrac{2x - x^2 - 1}{x(x - 1)}$"], 2, ["$\\dfrac{2x - x^2 + 1}{x(x - 1)}$"], "El menos cambia los dos signos: $-(x^2 - 1)$ es $-x^2 + 1$."]]}
];
