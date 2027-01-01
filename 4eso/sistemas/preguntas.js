/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw, S = ALG.sis;
B(1,R`¿Cuánto vale $x$ en ${S("x + y = 10","x - y = 4")}?`,["Sumo.$$2x = 14$$$$x = 7$$"],"Lineal",7,"","Suma las dos ecuaciones.");
B(1,R`Las soluciones de ${S("x - y = 1","x \\cdot y = 12")} son…`,["$x = y + 1$:$$(y + 1) \\cdot y = 12$$"+L.ec2(1,1,-12,"y"),"Con $y = 3$, $x = 4$. Con $y = -4$, $x = -3$."],"No lineal",["$(4, 3)$ y $(-3, -4)$","$(4, 3)$ y $(3, 4)$","solo $(4, 3)$"],"","Despeja $x$ en la primera.");
B(1,R`¿Cuántas soluciones tiene ${S("x^2 + y^2 = 5","x^2 - y^2 = 3")}?`,[R`$$2x^2 = 8$$$$x = \pm 2$$`,R`$$y^2 = 1$$$$y = \pm 1$$Son <b>4</b>.`],"Reducción",4,"","Cada $x$ puede ir con dos $y$.");
B(1,R`La parábola $y = x^2$ y la recta $y = 2x + 3$ se cortan en dos puntos. ¿Cuál es la $x$ del que está más a la derecha?`,["$$x^2 = 2x + 3$$"+L.ec2(1,-2,-3)],"Igualación",3,"","Iguala las dos.");
B(1,"Dos números suman 12 y la suma de sus cuadrados es 80. ¿Cuál es el mayor?",["$$x^2 + (12 - x)^2 = 80$$$$2x^2 - 24x + 64 = 0$$Divido entre 2."+L.ec2(1,-12,32)+"El mayor es <b>8</b>."],"Problema",8,"","$y = 12 - x$");
B(2,R`La solución de $-2x \ge 10$ es…`,["Divido entre −2 y el signo se da la vuelta: $x \\le -5$."],"El signo se da la vuelta",[R`$x \le -5$`,R`$x \ge -5$`,R`$x \ge 5$`],"","Divides entre un negativo.");
B(2,R`La solución de $3x - 4 < 5$ es…`,["$$3x < 9$$$$x < 3$$"],"Primer grado",[R`$(-\infty, 3)$`,R`$(-\infty, 3]$`,R`$(3, +\infty)$`],"","¿Entra el 3?");
B(2,R`¿Cuál es el mayor número entero que cumple $5x + 2 \le 3x + 11$?`,[R`$$2x \le 9$$$$x \le 4,5$$El mayor entero es <b>4</b>.`],"Enteros",4,"","Resuelve y mira los enteros.");
B(2,R`$x + 3 > x + 1$ tiene como solución…`,["$3 > 1$ siempre es cierto."],"Casos especiales",["todos los números","ningún número","$x > 2$"],"","Se van las $x$.");
B(2,"Un taxi cobra 4 € y 1,50 € por kilómetro. ¿Cuántos kilómetros puedo hacer como mucho con 25 €?",[R`$$4 + 1,5x \le 25$$$$1,5x \le 21$$$$x \le 14$$Como mucho, <b>14 km</b>.`],"Problema",14,"km","Lo que pago tiene que ser 25 o menos.");
B(3,R`La solución de $x^2 - 25 < 0$ es…`,["Raíces −5 y 5; negativo entre ellas."],"Segundo grado",["$(-5, 5)$",R`$(-\infty, 5)$`,R`$(-\infty, -5) \cup (5, +\infty)$`],"","¿Dónde es negativo?");
B(3,R`La solución de $x^2 - 5x + 4 \ge 0$ es…`,[L.ec2(1,-5,4),"Positivo fuera de las raíces, y entran."],"Segundo grado",[R`$(-\infty, 1] \cup [4, +\infty)$`,"$[1, 4]$",R`$(-\infty, 1) \cup (4, +\infty)$`],"","Fuera de las raíces.");
B(3,R`¿Cuántos números enteros cumplen $x^2 - 2x - 3 \le 0$?`,[L.ec2(1,-2,-3),"$[-1, 3]$: −1, 0, 1, 2 y 3. Son <b>5</b>."],"Enteros",5,"","Las raíces entran.");
B(3,R`$x^2 + 9 < 0$ tiene como solución…`,["$x^2 + 9$ es siempre positivo."],"Sin raíces",["ninguna","todos los números","$(-3, 3)$"],"","Un cuadrado más 9…");
B(3,R`La solución de $\dfrac{3 - x}{x + 2} \ge 0$ es…`,[L.sg(["-2","3"],[["$3 - x$","++-"],["$x + 2$","-++"],["Cociente","-+-"]]),"El 3 entra; el −2 anula el denominador y no entra."],"Racional",["$(-2, 3]$","$[-2, 3]$",R`$(-\infty, -2) \cup [3, +\infty)$`],"","El denominador no puede ser 0.");
B(4,R`La solución de $\left\{\begin{array}{l}x > -1\\x \le 4\end{array}\right.$ es…`,["Lo que cumple las dos: $(-1, 4]$."],"Intersección",["$(-1, 4]$","$[-1, 4)$",R`$(-1, +\infty)$`],"","Dibuja las dos.");
B(4,R`$\left\{\begin{array}{l}x \ge 5\\x < 2\end{array}\right.$ tiene como solución…`,["Ningún número es a la vez mayor que 5 y menor que 2."],"Sin solución",["ninguna","$(2, 5)$","$[5, 2)$"],"","¿Hay alguno que cumpla las dos?");
B(4,R`¿Cuántos números enteros cumplen $\left\{\begin{array}{l}2x - 1 > 4\\x + 3 < 9\end{array}\right.$?`,["$$x > 2,5 \\qquad x < 6$$Son 3, 4 y 5: <b>3</b>."],"Enteros",3,"","Resuelve cada una.");
B(4,R`¿Qué punto cumple $x + 2y < 4$?`,["$1 + 2 \\cdot 1 = 3 < 4$. Los otros dan 4 y 7."],"Dos incógnitas",["$(1, 1)$","$(2, 1)$","$(1, 3)$"],"","Sustituye cada punto.");
B(4,"¿Qué inecuación tiene como solución la zona pintada?",["La recta pasa por $(2, 0)$ y $(0, 2)$: es $x + y = 2$. El $(0, 0)$ está pintado y cumple $0 \\le 2$."],"Leer la zona",[R`$x + y \le 2$`,R`$x + y \ge 2$`,R`$x - y \le 2$`],"","Prueba el (0, 0).",G.ejes(3,[["p",[[-1,3],[3,-1],[3,-3],[-3,-3],[-3,3]],{f:"verde",c:"blanco",o:.25}],["l",[[-1,3],[3,-1]],{c:"rojo",w:4}]]));
})();
