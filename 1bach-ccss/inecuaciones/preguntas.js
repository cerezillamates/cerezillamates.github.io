/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
function SI(){ return R`$\left\{\begin{array}{l}` + [].slice.call(arguments).join(R`\\`) + R`\end{array}\right.$`; }
B(1,R`La solución de $4 - 5x > 14$ es…`,["$$-5x > 10$$Entre −5, se da la vuelta: $x < -2$."],"Primer grado",[R`$(-\infty, -2)$`,R`$(-2, +\infty)$`,R`$(-\infty, 2)$`],"","Divides entre −5.");
B(1,R`¿Cuál es el menor número entero que cumple $3x + 1 \ge 12$?`,[R`$$3x \ge 11$$$$x \ge 3,67$$El menor entero es <b>4</b>.`],"Enteros",4,"","Resuelve y mira los enteros.");
B(1,R`La solución de $x^2 - 7x + 10 \le 0$ es…`,[L.ec2(1,-7,10),"Negativo entre las raíces, y entran."],"Segundo grado",["$[2, 5]$",R`$(-\infty, 2] \cup [5, +\infty)$`,"$(2, 5)$"],"","Entre las raíces.");
B(1,R`La solución de $x^2 > 36$ es…`,["Raíces −6 y 6; positivo fuera."],"Segundo grado",[R`$(-\infty, -6) \cup (6, +\infty)$`,R`$(6, +\infty)$`,"$(-6, 6)$"],"","No es solo $x > 6$.");
B(1,R`$x^2 + 1 \le 0$ tiene como solución…`,["$x^2 + 1$ es siempre 1 o más."],"Sin raíces",["ninguna",R`$\mathbb{R}$`,"$[-1, 1]$"],"","¿Puede ser negativo?");
B(1,R`¿Cuántos números enteros cumplen $x^2 - 4x < 0$?`,["$$x(x - 4) < 0$$$(0, 4)$: 1, 2 y 3. Son <b>3</b>."],"Enteros",3,"","Los extremos no entran.");
B(1,R`$(x + 1)(x - 2)(x - 5) < 0$ en…`,[L.sg(["-1","2","5"],[["Producto","-+-+"]])],"Grado 3",[R`$(-\infty, -1) \cup (2, 5)$`,R`$(-1, 2) \cup (5, +\infty)$`,"$(-1, 5)$"],"","Los signos se alternan.");
B(2,R`La solución de $\dfrac{x}{x - 3} < 0$ es…`,["Negativo entre 0 y 3."],"Racional",["$(0, 3)$","$[0, 3)$",R`$(-\infty, 0) \cup (3, +\infty)$`],"","Con < no entra ninguno.");
B(2,R`En $\dfrac{x + 2}{x - 6} \ge 0$, el 6…`,["Anula el denominador."],"Racional",["no entra en la solución","entra en la solución","es la única solución"],"","¿Se puede dividir entre 0?");
B(2,R`¿Qué está mal? $\dfrac{4}{x} > 2$, luego $4 > 2x$, luego $x < 2$.`,["$x$ puede ser negativa y cambiar el signo. La solución es $(0, 2)$."],"Error típico",["multiplicar por $x$ sin saber su signo","dividir entre 2","nada, está bien"],"","Prueba con $x = -1$.");
B(2,"La solución de "+SI("x \\ge -3","x < 2")+" es…",["$[-3, 2)$"],"Sistema",["$[-3, 2)$",R`$(-\infty, 2)$`,"$(-3, 2]$"],"","La intersección.");
B(2,"¿Cuántos números enteros cumplen "+SI("x^2 \\le 16","x > 1")+"?",["$$[-4, 4] \\qquad x > 1$$2, 3 y 4: son <b>3</b>."],"Sistema",3,"","$(1, 4]$");
B(2,R`El dominio de $\sqrt{9 - x^2}$ es…`,[R`$$9 - x^2 \ge 0$$Entre las raíces.`],"Dominio",["$[-3, 3]$",R`$(-\infty, -3] \cup [3, +\infty)$`,"$(-3, 3)$"],"","Lo de dentro, mayor o igual que 0.");
B(3,R`¿Qué punto cumple $3x - 2y \le 1$?`,["$3 - 4 = -1 \\le 1$. Los otros dan 6 y 4."],"Semiplano",["$(1, 2)$","$(2, 0)$","$(2, 1)$"],"","Sustituye.");
B(3,"¿Qué inecuación corresponde a la zona pintada?",["$y = 2x$, y la zona está por debajo: $(1, 0)$ cumple $0 \\le 2$."],"Leer la zona",[R`$y \le 2x$`,R`$y \ge 2x$`,R`$x \le 2y$`],"","Prueba el punto (1, 0).",{x:[-3,5,1],y:[-3,5,1],e:[["q",[[-3,-6],[4,8],[7,8],[7,-6]],{c:"verde"}],["r",2,0,{c:"rojo"}]]});
B(3,"¿Cuál es la $x$ del corte de $x + 3y = 15$ y $x - y = 3$?",["Resto.$$4y = 12$$$$y = 3$$$$x = 6$$"],"Vértices",6,"","Resuelve el sistema.");
B(3,"¿Cuántos vértices tiene la región "+SI("x + y \\le 4","x \\ge 0","y \\ge 0")+"?",["$(0, 0)$, $(4, 0)$ y $(0, 4)$: <b>3</b>."],"Región",3,"","Es un triángulo.");
B(3,"«Hay al menos el doble de $x$ que de $y$» se escribe…",["$x \\ge 2y$"],"Plantear",[R`$x \ge 2y$`,R`$2x \ge y$`,R`$x \le 2y$`],"","Si $y$ es 5, $x$ es 10 o más.");
B(3,"Un bocadillo cuesta 4 € y un refresco, 2 €. Con 30 € como mucho, la condición es…",["Lo que se gasta no pasa de 30."],"Plantear",[R`$4x + 2y \le 30$`,R`$4x + 2y \ge 30$`,R`$x + y \le 30$`],"","Dinero de unos más dinero de otros.");
B(3,"¿Cuál de estos puntos está en la región "+SI("x + 2y \\le 8","x \\ge 2","y \\ge 1")+"?",["$(4, 2)$: $4 + 4 = 8$, $4 \\ge 2$ y $2 \\ge 1$."],"Región",["$(4, 2)$","$(1, 3)$","$(5, 2)$"],"","Tiene que cumplir las tres.");
})();
