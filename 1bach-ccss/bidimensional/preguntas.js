/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
var T = TABLA([["","Sí","No","Total"],["A",15,5,20],["B",10,20,30],["Total",25,25,50]]);
B(1,"¿Cuántas personas del grupo B han dicho que sí?"+T,["Fila B, columna «Sí»: <b>10</b>."],"Leer la tabla",10,"","Cruza la fila y la columna.");
B(1,"Del grupo A, ¿qué tanto por ciento ha dicho que sí?"+T,[R`$$\dfrac{15}{20} = 0,75 = 75 \%$$`],"Condicionada",75,"%","Solo los 20 del grupo A.");
B(1,"La distribución marginal es…",["Los totales de una variable, sin mirar la otra."],"Marginal",["la de los totales","la de una sola fila","la de la primera columna"],"","Está en el margen de la tabla.");
B(1,R`Con $N = 8$, $\sum xy = 200$, $\bar{x} = 4$ y $\bar{y} = 5$, ¿cuánto vale la covarianza?`,[R`$$\dfrac{200}{8} - 4 \cdot 5 = 5$$`],"Covarianza",5,"","Media de los productos menos producto de las medias.");
B(1,R`Con $N = 10$, $\sum x = 70$ y $\sum x^2 = 530$, ¿cuánto vale $\sigma_x$?`,[R`$$\sqrt{53 - 49} = 2$$`],"Desviación típica",2,"","La media es 7.");
B(1,"Si la covarianza es negativa…",["Van al contrario."],"Covarianza",["al subir $x$, baja $y$","al subir $x$, sube $y$","no hay relación"],"","Mira el signo.");
B(2,R`Si $\sigma_{xy} = 9$, $\sigma_x = 3$ y $\sigma_y = 4$, ¿cuánto vale $r$?`,[R`$$\dfrac{9}{3 \cdot 4} = 0,75$$`],"Calcular r",0.75,"","Covarianza entre el producto de las desviaciones.");
B(2,"¿Qué correlación es más fuerte?",["La más cercana a 1 o a −1."],"Interpretar",["$r = -0,9$","$r = 0,7$","$r = 0,3$"],"","El signo no importa.");
B(2,"La nube de la gráfica tiene un $r$ cercano a…",["Bajan y están casi en una recta."],"Nube",["$-0,95$","$0,95$","$0$"],"","¿Sube o baja?",{x:[0,7,1],y:[0,7,1],e:[["p",1,6.2,""],["p",2,5,""],["p",3,4.3,""],["p",4,3,""],["p",5,2.3,""],["p",6,1,""]]});
B(2,"Si $r = 0,6$, ¿qué tanto por ciento de lo que cambia $y$ se explica con $x$?",["$$0,6^2 = 0,36 = 36 \\%$$"],"Determinación",36,"%","$r^2$");
B(2,"$r = 0$ quiere decir que…",["$r$ solo mide lo cerca que están de una recta."],"Interpretar",["no hay relación lineal","no hay ninguna relación","los puntos están en una recta horizontal"],"","Puede haber otra forma.");
B(2,"Dos variables tienen $r = 0,95$. Entonces…",["Correlación no es causa."],"Causa",["van juntas, pero no se sabe si una causa la otra","la primera causa la segunda","son independientes"],"","Acuérdate de los bomberos.");
B(2,"Si todos los puntos están en la recta $y = 4x - 7$, ¿cuánto vale $r$?",["Recta creciente: 1."],"Correlación perfecta",1,"","¿Crece o decrece?");
B(3,R`La recta de regresión pasa siempre por…`,["El punto de las medias."],"La recta",[R`$(\bar{x}, \bar{y})$`,"el origen","todos los puntos"],"","El centro de la nube.");
B(3,R`Si $\sigma_{xy} = 8$ y $\sigma_x = 2$, ¿cuál es la pendiente de la recta de regresión de $y$ sobre $x$?`,[R`$$\dfrac{8}{2^2} = 2$$`],"Pendiente",2,"",R`Entre $\sigma_x^2$.`);
B(3,"Con $y = 1,2x + 3$, ¿cuánto vale $y$ para $x = 5$?",[R`$$1,2 \cdot 5 + 3 = 9$$`],"Estimar",9,"","Sustituye.");
B(3,R`$\bar{x} = 5$, $\bar{y} = 20$ y la pendiente es 3. ¿Cuál es la ordenada en el origen?`,[R`$$y - 20 = 3(x - 5)$$$$y = 3x + 5$$Es <b>5</b>.`],"Escribir la recta",5,"","Pasa por el punto de las medias.");
B(3,"Los datos van de $x = 10$ a $x = 50$ y $r = 0,93$. ¿Qué estimación es más fiable?",["La que está entre los datos."],"Fiabilidad",["la de $x = 30$","la de $x = 90$","la de $x = 0$"],"","Interpolar o extrapolar.");
B(3,"La recta es $y = -0,5x + 30$. El coeficiente de correlación…",["Tiene el signo de la pendiente."],"Signo",["es negativo","es positivo","vale $-0,5$"],"","La pendiente no es $r$.");
B(3,R`Si $r = 0,5$, $\sigma_x = 2$ y $\sigma_y = 8$, ¿cuál es la pendiente de la recta de $y$ sobre $x$?`,[R`$$\sigma_{xy} = 0,5 \cdot 2 \cdot 8 = 8$$$$\dfrac{8}{4} = 2$$`],"Pendiente con r",2,"","Primero la covarianza.");
})();
