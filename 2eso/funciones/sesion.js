/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Qué es una función */
{e: [
 ["¿En qué cuadrante está el punto $(-3, 2)$?", "En el segundo"],
 ["Calcula el doble de $-4$, más 1.", "$-8 + 1 = -7$"],
 ["Halla el valor de $2x + 1$ para $x = 3$", "$7$"],
 ["Un kilo de tomates cuesta 2 €. ¿Cuánto cuestan 3,5 kg?", "7 €"]],
m: [
 ["¿Qué punto está 2 cuadros a la izquierda del origen y 3 hacia arriba?", ["$(3, -2)$"], 1, ["$(-2, 3)$"], "Primero la $x$, en horizontal; después la $y$, en vertical."],
 ["A cada número le corresponden los que al cuadrado dan ese número. ¿Es una función?", ["Al 9 le corresponden 3 y −3.", "Es una función."], 2, ["No es una función."], "A cada $x$ le tiene que corresponder un solo valor de $y$."]]},
/* 2. Tabla, fórmula y gráfica */
{e: [
 ["Halla el valor de $x^2 - 3$ para $x = -2$", "$4 - 3 = 1$"],
 ["Resuelve $2x - 10 = 0$", "$x = 5$"],
 ["¿Qué coordenadas tiene el origen?", "$(0, 0)$"],
 ["Halla el valor de $-x + 5$ para $x = -1$", "$1 + 5 = 6$"]],
m: [
 ["Halla $y = x^2 + 1$ cuando $x = -3$", ["$y = -9 + 1$", "$y = -8$"], 1, ["$y = (-3)^2 + 1$", "$y = 9 + 1 = 10$"], "$(-3)^2$ es 9: un cuadrado nunca es negativo."],
 ["¿Dónde corta la recta $y = 2x - 6$ al eje X?", ["$x = 0$", "$y = -6$", "Corta en $(0, -6)$."], 1, ["$y = 0$", "$2x - 6 = 0 \\qquad x = 3$", "Corta en $(3, 0)$."], "En el eje X, la altura es 0."]]},
/* 3. Características de una gráfica */
{e: [
 ["¿Qué variable va en el eje horizontal?", "La independiente, la $x$"],
 ["Ordena de menor a mayor: $3$, $-4$ y $-1$", "$-4 < -1 < 3$"],
 ["¿Dónde corta $y = x + 4$ al eje Y?", "En $(0, 4)$"],
 ["Halla el valor de $x^2$ para $x = -5$", "$25$"]],
m: [
 ["Una gráfica sube desde el punto $(1, 2)$ hasta el $(4, 8)$. ¿Dónde crece?", ["Crece de 2 a 8."], 1, ["Crece de $x = 1$ a $x = 4$."], "Los tramos se dicen con los valores de la $x$."],
 ["Una gráfica sube hasta el punto $(3, 7)$ y después baja. ¿Qué hay en ese punto?", ["Un máximo relativo en $x = 7$."], 1, ["Un máximo relativo en $(3, 7)$."], "La $x$ dice dónde está. La $y$ dice cuánto vale: 7."]]},
/* 4. Función de proporcionalidad */
{e: [
 ["Simplifica $\\dfrac{6}{4}$", "$\\dfrac{3}{2}$"],
 ["2 kg cuestan 5 € y 4 kg, 10 €. ¿Son proporcionales?", "Sí: doble, doble"],
 ["Halla el valor de $-2x$ para $x = 3$", "$-6$"],
 ["¿Qué le pasa a la $y$ si la gráfica es creciente?", "Aumenta cuando aumenta la $x$"]],
m: [
 ["La recta $y = mx$ pasa por el punto $(2, 6)$. ¿Cuánto vale $m$?", ["$m = \\dfrac{2}{6} = \\dfrac{1}{3}$"], 1, ["$m = \\dfrac{6}{2} = 3$"], "Se divide la $y$ entre la $x$. Compruebo: $3 \\cdot 2 = 6$."],
 ["Salgo del origen. ¿A qué punto de la recta $y = \\dfrac{3}{4}x$ llego con la pendiente?", ["Avanzo 3 y subo 4: $(3, 4)$"], 1, ["Avanzo 4 y subo 3: $(4, 3)$"], "El denominador es lo que avanzo y el numerador, lo que subo."]]},
/* 5. Función afín */
{e: [
 ["¿Por qué punto pasan todas las rectas $y = mx$?", "Por el origen, $(0, 0)$"],
 ["¿Es creciente o decreciente $y = -3x$?", "Decreciente, porque $m < 0$"],
 ["Halla el valor de $2x + 1$ para $x = -1$", "$-1$"],
 ["Resuelve $3x + 6 = 0$", "$x = -2$"]],
m: [
 ["¿Cuáles son la pendiente y la ordenada en el origen de $y = 3 - 2x$?", ["$m = 3 \\qquad n = -2$"], 1, ["$m = -2 \\qquad n = 3$"], "La pendiente es el número que multiplica a la $x$, esté donde esté."],
 ["¿Son paralelas $y = 2x + 5$ e $y = 5x + 2$?", ["Sí: tienen los mismos números."], 1, ["No: las pendientes son 2 y 5."], "Son paralelas las que tienen la misma $m$."]]},
/* 6. Problemas con rectas */
{e: [
 ["¿Qué pendiente tiene $y = 5x + 10$?", "$5$"],
 ["Resuelve $2x + 3 = 11$", "$x = 4$"],
 ["Un taxi cobra 3 € al subir y 1 € por kilómetro. ¿Cuánto cuestan 6 km?", "$3 + 6 = 9$ €"],
 ["Resuelve $2x = x + 4$", "$x = 4$"]],
m: [
 ["Un gimnasio cobra 20 € de matrícula y 30 € al mes. Escribe el precio según los meses.", ["$y = 20x + 30$"], 1, ["$y = 30x + 20$"], "Lo que se repite cada mes multiplica a la $x$. Lo fijo va suelto."],
 ["Un taxi cobra 3 € al subir y 2 € por kilómetro. He pagado 15 €. ¿Cuántos kilómetros he hecho?", ["$y = 2 \\cdot 15 + 3$", "$y = 33$"], 1, ["$15 = 2x + 3$", "$x = 6$", "He hecho 6 km."], "15 € es el precio, la $y$."]]},
/* 7. ¿Recta o parábola? */
{e: [
 ["Calcula $(-3)^2$ y $-3^2$.", "$9$ y $-9$"],
 ["Halla el valor de $x^2 - 4x$ para $x = 1$", "$1 - 4 = -3$"],
 ["¿Qué forma tiene la gráfica de $y = 4x - 1$?", "Es una recta"],
 ["¿Qué números al cuadrado dan 16?", "$4$ y $-4$"]],
m: [
 ["¿Hacia dónde se abre la parábola $y = 5 - x^2$?", ["Hacia arriba, porque el 5 es positivo."], 1, ["Hacia abajo."], "Manda el signo de $x^2$, que es negativo."],
 ["¿Qué forma tiene la gráfica de $y = 2x + x^2$?", ["Es una recta: empieza por 2x."], 1, ["Es una parábola."], "Aparece $x^2$: da igual en qué orden se escriba."]]}
];
