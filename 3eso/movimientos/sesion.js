/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Vectores y traslaciones */
{e: [
 ["¿En qué cuadrante está el punto $(-4, -1)$?", "En el tercero"],
 ["Calcula $-6 - 2$", "$-8$"],
 ["Calcula $\\sqrt{6^2 + 8^2}$", "$\\sqrt{100} = 10$"],
 ["Salgo de $(2, 3)$, avanzo 4 a la derecha y 5 hacia abajo. ¿A dónde llego?", "A $(6, -2)$"]],
m: [
 ["Halla el vector $\\overrightarrow{AB}$ con $A(2, 5)$ y $B(-1, 3)$", ["$\\overrightarrow{AB} = (2 - (-1),\\; 5 - 3) = (3, 2)$"], 1, ["$\\overrightarrow{AB} = (-1 - 2,\\; 3 - 5)$", "$\\overrightarrow{AB} = (-3, -2)$"], "Extremo menos origen. Al revés sale $\\overrightarrow{BA}$."],
 ["Halla el módulo de $v = (-3, 4)$", ["$|v| = \\sqrt{-3^2 + 4^2} = \\sqrt{7}$"], 1, ["$|v| = \\sqrt{(-3)^2 + 4^2}$", "$|v| = \\sqrt{25} = 5$"], "$(-3)^2$ es 9: el número negativo va entre paréntesis."]]},
/* 2. Giros y simetría central */
{e: [
 ["¿Qué ángulo recorre la aguja de los minutos en un cuarto de hora?", "90°"],
 ["Traslada $P(1, 2)$ con el vector $(3, -5)$", "$(4, -3)$"],
 ["Calcula $360 : 5$", "$72$"],
 ["¿Qué número está justo en medio de 2 y 8?", "5"]],
m: [
 ["Gira el punto $(3, 1)$ un ángulo de 90° en sentido positivo, con centro en el origen.", ["$(1, -3)$"], 1, ["$(-1, 3)$"], "El sentido positivo es contrario al de las agujas del reloj."],
 ["Halla el simétrico de $A(1, 5)$ respecto del punto $M(3, 2)$", ["$(-1, -5)$"], 1, ["De $A$ a $M$: 2 a la derecha y 3 abajo.", "Lo repito desde $M$: $(5, -1)$"], "$(-1, -5)$ es el simétrico respecto del origen, no de $M$."]]},
/* 3. Simetría axial y mosaicos */
{e: [
 ["¿Cuántos ejes de simetría tiene un cuadrado?", "4"],
 ["¿Qué giro es una simetría central?", "El de 180°"],
 ["¿Cuánto mide cada ángulo de un hexágono regular?", "120°"],
 ["Halla el simétrico de $(2, -7)$ respecto del origen.", "$(-2, 7)$"]],
m: [
 ["Halla el simétrico de $P(4, 3)$ respecto del eje X.", ["$(-4, 3)$"], 1, ["$(4, -3)$"], "El eje X es el horizontal: el punto pasa de arriba abajo."],
 ["¿Se puede cubrir el suelo solo con pentágonos regulares iguales?", ["Sí, con cualquier polígono regular."], 1, ["$360 : 108 \\approx 3,33$", "No se puede."], "En cada vértice los ángulos tienen que sumar 360° justos."]]}
];
