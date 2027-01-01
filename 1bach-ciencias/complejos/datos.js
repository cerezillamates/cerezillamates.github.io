/* 1.º Bach. Ciencias · Números complejos */
(function(){
var R = String.raw, I = K.it, F = K.fl, C = K.co, A = K.ra, O = K.ob;
K.tema("1.º Bach. Ciencias", "1bach-ciencias.html", "Números complejos", "Forma binómica, forma polar, potencias y raíces.", [
{t:"Forma binómica", d:"Operar con $a + bi$ y resolver ecuaciones sin solución real.",
 tp:[
 ["Operaciones", F(["Sumo por partes", "Multiplico con paréntesis", "$i^2 = -1$"]) + C(["Las partes", R`$$z = a + bi$$$a$: parte real, en el eje X.<br>$b$: parte imaginaria, en el eje Y.<br>Conjugado: $\bar{z} = a - bi$`], ["Dividir", R`Multiplico arriba y abajo por el <b>conjugado del de abajo</b>.$$(c + di)(c - di) = c^2 + d^2$$`]) + O("Dos complejos son iguales si tienen la misma parte real y la misma parte imaginaria."),
  {x:[-1,5,1],y:[-1,4,1],letra:34,e:[["a",[0,0],[4,3]],["g",4,3],["p",4,3,"4 + 3i",{d:"n"}]]},
  [["Multiplicar", R`Calcula: $\;(3 + 2i)(1 - 4i)$`, [R`$$3 - 12i + 2i - 8i^2$$`, R`$i^2 = -1$: $\;-8i^2 = +8$$$11 - 10i$$`]],
   ["Dividir", R`Calcula: $\;\dfrac{5 + i}{2 - 3i}$`, [R`Por el conjugado, $2 + 3i$.$$\dfrac{(5 + i)(2 + 3i)}{(2 - 3i)(2 + 3i)}$$`, R`$$\dfrac{10 + 15i + 2i + 3i^2}{4 + 9} = \dfrac{7 + 17i}{13}$$`, R`$$\dfrac{7}{13} + \dfrac{17}{13}i$$`]]]],
 ["Potencias de i", F(["Divido el exponente entre 4", "Miro el resto"]) + C(["", TABLA([["Resto","0","1","2","3"],["Potencia","$1$","$i$","$-1$","$-i$"]])]) + O(R`$\dfrac{1}{i} = -i$, multiplicando arriba y abajo por $i$.`), 0,
  [["Potencias de i", ...I("Calcula:", [["$i^{47}$",R`$47 = 4 \cdot 11 + 3$: $\;i^3 = -i$`],["$i^{100}$","Resto 0: $1$"],["$i^{-3}$",R`$\dfrac{1}{i^3} = \dfrac{1}{-i} = i$`]])],
   ["Potencia de un binomio", R`Calcula: $\;(1 + i)^4$`, [R`$$(1 + i)^2 = 1 + 2i + i^2 = 2i$$`, R`$$(2i)^2 = 4i^2 = -4$$`]]]],
 ["Ecuaciones y parámetros", F(["¿Ecuación o parámetro?", "Opero hasta $a + bi$", "Condición"]) + A(["Real", "parte imaginaria $= 0$", "a"], ["Imaginario puro", "parte real $= 0$", "v"], ["Iguales", "las dos partes iguales", "r"]) + C(["Raíz de un negativo", R`$$\sqrt{-36} = 6i$$Las dos soluciones salen conjugadas.`]), 0,
  [["Segundo grado", R`Resuelve: $\;x^2 - 4x + 13 = 0$`, [R`$$x = \dfrac{4 \pm \sqrt{16 - 52}}{2} = \dfrac{4 \pm \sqrt{-36}}{2}$$`, R`$$x = \dfrac{4 \pm 6i}{2} = 2 \pm 3i$$`]],
   ["Tercer grado", R`Resuelve: $\;x^3 + x^2 + 4x + 4 = 0$`, [R`$-1$ es raíz. Divido con Ruffini.$$(x + 1)(x^2 + 4) = 0$$`, R`$$x^2 = -4$$$$x = -1 \qquad x = 2i \qquad x = -2i$$`]],
   ["Con un parámetro", R`Halla $k$ para que $\;\dfrac{2 + ki}{1 - i}\;$ sea real. ¿Y para que sea imaginario puro?`, [R`$$\dfrac{(2 + ki)(1 + i)}{1 + 1} = \dfrac{(2 - k) + (2 + k)i}{2}$$`, R`Real: $\;2 + k = 0$, $\;k = -2$`, R`Imaginario puro: $\;2 - k = 0$, $\;k = 2$`]]]]],
 ojo:{ojo:[R`$-3i \cdot 2i = -6i^2 = +6$: el $i^2$ cambia el signo.`], truco:[R`$z \cdot \bar{z}$ siempre es un número real positivo: $a^2 + b^2$.`]},
 c:[
 [R`Calcula: $\;(4 - 3i) - 2(1 - 5i)$`, [R`$$4 - 3i - 2 + 10i = 2 + 7i$$`]],
 [R`Calcula: $\;(2 - i)^2$`, [R`$$4 - 4i + i^2 = 3 - 4i$$`]],
 [R`Calcula: $\;\dfrac{1 + 3i}{1 - i}$`, [R`$$\dfrac{(1 + 3i)(1 + i)}{2} = \dfrac{1 + i + 3i - 3}{2}$$`, R`$$\dfrac{-2 + 4i}{2} = -1 + 2i$$`]],
 I("Calcula:", [["$i^{23}$",R`Resto 3: $-i$`],["$i^{86}$",R`Resto 2: $-1$`],["$i^{15} + i^{17}$",R`$-i + i = 0$`]]),
 [R`Resuelve: $\;x^2 + 2x + 5 = 0$`, [R`$$x = \dfrac{-2 \pm \sqrt{-16}}{2} = \dfrac{-2 \pm 4i}{2} = -1 \pm 2i$$`]],
 [R`Resuelve: $\;x^4 - 16 = 0$`, [R`$$(x^2 - 4)(x^2 + 4) = 0$$`, R`$$x = \pm 2 \qquad x = \pm 2i$$`]],
 [R`Halla los números reales $x$ e $y$ para que $\;(3 - i) + (x + yi) = 2i(1 + i)$.`, [R`$$2i(1 + i) = 2i + 2i^2 = -2 + 2i$$`, R`Real: $\;3 + x = -2$, $\;x = -5$`, R`Imaginaria: $\;-1 + y = 2$, $\;y = 3$`]],
 [R`Halla $k$ para que $\;(k - 3i)(2 + i)\;$ sea real. ¿Y para que sea imaginario puro?`, [R`$$2k + ki - 6i - 3i^2 = (2k + 3) + (k - 6)i$$`, R`Real: $k = 6$`, R`Imaginario puro: $k = -\dfrac{3}{2}$`]]]},
{t:"Forma polar", d:"Módulo y argumento. Multiplicar, dividir, elevar y girar.",
 tp:[
 ["De una forma a otra", F(["Dibujo el punto", "Módulo con Pitágoras", "Ángulo agudo", "Argumento según el cuadrante"]) + C(["A polar", R`$$r = \sqrt{a^2 + b^2}$$$$\tg \alpha = \dfrac{b}{a}$$`], ["A binómica", R`$$r_\alpha = r(\cos \alpha + i\sen \alpha)$$Es la <b>forma trigonométrica</b>.`]) + O("El argumento se mide desde la derecha y en contra del reloj. La tangente sola no dice el cuadrante: mira el dibujo."),
  {x:[-3,3,1],y:[-3,3,1],letra:34,e:[["a",[0,0],[1,-1.732]],["g",1,-1.732],["p",1,-1.732,"P",{d:"e"}]]},
  [["A polar", R`Escribe en forma polar: $\;z = 1 - \sqrt{3}\,i$`, [R`$$r = \sqrt{1^2 + (\sqrt{3})^2} = \sqrt{4} = 2$$`, R`Está en el cuarto cuadrante. Ángulo agudo:$$\tg \beta = \sqrt{3}$$$$\beta = 60^\circ$$`, R`$$360^\circ - 60^\circ = 300^\circ$$$$z = 2_{300^\circ}$$`]],
   ["A binómica", R`Escribe en forma binómica: $\;z = 4_{150^\circ}$`, [R`$$4(\cos 150^\circ + i\sen 150^\circ)$$`, R`$$4\left(-\dfrac{\sqrt{3}}{2} + \dfrac{1}{2}i\right) = -2\sqrt{3} + 2i$$`]]]],
 ["Multiplicar, dividir y elevar", F(["Paso a polar", "Opero", "Quito vueltas", "Binómica, si la piden"]) + A(["Producto", R`$r_\alpha \cdot s_\beta = (r \cdot s)_{\alpha + \beta}$`, "a"], ["Cociente", R`$r_\alpha : s_\beta = (r : s)_{\alpha - \beta}$`, "v"], ["Potencia", R`$(r_\alpha)^n = (r^n)_{n\alpha}$`, "r"]) + C(["Fórmula de De Moivre", R`$$(\cos \alpha + i\sen \alpha)^n = \cos n\alpha + i\sen n\alpha$$`]) + O("Para sumar o restar hay que volver a la binómica."), 0,
  [["Una potencia grande", R`Calcula: $\;(-1 + \sqrt{3}\,i)^5$`, [R`$r = \sqrt{1 + 3} = 2$. Segundo cuadrante: $180^\circ - 60^\circ = 120^\circ$.$$z = 2_{120^\circ}$$`, R`$$z^5 = (2^5)_{5 \cdot 120^\circ} = 32_{600^\circ}$$`, R`$600^\circ - 360^\circ = 240^\circ$$$32_{240^\circ} = 32\left(-\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}i\right) = -16 - 16\sqrt{3}\,i$$`]],
   ["Producto y cociente", ...I("Calcula y da el resultado en binómica:", [[R`$3_{50^\circ} \cdot 2_{40^\circ}$`,R`$6_{90^\circ} = 6i$`],[R`$12_{100^\circ} : 4_{70^\circ}$`,R`$3_{30^\circ} = \dfrac{3\sqrt{3}}{2} + \dfrac{3}{2}i$`],[R`$(2_{20^\circ})^3 \cdot (1_{30^\circ})^4$`,R`$8_{60^\circ} \cdot 1_{120^\circ} = 8_{180^\circ} = -8$`]])],
   ["Con De Moivre", R`Escribe $\cos 3\alpha$ en función de $\cos \alpha$.`, [R`$$(\cos \alpha + i\sen \alpha)^3 = \cos 3\alpha + i\sen 3\alpha$$`, R`Desarrollo el cubo y cojo la parte real.$$\cos 3\alpha = \cos^3 \alpha - 3\cos \alpha \sen^2 \alpha$$`, R`$\sen^2 \alpha = 1 - \cos^2 \alpha$:$$\cos 3\alpha = 4\cos^3 \alpha - 3\cos \alpha$$`]]]],
 ["Girar con complejos", F(["El punto es un complejo", "Multiplico por $1_\\alpha$", "Leo el punto"]) + C(["Lo que hace", R`Multiplicar por $1_\alpha$ <b>gira</b> un ángulo $\alpha$ alrededor del origen.<br>Multiplicar por $r_\alpha$ gira y además multiplica la distancia por $r$.`], ["Los más usados", TABLA([["$90°$","por $i$"],["$180°$","por $-1$"],["$270°$","por $-i$"]])]), 0,
  [["Los vértices de un cuadrado", "Un cuadrado tiene su centro en el origen y un vértice en $(3, 1)$. Halla los otros tres.", [R`Giro 90° cada vez: multiplico por $i$.$$(3 + i) \cdot i = -1 + 3i$$`, R`$$(-1 + 3i) \cdot i = -3 - i$$$$(-3 - i) \cdot i = 1 - 3i$$`, R`Son $(-1, 3)$, $(-3, -1)$ y $(1, -3)$.`], {x:[-4,4,1],y:[-4,4,1],e:[["q",[[3,1],[-1,3],[-3,-1],[1,-3]]],["p",3,1,"(3, 1)"],["p",-1,3,"(−1, 3)",{d:"no"}],["p",-3,-1,"(−3, −1)",{d:"s"}],["p",1,-3,"(1, −3)",{d:"se"}]]}]]]],
 ojo:{ojo:["Si $a$ es negativo, la calculadora no da el cuadrante bueno: súmale 180°."], truco:["Comprueba la potencia: el módulo de $z^n$ es $r^n$, sin mirar ángulos."]},
 c:[
 I("Escribe en forma polar:", [["$3i$",R`$3_{90^\circ}$`],["$-5$",R`$5_{180^\circ}$`],["$-2 - 2i$",R`$r = \sqrt{8} = 2\sqrt{2}$, tercer cuadrante: $(2\sqrt{2})_{225^\circ}$`]]),
 I("Escribe en forma binómica:", [[R`$2_{60^\circ}$`,R`$1 + \sqrt{3}\,i$`],[R`$6_{270^\circ}$`,"$-6i$"],[R`$(\sqrt{2})_{135^\circ}$`,"$-1 + i$"]]),
 I("Calcula en forma polar:", [[R`$5_{200^\circ} \cdot 2_{190^\circ}$`,R`$10_{390^\circ} = 10_{30^\circ}$`],[R`$8_{20^\circ} : 2_{80^\circ}$`,R`$4_{-60^\circ} = 4_{300^\circ}$`],[R`$(3_{100^\circ})^4$`,R`$81_{400^\circ} = 81_{40^\circ}$`]]),
 [R`Calcula: $\;(\sqrt{3} + i)^6$`, [R`$$\sqrt{3} + i = 2_{30^\circ}$$`, R`$$(2_{30^\circ})^6 = 64_{180^\circ} = -64$$`]],
 [R`Calcula: $\;(1 - i)^{10}$`, [R`$$1 - i = (\sqrt{2})_{315^\circ}$$`, R`$$(\sqrt{2})^{10} = 2^5 = 32$$$$10 \cdot 315^\circ = 3150^\circ = 8 \cdot 360^\circ + 270^\circ$$`, R`$$32_{270^\circ} = -32i$$`]],
 [R`Escribe en forma polar el opuesto y el conjugado de $\;5_{40^\circ}$.`, [R`Opuesto, media vuelta: $5_{220^\circ}$`, R`Conjugado, simétrico respecto del eje real: $5_{320^\circ}$`]],
 ["Halla el punto que sale al girar $P(4, 2)$ un ángulo de 90° alrededor del origen.", [R`$$(4 + 2i) \cdot i = 4i + 2i^2 = -2 + 4i$$Es el punto $(-2, 4)$.`]],
 [R`Con la fórmula de De Moivre y $n = 2$, saca las fórmulas de $\cos 2\alpha$ y $\sen 2\alpha$.`, [R`$$(\cos \alpha + i\sen \alpha)^2 = \cos^2 \alpha - \sen^2 \alpha + 2i\sen \alpha \cos \alpha$$`, R`Igualo las partes.$$\cos 2\alpha = \cos^2 \alpha - \sen^2 \alpha$$$$\sen 2\alpha = 2\sen \alpha \cos \alpha$$`]]]},
{t:"Raíces de un complejo", d:"Todas las raíces, su dibujo y las ecuaciones.",
 tp:[
 ["Raíz enésima", F(["Paso a polar", "Raíz del módulo", "Argumento entre $n$", "Sumo 360° entre $n$"]) + C(["", R`$$\sqrt[n]{r_\alpha} = \left(\sqrt[n]{r}\right)_{\frac{\alpha + 360^\circ k}{n}}$$con $k = 0, 1, \dots, n - 1$: salen <b>$n$ raíces</b>.`]) + O("Todas tienen el mismo módulo: son los vértices de un polígono regular con centro en el origen."),
  {x:[-3,3,1],y:[-3,3,1],e:[["q",[[1.732,1],[-1.732,1],[0,-2]]],["a",[0,0],[1.732,1]],["a",[0,0],[-1.732,1]],["a",[0,0],[0,-2]]]},
  [["Raíz cúbica", R`Halla las raíces cúbicas de $\;8i$.`, [R`$$8i = 8_{90^\circ}$$`, R`Módulo $\sqrt[3]{8} = 2$. Primer argumento, $90^\circ : 3 = 30^\circ$. Sumo $360^\circ : 3 = 120^\circ$.$$2_{30^\circ} \qquad 2_{150^\circ} \qquad 2_{270^\circ}$$`, R`$$\sqrt{3} + i \qquad -\sqrt{3} + i \qquad -2i$$`]],
   ["A partir de una raíz", R`Una raíz cúbica de $z$ es $2_{40^\circ}$. Halla $z$ y las otras dos raíces.`, [R`$$z = (2_{40^\circ})^3 = 8_{120^\circ} = -4 + 4\sqrt{3}\,i$$`, R`Sumo 120° cada vez.$$2_{160^\circ} \qquad 2_{280^\circ}$$`]]]],
 ["Ecuaciones con complejos", F(["Despejo $z^n$", "Hallo las $n$ raíces", "Binómica, si es exacta"]) + C(["Cuántas hay", "Una ecuación de grado $n$ tiene $n$ soluciones complejas, contando las repetidas."], ["Sin pasar a polar", R`Para $\sqrt{a + bi}$ con ángulo raro: $(x + yi)^2 = a + bi$ e igualo las partes.`]), 0,
  [["De grado tres", R`Resuelve: $\;z^3 + 27 = 0$`, [R`$$z^3 = -27 = 27_{180^\circ}$$`, R`$$3_{60^\circ} \qquad 3_{180^\circ} \qquad 3_{300^\circ}$$`, R`$$\dfrac{3}{2} + \dfrac{3\sqrt{3}}{2}i \qquad -3 \qquad \dfrac{3}{2} - \dfrac{3\sqrt{3}}{2}i$$`]],
   ["De grado cuatro", R`Resuelve: $\;z^4 + 16 = 0$`, [R`$$z^4 = -16 = 16_{180^\circ}$$`, R`$180^\circ : 4 = 45^\circ$ y sumo 90° cada vez.$$2_{45^\circ} \qquad 2_{135^\circ} \qquad 2_{225^\circ} \qquad 2_{315^\circ}$$`, R`$$\sqrt{2} + \sqrt{2}\,i \qquad -\sqrt{2} + \sqrt{2}\,i$$$$-\sqrt{2} - \sqrt{2}\,i \qquad \sqrt{2} - \sqrt{2}\,i$$`]],
   ["Raíz cuadrada en binómica", R`Halla las raíces cuadradas de $\;5 - 12i$.`, [R`$$(x + yi)^2 = x^2 - y^2 + 2xyi = 5 - 12i$$$$x^2 - y^2 = 5 \qquad 2xy = -12$$`, R`$y = -\dfrac{6}{x}$:$$x^2 - \dfrac{36}{x^2} = 5$$$$x^4 - 5x^2 - 36 = 0$$`, R`$x^2 = 9$; $x^2 = -4$ no vale, porque $x$ es real.$$3 - 2i \qquad -3 + 2i$$`]]]]],
 ojo:{ojo:["Una raíz cúbica tiene tres resultados, no uno."], truco:["Con la primera raíz basta: las demás salen girando 360° entre $n$."]},
 c:[
 I("Halla las raíces cuadradas:", [["de $-9$","$3i$ y $-3i$"],[R`de $16_{60^\circ}$`,R`$4_{30^\circ}$ y $4_{210^\circ}$`]]),
 ["Halla las raíces cúbicas de 1.", [R`$$1_{0^\circ} \qquad 1_{120^\circ} \qquad 1_{240^\circ}$$`, R`$$1 \qquad -\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}i \qquad -\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}i$$`]],
 [R`Halla las raíces cúbicas de $\;-27i$.`, [R`$$-27i = 27_{270^\circ}$$$$3_{90^\circ} \qquad 3_{210^\circ} \qquad 3_{330^\circ}$$`, R`$$3i \qquad -\dfrac{3\sqrt{3}}{2} - \dfrac{3}{2}i \qquad \dfrac{3\sqrt{3}}{2} - \dfrac{3}{2}i$$`]],
 [R`Resuelve: $\;z^4 - 81 = 0$`, [R`$$z^4 = 81_{0^\circ}$$$$3_{0^\circ} \qquad 3_{90^\circ} \qquad 3_{180^\circ} \qquad 3_{270^\circ}$$`, R`$$3 \qquad 3i \qquad -3 \qquad -3i$$`]],
 [R`Resuelve: $\;z^3 - 8 = 0$`, [R`$$2_{0^\circ} \qquad 2_{120^\circ} \qquad 2_{240^\circ}$$`, R`$$2 \qquad -1 + \sqrt{3}\,i \qquad -1 - \sqrt{3}\,i$$`]],
 [R`Una raíz cuarta de $z$ es $3_{20^\circ}$. Halla las otras y el número $z$.`, [R`Sumo 90° cada vez.$$3_{110^\circ} \qquad 3_{200^\circ} \qquad 3_{290^\circ}$$`, R`$$z = (3_{20^\circ})^4 = 81_{80^\circ}$$`]],
 [R`Halla, en forma binómica, las raíces cuadradas de $\;3 + 4i$.`, [R`$$x^2 - y^2 = 3 \qquad 2xy = 4$$`, R`$$x^4 - 3x^2 - 4 = 0$$$x^2 = 4$; $x^2 = -1$ no vale.`, R`$$2 + i \qquad -2 - i$$`]],
 [R`Las soluciones de $\;z^5 = 32\;$ son los vértices de un polígono. ¿Cuáles son? ¿De qué polígono?`, [R`$$2_{0^\circ} \quad 2_{72^\circ} \quad 2_{144^\circ} \quad 2_{216^\circ} \quad 2_{288^\circ}$$`, "Son los vértices de un <b>pentágono regular</b> inscrito en una circunferencia de radio 2."]]]}
]);
})();
window.TEMA.num = 6;
