/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,R`El dominio de $f(x) = \dfrac{1}{\sqrt{x - 6}}$ es…`,["$x - 6 > 0$: el 6 anula el denominador."],"Dominio",[R`$(6, +\infty)$`,R`$[6, +\infty)$`,R`$\mathbb{R} - \{6\}$`],"","Raíz y además abajo.");
B(1,R`Con $f(x) = x + 5$ y $g(x) = x^2$, ¿cuánto vale $(g \circ f)(-2)$?`,["$$f(-2) = 3$$$$g(3) = 9$$"],"Composición",9,"","Primero $f$.");
B(1,R`La inversa de $f(x) = 2x - 8$ es…`,[R`$$x = 2y - 8$$$$y = \dfrac{x + 8}{2}$$`],"Inversa",[R`$\dfrac{x + 8}{2}$`,R`$\dfrac{1}{2x - 8}$`,"$8 - 2x$"],"","Cambia $x$ por $y$ y despeja.");
B(1,R`¿En qué valor de $x$ corta al eje X la función $f(x) = \dfrac{3x - 12}{x + 7}$?`,["$$3x - 12 = 0$$$$x = 4$$"],"Cortes",4,"","El numerador tiene que ser 0.");
B(1,R`Si $f(3) = 10$, ¿cuánto vale $f^{-1}(10)$?`,["La inversa deshace: 3."],"Inversa",3,"","Vuelve atrás.");
B(2,R`$y = (x - 4)^2$ es la parábola $y = x^2$ movida…`,["El vértice está en $(4, 0)$."],"Mover",["4 a la derecha","4 a la izquierda","4 hacia abajo"],"","¿Dónde está el vértice?");
B(2,R`¿Cuál es la $y$ del vértice de $f(x) = x^2 - 6x + 11$?`,["$$x_v = 3$$$$f(3) = 9 - 18 + 11 = 2$$"],"Vértice",2,"","Primero la $x$ del vértice.");
B(2,R`La asíntota horizontal de $f(x) = 3^x + 4$ es…`,["$3^x$ se acerca a 0."],"Exponencial",["$y = 4$","$y = 0$","$x = 4$"],"","Es $3^x$ subida 4.");
B(2,"¿De qué función es esta gráfica?",["Empieza en $(2, 0)$ y pasa por $(3, 1)$ y $(6, 2)$."],"Reconocer",[R`$y = \sqrt{x - 2}$`,R`$y = \sqrt{x} - 2$`,R`$y = \sqrt{x + 2}$`],"","¿Dónde empieza?",{x:[-1,8,1],y:[-2,4,1],e:[["f",x=>Math.sqrt(x-2),2,8],["p",2,0,""]]});
B(2,R`Las asíntotas de $f(x) = \dfrac{2}{x + 3} - 5$ son…`,["$x = -3$ e $y = -5$."],"Hipérbola",["$x = -3$ e $y = -5$","$x = 3$ e $y = -5$","$x = -5$ e $y = -3$"],"","3 a la izquierda y 5 abajo.");
B(3,R`Si $f(x) = \left\{\begin{array}{ll}x^2 & \text{si } x \le 2\\10 - x & \text{si } x > 2\end{array}\right.$, ¿cuánto vale $f(2) + f(4)$?`,["$$f(2) = 4 \\qquad f(4) = 6$$$$4 + 6 = 10$$"],"A trozos",10,"","Mira en qué trozo está cada uno.");
B(3,R`$|x - 7|$, si $x < 7$, es…`,["$x - 7$ es negativo: le cambio el signo."],"Valor absoluto",["$7 - x$","$x - 7$","$x + 7$"],"","Prueba con $x = 0$.");
B(3,R`¿Qué gráfica es la de $|x| - 1$?`,["La uve de $|x|$, 1 hacia abajo."],"Valor absoluto",[{x:[-3,3,1],y:[-2,3,1],chica:1,e:[["f",x=>Math.abs(x)-1,-3,3]]},{x:[-3,3,1],y:[-2,3,1],chica:1,e:[["f",x=>Math.abs(x-1),-2,3]]},{x:[-3,3,1],y:[-2,3,1],chica:1,e:[["f",x=>1-Math.abs(x),-3,3]]}],"","¿Cuánto vale en 0?");
B(3,"Un envío cuesta 5 € hasta 2 kg y 1,50 € más por cada kilo que pase de 2. ¿Cuántos euros cuesta uno de 6 kg?",[R`$$5 + 1,5 \cdot 4 = 11$$Cuesta <b>11 €</b>.`],"Tarifa",11,"€","Pasa de 2 en 4 kg.");
B(3,R`La función $\left\{\begin{array}{ll}x + 1 & \text{si } x < 3\\7 - x & \text{si } x \ge 3\end{array}\right.$, en $x = 3$…`,["$3 + 1 = 4$ y $7 - 3 = 4$: se juntan."],"Saltos",["no tiene salto","tiene un salto de 1","no existe"],"","Calcula los dos trozos en 3.");
B(4,"A las 10 h hay 15 °C y a las 14 h, 23 °C. Con interpolación lineal, ¿cuántos grados había a las 11 h?",[R`$$\dfrac{23 - 15}{4} = 2$$$$15 + 2 = 17$$Había <b>17 °C</b>.`],"Interpolar",17,"°C","¿Cuánto sube cada hora?");
B(4,"Calcular un valor muy lejos de los datos es…",["Y es poco fiable."],"Extrapolar",["extrapolar, y es poco fiable","interpolar, y es fiable","extrapolar, y es muy fiable"],"","Fuera de los datos.");
B(4,"Los costes son $C(x) = 200 + 3x$ y los ingresos, $I(x) = 7x$. ¿Con cuántas unidades se cubren gastos?",["$$7x = 200 + 3x$$$$x = 50$$Con <b>50 unidades</b>."],"Equilibrio",50,"","Ingresos igual a costes.");
B(4,R`El beneficio es $B(x) = -x^2 + 40x - 300$. ¿Qué $x$ lo hace máximo?`,[R`$$x_v = \dfrac{-40}{-2} = 20$$`],"Beneficio máximo",20,"","El vértice.");
B(4,R`La oferta es $O(p) = 5p$ y la demanda, $D(p) = 120 - 3p$. ¿Cuál es el precio de equilibrio, en euros?`,["$$5p = 120 - 3p$$$$p = 15$$Es de <b>15 €</b>."],"Oferta y demanda",15,"€","Iguálalas.");
})();
