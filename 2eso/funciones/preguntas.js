/* Preguntas de la batería para el control, en el mismo orden que TEMA.control (clase.js). Ver assets/v2/bateria-tema.js */
(function(){
TEMA.secciones = [3,3,2,3,4,5];
function E(e){ return {chica:1, x:[-4,4,1], y:[-4,4,1], e:e}; }
TEMA.preguntas = [
 ["¿Cuál es una función?", ["A cada país, su capital","A cada número positivo, sus dos raíces cuadradas","Las dos"], 0, "En una función, a cada valor le corresponde uno solo."],
 ["Si $f(x) = -3x + 7$, ¿para qué valor de $x$ se obtiene $-5$?", 4, "", "Resuelve $-3x + 7 = -5$."],
 ["Pago $x$ entradas de 8 € y un aparcamiento de 5 €. ¿Cuál es la fórmula del gasto?", ["$y = 5x + 8$","$y = 8x + 5$","$y = 13x$"], 1, "¿Qué se paga por cada entrada y qué se paga una sola vez?"],
 ["¿Cuál es la gráfica de $y = -x + 2$?", [E([["r",1,2,{}]]),E([["r",-1,2,{}]]),E([["r",-1,-2,{}]])], 1, "Haz una tabla: para $x = 0$, ¿cuánto vale $y$? ¿Y para $x = 2$?"],
 ["¿Por qué punto pasa $y = 2x - 5$?", ["$(3, 1)$","$(-1, -3)$","$(1, 3)$"], 0, "Pon la $x$ de cada punto en la fórmula y mira si sale su $y$."],
 ["¿En qué punto corta $y = 4x - 8$ al eje X?", ["$(0, -8)$","$(-2, 0)$","$(2, 0)$"], 2, "En el eje X, $y = 0$."],
 ["¿Dónde está el máximo relativo?", ["En $(-3, 2)$","En $(1, -2)$","En $(5, 2)$"], 0, "Es donde pasa de crecer a decrecer."],
 ["Un aparcamiento cobra 2 € por cada hora o fracción. ¿Cuánto cuestan 3 horas y 10 minutos?", 8, "€", "Los 10 minutos se cobran como una hora entera."],
 ["¿Por qué punto pasa la recta $y = \\frac{3}{2}x$?", ["$(3, 2)$","$(2, 6)$","$(2, 3)$"], 2, "Avanza lo que dice el denominador y sube lo que dice el numerador."],
 ["Una función de proporcionalidad pasa por $(-2, 8)$. ¿Cuánto vale $y$ si $x = 5$?", -20, "", "Primero la pendiente: divide la $y$ entre la $x$. Cuidado con el signo."],
 ["Un kilo de queso cuesta 12 €. ¿Cuántos kilos se compran con 30 €?", 2.5, "kg", "La fórmula es $y = 12x$. Conoces la $y$."],
 ["¿Cuál es la pendiente de $y = 1 - 4x$?", ["1","4","$-4$"], 2, "Es el número que multiplica a la $x$, con su signo."],
 ["Para dibujar $y = \\frac{1}{3}x + 1$ marco $(0, 1)$. ¿A qué punto llego usando la pendiente?", ["$(3, 2)$","$(1, 4)$","$(3, 1)$"], 0, "Denominador: avanzo 3. Numerador: subo 1. Desde $(0, 1)$."],
 ["¿Cuál es la fórmula de la recta $r$?", ["$y = -3x + 2$","$y = 2x - 3$","$y = 2x + 3$"], 1, "Mira dónde corta al eje Y: eso es $n$."],
 ["¿Qué recta es paralela a $y = -2x + 1$ y corta al eje Y en 5?", ["$y = -2x + 5$","$y = 5x + 1$","$y = 2x + 5$"], 0, "Paralela quiere decir la misma pendiente."],
 ["Un técnico cobra 20 € por la visita y 15 € por hora. Ha cobrado 65 €. ¿Cuántas horas ha estado?", 3, "horas", "Resuelve $15x + 20 = 65$."],
 ["Un depósito de 100 litros pierde 5 litros por hora. ¿Cuántas horas pasan hasta que quedan 30 litros?", 14, "horas", "La fórmula es $y = -5x + 100$, y la $y$ vale 30."],
 ["Gimnasio $A$: 10 € por clase. Gimnasio $B$: 30 € fijos y 5 € por clase. ¿Con cuántas clases cuestan lo mismo?", 6, "clases", "Iguala: $10x = 5x + 30$."],
 ["Un taxi cobra 3 € por subir y 1 € por kilómetro. ¿Cuál es la gráfica del precio?", [{chica:1,x:[0,6,1],y:[0,9,1],e:[["l",[[0,0],[3,9]],{}]]},{chica:1,x:[0,6,1],y:[0,9,1],e:[["l",[[0,3],[6,9]],{}]]},{chica:1,x:[0,6,1],y:[0,9,1],e:[["l",[[0,1],[2.67,9]],{}]]}], 1, "¿Cuánto se paga con 0 kilómetros? ¿Y cuánto sube cada kilómetro?"],
 ["Ana sale en bici del km 0 a 20 km/h. A la vez, Leo sale del km 30 por la misma carretera y en el mismo sentido, a 10 km/h. ¿Cuántas horas tarda Ana en alcanzarlo?", 3, "horas", "Iguala: $20x = 10x + 30$."]];
})();
