/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
function li(a, e){ return R`\lim\limits_{x \to ` + a + "} " + e; }
B(1,"Calcula $"+li("3","(x^2 - 2x + 4)")+"$.",["$$9 - 6 + 4 = 7$$"],"Sustituir",7,"","Pon 3 en lugar de $x$.");
B(1,"$"+li("-\\infty","(4x^3 - x^2)")+"$ es…",[R`Manda $4x^3$, y $x^3$ es negativo.`],"En el infinito",[R`$-\infty$`,R`$+\infty$`,"$4$"],"","Mira el término de mayor grado.");
B(1,"$"+li("5^-",R`\dfrac{2}{x - 5}`)+"$ es…",[R`$\dfrac{2}{0^-} = -\infty$`],"Lateral",[R`$-\infty$`,R`$+\infty$`,"$0$"],"","Prueba con 4,9.");
B(1,"Según la gráfica, el límite en $x = 2$…",["Por la izquierda es 3 y por la derecha, 1."],"En la gráfica",["no existe","es 3","es 1"],"","Mira los dos lados.",{x:[-1,6,1],y:[-1,5,1],e:[["r",1,1,{b:2}],["p",2,3,""],["r",0,1,{a:2}],["p",2,1,"",{h:1}]]});
B(1,"Calcula $"+li("+\\infty",R`\left(6 + \dfrac{10}{x}\right)`)+"$.",["$$6 + 0 = 6$$"],"Número entre infinito",6,"","10 entre algo enorme es casi 0.");
B(2,"Calcula $"+li("4",R`\dfrac{x^2 - 16}{x - 4}`)+"$.",["$$"+li("4","(x + 4)")+" = 8$$"],"Cero entre cero",8,"","Factoriza y simplifica.");
B(2,"Calcula $"+li("1",R`\dfrac{x^2 + 4x - 5}{x - 1}`)+"$.",["$$"+li("1",R`\dfrac{(x - 1)(x + 5)}{x - 1}`)+" = 6$$"],"Cero entre cero",6,"","Las raíces son 1 y −5.");
B(2,"Calcula $"+li("+\\infty",R`\dfrac{10x^2 - 3}{5x^2 + x}`)+"$.",[R`$$\dfrac{10}{5} = 2$$`],"Mismo grado",2,"","Coeficientes principales.");
B(2,"$"+li("+\\infty",R`\dfrac{7x + 2}{x^3}`)+"$ es…",["Mayor el grado de abajo."],"Comparar grados",["$0$","$7$",R`$+\infty$`],"","¿Cuál crece más?");
B(2,"$"+li("2",R`\dfrac{x + 3}{x - 2}`)+"$ da, al sustituir…",[R`$\dfrac{5}{0}$: el límite es infinito, con signo distinto a cada lado.`],"¿Es indeterminación?",[R`$\dfrac{5}{0}$: hay que hacer los laterales`,R`$\dfrac{0}{0}$: hay que factorizar`,"5"],"","Sustituye arriba y abajo.");
B(3,R`La asíntota vertical de $f(x) = \dfrac{x + 2}{x - 8}$ es…`,["El 8 anula el denominador y no el numerador."],"Vertical",["$x = 8$","$x = -2$","$y = 1$"],"","¿Qué anula el denominador?");
B(3,R`La asíntota horizontal de $f(x) = \dfrac{6x - 1}{3x + 5}$ es $y = b$. ¿Cuánto vale $b$?`,[R`$$\dfrac{6}{3} = 2$$`],"Horizontal",2,"","El límite en el infinito.");
B(3,R`¿Cuántas asíntotas verticales tiene $f(x) = \dfrac{1}{x^2 - 4x}$?`,["$$x(x - 4) = 0$$$x = 0$ y $x = 4$: <b>2</b>."],"Vertical",2,"","Factoriza el denominador.");
B(3,R`$f(x) = \dfrac{x^2 - 1}{x - 1}$ tiene en $x = 1$…`,["El límite es 2, un número."],"¿Asíntota o hueco?",["un hueco","una asíntota vertical","un salto finito"],"","Simplifica.");
B(3,R`La asíntota horizontal de $f(x) = \dfrac{4}{x^2 + 1}$ es…`,["Mayor el grado de abajo: el límite es 0."],"Horizontal",["$y = 0$","$y = 4$","no tiene"],"","Límite en el infinito.");
B(4,R`Halla $k$ para que sea continua en $x = 2$: $\left\{\begin{array}{ll}x + k & \text{si } x \le 2\\x^2 + 5 & \text{si } x > 2\end{array}\right.$`,["$$2 + k = 9$$$$k = 7$$"],"Parámetro",7,"","Los dos trozos valen lo mismo en 2.");
B(4,"Los límites laterales en un punto son 4 y −1. La discontinuidad es…",["Son dos números distintos."],"Tipos",["de salto finito","evitable","de salto infinito"],"","¿Existe el límite?");
B(4,"El límite en $x = 3$ es 5, pero $f(3) = 2$. La discontinuidad es…",["El límite existe, pero no coincide con el valor."],"Tipos",["evitable","de salto finito","de salto infinito"],"","Bastaría con cambiar un punto.");
B(4,R`¿En cuántos puntos es discontinua $f(x) = \dfrac{x}{x^2 - 36}$?`,["En 6 y en −6: <b>2</b>."],"Racional",2,"","Donde no está definida.");
B(4,R`¿Qué valor hay que dar a $f(3)$ para que $f(x) = \dfrac{x^2 - 9}{x - 3}$ sea continua?`,["$$"+li("3","(x + 3)")+" = 6$$"],"Evitable",6,"","El valor del límite.");
})();
