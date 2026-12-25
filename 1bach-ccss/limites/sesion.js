/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Límite de una función */
{e: [
 ["Halla $f(2)$ si $f(x) = x^2 - 3x$", "$-2$"],
 ["Calcula $5 : 0,01$", "$500$"],
 ["¿Se puede dividir entre 0?", "No"],
 ["¿Qué signo tiene $-2x^3$ si $x$ es muy grande y positivo?", "Negativo"]],
m: [
 ["Calcula $\\lim\\limits_{x \\to -\\infty} (x^3 + 5x^2)$.", ["Manda $x^3$.", "$+\\infty$"], 2, ["$-\\infty$"], "Un número negativo al cubo es negativo."],
 ["Calcula $\\lim\\limits_{x \\to 3} \\dfrac{2}{x - 3}$.", ["Sale 2 entre 0.", "El límite es 0."], 2, ["Por la izquierda, $-\\infty$. Por la derecha, $+\\infty$.", "No existe."], "Al dividir entre un número muy pequeño sale uno muy grande."],
 ["$f(x) = x + 1$ si $x < 2$, y $f(x) = 5$ si $x \\ge 2$. Halla el límite en $x = 2$.", ["$f(2) = 5$", "El límite es 5."], 2, ["Por la izquierda, 3. Por la derecha, 5.", "No existe."], "El límite mira a los dos lados, no el valor en el punto."]]},
/* 2. Indeterminaciones */
{e: [
 ["Factoriza $x^2 - 5x + 6$", "$(x - 2)(x - 3)$"],
 ["Multiplica $(\\sqrt{x} - 3)(\\sqrt{x} + 3)$", "$x - 9$"],
 ["Simplifica $\\dfrac{(x - 1)(x + 4)}{x - 1}$", "$x + 4$"],
 ["Calcula $\\dfrac{x^2}{x + 1} - x$", "$\\dfrac{-x}{x + 1}$"]],
m: [
 ["Calcula $\\lim\\limits_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}$.", ["Sale 0 entre 0.", "El límite es 0."], 2, ["$\\lim\\limits_{x \\to 2} (x + 2) = 4$"], "Es una indeterminación: hay que factorizar y simplificar."],
 ["Calcula $\\lim\\limits_{x \\to +\\infty} \\dfrac{3x^2 + 1}{x^3}$.", ["Sale infinito entre infinito.", "El límite es 1."], 2, ["El límite es 0."], "Abajo el grado es mayor: el denominador crece más deprisa."],
 ["Calcula $\\lim\\limits_{x \\to +\\infty} (x^2 - x)$.", ["Sale infinito menos infinito.", "El límite es 0."], 2, ["Manda $x^2$: el límite es $+\\infty$."], "Prueba con $x = 100$: sale $9\\,900$."]]},
/* 3. Asíntotas */
{e: [
 ["Resuelve $x^2 - 1 = 0$", "$x = 1$ y $x = -1$"],
 ["Calcula $\\lim\\limits_{x \\to +\\infty} \\dfrac{4x + 1}{2x}$", "$2$"],
 ["Simplifica $\\dfrac{x^2 - x}{x - 1}$", "$x$"],
 ["¿Cómo es la recta $x = 3$, horizontal o vertical?", "Vertical"]],
m: [
 ["Halla las asíntotas verticales de $f(x) = \\dfrac{x - 1}{x^2 - 1}$.", ["El denominador vale 0 en 1 y en $-1$.", "$x = 1$ y $x = -1$"], 2, ["En $x = 1$ el límite es $0,5$: solo $x = -1$."], "Si el límite es un número, hay un hueco, no una asíntota."],
 ["Halla la asíntota horizontal de $f(x) = \\dfrac{x^2}{x + 1}$.", ["Divido los coeficientes: 1 entre 1.", "$y = 1$"], 1, ["El grado de arriba es mayor: el límite es infinito.", "No tiene."], "Los coeficientes se dividen solo si los grados son iguales."]]},
/* 4. Continuidad */
{e: [
 ["Calcula $\\lim\\limits_{x \\to 1} (3x + 2)$", "$5$"],
 ["Resuelve $2a + 1 = 7$", "$a = 3$"],
 ["¿En qué valor no existe $\\dfrac{1}{x + 4}$?", "En $x = -4$"],
 ["Factoriza $x^2 - 4$", "$(x + 2)(x - 2)$"]],
m: [
 ["$f(x) = ax + 1$ si $x \\le 2$, y $f(x) = x^2$ si $x > 2$. Halla $a$ para que sea continua.", ["$2a + 1 = 0$", "$a = -0,5$"], 1, ["$2a + 1 = 2^2$", "$a = 1,5$"], "En $x = 2$ los dos trozos tienen que llegar a la misma altura."],
 ["¿Qué discontinuidad tiene $f(x) = \\dfrac{x - 2}{x^2 - 2x}$ en $x = 2$?", ["El denominador vale 0.", "Salto infinito."], 2, ["El límite es $0,5$: es evitable."], "Solo es de salto infinito si el límite es infinito."],
 ["$f(x) = \\dfrac{1}{x - 5}$ si $x < 3$, y $f(x) = x$ si $x \\ge 3$. ¿Es discontinua en $x = 5$?", ["El 5 anula el denominador.", "Sí lo es."], 2, ["No: en $x = 5$ se usa el otro trozo, $f(x) = x$."], "Cada fórmula solo cuenta en su zona."]]}
];
