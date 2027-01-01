/* 1.º Bach CCSS · Números reales */
(function(){
var R = String.raw, I = K.it;
K.tema("1.º Bachillerato", "1bach-ccss.html", "Números reales", "Intervalos, valor absoluto, radicales y logaritmos.", [
{t:"Intervalos y valor absoluto", d:"Conjuntos de números, distancias y errores.",
 f:[
 ["Intervalos y entornos", R`<p>Los <b>reales</b>, $\mathbb{R}$, son los racionales (exactos o periódicos) y los irracionales ($\sqrt{2}$, $\pi$, $e$).</p>${TABLA([["Intervalo","Desigualdad"],["$(a, b)$","$a < x < b$"],["$[a, b]$","$a \\le x \\le b$"],["$[a, b)$","$a \\le x < b$"],["$(a, +\\infty)$","$x > a$"],["$(-\\infty, b]$","$x \\le b$"]])}<p><b>Entorno</b> de centro $a$ y radio $r$:</p><div class='tc-reg'>$$E(a, r) = (a - r, a + r)$$</div><p class='tc-ojo'>Unión, $\cup$: en uno o en otro. Intersección, $\cap$: en los dos.</p>`],
 ["Valor absoluto y distancia", R`<p>$|x|$ es la distancia de $x$ al 0. La <b>distancia</b> entre $a$ y $b$ es $|a - b|$.</p><div class='tc-reg'>$$|x| = k \quad \Leftrightarrow \quad x = k \; \text{ o } \; x = -k$$$$|x| < k \quad \Leftrightarrow \quad -k < x < k$$$$|x| > k \quad \Leftrightarrow \quad x < -k \; \text{ o } \; x > k$$</div><div class='tc-ej'>$$|x - 3| \le 2$$$$-2 \le x - 3 \le 2$$$$1 \le x \le 5$$$$[1, 5]$$</div>`, L.int(-1,7,[[1,5,1,1]])],
 ["Errores", R`<div class='tc-reg'>$$E_a = |\text{valor real} - \text{aproximación}|$$$$E_r = \dfrac{E_a}{|\text{valor real}|}$$</div><p>Si redondeo, el error absoluto es como mucho <b>media unidad</b> de la última cifra que dejo.</p><div class='tc-ej'><p>$2,7$ redondeado a las décimas:</p>$$E_a \le 0,05$$</div>`]],
 e:[
 ["Operar con intervalos", R`Con $A = (-3, 4]$ y $B = [1, +\infty)$, halla $A \cup B$, $A \cap B$ y los números de $A$ que no están en $B$.`, [R`$$A \cup B = (-3, +\infty)$$`, R`$$A \cap B = [1, 4]$$`, R`De $A$ quito los que están en $B$. El 1 está en $B$, así que no entra.$$A - B = (-3, 1)$$`], L.int(-5,7,[[-3,4,0,1],[1,null,1,0,"rojo"]])],
 ["Ecuaciones e inecuaciones con valor absoluto", ...I("Resuelve:", [["$|x - 4| = 7$",R`$x - 4 = 7$ o $x - 4 = -7$: $x = 11$ o $x = -3$`],["$|2x + 1| < 5$",R`$-5 < 2x + 1 < 5$, así que $-6 < 2x < 4$: $(-3, 2)$`],[R`$|x + 2| \ge 3$`,R`$x + 2 \le -3$ o $x + 2 \ge 3$: $(-\infty, -5] \cup [1, +\infty)$`]])],
 ["Entornos", R`Escribe el intervalo $(-2, 8)$ como entorno y como una inecuación con valor absoluto.`, [R`Centro, el punto medio; radio, la mitad de la longitud.$$\dfrac{-2 + 8}{2} = 3 \qquad \dfrac{8 - (-2)}{2} = 5$$`, R`$$E(3, 5) \qquad |x - 3| < 5$$`]],
 ["Errores", "Un periódico dice que han ido 12 000 personas a un concierto y se han vendido 11 740 entradas. Halla el error absoluto y el relativo.", [R`$$|11\,740 - 12\,000| = 260$$`, R`$$\dfrac{260}{11\,740} \approx 0,022 = 2,2 \%$$El error es de 260 personas, un <b>2,2 %</b>.`]]],
 o:[[1,3],[2],[4]],
 c:[
 ["¿Racional o irracional?" + "<ol><li>a) $\\sqrt{0,25}$</li><li>b) $\\sqrt{12}$</li><li>c) $2,\\overline{7}$</li><li>d) $\\dfrac{e}{2}$</li></ol>", ["a) Es $0,5$: racional.<br>b) 12 no es un cuadrado: irracional.<br>c) Periódico: racional.<br>d) Irracional."]],
 I("Escribe como intervalo:", [[R`$-1 < x \le 6$`,"$(-1, 6]$"],[R`$x \ge 0$`,R`$[0, +\infty)$`],["$E(2, 3)$","$(-1, 5)$"]]),
 [R`Con $A = [-2, 3)$ y $B = (0, 5]$, halla $A \cup B$ y $A \cap B$.`, [R`$$A \cup B = [-2, 5]$$$$A \cap B = (0, 3)$$`]],
 I("Resuelve:", [["$|x| = 9$","$x = 9$ o $x = -9$"],["$|3x - 6| = 12$",R`$3x = 18$ o $3x = -6$: $x = 6$ o $x = -2$`],["$|x + 1| = -4$","Un valor absoluto no es negativo: <b>no tiene solución</b>."]]),
 [R`Resuelve $\;|2x - 3| > 7$.`, [R`$$2x - 3 < -7 \qquad 2x - 3 > 7$$$$x < -2 \qquad x > 5$$`, R`$$(-\infty, -2) \cup (5, +\infty)$$`]],
 I("¿Para qué valores de $x$ existe la raíz?", [[R`$\sqrt{10 - 5x}$`,R`$10 - 5x \ge 0$: $x \le 2$. $(-\infty, 2]$`],[R`$\sqrt{x^2 - 25}$`,R`Fuera de las raíces, $\pm 5$: $(-\infty, -5] \cup [5, +\infty)$`]]),
 ["El peso de un paquete de arroz tiene que ser de 1000 g, con 15 g de margen. Escríbelo con valor absoluto y con un intervalo.", [R`$$|x - 1000| \le 15$$$$[985, 1015]$$`]],
 [R`Se toma $\sqrt{5} \approx 2,24$. ¿Cuánto vale como mucho el error absoluto? ¿Y el relativo, en %?`, [R`Redondeado a las centésimas: $E_a \le 0,005$.`, R`$$\dfrac{0,005}{2,236} \approx 0,0022 = 0,22 \%$$`]]]},
{t:"Radicales", d:"Simplificar, operar y racionalizar.",
 f:[
 ["Propiedades", R`<div class='tc-reg'>$$\sqrt[n]{a^m} = a^{\frac{m}{n}}$$$$\sqrt[n]{a} \cdot \sqrt[n]{b} = \sqrt[n]{a \cdot b}$$$$\sqrt[n]{a} : \sqrt[n]{b} = \sqrt[n]{a : b}$$$$\sqrt[m]{\sqrt[n]{a}} = \sqrt[m \cdot n]{a}$$</div><p><b>Distinto índice</b>: paso al índice común, el mcm.</p><p><b>Sumar</b>: solo radicales semejantes, después de sacar factores.</p><div class='tc-ej'>$$\sqrt{75} - \sqrt{12} = 5\sqrt{3} - 2\sqrt{3} = 3\sqrt{3}$$</div>`],
 ["Racionalizar", R`<p><b>Raíz cuadrada</b>: multiplico y divido por ella.</p><div class='tc-ej'>$$\dfrac{4}{\sqrt{6}} = \dfrac{4\sqrt{6}}{6} = \dfrac{2\sqrt{6}}{3}$$</div><p><b>Índice $n$</b>: por la raíz de lo que falta.</p><div class='tc-ej'>$$\dfrac{6}{\sqrt[3]{2}} = \dfrac{6\sqrt[3]{2^2}}{2} = 3\sqrt[3]{4}$$</div><p><b>Suma o resta</b>: por el conjugado.</p><div class='tc-ej'>$$\dfrac{2}{\sqrt{7} + \sqrt{5}} = \dfrac{2(\sqrt{7} - \sqrt{5})}{7 - 5} = \sqrt{7} - \sqrt{5}$$</div>`]],
 e:[
 ["Sumar", R`Simplifica: $\;2\sqrt{27} - 3\sqrt{48} + \dfrac{1}{2}\sqrt{12}$`, [R`Saco factores.$$2 \cdot 3\sqrt{3} - 3 \cdot 4\sqrt{3} + \dfrac{1}{2} \cdot 2\sqrt{3}$$`, R`$$6\sqrt{3} - 12\sqrt{3} + \sqrt{3} = -5\sqrt{3}$$`]],
 ["Índice común", R`Escribe con una sola raíz: $\;\dfrac{\sqrt{a} \cdot \sqrt[3]{a^2}}{\sqrt[4]{a^3}}$`, [R`Índice común, 12.$$\dfrac{\sqrt[12]{a^6} \cdot \sqrt[12]{a^8}}{\sqrt[12]{a^9}}$$`, R`$$\sqrt[12]{a^{6+8-9}} = \sqrt[12]{a^5}$$`]],
 ["Racionalizar", ...I("Racionaliza:", [[R`$\dfrac{\sqrt{2}}{\sqrt{10}}$`,R`$\dfrac{1}{\sqrt{5}} = \dfrac{\sqrt{5}}{5}$`],[R`$\dfrac{10}{\sqrt[4]{5^3}}$`,R`$\dfrac{10\sqrt[4]{5}}{5} = 2\sqrt[4]{5}$`],[R`$\dfrac{\sqrt{3}}{2 - \sqrt{3}}$`,R`$\dfrac{\sqrt{3}(2 + \sqrt{3})}{4 - 3} = 2\sqrt{3} + 3$`]])]],
 o:[[1,2],[3]],
 c:[
 I("Calcula:", [[R`$125^{\frac{2}{3}}$`,R`$(\sqrt[3]{125})^2 = 5^2 = 25$`],[R`$16^{-\frac{1}{4}}$`,R`$\dfrac{1}{\sqrt[4]{16}} = \dfrac{1}{2}$`],[R`$\sqrt{\sqrt{81}}$`,"$3$"]]),
 I("Saca factores:", [[R`$\sqrt{300}$`,R`$10\sqrt{3}$`],[R`$\sqrt[3]{80}$`,R`$2\sqrt[3]{10}$`],[R`$\sqrt{98x^3}$`,R`$7x\sqrt{2x}$`]]),
 [R`Simplifica: $\;\sqrt{45} + 2\sqrt{80} - \sqrt{125}$`, [R`$$3\sqrt{5} + 8\sqrt{5} - 5\sqrt{5} = 6\sqrt{5}$$`]],
 [R`Calcula: $\;(2\sqrt{3} - 1)^2$`, [R`$$(2\sqrt{3})^2 - 2 \cdot 2\sqrt{3} \cdot 1 + 1 = 12 - 4\sqrt{3} + 1 = 13 - 4\sqrt{3}$$`]],
 [R`Escribe con una sola raíz: $\;\sqrt[3]{2} \cdot \sqrt{3}$`, [R`$$\sqrt[6]{2^2} \cdot \sqrt[6]{3^3} = \sqrt[6]{4 \cdot 27} = \sqrt[6]{108}$$`]],
 [R`Racionaliza: $\;\dfrac{15}{2\sqrt{3}}$`, [R`$$\dfrac{15\sqrt{3}}{2 \cdot 3} = \dfrac{5\sqrt{3}}{2}$$`]],
 [R`Racionaliza: $\;\dfrac{6}{\sqrt{10} - 2}$`, [R`$$\dfrac{6(\sqrt{10} + 2)}{10 - 4} = \sqrt{10} + 2$$`]],
 [R`Racionaliza: $\;\dfrac{\sqrt{5} - 1}{\sqrt{5} + 1}$`, [R`$$\dfrac{(\sqrt{5} - 1)^2}{5 - 1} = \dfrac{6 - 2\sqrt{5}}{4} = \dfrac{3 - \sqrt{5}}{2}$$`]]]},
{t:"Logaritmos", d:"Definición, propiedades y tomar logaritmos en una expresión.",
 f:[
 ["Definición y propiedades", R`<div class='tc-reg'>$$\log_a b = c \quad \Leftrightarrow \quad a^c = b$$</div><p>$\log$ es en base 10 y $\ln$, <b>neperiano</b>, en base $e \approx 2,718$.</p><div class='tc-reg'>$$\log_a (P \cdot Q) = \log_a P + \log_a Q$$$$\log_a \dfrac{P}{Q} = \log_a P - \log_a Q$$$$\log_a P^n = n \cdot \log_a P$$$$\log_a P = \dfrac{\ln P}{\ln a}$$</div><p class='tc-ojo'>$\ln e = 1$, $\ln 1 = 0$ y $\ln e^x = x$.</p>`],
 ["Tomar logaritmos y al revés", R`<p><b>Tomar logaritmos</b> en una expresión: el producto pasa a suma, el cociente a resta y el exponente baja.</p><div class='tc-ej'>$$A = \dfrac{x^3 \sqrt{y}}{100}$$$$\log A = 3\log x + \dfrac{1}{2}\log y - 2$$</div><p><b>Quitarlos</b>: junto todo en un solo logaritmo e igualo lo de dentro.</p><div class='tc-ej'>$$\log A = 2\log x - \log y + 1$$$$\log A = \log \dfrac{10x^2}{y}$$$$A = \dfrac{10x^2}{y}$$</div>`]],
 e:[
 ["Con la definición", ...I("Calcula sin calculadora:", [[R`$\log_2 \dfrac{1}{16}$`,"$-4$"],[R`$\log_3 \sqrt{27}$`,R`$27 = 3^3$: es $\dfrac{3}{2}$.`],[R`$\ln e^5$`,"$5$"],[R`$\log 0,1 + \log_5 25$`,"$-1 + 2 = 1$"]])],
 ["Con un dato", R`Si $\log a = 0,7$ y $\log b = 0,2$, calcula $\;\log \dfrac{a^2 \sqrt{b}}{10}$.`, [R`Tomo logaritmos.$$2\log a + \dfrac{1}{2}\log b - \log 10$$`, R`$$2 \cdot 0,7 + \dfrac{1}{2} \cdot 0,2 - 1 = 1,4 + 0,1 - 1 = 0,5$$`]],
 ["Un solo logaritmo", R`Halla $A$ si $\;\log A = 3\log 2 + \log 5 - 1$`, [R`El 1 es $\log 10$.$$\log A = \log \dfrac{2^3 \cdot 5}{10}$$`, R`$$A = \dfrac{40}{10} = 4$$`]]],
 o:[[1],[2,3]],
 c:[
 I("Calcula sin calculadora:", [[R`$\log_4 64$`,"$3$"],[R`$\log_{\frac{1}{3}} 9$`,"$-2$"],[R`$\ln \dfrac{1}{e}$`,"$-1$"],[R`$\log_8 2$`,R`$\dfrac{1}{3}$`]]),
 I("Halla $x$:", [[R`$\log_x 16 = 4$`,"$x^4 = 16$: $x = 2$"],[R`$\log_5 x = -1$`,R`$x = \dfrac{1}{5}$`],[R`$\ln x = 0$`,"$x = 1$"]]),
 [R`Calcula con la calculadora $\log_3 50$.`, [R`$$\dfrac{\ln 50}{\ln 3} \approx \dfrac{3,912}{1,0986} \approx 3,56$$`]],
 I("Toma logaritmos en a) y escribe b) con un solo logaritmo:", [[R`$A = \dfrac{100x^2}{\sqrt{y}}$`,R`$\log A = 2 + 2\log x - \dfrac{1}{2}\log y$`],[R`$2\log 3 + \log 4 - \log 6$`,R`$\log \dfrac{3^2 \cdot 4}{6} = \log 6$`]]),
 [R`Halla $A$ si $\;\ln A = 2\ln x + \ln 3 - \dfrac{1}{2}\ln y$`, [R`$$A = \dfrac{3x^2}{\sqrt{y}}$$`]],
 [R`Si $\log 3 \approx 0,477$, calcula $\log 90$ y $\log 0,3$.`, [R`$90 = 3^2 \cdot 10$:$$2 \cdot 0,477 + 1 = 1,954$$`, R`$0,3 = \dfrac{3}{10}$:$$0,477 - 1 = -0,523$$`]],
 I("¿Se cumple siempre, a veces o nunca, con $x > 0$?", [[R`$\log (x + 2) = \log x + \log 2$`,R`$\log x + \log 2 = \log (2x)$. Tiene que ser $x + 2 = 2x$: <b>a veces</b>, solo con $x = 2$`],[R`$\log x^2 = 2\log x$`,"Es la propiedad de la potencia: <b>siempre</b>"],[R`$\log (10x) = \log x$`,R`$\log (10x) = 1 + \log x$: <b>nunca</b>`]]),
 [R`La magnitud de un terremoto en la escala de Richter es $M = \log \dfrac{A}{A_0}$. ¿Cuántas veces es mayor la amplitud $A$ de uno de magnitud 7 que la de uno de magnitud 5?`, [R`$$\dfrac{A}{A_0} = 10^M$$`, R`$$10^7 : 10^5 = 10^2 = 100$$La amplitud es <b>100 veces mayor</b>.`]]]}
]);
})();
window.TEMA.num = 1;
