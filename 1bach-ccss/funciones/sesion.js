/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Dominio, cortes y operaciones */
{e: [
 ["Resuelve $x^2 - 4 \\ge 0$", "$(-\\infty, -2] \\cup [2, +\\infty)$"],
 ["Halla $f(-1)$ si $f(x) = 2x^2 - x$", "$3$"],
 ["Despeja $y$ en $x = 2y - 3$", "$y = \\dfrac{x + 3}{2}$"],
 ["¿Qué números anulan $x^2 - 9$?", "$3$ y $-3$"]],
m: [
 ["Halla el dominio de $f(x) = \\dfrac{1}{\\sqrt{x - 2}}$.", ["$x - 2 \\ge 0$", "$[2, +\\infty)$"], 1, ["$x - 2 > 0$", "$(2, +\\infty)$"], "La raíz está en el denominador: tampoco puede valer 0."],
 ["Con $f(x) = x^2$ y $g(x) = x + 3$, halla $(g \\circ f)(x)$.", ["Primero $g$ y después $f$.", "$(x + 3)^2$"], 1, ["Primero $f$ y después $g$.", "$x^2 + 3$"], "Es $g(f(x))$: la de dentro es $f$."],
 ["Halla la inversa de $f(x) = 3x - 1$.", ["Es 1 entre la función.", "$f^{-1}(x) = \\dfrac{1}{3x - 1}$"], 1, ["Cambio $x$ por $y$ y despejo: $x = 3y - 1$.", "$f^{-1}(x) = \\dfrac{x + 1}{3}$"], "La inversa deshace: $f(2) = 5$ y $f^{-1}(5) = 2$."]]},
/* 2. Funciones elementales */
{e: [
 ["Halla el vértice de $y = x^2 - 6x + 5$", "$(3, -4)$"],
 ["¿Cuál es la asíntota horizontal de $y = 2^x$?", "$y = 0$"],
 ["¿Dónde corta $y = \\log x$ al eje X?", "En $(1, 0)$"],
 ["Divide $(3x + 1) : (x - 2)$", "Cociente 3 y resto 7"]],
m: [
 ["¿Cómo se obtiene $y = (x - 4)^2$ a partir de $y = x^2$?", ["Lleva un $-4$.", "Se mueve 4 a la izquierda."], 2, ["Se mueve 4 a la derecha."], "El vértice está donde $x - 4 = 0$, en $x = 4$."],
 ["Halla las asíntotas de $f(x) = \\dfrac{3x + 1}{x - 2}$.", ["Vertical: $x = 2$.", "Horizontal: $y = 0$."], 2, ["Horizontal: $y = 3$."], "Al dividir queda $3 + \\dfrac{7}{x - 2}$: lejos se acerca a 3."],
 ["¿Crece o decrece $f(x) = 0,5^x$?", ["Es una exponencial.", "Crece."], 2, ["Decrece: la base es menor que 1."], "$f(0) = 1$, $f(1) = 0,5$ y $f(2) = 0,25$."]]},
/* 3. Funciones a trozos y valor absoluto */
{e: [
 ["Calcula $|3 - 8|$", "$5$"],
 ["¿Para qué valores es negativo $x - 4$?", "Para $x < 4$"],
 ["Resuelve $6 - 2x = 0$", "$x = 3$"],
 ["Pago 10 € hasta 5 GB y 2 € por cada uno de más. ¿Cuánto cuestan 7 GB?", "14 €"]],
m: [
 ["$f(x) = 2x$ si $x \\le 1$, y $f(x) = x + 4$ si $x > 1$. Halla $f(3)$.", ["$f(3) = 2 \\cdot 3$", "$6$"], 1, ["$f(3) = 3 + 4$", "$7$"], "Primero se mira en qué trozo está el 3."],
 ["Escribe $|2x - 6|$ sin valor absoluto para $x < 3$.", ["Ahí $2x - 6$ es negativo.", "$-2x - 6$"], 2, ["$-2x + 6$"], "Se cambia el signo de todo: $-(2x - 6)$."],
 ["Un aparcamiento cobra 3 € la primera hora y 2 € cada hora más. Escribe el precio para $x \\ge 1$.", ["Fijo, 3 €. Por hora, 2 €.", "$y = 2x + 3$"], 2, ["$y = 2(x - 1) + 3$", "$y = 2x + 1$"], "La primera hora no se cobra dos veces: con $x = 1$ salen 3 €."]]},
/* 4. Interpolación y problemas */
{e: [
 ["Halla la pendiente de la recta que pasa por $(2, 5)$ y $(6, 13)$", "$2$"],
 ["Resuelve $20x = 5x + 300$", "$x = 20$"],
 ["Halla el vértice de $y = -x^2 + 8x$", "$(4, 16)$"],
 ["Resuelve $-x^2 + 8x - 12 = 0$", "$x = 2$ y $x = 6$"]],
m: [
 ["En 2015 había 200 socios y en 2025, 300. Calcula los que habrá en 2060.", ["$m = \\dfrac{300 - 200}{10} = 10$", "En 2060 habrá 650 socios."], 2, ["Ese 650 no es fiable."], "2060 está muy lejos de los datos: la recta puede no valer."],
 ["$I(x) = 20x$ y $C(x) = 5x + 300$. ¿Cuándo se gana dinero?", ["$20x > 0$", "Siempre que se venda algo."], 1, ["$20x > 5x + 300$", "A partir de 20 unidades: $x > 20$."], "Ganar es que los ingresos pasen de los costes."],
 ["$B(x) = -x^2 + 40x - 300$ es el beneficio, en euros. ¿Cuál es el máximo?", ["El vértice está en $x = 20$.", "El beneficio máximo es de 20 €."], 2, ["$B(20) = 100$: es de 100 €."], "20 es lo que hay que vender. El beneficio es la otra coordenada."]]}
];
