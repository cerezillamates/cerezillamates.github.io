/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
var T = TABLA([["","Sí","No","Total"],["A",15,5,20],["B",10,20,30],["Total",25,25,50]]);
B(1,R`Si $\bar{x} = 40$ y $\sigma = 6$, ¿cuál es el coeficiente de variación, en tanto por ciento?`,[R`$$\dfrac{6}{40} = 0,15 = 15 \%$$`],"Coeficiente de variación",15,"%","Desviación entre media.");
B(1,"¿Qué grupo es más regular?",[R`$$\dfrac{5}{100} = 0,05 \qquad \dfrac{3}{20} = 0,15$$El de menor coeficiente de variación.`],"Comparar",[R`$\bar{x} = 100$ y $\sigma = 5$`,R`$\bar{x} = 20$ y $\sigma = 3$`,"los dos igual"],"","No compares solo las desviaciones.");
B(1,"$P_{75} = 32$ minutos quiere decir que…",["El 75 % está por debajo de 32."],"Percentiles",["el 75 % tarda 32 minutos o menos","el 75 % tarda más de 32 minutos","hay 75 datos"],"","¿Qué parte queda por debajo?");
B(1,"¿Cuál es la mediana?"+TABLA([["Edad","[0, 10)","[10, 20)","[20, 30)"],["Personas",10,20,10]]),[R`$N = 40$: busco el 20.$$10 + \dfrac{20 - 10}{20} \cdot 10 = 15$$`],"Mediana",15,"","¿En qué intervalo está el dato 20?");
B(2,"¿Cuántas personas del grupo B han dicho que sí?"+T,["Fila B, columna «Sí»: <b>10</b>."],"Leer la tabla",10,"","Cruza la fila y la columna.");
B(2,"Del grupo A, ¿qué tanto por ciento ha dicho que sí?"+T,[R`$$\dfrac{15}{20} = 0,75 = 75 \%$$`],"Condicionada",75,"%","Solo los 20 del grupo A.");
B(2,R`Con $N = 8$, $\sum xy = 200$, $\bar{x} = 4$ y $\bar{y} = 5$, ¿cuánto vale la covarianza?`,[R`$$\dfrac{200}{8} - 4 \cdot 5 = 5$$`],"Covarianza",5,"","Media de los productos menos producto de las medias.");
B(2,R`Con $N = 10$, $\sum x = 70$ y $\sum x^2 = 530$, ¿cuánto vale $\sigma_x$?`,[R`$$\sqrt{53 - 49} = 2$$`],"Desviación típica",2,"","La media es 7.");
B(2,"Si la covarianza es negativa…",["Van al contrario."],"Covarianza",["al subir $x$, baja $y$","al subir $x$, sube $y$","no hay relación"],"","Mira el signo.");
B(3,R`Si $\sigma_{xy} = 9$, $\sigma_x = 3$ y $\sigma_y = 4$, ¿cuánto vale $r$?`,[R`$$\dfrac{9}{3 \cdot 4} = 0,75$$`],"Calcular r",0.75,"","Covarianza entre el producto de las desviaciones.");
B(3,"¿Qué correlación es más fuerte?",["La más cercana a 1 o a −1."],"Interpretar",["$r = -0,9$","$r = 0,7$","$r = 0,3$"],"","El signo no importa.");
B(3,"La nube de la gráfica tiene un $r$ cercano a…",["Bajan y están casi en una recta."],"Nube",["$-0,95$","$0,95$","$0$"],"","¿Sube o baja?",{x:[0,7,1],y:[0,7,1],e:[["p",1,6.2,""],["p",2,5,""],["p",3,4.3,""],["p",4,3,""],["p",5,2.3,""],["p",6,1,""]]});
B(3,"Si $r = 0,6$, ¿qué tanto por ciento de lo que cambia $y$ se explica con $x$?",["$$0,6^2 = 0,36 = 36 \\%$$"],"Determinación",36,"%","$r^2$");
B(3,"$r = 0$ quiere decir que…",["$r$ solo mide lo cerca que están de una recta."],"Interpretar",["no hay relación lineal","no hay ninguna relación","los puntos están en una recta horizontal"],"","Puede haber otra forma.");
B(4,R`La recta de regresión pasa siempre por…`,["El punto de las medias."],"La recta",[R`$(\bar{x}, \bar{y})$`,"el origen","todos los puntos"],"","El centro de la nube.");
B(4,"La recta tiene $R^2 = 0,21$ y la parábola, $R^2 = 0,97$. ¿Qué modelo conviene?",["El $R^2$ más cercano a 1 es el de la parábola."],"Cuadrática",["la parábola","la recta","ninguno, no hay relación"],"","Cuanto más cerca de 1, mejor se ajusta.");
B(4,R`$\bar{x} = 5$, $\bar{y} = 20$ y la pendiente es 3. ¿Cuál es la ordenada en el origen?`,[R`$$y - 20 = 3(x - 5)$$$$y = 3x + 5$$Es <b>5</b>.`],"Escribir la recta",5,"","Pasa por el punto de las medias.");
B(4,"Los datos van de $x = 10$ a $x = 50$ y $r = 0,93$. ¿Qué estimación es más fiable?",["La que está entre los datos."],"Fiabilidad",["la de $x = 30$","la de $x = 90$","la de $x = 0$"],"","Interpolar o extrapolar.");
B(4,"La recta es $y = -0,5x + 30$. El coeficiente de correlación…",["Tiene el signo de la pendiente."],"Signo",["es negativo","es positivo","vale $-0,5$"],"","La pendiente no es $r$.");
B(4,R`Si $r = 0,5$, $\sigma_x = 2$ y $\sigma_y = 8$, ¿cuál es la pendiente de la recta de $y$ sobre $x$?`,[R`$$\sigma_{xy} = 0,5 \cdot 2 \cdot 8 = 8$$$$\dfrac{8}{4} = 2$$`],"Pendiente con r",2,"","Primero la covarianza.");
})();
