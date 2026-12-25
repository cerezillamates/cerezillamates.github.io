/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,R`El dominio de $f(x) = \dfrac{x}{x^2 - 9}$ es…`,["El denominador se anula en 3 y −3."],"Dominio",[R`$\mathbb{R} - \{-3, 3\}$`,R`$\mathbb{R} - \{0\}$`,R`$\mathbb{R} - \{9\}$`],"","¿Qué anula el denominador?");
B(1,R`El dominio de $f(x) = \sqrt{10 - 5x}$ es…`,[R`$$10 - 5x \ge 0$$$$x \le 2$$`],"Dominio",[R`$(-\infty, 2]$`,R`$[2, +\infty)$`,R`$(-\infty, 2)$`],"","Lo de dentro, mayor o igual que 0.");
B(1,"¿Cuál es el recorrido de la función?",["La $y$ va de −1 a 3."],"Recorrido",["$[-1, 3]$","$[-2, 4]$","$[0, 3]$"],"","Se lee en el eje Y.",{x:[-3,5,1],y:[-2,4,1],e:[["l",[[-2,1],[0,3],[3,-1],[4,2]]],["p",-2,1,""],["p",4,2,""]]});
B(1,R`$f(x) = x^3 - 4x$ es…`,["$f(-x) = -x^3 + 4x = -f(x)$"],"Simetría",["impar","par","ni par ni impar"],"","Calcula $f(-x)$.");
B(1,R`Calcula la tasa de variación media de $f(x) = x^2 + 1$ en $[0, 3]$.`,[R`$$\dfrac{10 - 1}{3 - 0} = 3$$`],"TVM",3,"","$f(3) - f(0)$, entre 3.");
B(2,R`¿Cuál es la $x$ del vértice de $f(x) = 2x^2 - 12x + 7$?`,[R`$$x_v = \dfrac{12}{4} = 3$$`],"Vértice",3,"",R`$-\dfrac{b}{2a}$`);
B(2,"¿Cuál es la fórmula de la parábola?",["Se abre hacia abajo y corta en −1 y 3; pasa por $(0, 3)$."],"Gráfica y fórmula",["$y = -x^2 + 2x + 3$","$y = x^2 - 2x - 3$","$y = -x^2 - 2x + 3$"],"","Prueba con los puntos de corte.",{x:[-3,5,1],y:[-3,5,1],e:[["f",x=>-x*x+2*x+3,-1.6,3.6]]});
B(2,R`Si $f(x) = \left\{\begin{array}{ll}2x + 1 & \text{si } x < 3\\x^2 & \text{si } x \ge 3\end{array}\right.$, ¿cuánto vale $f(3)$?`,["3 está en el segundo trozo: $3^2 = 9$."],"A trozos",9,"","¿En qué trozo entra el 3?");
B(2,R`¿Para qué valor de $k$ es continua en $x = 1$ la función $\left\{\begin{array}{ll}x + k & \text{si } x \le 1\\5x & \text{si } x > 1\end{array}\right.$?`,["$$1 + k = 5$$$$k = 4$$"],"Continuidad",4,"","Los dos trozos valen lo mismo en 1.");
B(2,R`¿Cuál es el valor mínimo de $f(x) = |x - 6|$?`,["Un valor absoluto nunca es negativo: el mínimo es 0, en $x = 6$."],"Valor absoluto",0,"","¿Puede ser negativo?");
B(3,R`Una función de proporcionalidad inversa pasa por $(4, 9)$. ¿Cuánto vale $f(12)$?`,[R`$$k = 36$$$$f(12) = \dfrac{36}{12} = 3$$`],"Inversa",3,"",R`$x \cdot y$ es siempre lo mismo.`);
B(3,R`Las asíntotas de $f(x) = \dfrac{4}{x - 5} + 2$ son…`,["$x = 5$ e $y = 2$."],"Asíntotas",["$x = 5$ e $y = 2$","$x = -5$ e $y = 2$","$x = 2$ e $y = 5$"],"","¿Qué anula el denominador?");
B(3,R`¿Qué función es la de la gráfica?`,["Está en el 1.er y el 3.er cuadrante y pasa por $(1, 3)$."],"Gráfica",[R`$\dfrac{3}{x}$`,R`$-\dfrac{3}{x}$`,R`$\dfrac{x}{3}$`],"","Mira el punto con $x = 1$.",{x:[-5,5,1],y:[-5,5,1],e:[["f",x=>3/x,-5,-.6],["f",x=>3/x,.6,5],["p",1,3,""]]});
B(3,R`¿En qué valor de $x$ corta al eje X la función $f(x) = \dfrac{6}{x} - 2$?`,[R`$$\dfrac{6}{x} = 2$$$$x = 3$$`],"Cortes",3,"","$f(x) = 0$");
B(3,"Seis máquinas tardan 10 horas en un trabajo. ¿Cuántas horas tardan 15 máquinas?",[R`$$\dfrac{60}{15} = 4$$Tardan <b>4 horas</b>.`],"Problema",4,"h","Más máquinas, menos tiempo.");
B(4,R`Todas las funciones $f(x) = a^x$ pasan por…`,["$a^0 = 1$"],"Exponencial",["$(0, 1)$","$(1, 0)$","$(0, 0)$"],"","Pon $x = 0$.");
B(4,R`¿Cuál de estas funciones decrece?`,["La base está entre 0 y 1."],"Exponencial",[R`$0,4^x$`,R`$1,4^x$`,"$4^x$"],"","Mira la base.");
B(4,R`El dominio de $f(x) = \log (x + 2)$ es…`,["$x + 2 > 0$"],"Logarítmica",[R`$(-2, +\infty)$`,R`$[-2, +\infty)$`,R`$(0, +\infty)$`],"","Lo de dentro, mayor que 0.");
B(4,"Una cantidad que baja un 12 % cada año se multiplica cada año por…",["$1 - 0,12 = 0,88$"],"Índice",["$0,88$","$0,12$","$1,12$"],"","Queda el 88 %.");
B(4,"Hay 100 bacterias y se triplican cada hora. ¿Cuántas hay a las 4 horas?",[R`$$100 \cdot 3^4 = 100 \cdot 81 = 8100$$Hay <b>8100 bacterias</b>.`],"Problema",8100,"","Primero la potencia.");
})();
