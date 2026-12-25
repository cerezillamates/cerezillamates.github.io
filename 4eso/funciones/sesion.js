/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Dominio y características */
{e: [
 ["Resuelve $x^2 - 9 = 0$", "$x = 3$ y $x = -3$"],
 ["Resuelve $2x - 6 \\ge 0$", "$x \\ge 3$"],
 ["Halla el valor de $x^2 - x$ para $x = -2$", "$6$"],
 ["Escribe como intervalo $x < 4$", "$(-\\infty, 4)$"]],
m: [
 ["Halla el dominio de $f(x) = \\sqrt{x - 4}$.", ["$x - 4 \\neq 0$", "$\\mathbb{R} - \\{4\\}$"], 1, ["$x - 4 \\ge 0$", "$[4, +\\infty)$"], "En una raíz, lo de dentro no puede ser negativo. $\\neq$ es para los denominadores."],
 ["¿Es par o impar $f(x) = x^3 + 1$?", ["$f(-x) = -x^3 + 1$", "Cambia un signo: es impar."], 2, ["$-f(x) = -x^3 - 1$: no es par ni impar."], "Para ser impar tienen que cambiar todos los signos, también el del 1."],
 ["Halla la tasa de variación media de $f(x) = x^2$ en $[2, 5]$.", ["$f(5) - f(2) = 25 - 4 = 21$", "La TVM es 21."], 2, ["$\\dfrac{21}{5 - 2} = 7$"], "Falta dividir entre lo que avanza la $x$."]]},
/* 2. Parábolas y funciones a trozos */
{e: [
 ["Resuelve $x^2 - 2x - 3 = 0$", "$x = 3$ y $x = -1$"],
 ["Halla $f(0)$ si $f(x) = x^2 - 4x + 3$", "$3$"],
 ["Calcula $-\\dfrac{-6}{2 \\cdot 3}$", "$1$"],
 ["¿Cuánto vale $|{-5}|$?", "$5$"]],
m: [
 ["Halla el recorrido de $f(x) = x^2 - 4x + 1$.", ["El vértice está en $x = 2$.", "$[2, +\\infty)$"], 2, ["$f(2) = 4 - 8 + 1 = -3$", "$[-3, +\\infty)$"], "El recorrido son valores de $y$: hace falta la altura del vértice."],
 ["$f(x) = x + 1$ si $x < 2$, y $f(x) = 5$ si $x \\ge 2$. Halla $f(2)$.", ["Uso el primer trozo.", "$f(2) = 3$"], 1, ["El 2 está en el segundo trozo.", "$f(2) = 5$"], "En $x < 2$ el 2 no entra."],
 ["Escribe $|x - 3|$ sin valor absoluto para $x < 3$.", ["Quito el signo menos.", "$x + 3$"], 1, ["Lo de dentro es negativo: cambio los dos signos.", "$-x + 3$"], "Prueba con $x = 1$: tiene que salir 2."]]},
/* 3. Proporcionalidad inversa */
{e: [
 ["Halla $x$ en $\\dfrac{12}{x} = 3$", "$x = 4$"],
 ["Divide $(2x + 5) : (x + 1)$", "Cociente 2 y resto 3"],
 ["¿Qué número anula $x + 6$?", "$-6$"],
 ["Halla el valor de $\\dfrac{6}{x}$ para $x = -2$", "$-3$"]],
m: [
 ["Halla las asíntotas de $f(x) = \\dfrac{2}{x + 3} - 1$.", ["Vertical: $x = 3$.", "Horizontal: $y = -1$."], 1, ["Vertical: $x = -3$.", "Horizontal: $y = -1$."], "La vertical está donde el denominador es 0."],
 ["5 grifos llenan una piscina en 6 horas. Escribe las horas según los grifos.", ["$6 : 5 = 1,2$", "$f(x) = 1,2x$"], 1, ["$5 \\cdot 6 = 30$", "$f(x) = \\dfrac{30}{x}$"], "Con más grifos se tarda menos: lo que no cambia es el producto."]]},
/* 4. Exponenciales y logarítmicas */
{e: [
 ["Calcula $2^{-3}$", "$\\dfrac{1}{8}$"],
 ["Calcula $\\log_3 9$", "$2$"],
 ["¿Por qué número se multiplica para subir un 4 %?", "Por $1,04$"],
 ["¿Qué número positivo cumple $5a^2 = 45$?", "$a = 3$"]],
m: [
 ["$f(x) = k \\cdot a^x$ pasa por $(0, 4)$ y $(1, 12)$. Halla la función.", ["$k = 4$ y $4 + a = 12$", "$a = 8$: $f(x) = 4 \\cdot 8^x$"], 1, ["$k = 4$ y $4 \\cdot a = 12$", "$a = 3$: $f(x) = 4 \\cdot 3^x$"], "Entre $k$ y $a^x$ hay una multiplicación."],
 ["Halla el dominio de $f(x) = \\log (x + 5)$.", ["$x + 5 \\ge 0$", "$[-5, +\\infty)$"], 1, ["$x + 5 > 0$", "$(-5, +\\infty)$"], "El logaritmo de 0 no existe: el $-5$ no entra."],
 ["$5\\,000$ € suben un 3 % cada año. ¿Cuánto hay a los 10 años?", ["Índice: $1,3$", "$5000 \\cdot 1,3^{10} \\approx 68\\,929$"], 1, ["Índice: $1,03$", "$5000 \\cdot 1,03^{10} \\approx 6720$"], "El 3 % son 3 centésimas."]]}
];
