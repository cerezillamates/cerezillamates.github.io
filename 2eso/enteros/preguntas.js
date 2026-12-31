/* Batería de 20 para el examen */
(function(){
var B = K.bat, u = "Paréntesis, potencias y raíces, multiplicaciones y divisiones, sumas y restas.";
function op(a, tipo, s, m1, m2, pista){ var p = K.op(s), r = K.res.n; B(a, "Calcula "+K.tex(s), p, tipo, r < 0 ? ["$"+r+"$","$"+m1+"$","$"+m2+"$"] : r, "", pista || u); }
B(1,"¿Cuál es el orden correcto?",["$$-8 < -3 < 0 < 1$$"],"Ordenar",["$-8 < -3 < 0 < 1$","$-3 < -8 < 0 < 1$","$1 < 0 < -3 < -8$"],"","El negativo más alejado del cero es el menor.");
B(1,"¿Qué distancia hay entre $-9$ y $4$ en la recta?",["$$|{-9} - 4| = |{-13}| = 13$$"],"Distancia",13,"","Resta y toma el valor absoluto.");
op(1,"Sumas y restas","-14+6-3+5","6","-28","Agrupa positivos y negativos.");
op(1,"Paréntesis","9-(3-11)-(-2)",0,0,"Un menos delante cambia todos los signos de dentro.");
op(1,"Corchetes","2-[7-(1-4)]","-2","-6","De dentro hacia fuera.");
B(1,"¿Cuál es igual a $6 - (x - 2)$ si $x = 5$?",["$$6 - (5 - 2) = 6 - 3 = 3$$","También $6 - 5 + 2 = 3$."],"Quitar paréntesis",["$6 - 5 + 2$","$6 - 5 - 2$","$6 + 5 - 2$"],"","El menos cambia todos los signos de dentro.");
B(2,"¿Qué signo tiene $(-3) \\cdot (-1) \\cdot (-7) \\cdot 2 \\cdot (-5)$?",["Hay 4 factores negativos, número par: <b>positivo</b>."],"Signos",["Positivo","Negativo","Es cero"],"","Cuenta los factores negativos.");
B(2,"Calcula $(-60) : 5 \\cdot (-2)$",["De izquierda a derecha.$$-12 \\cdot (-2) = 24$$"],"De izquierda a derecha",24,"","Primero la división, que está antes.");
op(2,"Combinadas","5-2*(-7)+(-9) : 3"); op(2,"Con paréntesis","(4-10)*2-3*(-5)"); op(2,"Con potencias","(-3)^2-4*5+(-1)^3","28","-10"); op(2,"Con corchetes","[8-2*(3-7)] : (-4)","4","-6");
B(2,"Saca factor común: $-4 \\cdot 9 - 4 \\cdot 6$ es igual a…",["$$-4 \\cdot (9 + 6) = -4 \\cdot 15 = -60$$"],"Factor común",["$-4 \\cdot (9 + 6)$","$-4 \\cdot (9 - 6)$","$-8 \\cdot (9 + 6)$"],"","El factor que se repite es el $-4$.");
op(2,"Con raíces","√81-(-5)*(-2)","1","19");
B(3,"Una cámara está a $-18$ °C. Se estropea y sube 4 grados cada hora. ¿Qué temperatura marca a las 6 horas?",["$$-18 + 6 \\cdot 4 = -18 + 24 = 6$$A las 6 horas marca <b>6 °C</b>."],"Una expresión",6,"°C","Escribe todo en una línea.");
B(3,"La media de tres temperaturas es $-2$. Dos de ellas son $-7$ y $3$. ¿Cuál es la tercera?",["Suman $3 \\cdot (-2) = -6$. Las dos conocidas suman $-7 + 3 = -4$.","$$-6 - (-4) = -2$$La tercera es <b>−2 °C</b>."],"Media",["$-2$","$-10$","$2$"],"","Calcula cuánto suman las tres.");
B(3,"En un test de 30 preguntas, cada acierto vale 4 puntos y cada fallo resta 1. Pablo contesta todas y falla 9. ¿Cuántos puntos saca?",["Acierta $30 - 9 = 21$.","$$21 \\cdot 4 - 9 = 84 - 9 = 75$$Saca <b>75 puntos</b>."],"Una expresión",75,"puntos","Calcula antes los aciertos.");
B(3,"Pienso un número, lo multiplico por $-4$, le sumo 6 y obtengo 26. ¿Qué número he pensado?",["Hacia atrás.$$26 - 6 = 20$$$$20 : (-4) = -5$$He pensado el <b>−5</b>."],"Hacia atrás",["$-5$","$5$","$-8$"],"","Deshaz las operaciones en orden inverso.");
B(3,"El producto de dos números enteros es $-20$ y su suma es $-1$. ¿Cuáles son?",["$$4 \\cdot (-5) = -20 \\qquad 4 + (-5) = -1$$Son el <b>4</b> y el <b>−5</b>."],"Tanteo",["$4$ y $-5$","$-4$ y $5$","$-4$ y $-5$"],"","Tienen signos distintos.");
B(3,"Un globo sube 30 m, baja 12 m, sube 7 m y ahora está a 65 m del suelo. ¿A qué altura estaba al principio?",["$$65 - 7 + 12 - 30 = 40$$Estaba a <b>40 m</b>."],"Hacia atrás",40,"m","Deshaz los cambios desde el final.");
})();
