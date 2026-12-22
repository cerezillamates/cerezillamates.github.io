/* Preguntas de la batería para el control, en el mismo orden que TEMA.control (clase.js). Ver assets/v2/bateria-tema.js */
(function(){
TEMA.secciones = [4,4,4,3,3,2];
function E(e){ return {chica:1, x:[-4,4,1], y:[-4,4,1], e:e}; }
TEMA.preguntas = [
 ["¿En qué intervalo es creciente esta función?", ["$(-2, 3)$","$(-3, 2)$","$(-5, 5)$"], 1, "Los intervalos se escriben con valores de la $x$."],
 ["¿Cuál es el dominio de esta función?", ["$[-4, 4]$","$[-2, 4]$","$[-4, 4)$"], 2, "Punto relleno, corchete. Punto hueco, paréntesis."],
 ["Esta función es periódica. ¿Cuánto vale $f(17)$?", 4, "", "Halla el periodo y réstale a 17 periodos enteros."],
 ["La gráfica muestra una excursión andando. ¿Cuál es la velocidad media entre las 2,5 h y las 4 h?", 4, "km/h", "Divide los kilómetros que recorre en ese tramo entre el tiempo."],
 ["¿Cuál es la pendiente de la recta que pasa por $(-3, 4)$ y $(1, -2)$?", ["$-\\frac{3}{2}$","$\\frac{3}{2}$","$-\\frac{2}{3}$"], 0, "Lo que cambia la $y$ entre lo que cambia la $x$, restando en el mismo orden."],
 ["¿Cuál es la gráfica de $y = \\frac{4}{3}x - 2$?", [E([["r",.75,-2,{}]]),E([["r",-4/3,-2,{}]]),E([["r",4/3,-2,{}]])], 2, "Desde $(0, -2)$ avanza 3 y sube 4."],
 ["¿En qué valor de $x$ corta al eje X la recta $5x - 2y + 10 = 0$?", -2, "", "En el eje X, $y = 0$."],
 ["¿Cuál es la ecuación de la recta $s$?", ["$y = 3x - 4$","$y = -4x + 3$","$y = \\frac{1}{3}x - 4$"], 0, "Mira dónde corta al eje Y y cuánto sube al avanzar 1."],
 ["¿Qué recta pasa por $(4, -1)$ y tiene pendiente $-3$?", ["$y = -3x - 1$","$y = -3x + 11$","$y = -3x - 13$"], 1, "Usa $y - y_0 = m(x - x_0)$ y comprueba con el punto."],
 ["¿Qué recta pasa por $A(-1, -4)$ y $B(2, 5)$?", ["$y = 3x - 1$","$y = 3x + 1$","$y = \\frac{1}{3}x + 5$"], 0, "Calcula la pendiente y comprueba con los dos puntos."],
 ["¿Qué recta es paralela a $2x + y = 3$ y pasa por $(-2, 1)$?", ["$y = 2x + 5$","$y = -2x + 3$","$y = -2x - 3$"], 2, "Despeja la $y$ para ver la pendiente."],
 ["Un fontanero cobró 70 € por 2 horas y 130 € por 5 horas (es una función afín). ¿Cuánto cobrará por 7 horas?", 170, "€", "Halla la recta que pasa por $(2, 70)$ y $(5, 130)$."],
 ["¿Cuánto vale la $y$ en el punto de corte de $y = 4x - 3$ e $y = x + 6$?", 9, "", "Iguala para hallar la $x$ y después sustituye."],
 ["¿Cómo son las rectas $y = -x + 3$ y $2x + 2y = 1$?", ["Secantes","Paralelas","Coincidentes"], 1, "Despeja la $y$ en la segunda y compara $m$ y $n$."],
 ["Imprenta $A$: 50 € fijos y 0,10 € por folleto. Imprenta $B$: 20 € fijos y 0,25 € por folleto. ¿Con cuántos folletos cuestan lo mismo?", 200, "folletos", "Iguala: $0,1x + 50 = 0,25x + 20$."],
 ["¿Cuál es el vértice de $y = x^2 + 2x - 3$?", ["$(1, 0)$","$(-1, -4)$","$(0, -3)$"], 1, "La $x$ del vértice es $\\frac{-b}{2a}$."],
 ["¿Cuál es la gráfica de $y = -x^2 + 9$?", [{chica:1,x:[-5,5,1],y:[-10,10,2],alto:500,e:[["f",function(x){return x*x-9;},-4.3,4.3,{}]]},{chica:1,x:[-5,5,1],y:[-10,10,2],alto:500,e:[["f",function(x){return -x*x+9;},-4.3,4.3,{}]]},{chica:1,x:[-5,5,1],y:[-10,10,2],alto:500,e:[["f",function(x){return -x*x-1;},-3,3,{}]]}], 1, "¿Hacia dónde se abre? ¿Dónde está el vértice?"],
 ["¿Qué parábola no corta al eje X?", ["$y = x^2 - 4x + 4$","$y = -x^2 + x - 1$","Ninguna de las dos lo corta"], 1, "Calcula $b^2 - 4ac$ en cada una."],
 ["Un delfín salta: $h = -t^2 + 4t$ (metros y segundos). ¿Cuántos segundos dura el salto?", 4, "segundos", "Empieza y termina con altura 0."],
 ["Con 28 m de cuerda se marca un rectángulo en la playa. ¿Cuál es la mayor área posible?", 49, "m²", "Base más altura son 14. Área: $x(14 - x)$. Busca el vértice."]];
})();
