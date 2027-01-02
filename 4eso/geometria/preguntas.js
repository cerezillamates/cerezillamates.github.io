/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,R`Con $A(3, -1)$ y $B(1, 4)$, el vector $\overrightarrow{AB}$ es…`,["Extremo menos origen: $(1 - 3, 4 - (-1)) = (-2, 5)$."],"Vector",["$(-2, 5)$","$(2, -5)$","$(4, 3)$"],"","B menos A.");
B(1,R`Con $\vec{u} = (1, -3)$ y $\vec{v} = (2, 4)$, $2\vec{u} - \vec{v}$ es…`,["$$(2, -6) - (2, 4) = (0, -10)$$"],"Operaciones",["$(0, -10)$","$(0, -2)$","$(4, -2)$"],"",R`Primero $2\vec{u}$.`);
B(1,R`¿Cuál es perpendicular a $(5, 2)$?`,[R`$5 \cdot (-2) + 2 \cdot 5 = 0$`],"Perpendiculares",["$(-2, 5)$","$(10, 4)$","$(-5, -2)$"],"","Cambia el orden y un signo.");
B(1,R`El punto medio de $(-4, 1)$ y $(2, 7)$ es…`,[R`$$\left(\dfrac{-4 + 2}{2}, \dfrac{1 + 7}{2}\right) = (-1, 4)$$`],"Punto medio",["$(-1, 4)$","$(3, 3)$","$(-2, 8)$"],"","La media de las coordenadas.");
B(2,R`Un vector director de $(x, y) = (2, -1) + t \cdot (3, 7)$ es…`,["El que multiplica a $t$: $(3, 7)$."],"Vectorial",["$(3, 7)$","$(2, -1)$","$(5, 6)$"],"","El otro es un punto.");
B(2,R`La pendiente de $3x + 6y - 1 = 0$ es…`,[R`$$y = -\dfrac{1}{2}x + \dfrac{1}{6}$$`],"Pendiente",[R`$-\dfrac{1}{2}$`,R`$\dfrac{1}{2}$`,"$3$"],"","Despeja la $y$.");
B(2,R`$\dfrac{x - 1}{2} = \dfrac{y + 3}{5}$ pasa por el punto…`,["$(1, -3)$: los números, con el signo cambiado."],"Continua",["$(1, -3)$","$(-1, 3)$","$(2, 5)$"],"","¿Qué valores hacen 0 los numeradores?");
B(2,"¿En qué valor de $x$ corta al eje X la recta $5x - 2y - 20 = 0$?",["Con $y = 0$:$$5x = 20$$$$x = 4$$"],"Cortes",4,"","En el eje X, $y = 0$.");
B(3,"Las rectas $y = 4x - 1$ y $8x - 2y + 6 = 0$ son…",["La segunda es $y = 4x + 3$: misma pendiente y distinta ordenada."],"Posición relativa",["paralelas","secantes","coincidentes"],"","Despeja la $y$ en la segunda.");
B(3,"Las rectas $x + 2y = 8$ y $x - y = 2$ se cortan en…",["Resto las dos.$$3y = 6$$$$y = 2$$Y entonces $x = 4$."],"Punto de corte",["$(4, 2)$","$(2, 4)$","$(6, 1)$"],"","Resuelve el sistema.");
B(3,R`¿Cuál es la pendiente de una recta perpendicular a $y = -\dfrac{1}{4}x + 2$?`,[R`Invertida y con el signo cambiado: 4.`],"Perpendicular",4,"",R`$m' = -\dfrac{1}{m}$`);
B(3,"La perpendicular a $y = 2x + 1$ que pasa por $(0, 4)$ es…",[R`$$y = -\dfrac{1}{2}x + 4$$`],"Perpendicular",[R`$y = -\dfrac{1}{2}x + 4$`,"$y = 2x + 4$","$y = -2x + 4$"],"","El punto da la ordenada en el origen.");
B(4,"Dos cuadros semejantes tienen 2 m² y 18 m² de área. ¿Cuántas veces es más ancho el grande?",[R`$$k^2 = \dfrac{18}{2} = 9$$$$k = 3$$`],"Semejanza",3,"","Las áreas van con $k^2$.");
B(4,"Una botella de 30 cm tiene 1,5 L. ¿Cuántos litros tiene otra semejante de 20 cm? Redondea a las centésimas.",[R`$$k = \dfrac{20}{30} = \dfrac{2}{3}$$$$1,5 \cdot \left(\dfrac{2}{3}\right)^3 = 1,5 \cdot \dfrac{8}{27} \approx 0,44$$Tiene <b>0,44 litros</b>.`],"Volúmenes semejantes",0.44,"L","Los volúmenes van con $k^3$.");
B(4,R`Un cono tiene 6 cm de radio y 10 cm de generatriz. Su volumen es…`,[R`$$h = \sqrt{10^2 - 6^2} = 8$$$$V = \dfrac{\pi \cdot 6^2 \cdot 8}{3} = 96\pi$$`],"Cono",[R`$96\pi$ cm³`,R`$120\pi$ cm³`,R`$288\pi$ cm³`],"","Primero, la altura.");
B(4,"Un cono de 10 cm de alto se corta a la mitad de la altura, en paralelo a la base. ¿Qué parte del volumen tiene la punta?",[R`$$k = \dfrac{1}{2} \qquad k^3 = \dfrac{1}{8}$$`],"Tronco",[R`$\dfrac{1}{8}$`,R`$\dfrac{1}{2}$`,R`$\dfrac{1}{4}$`],"","La punta es semejante al cono entero.");
B(5,R`Al girar $90°$ el punto $(5, -2)$ con centro en el origen sale…`,[R`$(x, y)$ pasa a $(-y, x)$: $(2, 5)$.`],"Giro",["$(2, 5)$","$(-2, -5)$","$(-5, 2)$"],"","El producto escalar de los dos tiene que ser 0.");
B(5,R`La recta $y = 4x + 1$ se traslada con el vector $(0, 3)$. ¿Cuál sale?`,["Es paralela y sube 3.$$y = 4x + 4$$"],"Traslación",["$y = 4x + 4$","$y = 7x + 1$","$y = 4x - 2$"],"","¿Cambia la pendiente?");
B(5,R`El simétrico de $(3, -8)$ respecto de la recta $y = x$ es…`,["Se cambian las coordenadas de sitio: $(-8, 3)$."],"Simetría",["$(-8, 3)$","$(-3, 8)$","$(8, -3)$"],"","Como una función y su inversa.");
B(5,R`El simétrico de $A(2, 5)$ respecto de $P(4, 1)$ es…`,[R`$$2P - A = (8 - 2, 2 - 5) = (6, -3)$$`],"Simetría central",["$(6, -3)$","$(3, 3)$","$(2, -4)$"],"","$P$ es el punto medio.");
})();
