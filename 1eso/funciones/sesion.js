/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Coordenadas cartesianas */
{e: [
 ["En la recta, ¿qué número está 3 a la izquierda del 1?", "$-2$"],
 ["Ordena de menor a mayor: $-4$, $2$ y $-1$", "$-4 < -1 < 2$"],
 ["¿Cómo son dos rectas que se cortan formando $90°$?", "Perpendiculares"],
 ["¿Cuánto es la mitad de 30?", "15"]],
m: [
 ["Representa el punto $A(2, 5)$.", ["Subo 2 desde el origen.", "Voy 5 a la derecha."], 1, ["Voy 2 a la derecha.", "Subo 5."], "El primer número es la $x$: en horizontal."],
 ["¿En qué eje está el punto $(0, 3)$?", ["La $x$ vale 0.", "Está en el eje X."], 2, ["Está en el eje Y."], "Si la $x$ es 0, no voy a la derecha ni a la izquierda: solo subo 3."],
 ["¿En qué cuadrante está el punto $(-4, -1)$?", ["Voy a la izquierda y hacia abajo.", "Está en el 4.º cuadrante."], 2, ["Está en el 3.er cuadrante."], "El 1.º es el de arriba a la derecha. Se cuentan al revés que las agujas del reloj."]]},
/* 2. Interpretar gráficas */
{e: [
 ["¿Qué coordenadas tiene el origen?", "$(0, 0)$"],
 ["Cada cuadro vale 5. ¿Cuánto valen 4 cuadros y medio?", "$22,5$"],
 ["¿Cuántos minutos van de las 10:20 a las 11:05?", "45"],
 ["La temperatura pasa de $-2$ °C a 6 °C. ¿Cuánto ha subido?", "8 grados"]],
m: [
 ["La gráfica de un paseo da la distancia a casa. Del minuto 10 al 15 es horizontal, a 300 m. ¿Qué pasa en ese rato?", ["La distancia no cambia.", "Va por un camino llano."], 2, ["Está parado a 300 m de casa."], "La gráfica no es el dibujo del camino. Si la distancia no cambia, no se mueve."],
 ["En la gráfica de la temperatura de un día, el punto más alto es $(16, 25)$. ¿Cuál es la máxima?", ["El punto más alto es el máximo.", "La máxima es 16 °C."], 2, ["La máxima es 25 °C, a las 16 h."], "El valor se lee en el eje Y. El eje X dice la hora."]]},
/* 3. De la tabla a la gráfica */
{e: [
 ["¿En qué eje se pone la $x$?", "En el horizontal"],
 ["1 kg cuesta 3 €. ¿Cuánto cuestan 2,5 kg?", "7,50 €"],
 ["Quiero llegar a 60 con 6 cuadros. ¿Cuánto vale cada uno?", "10"],
 ["¿Qué punto es el de $x = 4$, $y = 9$?", "$(4, 9)$"]],
m: [
 ["El precio depende de los kilos. ¿Cuál es la variable independiente?", ["El precio cambia según los kilos.", "La independiente es el precio."], 2, ["La independiente son los kilos."], "La independiente es la que elijo. El precio sale después."],
 ["Quiero poner en el eje Y los valores 10, 20, 40 y 80.", ["Un valor en cada cuadro: 10, 20, 40, 80.", "Dibujo los puntos y los uno."], 1, ["Cada cuadro vale 10: 10, 20, 30, 40…", "Dibujo los puntos y los uno."], "En un mismo eje, todos los cuadros valen lo mismo."]]},
/* 4. Relaciones lineales */
{e: [
 ["Halla el valor de $2x + 3$ para $x = 5$", "$13$"],
 ["3 cafés cuestan 4,50 €. ¿Cuánto cuesta uno?", "1,50 €"],
 ["Cobro 5 € por hora. ¿Cuánto cobro por $x$ horas?", "$5x$"],
 ["¿De cuánto en cuánto van? 4, 7, 10, 13", "De 3 en 3"]],
m: [
 ["Un taxi cobra 4 € por subir y 2 € por kilómetro. Escribe la fórmula del precio.", ["Fijo: 4 €. Por kilómetro: 2 €.", "$y = 4x + 2$"], 2, ["$y = 2x + 4$"], "La $x$ son los kilómetros: multiplica a lo que se paga por cada uno."],
 ["Con $x$ igual a 1, 2, 3 y 4, la $y$ vale 2, 4, 8 y 16. ¿Es una relación lineal?", ["Cada valor es el doble del anterior.", "Es lineal."], 2, ["Aumenta 2, 4 y 8: no es lineal."], "Para ser lineal tiene que aumentar siempre lo mismo."]]}
];
