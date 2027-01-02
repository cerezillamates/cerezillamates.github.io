/* Batería de 20 para el examen */
(function(){ var B = K.bat, R = String.raw;
function S(a, b){ return " $\\left\\{\\begin{aligned}" + a + "\\\\" + b + "\\end{aligned}\\right.$ "; }
B(1,"¿Cuánto vale $x$?"+S("x + y &= 9","x - y &= 5"),["Sumo:$$2x = 14$$$$x = 7$$"],"Reducción",7,"","Suma las dos.");
B(1,"¿Cuánto vale $y$?"+S("y &= x + 2","3x + y &= 14"),["$$3x + x + 2 = 14$$$$x = 3 \\qquad y = 5$$"],"Sustitución",5,"","Cambia la $y$ en la segunda.");
B(1,"¿Cuánto vale $x$?"+S("2x + 3y &= 12","x - 3y &= -3"),["$$3x = 9$$$$x = 3$$"],"Reducción",3,"","Las $y$ se van al sumar.");
B(1,"¿Cuánto vale $y$?"+S("x + 4y &= 6","2x + 3y &= 7"),["La primera, por −2:$$-2x - 8y = -12$$$$-5y = -5$$$$y = 1$$"],"Reducción",1,"","Multiplica la primera por −2.");
B(1,"La solución del sistema es…"+S("x + 2y &= 4","3x - y &= 5"),["$$2 + 2 = 4$$$$6 - 1 = 5$$"],"Solución",["$(2, 1)$","$(1, 2)$","$(4, 0)$"],"","Prueba los puntos en las dos.");
B(1,"Al despejar $y$ en $4x - y = 3$ sale…",["$$-y = 3 - 4x$$$$y = 4x - 3$$"],"Despejar",["$y = 4x - 3$","$y = 3 - 4x$","$y = 4x + 3$"],"","La $y$ tiene un menos.");
B(1,"Al resolver un sistema sale $0 = 0$. Entonces…",["Las dos ecuaciones son la misma recta."],"Clasificar",["tiene infinitas soluciones","no tiene solución","la solución es $(0, 0)$"],"","Se cumple siempre.");
B(1,"Si las dos rectas son paralelas y distintas, el sistema…",["No se cortan en ningún punto."],"Clasificar",["no tiene solución","tiene una solución","tiene infinitas"],"","¿Dónde se cortan?");
B(1,"¿Cuál es la $x$ del punto donde se cortan las rectas?",["Se cortan en $(3, 1)$."],"Con el dibujo",3,"","Mira el corte en el eje X.",{x:[-1,6,1],y:[-3,5,1],e:[["r",1,-2],["r",-1,4,{c:"rojo"}]]});
B(1,"Para quitar la $y$ por reducción, ¿por cuánto se multiplica la segunda?"+S("5x + 6y &= 1","x - 2y &= 3"),["$$-2y \\cdot 3 = -6y$$"],"Reducción",3,"","Tiene que quedar $-6y$.");
B(2,"Dos números suman 30 y uno es el doble del otro. ¿Cuál es el mayor?",["$$y + 2y = 30$$$$y = 10 \\qquad x = 20$$"],"Números",20,"","$x = 2y$");
B(2,"«Hay 12 animales entre perros y pájaros, y 34 patas». La segunda ecuación es…",["Los perros tienen 4 y los pájaros, 2."],"Plantear",["$4x + 2y = 34$","$x + y = 34$","$2x + 4y = 12$"],"","$x$: perros; $y$: pájaros.");
B(2,"Un libro y un juego cuestan 40 €. Con un 10 % de descuento en el libro y un 50 % en el juego, se pagan 24 €. ¿Cuántos euros costaba el libro?",["$$x + y = 40 \\qquad 0,9x + 0,5y = 24$$La primera, por $-0,5$, y sumo:$$0,4x = 4$$$$x = 10$$El libro costaba <b>10 €</b>."],"Descuentos",10,"€","El libro queda en $0,9x$ y el juego, en $0,5y$.");
B(2,"Un helado y dos zumos cuestan 7 €; dos helados y dos zumos, 10 €. ¿Cuántos euros cuesta un helado?",["Resto las dos:$$x = 3$$Un helado cuesta <b>3 €</b>."],"Precios",3,"€","¿Qué cambia de una compra a otra?");
B(2,"Hay 10 billetes, de 5 € y de 10 €, y en total 80 €. ¿Cuántos son de 10 €?",["$$x + y = 10 \\qquad 5x + 10y = 80$$$$5y = 30$$$$y = 6$$Hay <b>6 billetes</b> de 10 €."],"Dinero",6,"billetes","Si todos fueran de 5, habría 50 €.");
B(2,"Juan tiene 8 años más que Eva y entre los dos, 34. ¿Cuántos años tiene Eva?",["$$y + 8 + y = 34$$$$y = 13$$Eva tiene <b>13 años</b>."],"Edades",13,"años","$x = y + 8$");
B(2,"«Dentro de 5 años, Ana tendrá el doble que Leo» se escribe…",["Los dos cumplen 5 años más."],"Plantear",["$x + 5 = 2(y + 5)$","$x + 5 = 2y$","$x = 2y + 5$"],"","Pasan años para los dos.");
B(2,"Un rectángulo tiene 20 cm de perímetro y el largo es 2 cm mayor que el ancho. ¿Cuántos centímetros mide el largo?",["$$x + y = 10 \\qquad x - y = 2$$$$x = 6$$"],"Figuras",6,"cm","Largo más ancho son 10.");
B(2,"Se mezcla arroz de 2 €/kg con otro de 3 €/kg: 40 kg a 2,25 €/kg. ¿Cuántos kilos hay del de 3 €?",["$$x + y = 40 \\qquad 2x + 3y = 90$$$$y = 10$$Hay <b>10 kg</b> del de 3 €."],"Mezclas",10,"kg","Cuesta $40 \\cdot 2,25 = 90$ €.");
B(2,"Un número de dos cifras, $x$ y $y$, se escribe…".replace("$x$ y $y$","decenas $x$ y unidades $y$"),["Cada decena vale 10."],"Cifras",["$10x + y$","$x + y$","$xy$"],"","El 35 es $10 \\cdot 3 + 5$.");
})();
