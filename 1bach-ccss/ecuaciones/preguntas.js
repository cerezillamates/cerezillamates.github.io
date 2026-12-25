/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw, S = ALG.sis;
function S3(a, b, c){ return R`$\left\{\begin{aligned}` + [a,b,c].map(function(s){ return s.replace("=", "&="); }).join(R`\\`) + R`\end{aligned}\right.$`; }
B(1,"¿Cuál es la mayor solución de $x^4 - 17x^2 + 16 = 0$?",L.bic(1,-17,16),"Bicuadrada",4,"","$x^2 = t$");
B(1,"¿Cuántas soluciones reales tiene $x^3 + 4x = 0$?",["$$x(x^2 + 4) = 0$$$x^2 + 4$ no se anula: solo $x = 0$. Hay <b>1</b>."],"Factorizar",1,"","Saca factor común.");
B(1,R`Resuelve $\dfrac{x + 3}{x - 2} = 6$.`,["$$x + 3 = 6x - 12$$$$x = 3$$"],"Racional",3,"","Multiplica por $x - 2$.");
B(1,R`La solución de $\sqrt{x + 1} = x - 5$ es…`,["$$x + 1 = x^2 - 10x + 25$$"+L.ec2(1,-11,24),R`Con 3: $\sqrt{4} = 2$, pero $3 - 5 = -2$ ✗.`],"Radicales",["solo 8","8 y 3","solo 3"],"","Comprueba las dos.");
B(1,"Las soluciones de $x^3 - 2x^2 - 5x + 6 = 0$ son…",[ALG.ruffini([1,-2,-5,6],1),"$$(x - 1)(x^2 - x - 6) = 0$$Las otras son 3 y −2."],"Ruffini",["1, 3 y −2","1, −3 y 2","−1, 3 y 2"],"","Prueba con 1.");
B(2,"Resuelve $3^{2x+1} = 243$.",["$$2x + 1 = 5$$$$x = 2$$"],"Exponencial",2,"","$243 = 3^5$");
B(2,R`¿Cuál es la mayor solución de $4^x - 9 \cdot 2^x + 8 = 0$?`,["$2^x = t$."+L.ec2(1,-9,8,"t"),"$$2^x = 8 \\qquad x = 3$$"],"Cambio de variable",3,"","$4^x = t^2$");
B(2,R`La solución de $e^x = 7$ es…`,[R`Tomo $\ln$ en los dos lados.`],"Tomar logaritmos",[R`$\ln 7$`,R`$\dfrac{7}{e}$`,R`$\log 7$`],"","Es en base $e$.");
B(2,R`Resuelve $\log (x - 1) + \log 5 = 1$.`,["$$5(x - 1) = 10$$$$x = 3$$"],"Logarítmica",3,"",R`$1 = \log 10$`);
B(2,R`$2^{x+3}$ es igual a…`,["$$2^x \\cdot 2^3 = 8 \\cdot 2^x$$"],"Propiedades",[R`$8 \cdot 2^x$`,"$2^x + 8$",R`$6 \cdot 2^x$`],"","Producto de potencias.");
B(3,R`¿Cuánto vale $x$ en ${S("3x + y = 11","x - y = 1")}?`,["Sumo.$$4x = 12$$$$x = 3$$"],"Dos incógnitas",3,"","Reducción.");
B(3,R`¿Cuánto vale $x$ en ${S3("x + y + z = 9","y - z = 1","2z = 4")}?`,["$$z = 2$$$$y = 3$$$$x = 9 - 3 - 2 = 4$$"],"Escalonado",4,"","De abajo arriba.");
B(3,"Al hacer Gauss, la última fila queda $0 = 3$. El sistema es…",["No puede ser."],"Clasificar",["incompatible","compatible determinado","compatible indeterminado"],"","¿Es posible?");
B(3,"Al hacer Gauss, la última fila queda $0 = 0$ y quedan 2 ecuaciones con 3 incógnitas. El sistema tiene…",["Es compatible indeterminado."],"Clasificar",["infinitas soluciones","una solución","ninguna solución"],"","Sobra una incógnita.");
B(3,R`Para quitar la $x$ de la segunda ecuación de ${S3("x + 2y - z = 1","3x - y + z = 4","x + y + z = 2")} hago…`,["$3x - 3x = 0$"],"Gauss",["$F_2 - 3F_1$","$F_2 + 3F_1$","$3F_2 - F_1$"],"","Que se vaya el 3.");
B(4,"«A es el triple de B menos 4» se escribe…",["$x = 3y - 4$"],"Plantear",["$x = 3y - 4$","$3x = y - 4$","$x = 3(y - 4)$"],"","El triple es solo de B.");
B(4,"En una granja hay gallinas y conejos: 30 cabezas y 86 patas. ¿Cuántos conejos hay?",[S("x + y = 30","2x + 4y = 86"),"$$2y = 86 - 60 = 26$$$$y = 13$$Hay <b>13 conejos</b>."],"Problema",13,"","2 patas y 4 patas.");
B(4,"Tres números suman 40. El segundo es el doble del primero y el tercero, 5 más que el segundo. ¿Cuál es el primero?",["$$x + 2x + 2x + 5 = 40$$$$x = 7$$"],"Problema",7,"","Pon todo con el primero.");
B(4,"Se pagan 41 € por 3 entradas de adulto y 2 de niño, y 26 € por 2 de adulto y 1 de niño. ¿Cuánto cuesta la de adulto?",[S("3x + 2y = 41","2x + y = 26"),"El doble de la segunda menos la primera:$$x = 52 - 41 = 11$$Cuesta <b>11 €</b>."],"Problema",11,"€","Reducción.");
B(4,"Dos inversiones suman 10 000 €. Una da el 3 % y otra, el 5 %, y en total se ganan 420 €. ¿Cuántos euros hay al 5 %?",["$$0,03(10\\,000 - y) + 0,05y = 420$$$$300 + 0,02y = 420$$$$y = 6000$$Hay <b>6000 €</b>."],"Problema",6000,"€","Plantea las dos ecuaciones.");
})();
