/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,R`¿Cuánto vale $(3, -2) \cdot (4, 5)$?`,[R`$$12 - 10 = 2$$`],"Producto escalar",2,"","Es un número.");
B(1,R`Si $\vec{u} \cdot \vec{v} < 0$, el ángulo que forman es…`,["El coseno es negativo."],"Ángulo",["obtuso","agudo","recto"],"","Mira el signo del coseno.");
B(1,R`¿Qué valor de $k$ hace perpendiculares $(k, 2)$ y $(3, -6)$?`,[R`$$3k - 12 = 0$$$$k = 4$$`],"Perpendiculares",4,"","Producto escalar igual a 0.");
B(1,R`Un vector unitario con la dirección de $(6, 8)$ es…`,["El módulo es 10."],"Unitario",[R`$(0,6; 0,8)$`,"$(1, 1)$",R`$(6, 8)$`],"","Divide entre el módulo.");
B(1,R`$|\vec{u}| = 4$, $|\vec{v}| = 5$ y forman 60°. ¿Cuánto vale $\vec{u} \cdot \vec{v}$?`,[R`$$4 \cdot 5 \cdot 0,5 = 10$$`],"Producto escalar",10,"","Módulos por el coseno.");
B(2,R`Un vector director de $3x + 2y - 5 = 0$ es…`,["$(-B, A)$"],"Ecuaciones",["$(-2, 3)$","$(3, 2)$","$(2, 3)$"],"","(3, 2) es el normal.");
B(2,R`¿Cuál es la pendiente de la recta que pasa por $(1, 2)$ y $(3, 8)$?`,[R`$$\dfrac{8 - 2}{3 - 1} = 3$$`],"Ecuaciones",3,"","Lo que sube entre lo que avanza.");
B(2,R`La perpendicular a $y = 2x + 1$ por el origen es…`,[R`Pendiente $-\dfrac{1}{2}$ y pasa por $(0, 0)$.`],"Perpendiculares",[R`$y = -\dfrac{1}{2}x$`,"$y = -2x$",R`$y = \dfrac{1}{2}x$`],"","Invierte y cambia el signo.");
B(2,R`Las rectas $x - 2y + 1 = 0$ y $2x - 4y + 2 = 0$ son…`,["La segunda es la primera por 2."],"Posición relativa",["coincidentes","paralelas","secantes"],"","Compara los tres cocientes.");
B(2,R`¿Cuántos grados forman $y = x$ e $y = 0$?`,["Pendiente 1: 45°."],"Ángulo",45,"°","Dibújalas.");
B(3,R`¿Qué distancia hay de $(0, 0)$ a $3x + 4y - 20 = 0$?`,[R`$$\dfrac{|-20|}{5} = 4$$`],"Punto y recta",4,"","Solo queda el término sin letra.");
B(3,R`¿Qué distancia hay entre $y = 3$ e $y = -2$?`,["Son horizontales: $3 - (-2) = 5$."],"Entre paralelas",5,"","Dibújalas.");
B(3,R`El simétrico de $(2, 5)$ respecto del eje X es…`,["Cambia el signo de la $y$."],"Simétrico",["$(2, -5)$","$(-2, 5)$","$(5, 2)$"],"","El eje X es el espejo.");
B(3,R`Con $A(0, 0)$, $B(6, 0)$ y $C(2, 5)$, ¿cuál es el área del triángulo?`,[R`$$\dfrac{6 \cdot 5}{2} = 15$$`],"Área",15,"","La base está en el eje X.");
B(3,"Los puntos de la bisectriz de dos rectas…",["Es su definición."],"Bisectriz",["están a la misma distancia de las dos","están a la misma distancia de dos puntos","son paralelos a las dos"],"","La otra es la mediatriz.");
B(4,R`¿Cuánto mide el radio de $(x - 1)^2 + (y + 2)^2 = 49$?`,[R`$$r = \sqrt{49} = 7$$`],"Circunferencia",7,"","En la ecuación está al cuadrado.");
B(4,R`El centro de $x^2 + y^2 + 8x - 6y = 0$ es…`,["La mitad, con el signo cambiado."],"Circunferencia",["$(-4, 3)$","$(4, -3)$","$(8, -6)$"],"","Entre 2 y cambio el signo.");
B(4,"El centro está a 3 unidades de una recta y el radio mide 5. La recta es…",["$3 < 5$"],"Recta y circunferencia",["secante","tangente","exterior"],"","Compara la distancia con el radio.");
B(4,R`En la elipse $\dfrac{x^2}{100} + \dfrac{y^2}{64} = 1$, ¿cuánto vale $c$?`,[R`$$\sqrt{100 - 64} = 6$$`],"Elipse",6,"",R`$a^2 = b^2 + c^2$`);
B(4,R`La curva $\dfrac{x^2}{4} - \dfrac{y^2}{9} = 1$ es…`,["Lleva un menos entre los dos cuadrados."],"Cónicas",["una hipérbola","una elipse","una parábola"],"","Mira el signo.");
})();
