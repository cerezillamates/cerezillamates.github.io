/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Lenguaje algebraico */
{e: [
 ["Calcula $(-3)^2 + 4 \\cdot (-3)$", "$9 - 12 = -3$"],
 ["¿Cuánto es el doble de 7, más 5?", "$2 \\cdot 7 + 5 = 19$"],
 ["¿Cuánto es el doble de la suma de 7 y 5?", "$2 \\cdot (7 + 5) = 24$"],
 ["¿Cuánto es el 20 % de 50?", "10"]],
m: [
 ["Escribe en lenguaje algebraico el triple de la suma de un número y 2.", ["$3x + 2$"], 1, ["$3 \\cdot (x + 2)$"], "El triple es de toda la suma: lleva paréntesis."],
 ["Halla el valor de $x^2 - 5x$ para $x = -2$", ["$-2^2 - 5 \\cdot (-2)$", "$-4 + 10 = 6$"], 1, ["$(-2)^2 - 5 \\cdot (-2)$", "$4 + 10 = 14$"], "El número negativo se pone entre paréntesis."],
 ["Reduce $5x + 2 + 3x$", ["$10x$"], 1, ["$8x + 2$"], "Las $x$ con las $x$ y los números con los números."]]},
/* 2. Monomios */
{e: [
 ["Reduce $4x + 3 - x$", "$3x + 3$"],
 ["Escribe como una sola potencia $x^3 \\cdot x^4$", "$x^7$"],
 ["Escribe como una sola potencia $x^6 : x^2$", "$x^4$"],
 ["Calcula $-5 \\cdot (-3)$", "$15$"]],
m: [
 ["Suma $3x^2 + 5x^2$", ["$8x^4$"], 1, ["$8x^2$"], "Al sumar solo cambia el coeficiente. La parte literal se copia."],
 ["Multiplica $2x^3 \\cdot 4x^2$", ["$8x^6$"], 1, ["$8x^5$"], "Los exponentes se suman."],
 ["Suma $2x + 3x^2$", ["$5x^3$"], 1, ["$3x^2 + 2x$"], "No son semejantes: se queda como está."]]},
/* 3. Polinomios */
{e: [
 ["Calcula $3 \\cdot (-1)^3 + 2$", "$-3 + 2 = -1$"],
 ["Reduce $5x^2 - 2x + x^2 + 6x$", "$6x^2 + 4x$"],
 ["Multiplica $-3x \\cdot 2x^2$", "$-6x^3$"],
 ["¿De qué grado es $x^4 - 7x^5 + 2$?", "De grado 5"]],
m: [
 ["Resta $(4x^2 + 3x) - (x^2 - 5x)$", ["$4x^2 + 3x - x^2 - 5x$", "$3x^2 - 2x$"], 1, ["$4x^2 + 3x - x^2 + 5x$", "$3x^2 + 8x$"], "El menos cambia todos los signos del segundo polinomio."],
 ["Multiplica $3x \\cdot (2x - 5)$", ["$6x^2 - 5$"], 1, ["$6x^2 - 15x$"], "El de fuera multiplica a todos los de dentro."]]},
/* 4. Identidades notables y factor común */
{e: [
 ["Multiplica $(x + 3) \\cdot (x + 3)$", "$x^2 + 6x + 9$"],
 ["Calcula $(5x)^2$", "$25x^2$"],
 ["Multiplica $2x \\cdot (x - 4)$", "$2x^2 - 8x$"],
 ["Simplifica $\\dfrac{6x^3}{2x}$", "$3x^2$"]],
m: [
 ["Desarrolla $(x + 5)^2$", ["$x^2 + 25$"], 1, ["$x^2 + 2 \\cdot x \\cdot 5 + 5^2$", "$x^2 + 10x + 25$"], "Falta el doble del primero por el segundo."],
 ["Desarrolla $(3x - 2)^2$", ["$3x^2 - 12x + 4$"], 1, ["$(3x)^2 - 2 \\cdot 3x \\cdot 2 + 2^2$", "$9x^2 - 12x + 4$"], "El 3 también se eleva al cuadrado."],
 ["Saca factor común en $4x^2 + 4x$", ["$4x \\cdot x$"], 1, ["$4x \\cdot (x + 1)$"], "Al sacar $4x$ del segundo término queda un 1."]]}
];
