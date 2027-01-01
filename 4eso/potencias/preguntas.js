/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,R`$5^6 : 5^{-2} \cdot 5^{-3}$ es…`,[R`$$5^{6-(-2)-3} = 5^5$$`],"Una sola potencia",["$5^5$","$5^1$","$5^{-1}$"],"","Restar −2 es sumar 2.");
B(1,R`Calcula $\left(\dfrac{1}{3}\right)^{-4}$.`,["$$3^4 = 81$$"],"Exponente negativo",81,"","Da la vuelta a la fracción.");
B(1,R`$8^3 \cdot 4^{-2}$ como potencia de 2 es…`,[R`$$(2^3)^3 \cdot (2^2)^{-2} = 2^9 \cdot 2^{-4} = 2^5$$`],"Cambiar la base",["$2^5$","$2^{13}$","$2^{1}$"],"","$8 = 2^3$ y $4 = 2^2$.");
B(1,R`$\dfrac{(x^3)^2 \cdot x^{-1}}{x^4}$ es…`,["$$x^{6-1-4} = x$$"],"Con letras",["$x$","$x^{0}$","$x^{9}$"],"","Potencia de potencia: se multiplican.");
B(1,R`Calcula $\dfrac{15^4}{3^4 \cdot 5^3}$.`,[R`$$\dfrac{3^4 \cdot 5^4}{3^4 \cdot 5^3} = 5$$`],"Simplificar",5,"",R`$15 = 3 \cdot 5$`);
B(2,R`Calcula $32^{\frac{2}{5}}$.`,[R`$$(2^5)^{\frac{2}{5}} = 2^2 = 4$$`],"Exponente fraccionario",4,"","$32 = 2^5$");
B(2,R`$\sqrt{200}$ simplificada es…`,[R`$$\sqrt{2^3 \cdot 5^2} = 2 \cdot 5\sqrt{2} = 10\sqrt{2}$$`],"Sacar factores",[R`$10\sqrt{2}$`,R`$2\sqrt{10}$`,R`$100\sqrt{2}$`],"","Factoriza 200.");
B(2,R`$\sqrt{27} + 2\sqrt{12} = k\sqrt{3}$. ¿Cuánto vale $k$?`,[R`$$3\sqrt{3} + 2 \cdot 2\sqrt{3} = 7\sqrt{3}$$$k$ vale 7.`],"Sumar radicales",7,"","Saca factores de cada raíz.");
B(2,R`Calcula $(\sqrt{11} + 3)(\sqrt{11} - 3)$.`,[R`$$(\sqrt{11})^2 - 3^2 = 11 - 9 = 2$$`],"Suma por diferencia",2,"","Es una identidad notable.");
B(3,R`$\sqrt[3]{x^2} \cdot \sqrt{x}$ es…`,[R`$$\sqrt[6]{x^4} \cdot \sqrt[6]{x^3} = \sqrt[6]{x^7} = x\sqrt[6]{x}$$`],"Índice común",[R`$x\sqrt[6]{x}$`,R`$\sqrt[5]{x^3}$`,R`$\sqrt[6]{x^3}$`],"","El índice común es 6.");
B(4,R`$\dfrac{12}{\sqrt{6}}$ racionalizada es…`,[R`$$\dfrac{12\sqrt{6}}{6} = 2\sqrt{6}$$`],"Una raíz",[R`$2\sqrt{6}$`,R`$\sqrt{2}$`,R`$12\sqrt{6}$`],"",R`Multiplica arriba y abajo por $\sqrt{6}$.`);
B(4,R`Para racionalizar $\dfrac{1}{\sqrt[3]{5}}$ multiplico arriba y abajo por…`,[R`$$\sqrt[3]{5} \cdot \sqrt[3]{5^2} = \sqrt[3]{5^3} = 5$$`],"Otro índice",[R`$\sqrt[3]{25}$`,R`$\sqrt[3]{5}$`,R`$\sqrt{5}$`],"","Hay que llegar a $5^3$.");
B(4,R`El conjugado de $\sqrt{6} + \sqrt{2}$ es…`,["Se cambia el signo del medio."],"Conjugado",[R`$\sqrt{6} - \sqrt{2}$`,R`$-\sqrt{6} - \sqrt{2}$`,R`$\sqrt{2} + \sqrt{6}$`],"","Solo cambia un signo.");
B(4,R`$\dfrac{8}{\sqrt{6} + \sqrt{2}}$ racionalizada es…`,[R`$$\dfrac{8(\sqrt{6} - \sqrt{2})}{6 - 2} = 2\sqrt{6} - 2\sqrt{2}$$`],"Con el conjugado",[R`$2\sqrt{6} - 2\sqrt{2}$`,R`$2\sqrt{6} + 2\sqrt{2}$`,R`$8\sqrt{6} - 8\sqrt{2}$`],"","El denominador queda 6 − 2.");
B(5,R`Calcula $\log_2 128$.`,["$2^7 = 128$: es 7."],"Definición",7,"","¿A qué hay que elevar 2?");
B(5,R`Calcula $\log_3 \dfrac{1}{27}$.`,[R`$3^{-3} = \dfrac{1}{27}$: es $-3$.`],"Definición",-3,"","El exponente es negativo.");
B(5,R`Si $\log_x 64 = 3$, ¿cuánto vale $x$?`,["$$x^3 = 64$$$$x = 4$$"],"Hallar la base",4,"","$x^3 = 64$");
B(5,R`Calcula $\log_6 4 + \log_6 9$.`,[R`$$\log_6 (4 \cdot 9) = \log_6 36 = 2$$`],"Propiedades",2,"","La suma es el logaritmo del producto.");
B(5,R`Si $\log a = 0,4$, ¿cuánto vale $\log a^3$?`,[R`$$\log a^3 = 3 \cdot \log a = 3 \cdot 0,4 = 1,2$$`],"Propiedades",1.2,"","El exponente pasa delante.");
B(5,R`$\log_7 20$ con la calculadora se calcula…`,[R`Cambio de base:$$\log_7 20 = \dfrac{\log 20}{\log 7}$$`],"Cambio de base",[R`$\dfrac{\log 20}{\log 7}$`,R`$\dfrac{\log 7}{\log 20}$`,R`$\log 20 - \log 7$`],"","La base va abajo.");
})();
