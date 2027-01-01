/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,"Calcula la TVM de $f(x) = x^2 - 1$ en $[2, 5]$.",[R`$$\dfrac{24 - 3}{5 - 2} = 7$$`],"TVM",7,"","$f(5) - f(2)$, entre 3.");
B(1,"$f'(a)$ es…",["La pendiente de la recta tangente en $x = a$."],"Qué es",["la pendiente de la tangente en $x = a$","el valor de la función en $a$","la pendiente de la secante"],"","Es una pendiente.");
B(1,"Si $f'(4) = -3$, en $x = 4$ la función…",["La derivada es negativa."],"Signo",["decrece","crece","tiene un máximo"],"","Mira el signo.");
B(1,"Según la gráfica, ¿cuánto vale $f'(1)$?",["Hay un mínimo: la tangente es horizontal."],"En la gráfica",0,"","¿Cómo es la tangente ahí?",{x:[-2,4,1],y:[-2,5,1],e:[["f",x=>(x-1)*(x-1)-1,-1.4,3.4],["p",1,-1,"",{c:"rojo"}]]});
B(2,"La derivada de $f(x) = 2x^5 - 3x + 8$ es…",["$$10x^4 - 3$$"],"Tabla",["$10x^4 - 3$","$10x^4 - 3x$","$10x^5 - 3$"],"","El número suelto desaparece.");
B(2,R`Si $f(x) = \dfrac{6}{x}$, ¿cuánto vale $f'(1)$?`,[R`$$f'(x) = -\dfrac{6}{x^2}$$$$f'(1) = -6$$`],"Tabla",-6,"",R`La derivada de $\dfrac{1}{x}$ es $-\dfrac{1}{x^2}$.`);
B(2,"La derivada de $f(x) = x^3 \\cdot e^x$ es…",["Producto: $3x^2 e^x + x^3 e^x$."],"Producto",["$e^x(x^3 + 3x^2)$","$3x^2 \\cdot e^x$","$e^x(3x^2 - x^3)$"],"",R`$f' \cdot g + f \cdot g'$`);
B(2,R`La derivada de $f(x) = \dfrac{x}{x + 1}$ es…`,[R`$$\dfrac{x + 1 - x}{(x + 1)^2} = \dfrac{1}{(x + 1)^2}$$`],"Cociente",[R`$\dfrac{1}{(x + 1)^2}$`,"$1$",R`$\dfrac{2x + 1}{(x + 1)^2}$`],"","Arriba, una resta.");
B(2,R`Si $f(x) = \ln (x^2 + 1)$, ¿cuánto vale $f'(1)$?`,[R`$$f'(x) = \dfrac{2x}{x^2 + 1}$$$$f'(1) = \dfrac{2}{2} = 1$$`],"Cadena",1,"",R`$\dfrac{u'}{u}$`);
B(3,"La tangente a $f(x) = x^2$ en $x = 3$ es…",["$$f(3) = 9 \\qquad f'(3) = 6$$$$y - 9 = 6(x - 3)$$$$y = 6x - 9$$"],"Tangente",["$y = 6x - 9$","$y = 6x + 9$","$y = 9x - 6$"],"","Punto y pendiente.");
B(3,"¿Cuál es la pendiente de la tangente a $f(x) = x^3 - 2x$ en $x = 1$?",["$$f'(x) = 3x^2 - 2$$$$f'(1) = 1$$"],"Pendiente",1,"","Es $f'(1)$.");
B(3,"¿En qué valor de $x$ la tangente a $f(x) = x^2 + x$ es paralela a $y = 7x$?",["$$2x + 1 = 7$$$$x = 3$$"],"Paralela",3,"","Misma pendiente.");
B(3,"La tangente a $f$ en $x = 2$ es $y = 4x - 3$. ¿Cuánto vale $f(2)$?",["La función y su tangente pasan por el mismo punto.$$f(2) = 4 \\cdot 2 - 3 = 5$$"],"Leer la tangente",5,"","En $x = 2$ las dos valen lo mismo.");
B(4,"$f(x) = x^3 - 27x$ tiene un mínimo relativo en $x$ igual a…",["$$3x^2 - 27 = 0$$$$x = \\pm 3$$"+L.sg(["-3","3"],[["$f'(x)$","+-+"]])+"En 3 pasa de decrecer a crecer."],"Extremos",3,"","Mira el signo de la derivada.");
B(4,"Si $f'(x) = (x - 1)(x - 5)$, la función decrece en…",[L.sg(["1","5"],[["$f'(x)$","+-+"]])],"Crecimiento",["$(1, 5)$",R`$(-\infty, 1)$`,R`$(5, +\infty)$`],"","Donde $f'$ es negativa.");
B(4,"¿Dónde crece $f(x) = -x^2 + 8x$?",["$$f'(x) = -2x + 8 = 0$$$$x = 4$$Antes de 4, $f'$ es positiva."],"Crecimiento",[R`$(-\infty, 4)$`,R`$(4, +\infty)$`,"$(0, 8)$"],"","Donde $f'$ es positiva.");
B(4,"$f(x) = x^2 + ax + 1$ tiene un mínimo en $x = 3$. ¿Cuánto vale $a$?",["$$f'(x) = 2x + a$$$$f'(3) = 0$$$$6 + a = 0$$$$a = -6$$"],"Parámetros",-6,"","$f'(3) = 0$");
B(4,R`¿Qué $x$ hace máximo el beneficio $B(x) = -2x^2 + 80x - 100$?`,["$$B'(x) = -4x + 80 = 0$$$$x = 20$$"],"Optimizar",20,"","Deriva e iguala a 0.");
B(4,"Un rectángulo tiene 40 cm de perímetro. ¿Cuál es el área máxima, en cm²?",["$$A(x) = x(20 - x)$$$$A'(x) = 20 - 2x = 0$$$$x = 10$$Es un cuadrado: $10 \\cdot 10 = 100$ cm²."],"Optimizar",100,"cm²","Los dos lados suman 20.");
B(4,"El máximo absoluto de $f(x) = x^2 - 2x$ en $[0, 5]$ vale…",["$$f(0) = 0 \\qquad f(1) = -1 \\qquad f(5) = 15$$"],"Absolutos",15,"","Compara también los extremos del intervalo.");
})();
