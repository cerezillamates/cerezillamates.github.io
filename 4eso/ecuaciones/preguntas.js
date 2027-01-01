/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,R`¿Cuántas soluciones reales tiene $x^4 - 9x^2 = 0$?`,[R`Factor común.$$x^2(x^2 - 9) = 0$$$$x^2 = 0 \qquad x = 0$$$$x^2 = 9 \qquad x = \pm 3$$Tiene <b>3</b>.`],"Bicuadrada",3,"","Saca factor común.");
B(1,R`¿Cuál es la solución positiva de $x^4 - 7x^2 - 18 = 0$?`,L.bic(1,-7,-18),"Bicuadrada",3,"","Una de las $t$ es negativa.");
B(1,R`Las soluciones de $x^3 = 9x$ son…`,["$$x^3 - 9x = 0$$$$x(x + 3)(x - 3) = 0$$Son 0, 3 y −3."],"Factorizar",["0, 3 y −3","3 y −3","solo 3"],"","No dividas entre $x$.");
B(1,R`Las soluciones de $(x - 4)(2x + 6) = 0$ son…`,["$$x - 4 = 0 \\qquad 2x + 6 = 0$$Son 4 y −3."],"Producto igual a 0",["4 y −3","−4 y 3","4 y −6"],"","Iguala a 0 cada factor.");
B(1,R`¿Cuál es la mayor solución de $x^3 - 6x^2 + 11x - 6 = 0$?`,[ALG.ruffini([1,-6,11,-6],1),"$$(x - 1)(x^2 - 5x + 6) = 0$$Las otras son 2 y 3."],"Ruffini",3,"","Prueba con $x = 1$.");
B(2,R`¿Por qué se multiplica para quitar los denominadores de $\dfrac{1}{x} + \dfrac{3}{x - 2} = 1$?`,["Por el mcm: $x(x - 2)$."],"mcm",["$x(x - 2)$","$x - 2$","$2x - 2$"],"","Los dos denominadores son distintos.");
B(2,R`Resuelve $\dfrac{10}{x + 2} = 2$.`,["$$10 = 2x + 4$$$$x = 3$$"],"Racional",3,"","Multiplica por $x + 2$.");
B(2,R`¿Cuál es la solución positiva de $\dfrac{8}{x} = x + 2$?`,["$$8 = x^2 + 2x$$"+L.ec2(1,2,-8)],"Racional",2,"","Multiplica todo por $x$.");
B(2,R`$\dfrac{x^2}{x - 5} = \dfrac{25}{x - 5}$ tiene como solución…`,["$x = \\pm 5$, pero 5 anula el denominador. Solo vale −5."],"Comprobar",["solo −5","5 y −5","solo 5"],"","¿Alguna anula el denominador?");
B(2,R`Un número más 6 veces su inverso suma 5. ¿Cuál es el mayor de los dos números posibles?`,[R`$$x + \dfrac{6}{x} = 5$$$$x^2 + 6 = 5x$$`+L.ec2(1,-5,6)],"Problema",3,"",R`$x + \dfrac{6}{x} = 5$`);
B(3,R`Resuelve $\sqrt{4x + 1} = 3$.`,["$$4x + 1 = 9$$$$x = 2$$"],"Una raíz",2,"","Eleva al cuadrado.");
B(3,R`¿Cuál es la solución de $\sqrt{x + 6} = x$?`,["$$x + 6 = x^2$$"+L.ec2(1,-1,-6)+R`Con −2: $\sqrt{4} = 2$ ✗. Solo vale 3.`],"Comprobar",3,"","Comprueba las dos.");
B(3,R`$\sqrt{x - 4} = -3$ tiene…`,["Una raíz cuadrada no puede ser negativa."],"Sin solución",["ninguna solución","la solución 13","la solución −5"],"","¿Puede ser negativa una raíz?");
B(3,R`$(\sqrt{x} + 3)^2$ es…`,[R`$$x + 6\sqrt{x} + 9$$`],"Elevar al cuadrado",[R`$x + 6\sqrt{x} + 9$`,"$x + 9$",R`$x + 3\sqrt{x} + 9$`],"","Cuadrado de una suma.");
B(3,R`Resuelve $\sqrt{x + 15} = 3 + \sqrt{x}$.`,[R`$$x + 15 = 9 + 6\sqrt{x} + x$$$$6 = 6\sqrt{x}$$$$x = 1$$`],"Dos raíces",1,"","Eleva al cuadrado: al simplificar queda una sola raíz.");
B(4,R`Resuelve $2^{x-3} = 16$.`,["$$2^{x-3} = 2^4$$$$x = 7$$"],"Misma base",7,"","$16 = 2^4$");
B(4,R`Resuelve $25^x = 5$. Da el resultado con decimales.`,[R`$$5^{2x} = 5^1$$$$x = \dfrac{1}{2} = 0,5$$`],"Misma base",0.5,"","$25 = 5^2$");
B(4,R`¿Cuál es la mayor solución de $4^x - 12 \cdot 2^x + 32 = 0$?`,["$2^x = t$."+L.ec2(1,-12,32,"t"),"$$2^x = 8 \\qquad x = 3$$$$2^x = 4 \\qquad x = 2$$"],"Cambio de variable",3,"","$4^x = (2^x)^2$");
B(4,R`Resuelve $\log_2 (3x - 1) = 3$.`,[R`$$3x - 1 = 2^3$$$$3x = 9$$$$x = 3$$`],"Logarítmica",3,"","Usa la definición.");
B(4,R`Resuelve $\log x + \log 4 = 2$.`,[R`$$\log 4x = \log 100$$$$4x = 100$$$$x = 25$$`],"Logarítmica",25,"",R`$2 = \log 100$`);
})();
