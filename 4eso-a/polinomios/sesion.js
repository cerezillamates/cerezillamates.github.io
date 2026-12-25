/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Operaciones e identidades */
{e: [
 ["Reduce $5x - 8x + x$", "$-2x$"],
 ["Calcula $x^2 \\cdot 3x$", "$3x^3$"],
 ["Quita el paréntesis: $-(2x - 5)$", "$-2x + 5$"],
 ["Halla el valor de $x^2 - 3$ para $x = -2$", "$1$"]],
m: [
 ["Desarrolla $(x + 4)^2$.", ["$x^2 + 4^2$", "$x^2 + 16$"], 1, ["$x^2 + 2 \\cdot x \\cdot 4 + 4^2$", "$x^2 + 8x + 16$"], "Falta el doble del primero por el segundo. Prueba con $x = 1$: $5^2$ no es 17."],
 ["Desarrolla $(3x - 2)^2$.", ["El cuadrado de $3x$ es $3x^2$.", "$3x^2 - 12x + 4$"], 1, ["El cuadrado de $3x$ es $9x^2$.", "$9x^2 - 12x + 4$"], "Se elevan los dos: el 3 y la $x$."],
 ["Calcula $(4x^2 - x) - (x^2 + 3x)$.", ["$4x^2 - x - x^2 + 3x$", "$3x^2 + 2x$"], 1, ["$4x^2 - x - x^2 - 3x$", "$3x^2 - 4x$"], "El menos cambia el signo de todo el paréntesis."]]},
/* 2. División y Ruffini */
{e: [
 ["Calcula $\\dfrac{6x^3}{2x}$", "$3x^2$"],
 ["Calcula $2x \\cdot (x^2 - 3)$", "$2x^3 - 6x$"],
 ["Halla el valor de $x^3 - 4x$ para $x = 2$", "$0$"],
 ["Calcula $(-2) \\cdot 3 + 5$", "$-1$"]],
m: [
 ["Prepara Ruffini para dividir $x^3 + 4x^2 - 1$ entre $x + 2$.", ["Coeficientes: 1, 4, 0 y $-1$.", "A la izquierda pongo un 2."], 2, ["A la izquierda pongo un $-2$."], "Se divide entre $x - a$, y $x + 2$ es $x - (-2)$."],
 ["Prepara Ruffini para dividir $2x^3 + 5x - 1$ entre $x - 3$.", ["A la izquierda pongo un 3.", "Coeficientes: 2, 5 y $-1$."], 2, ["Coeficientes: 2, 0, 5 y $-1$."], "Falta el término en $x^2$: se pone un 0."],
 ["¿Es $x = 1$ raíz de $P(x) = x^3 - 2x + 1$?", ["$P(1) = 1 - 2 + 1 = 0$", "Sale 0: no es raíz."], 2, ["Sale 0: sí es raíz."], "Las raíces son los valores que hacen 0 el polinomio."]]},
/* 3. Factorizar */
{e: [
 ["Desarrolla $(x + 3)(x - 3)$", "$x^2 - 9$"],
 ["¿Qué números al cuadrado dan 25?", "5 y $-5$"],
 ["Calcula $x \\cdot (x - 6)$", "$x^2 - 6x$"],
 ["Escribe los divisores de 6, con su signo", "$\\pm 1$, $\\pm 2$, $\\pm 3$ y $\\pm 6$"]],
m: [
 ["Factoriza $x^3 - 9x$.", ["$x(x^2 - 9)$", "Ya está."], 2, ["$x(x + 3)(x - 3)$"], "$x^2 - 9$ es una diferencia de cuadrados: todavía se puede partir."],
 ["Las raíces de $2x^2 - 2x - 12$ son 3 y $-2$. Factoriza el polinomio.", ["Factores: $x - 3$ y $x + 2$.", "$(x - 3)(x + 2)$"], 2, ["$2(x - 3)(x + 2)$"], "Falta el 2 de delante: sin él sale $x^2 - x - 6$."],
 ["Factoriza $6x^2 + 3x$.", ["Saco factor común $3x$.", "$3x \\cdot 2x$"], 2, ["$3x(2x + 1)$"], "Al sacar $3x$ de $3x$ queda un 1."]]}
];
