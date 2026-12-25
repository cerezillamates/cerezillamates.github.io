/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Operaciones con polinomios */
{e: [
 ["Reduce $4x^2 - x + 3x - x^2$", "$3x^2 + 2x$"],
 ["Multiplica $-2x^2 \\cdot 5x^3$", "$-10x^5$"],
 ["Halla el valor de $x^3 - 2x$ para $x = -1$", "$-1 + 2 = 1$"],
 ["Quita el paréntesis: $-3 \\cdot (x - 2)$", "$-3x + 6$"]],
m: [
 ["Resta $(x^2 + 3x - 1) - (x^2 - 2x + 4)$", ["$x^2 + 3x - 1 - x^2 - 2x + 4$", "$x + 3$"], 1, ["$x^2 + 3x - 1 - x^2 + 2x - 4$", "$5x - 5$"], "El menos cambia todos los signos del segundo polinomio."],
 ["Multiplica $(x + 2) \\cdot (x - 5)$", ["$x^2 - 10$"], 1, ["$x^2 - 5x + 2x - 10$", "$x^2 - 3x - 10$"], "Todos por todos: son cuatro productos."]]},
/* 2. Identidades notables */
{e: [
 ["Calcula $(3x^2)^2$", "$9x^4$"],
 ["Multiplica $(x + 4) \\cdot (x - 4)$", "$x^2 - 16$"],
 ["¿De qué expresión es cuadrado $25x^2$?", "De $5x$"],
 ["Reduce $x^2 + 3x + 3x + 9$", "$x^2 + 6x + 9$"]],
m: [
 ["Desarrolla $(2x - 3)^2$", ["$4x^2 - 9$"], 1, ["$(2x)^2 - 2 \\cdot 2x \\cdot 3 + 3^2$", "$4x^2 - 12x + 9$"], "Falta el doble del producto, y el último va sumando."],
 ["Escribe $x^2 + 16$ como una identidad notable.", ["$(x + 4) \\cdot (x - 4)$"], 1, ["No es ninguna identidad."], "$(x + 4) \\cdot (x - 4)$ es $x^2 - 16$."]]},
/* 3. División de polinomios y Ruffini */
{e: [
 ["Simplifica $\\dfrac{6x^3}{2x}$", "$3x^2$"],
 ["Halla $P(2)$ si $P(x) = x^3 - 5x$.", "$8 - 10 = -2$"],
 ["Al dividir 17 entre 5, ¿cuáles son el cociente y el resto?", "3 y 2: $17 = 5 \\cdot 3 + 2$"],
 ["Escribe los coeficientes de $x^3 - 4x + 1$, con los ceros que falten.", "$1$, $0$, $-4$ y $1$"]],
m: [
 ["Se divide $x^3 - 5x + 2$ entre $x - 2$ con Ruffini. ¿Qué se escribe?", ["Arriba: 1, −5 y 2. A la izquierda: 2"], 1, ["Arriba: 1, 0, −5 y 2. A la izquierda: 2"], "Falta el término en $x^2$: en su sitio va un 0."],
 ["¿Qué resto da $P(x) = x^3 + x - 3$ al dividirlo entre $x + 1$?", ["$P(1) = 1 + 1 - 3 = -1$"], 1, ["$P(-1) = -1 - 1 - 3 = -5$"], "$x + 1$ es $x - (-1)$: se sustituye $-1$."]]},
/* 4. Factorización y fracciones algebraicas */
{e: [
 ["Saca factor común en $3x^3 - 12x$", "$3x \\cdot (x^2 - 4)$"],
 ["Factoriza $x^2 - 4$", "$(x + 2) \\cdot (x - 2)$"],
 ["¿Qué números multiplicados dan 6 y sumados dan 5?", "2 y 3"],
 ["Resuelve $x^2 - 5x + 6 = 0$", "$x = 2$ y $x = 3$"]],
m: [
 ["Factoriza $2x^2 - 2x - 4$", ["Sus raíces son 2 y −1.", "$(x - 2) \\cdot (x + 1)$"], 2, ["$2 \\cdot (x - 2) \\cdot (x + 1)$"], "Falta el coeficiente de $x^2$."],
 ["Simplifica $\\dfrac{x^2 + 3x}{x^2}$", ["Tacho las $x^2$: queda $3x$"], 1, ["$\\dfrac{x \\cdot (x + 3)}{x \\cdot x}$", "$\\dfrac{x + 3}{x}$"], "Se tachan factores, no sumandos."]]}
];
