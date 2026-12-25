/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Estudio de una gráfica */
{e: [
 ["¿Está el 3 en el intervalo $[-2, 3)$?", "No: el paréntesis lo deja fuera"],
 ["¿En qué eje se lee la variable $x$?", "En el horizontal"],
 ["¿Dónde corta $y = 2x - 6$ al eje X?", "En $(3, 0)$"],
 ["Halla el valor de $x^2 - 1$ para $x = -2$", "$4 - 1 = 3$"]],
m: [
 ["Una gráfica sube siempre, del punto $(-4, 1)$ al $(5, 3)$. Halla el dominio.", ["$\\text{Dom } f = [1, 3]$"], 1, ["$\\text{Dom } f = [-4, 5]$"], "El dominio se lee en el eje X. $[1, 3]$ es el recorrido."],
 ["Una función periódica tiene un máximo en $x = 2$ y el siguiente en $x = 6$. ¿Cuál es el periodo?", ["$T = 6$"], 1, ["$T = 6 - 2 = 4$"], "El periodo es lo que tarda en repetirse: de un máximo al siguiente."]]},
/* 2. Funciones lineales y afines */
{e: [
 ["Calcula $\\dfrac{5 - (-1)}{3 - (-1)}$", "$\\dfrac{6}{4} = \\dfrac{3}{2}$"],
 ["¿Cuánto valen $m$ y $n$ en $y = -x + 4$?", "$m = -1$ y $n = 4$"],
 ["¿Dónde corta $y = 5x - 2$ al eje Y?", "En $(0, -2)$"],
 ["¿Es creciente o decreciente $y = -\\dfrac{1}{2}x$?", "Decreciente"]],
m: [
 ["Halla la pendiente de la recta que pasa por $A(1, 2)$ y $B(3, 8)$", ["$m = \\dfrac{3 - 1}{8 - 2} = \\dfrac{1}{3}$"], 1, ["$m = \\dfrac{8 - 2}{3 - 1} = 3$"], "Arriba, lo que cambia la $y$; abajo, lo que cambia la $x$."],
 ["Halla la pendiente de la recta que pasa por $A(-2, 5)$ y $B(1, -1)$", ["$m = \\dfrac{-1 - 5}{1 - 2} = 6$"], 1, ["$m = \\dfrac{-1 - 5}{1 - (-2)} = \\dfrac{-6}{3} = -2$"], "La $x$ de $A$ es $-2$: al restarla queda $1 + 2$."]]},
/* 3. Ecuación de la recta */
{e: [
 ["Halla la pendiente de la recta que pasa por $(1, 3)$ y $(3, 7)$.", "$\\dfrac{7 - 3}{3 - 1} = 2$"],
 ["Quita el paréntesis: $-2 \\cdot (x - 2)$", "$-2x + 4$"],
 ["Despeja la $y$ en $y - 3 = 2x - 2$", "$y = 2x + 1$"],
 ["¿Pasa $y = 2x + 1$ por el punto $(4, 9)$?", "Sí: $2 \\cdot 4 + 1 = 9$"]],
m: [
 ["Halla la recta de pendiente 3 que pasa por $P(2, -1)$", ["$y - 1 = 3(x - 2)$", "$y = 3x - 5$"], 1, ["$y + 1 = 3(x - 2)$", "$y = 3x - 7$"], "$y - (-1)$ es $y + 1$. Compruebo: $3 \\cdot 2 - 7 = -1$."],
 ["Halla la recta paralela a $y = 4x - 1$ que pasa por $(0, 3)$", ["$y = 3x - 1$"], 1, ["$y = 4x + 3$"], "Paralela quiere decir con la misma pendiente. El 3 es la $n$."]]},
/* 4. Dos rectas a la vez */
{e: [
 ["Resuelve $2x - 1 = -x + 5$", "$x = 2$"],
 ["¿Son paralelas $y = 3x + 1$ e $y = 3x - 4$?", "Sí: las dos tienen pendiente 3"],
 ["Halla el valor de $-x + 5$ para $x = 2$", "$3$"],
 ["Despeja la $y$ en $2x + y = 6$", "$y = -2x + 6$"]],
m: [
 ["¿Dónde se cortan $y = x + 2$ e $y = 3x - 4$?", ["$x + 2 = 3x - 4$", "$x = 3$", "Se cortan en el 3."], 3, ["$y = 3 + 2 = 5$", "Se cortan en $(3, 5)$."], "El corte es un punto: falta la $y$."],
 ["¿Qué posición tienen las rectas $2x + y = 3$ y $2x - y = 1$?", ["Las dos llevan $2x$: son paralelas."], 1, ["$y = -2x + 3 \\qquad y = 2x - 1$", "Son secantes."], "Las pendientes se ven con la $y$ despejada: $-2$ y $2$."]]},
/* 5. Función cuadrática */
{e: [
 ["Calcula $\\dfrac{-(-6)}{2 \\cdot 1}$", "$\\dfrac{6}{2} = 3$"],
 ["Resuelve $x^2 - 2x - 3 = 0$", "$x = 3$ y $x = -1$"],
 ["Halla el valor de $x^2 - 6x + 5$ para $x = 3$", "$9 - 18 + 5 = -4$"],
 ["¿Hacia dónde se abre $y = -2x^2 + 1$?", "Hacia abajo"]],
m: [
 ["Halla el vértice de $y = x^2 - 4x + 1$", ["$x = \\dfrac{-4}{2} = -2$", "$y = 4 + 8 + 1 = 13$"], 1, ["$x = \\dfrac{4}{2} = 2$", "$y = 4 - 8 + 1 = -3$", "$V(2, -3)$"], "$b = -4$, así que $-b = 4$."],
 ["¿Cuántas veces corta $y = x^2 + 2x + 5$ al eje X?", ["$2^2 - 4 \\cdot 1 \\cdot 5 = -16$", "La raíz de 16 es 4: lo corta dos veces."], 2, ["No lo corta."], "El discriminante es negativo: la ecuación no tiene solución."]]},
/* 6. Problemas con parábolas */
{e: [
 ["¿En qué punto corta $y = -x^2 + 4x + 5$ al eje Y?", "En $(0, 5)$"],
 ["Resuelve $-t^2 + 4t + 5 = 0$", "$t = 5$ y $t = -1$"],
 ["Halla la $x$ del vértice de $y = -x^2 + 4x + 5$.", "$\\dfrac{-4}{-2} = 2$"],
 ["¿El vértice es máximo o mínimo si $a < 0$?", "Es un máximo"]],
m: [
 ["Una pelota sube según $h = -t^2 + 6t$, en metros y segundos. ¿Cuál es la altura máxima?", ["$t = \\dfrac{-6}{-2} = 3$", "La altura máxima es 3 m."], 2, ["$h = -9 + 18 = 9$", "La altura máxima es 9 m."], "3 es el tiempo, la $x$ del vértice. La altura es la $y$."],
 ["Con la misma pelota, ¿cuándo cae al suelo?", ["$t = 0$", "A los 0 segundos."], 1, ["$-t^2 + 6t = 0$", "$t = 0 \\quad \\text{o} \\quad t = 6$", "A los 6 segundos."], "En $t = 0$ es cuando sale."]]}
];
