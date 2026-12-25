/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,R`$[-1, 4) \cap (2, 7]$ es…`,["Lo común: del 2, que no entra, al 4, que tampoco."],"Intersección",["$(2, 4)$","$[-1, 7]$","$[2, 4]$"],"","En los dos.");
B(1,"El entorno $E(-1, 4)$ es el intervalo…",["$(-1 - 4, -1 + 4) = (-5, 3)$"],"Entornos",["$(-5, 3)$","$(-1, 4)$","$(-5, 5)$"],"","Centro menos radio, centro más radio.");
B(1,"¿Cuál es la mayor solución de $|x - 5| = 8$?",["$x = 13$ o $x = -3$."],"Valor absoluto",13,"","Dos casos.");
B(1,R`$\sqrt{x^2 - 16}$ existe para…`,[R`$x^2 - 16 \ge 0$: fuera de las raíces, $-4$ y $4$.`],"Cuándo existe la raíz",[R`$(-\infty, -4] \cup [4, +\infty)$`,"$[-4, 4]$",R`$[4, +\infty)$`],"","Lo de dentro no puede ser negativo.");
B(1,"¿Qué distancia hay entre −7 y 5?",["$$|{-7} - 5| = 12$$"],"Distancia",12,"","Resta y quita el signo.");
B(1,"Una medida real de 250 g se da como 245 g. ¿Cuál es el error relativo, en %?",[R`$$\dfrac{5}{250} = 0,02 = 2 \%$$`],"Error relativo",2,"%","Error absoluto entre valor real.");
B(1,R`La solución de $|x - 2| \ge 6$ es…`,[R`$x - 2 \le -6$ o $x - 2 \ge 6$.`],"Valor absoluto",[R`$(-\infty, -4] \cup [8, +\infty)$`,"$[-4, 8]$",R`$[8, +\infty)$`],"","Lejos del 2, a 6 o más.");
B(2,R`Calcula $27^{\frac{4}{3}}$.`,["$$3^4 = 81$$"],"Exponente fraccionario",81,"","Primero la raíz cúbica.");
B(2,R`$\sqrt{50} - \sqrt{18} = k\sqrt{2}$. ¿Cuánto vale $k$?`,[R`$$5\sqrt{2} - 3\sqrt{2} = 2\sqrt{2}$$`],"Sumar",2,"","Saca factores.");
B(2,R`$\sqrt{x} \cdot \sqrt[4]{x}$ es…`,[R`$$\sqrt[4]{x^2} \cdot \sqrt[4]{x} = \sqrt[4]{x^3}$$`],"Índice común",[R`$\sqrt[4]{x^3}$`,R`$\sqrt[8]{x}$`,R`$\sqrt[6]{x}$`],"","Índice común 4.");
B(2,R`$\dfrac{9}{\sqrt{3}}$ racionalizada es…`,[R`$$\dfrac{9\sqrt{3}}{3} = 3\sqrt{3}$$`],"Racionalizar",[R`$3\sqrt{3}$`,R`$9\sqrt{3}$`,"$3$"],"","Arriba y abajo por la raíz.");
B(2,R`$\dfrac{3}{\sqrt{7} - 2}$ racionalizada es…`,[R`$$\dfrac{3(\sqrt{7} + 2)}{7 - 4} = \sqrt{7} + 2$$`],"Conjugado",[R`$\sqrt{7} + 2$`,R`$\sqrt{7} - 2$`,R`$3\sqrt{7} + 6$`],"","El denominador queda 3.");
B(2,R`Calcula $(\sqrt{6} + \sqrt{2})(\sqrt{6} - \sqrt{2})$.`,["$$6 - 2 = 4$$"],"Identidad notable",4,"","Suma por diferencia.");
B(3,R`Calcula $\log_2 \sqrt{32}$. Da el resultado con decimales.`,[R`$$\sqrt{2^5} = 2^{\frac{5}{2}}$$Es $\dfrac{5}{2} = 2,5$.`],"Definición",2.5,"","$32 = 2^5$");
B(3,R`Calcula $\ln e^3 - \ln 1$.`,["$$3 - 0 = 3$$"],"Neperiano",3,"",R`$\ln 1 = 0$`);
B(3,R`Si $\log_x 81 = 2$, ¿cuánto vale $x$?`,["$$x^2 = 81$$$$x = 9$$"],"Hallar la base",9,"","La base es positiva.");
B(3,R`Si $\log a = 0,6$, ¿cuánto vale $\log (100a)$?`,["$$2 + 0,6 = 2,6$$"],"Propiedades",2.6,"",R`$\log 100 = 2$`);
B(3,R`$3\log x - \log y$ es…`,["El 3 pasa al exponente y la resta, a cociente."],"Un solo logaritmo",[R`$\log \dfrac{x^3}{y}$`,R`$\log \dfrac{3x}{y}$`,R`$\log (x^3 - y)$`],"","La resta es un cociente.");
B(3,R`Si $\log A = 1 + 2\log 3$, ¿cuánto vale $A$?`,[R`$$\log A = \log (10 \cdot 9)$$$$A = 90$$`],"Quitar logaritmos",90,"",R`$1 = \log 10$`);
B(3,R`¿Cuál es falsa?`,["El logaritmo de una suma no se puede separar."],"Propiedades",[R`$\log (a + b) = \log a + \log b$`,R`$\log a^2 = 2\log a$, con $a > 0$`,R`$\log (ab) = \log a + \log b$`],"","¿Qué pasa con las sumas?");
})();
