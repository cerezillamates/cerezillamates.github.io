/* Preguntas de la batería para el control, en el mismo orden que TEMA.control (clase.js). Ver assets/v2/bateria-tema.js */
(function(){
TEMA.secciones = [6,6,4,4];
function E(e){ return {chica:1, x:[-5,5,1], y:[-5,5,1], e:e}; }
TEMA.preguntas = [
 ["¿Cuáles son las coordenadas del punto $C$?", ["$(-5, -1)$","$(-1, -5)$","$(5, -1)$"], 0, "Primero la $x$: izquierda o derecha. Después la $y$: arriba o abajo."],
 ["Representa en tu hoja $A(-1, 5)$, $B(3, -4)$, $C(-4, -2)$, $D(0, -5)$ y $E(5, 0)$. ¿Cuál queda más abajo?", ["$B$","$C$","$D$"], 2, "Lo que dice si un punto está más abajo es la $y$."],
 ["¿En qué cuadrante está el punto $(-6, 1)$?", ["1.er cuadrante","2.º cuadrante","4.º cuadrante"], 1, "6 a la izquierda y 1 hacia arriba."],
 ["$A(-4, 3)$, $B(2, 3)$ y $C(2, -1)$ son tres vértices de un rectángulo. ¿Cuánto mide su área?", 24, "unidades cuadradas", "Cuenta los cuadros de la base y de la altura, y multiplica."],
 ["¿Cuáles son las coordenadas del punto $C$?", ["$(5, 5)$","$(25, 100)$","$(100, 25)$"], 1, "Lee los números de los ejes, no cuentes cuadros."],
 ["Quiero representar $(100, 15)$, $(300, 25)$ y $(400, 40)$. En el eje Y tengo 8 cuadros para llegar justo a 40. ¿Cuánto vale cada cuadro?", 5, "", "Reparte 40 entre los 8 cuadros."],
 ["¿Qué temperatura había a las 8 h?", 12, "ºC", "Sube desde las 8 h hasta la gráfica y ve en horizontal al eje Y."],
 ["¿Cuántos alumnos hay en el momento en que hay más?", 35, "alumnos", "Busca el punto más alto y lee su altura en el eje Y."],
 ["¿Entre qué horas se mantiene el nivel del agua?", ["De 0 a 3 h","De 3 a 5 h","De 5 a 9 h"], 1, "Se mantiene donde la gráfica es horizontal."],
 ["Noa va a casa de su abuela y vuelve. ¿Cuántos minutos pasa con ella?", 30, "minutos", "Mira cuánto dura el tramo horizontal."],
 ["Dinero ahorrado por Ada y Leo. ¿En qué semana tienen lo mismo?", 4, "", "Tienen lo mismo donde se cortan las dos gráficas."],
 ["Un coche recorre 100 km en 1 hora, para media hora y recorre otros 100 km en 1 hora. En una gráfica de distancia y tiempo, ¿cómo es el tramo entre 1 h y 1,5 h?", ["Sube","Horizontal","Baja hasta 0"], 1, "Mientras está parado, la distancia no cambia."],
 ["Relaciono el agua que gasto y los minutos de ducha. ¿Cuál es la variable independiente?", ["El agua que gasto","Los minutos de ducha","Las dos"], 1, "¿Cuál de las dos decide a la otra?"],
 ["¿Qué punto hay que dibujar con esta tabla?"+TABLA([["Tiempo (min)",0,2,4,6,8],["Temperatura (ºC)",80,60,50,40,35]]), ["$(40, 6)$","$(4, 60)$","$(6, 40)$"], 2, "Cada columna es un punto: primero el tiempo y después la temperatura."],
 ["Represento el precio según los bocadillos que compro. ¿Se unen los puntos?", ["Sí, siempre se unen","No, porque no se compra medio bocadillo","Sí, porque el precio sube"], 1, "¿Existe algún valor entre 1 bocadillo y 2 bocadillos?"],
 ["¿Cuánto cuestan 3 kilos?", 12, "€", "Sube desde el 3 del eje X hasta la gráfica."],
 ["¿Cuál es lineal?"+TABLA([["A: x",0,1,2,3],["y",4,9,14,19]])+TABLA([["B: x",0,1,2,3],["y",0,2,6,12]]), ["Solo A","Solo B","Las dos"], 0, "Es lineal si la $y$ aumenta siempre lo mismo."],
 ["Una máquina hace 15 tornillos por minuto. ¿Cuántos minutos tarda en hacer 300?", 20, "minutos", "La fórmula es $y = 15x$. Conoces la $y$."],
 ["Patinar cuesta 4 € por entrar y 3 € por hora. ¿Cuántas horas se patina con 25 €?", 7, "horas", "Quita primero los 4 € fijos."],
 ["Con 1 mesa se sientan 4 personas; con 2 mesas en fila, 6; con 3, 8. ¿Cuántas se sientan con 12 mesas?", 26, "personas", "Cada mesa añade 2 personas. ¿Cuántas hay de más en las puntas?"]];
})();
