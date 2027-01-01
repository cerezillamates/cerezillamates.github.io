/* 4.º ESO · Potencias, radicales y logaritmos */
(function(){
var R = String.raw, I = K.it;
K.tema("4.º ESO B", "4eso.html", "Potencias, radicales y logaritmos", "Propiedades de las potencias, operaciones con raíces, racionalizar y logaritmos.", [
{t:"Potencias", d:"Exponentes enteros y las propiedades para simplificar.",
 f:[
 ["Propiedades de las potencias", R`<div class='tc-par'><div class='tc-reg'>$$a^m \cdot a^n = a^{m+n}$$$$a^m : a^n = a^{m-n}$$$$(a^m)^n = a^{m \cdot n}$$</div><div class='tc-reg'>$$(a \cdot b)^n = a^n \cdot b^n$$$$a^0 = 1$$$$a^{-n} = \dfrac{1}{a^n}$$</div></div><p>El exponente negativo da la vuelta a la fracción:</p>$$\left(\dfrac{2}{3}\right)^{-2} = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}$$<p class='tc-ojo'>$(-3)^2 = 9$, pero $-3^2 = -9$</p>`],
 ["Simplificar una expresión", R`<ol class='tc-pasosf'><li>Escribo todas las bases como <b>números primos</b>.</li><li>Quito paréntesis: potencia de potencia.</li><li>Junto las de la <b>misma base</b>: sumo arriba y resto lo de abajo.</li></ol><div class='tc-ej'>$$\dfrac{4^3 \cdot 6^2}{8 \cdot 9} = \dfrac{2^6 \cdot 2^2 \cdot 3^2}{2^3 \cdot 3^2} = 2^{6+2-3} \cdot 3^{2-2} = 2^5$$</div>`]],
 e:[
 ["Una sola potencia", ...I("Escribe como una sola potencia:", [[R`$3^4 \cdot 3^{-2} : 3^{-5}$`,R`$3^{4-2-(-5)} = 3^{4-2+5} = 3^7$`],[R`$(-2)^4 \cdot (-2)^3 : (-2)^5$`,R`$(-2)^{4+3-5} = (-2)^2 = 2^2$`],[R`$\left(5^{-2}\right)^{-3} \cdot 5$`,R`$5^{(-2) \cdot (-3)} \cdot 5 = 5^{6+1} = 5^7$`]])],
 ["Factorizar las bases", R`Simplifica: $\;4^2 \cdot (20^5 : 5^5)^2 : 8^3$`, [R`Mismo exponente: divido las bases.$$20^5 : 5^5 = (20 : 5)^5 = 4^5$$`, R`Todo en base 2.$$(2^2)^2 \cdot \left((2^2)^5\right)^2 : (2^3)^3$$`, R`Potencia de potencia.$$2^4 \cdot 2^{20} : 2^9 = 2^{4+20-9} = 2^{15}$$`]],
 ["Fracciones", R`Simplifica: $\;\dfrac{12^3 \cdot 10^{-2}}{15^2 \cdot 2^5}$`, [R`Factorizo.$$\dfrac{(2^2 \cdot 3)^3 \cdot (2 \cdot 5)^{-2}}{(3 \cdot 5)^2 \cdot 2^5} = \dfrac{2^6 \cdot 3^3 \cdot 2^{-2} \cdot 5^{-2}}{3^2 \cdot 5^2 \cdot 2^5}$$`, R`Junto cada base.$$2^{6-2-5} \cdot 3^{3-2} \cdot 5^{-2-2} = 2^{-1} \cdot 3 \cdot 5^{-4}$$`, R`Con exponentes positivos.$$\dfrac{3}{2 \cdot 5^4} = \dfrac{3}{1250}$$`]],
 ["Con letras", R`Simplifica: $\;\dfrac{(a^2 b^{-1})^3}{a^{-1} b^2}$`, [R`Potencia de un producto.$$\dfrac{a^6 b^{-3}}{a^{-1} b^2}$$`, R`Resto exponentes.$$a^{6-(-1)} \cdot b^{-3-2} = a^7 b^{-5} = \dfrac{a^7}{b^5}$$`]]],
 o:[[1],[2,3,4]],
 c:[
 I("Calcula:", [["$2^{-3}$",R`$\dfrac{1}{2^3} = \dfrac{1}{8}$`],["$(-5)^0$","$1$"],[R`$\left(\dfrac{1}{4}\right)^{-2}$`,"$4^2 = 16$"],["$-2^4$","$-16$"]]),
 I("Escribe como una sola potencia:", [[R`$7^5 : 7^{-2}$`,"$7^{5-(-2)} = 7^7$"],[R`$\left(3^2\right)^4 : 3^5$`,"$3^{8-5} = 3^3$"],[R`$6^4 \cdot 6^{-4}$`,"$6^0 = 1$"]]),
 [R`Simplifica: $\;9^4 \cdot 27^2 : 81^3$`, [R`En base 3.$$(3^2)^4 \cdot (3^3)^2 : (3^4)^3 = 3^8 \cdot 3^6 : 3^{12}$$`, R`$$3^{8+6-12} = 3^2 = 9$$`]],
 [R`Simplifica: $\;\dfrac{6^5 \cdot 2^{-3}}{3^4 \cdot 4}$`, [R`$$\dfrac{2^5 \cdot 3^5 \cdot 2^{-3}}{3^4 \cdot 2^2}$$`, R`$$2^{5-3-2} \cdot 3^{5-4} = 2^0 \cdot 3 = 3$$`]],
 [R`Calcula: $\;\left(\dfrac{2}{3}\right)^{-3} \cdot \left(\dfrac{2}{3}\right)^5$`, [R`Misma base: sumo exponentes.$$\left(\dfrac{2}{3}\right)^{-3+5} = \left(\dfrac{2}{3}\right)^2 = \dfrac{4}{9}$$`]],
 [R`Calcula: $\;\left(\dfrac{3}{5}\right)^4 : \left(\dfrac{5}{3}\right)^{-2}$`, [R`Doy la vuelta a la segunda.$$\left(\dfrac{5}{3}\right)^{-2} = \left(\dfrac{3}{5}\right)^2$$`, R`$$\left(\dfrac{3}{5}\right)^{4-2} = \left(\dfrac{3}{5}\right)^2 = \dfrac{9}{25}$$`]],
 [R`Simplifica: $\;\dfrac{x^3 \cdot (x^{-2})^2}{x^{-5}}$`, [R`$$\dfrac{x^3 \cdot x^{-4}}{x^{-5}} = x^{3-4+5} = x^4$$`]],
 [R`Un archivo ocupa $2^{23}$ bytes. ¿Cuántos archivos iguales caben en una memoria de $2^{35}$ bytes?`, [R`$$2^{35} : 2^{23} = 2^{35-23} = 2^{12} = 4096$$Caben <b>4096 archivos</b>.`]]]},
{t:"Radicales", d:"La raíz como potencia, sacar factores y operar.",
 f:[
 ["La raíz es una potencia", R`<div class='tc-reg'>$$\sqrt[n]{a^m} = a^{\frac{m}{n}}$$</div><p>El índice va abajo; el exponente, arriba.</p>$$8^{\frac{2}{3}} = \sqrt[3]{8^2} = \sqrt[3]{64} = 4$$<p>Las propiedades:</p><div class='tc-reg'>$$\sqrt[n]{a} \cdot \sqrt[n]{b} = \sqrt[n]{a \cdot b}$$$$\sqrt[n]{a} : \sqrt[n]{b} = \sqrt[n]{a : b}$$$$\sqrt[m]{\sqrt[n]{a}} = \sqrt[m \cdot n]{a}$$</div><p class='tc-ojo'>$\sqrt{9 + 16} = \sqrt{25} = 5$. No es $3 + 4$.</p>`],
 ["Sacar factores y sumar", R`<p><b>Sacar</b>: factorizo y divido cada exponente entre el índice. El cociente sale y el resto se queda.</p><div class='tc-ej'>$$\sqrt{72} = \sqrt{2^3 \cdot 3^2} = 2 \cdot 3 \sqrt{2} = 6\sqrt{2}$$$$\sqrt[3]{x^7} = x^2 \sqrt[3]{x}$$</div><p><b>Sumar</b>: solo se juntan los radicales <b>semejantes</b>, con el mismo índice y lo mismo dentro.</p><div class='tc-ej'>$$\sqrt{50} + \sqrt{8} = 5\sqrt{2} + 2\sqrt{2} = 7\sqrt{2}$$</div>`],
 ["Reducir a índice común", R`<p>Para multiplicar o dividir raíces de <b>distinto índice</b>:</p><ol class='tc-pasosf'><li>El índice común es el <b>mcm</b> de los índices.</li><li>Lo que multiplica al índice, multiplica también al exponente.</li></ol><div class='tc-ej'>$$\sqrt{2} \cdot \sqrt[3]{5} = \sqrt[6]{2^3} \cdot \sqrt[6]{5^2} = \sqrt[6]{8 \cdot 25} = \sqrt[6]{200}$$</div>`]],
 e:[
 ["De raíz a potencia", ...I("Calcula o escribe como potencia:", [[R`$\sqrt[5]{x^3}$`,R`$x^{\frac{3}{5}}$`],[R`$27^{\frac{4}{3}}$`,R`$\sqrt[3]{(3^3)^4} = 3^4 = 81$`],[R`$\sqrt{\sqrt[3]{64}}$`,R`$\sqrt[6]{2^6} = 2$`],[R`$25^{-\frac{1}{2}}$`,R`$\dfrac{1}{\sqrt{25}} = \dfrac{1}{5}$`]])],
 ["Sumas", R`Simplifica: $\;3\sqrt{8} - \sqrt{50} + 2\sqrt{98}$`, [R`Factorizo y saco factores.$$\sqrt{8} = 2\sqrt{2} \qquad \sqrt{50} = 5\sqrt{2} \qquad \sqrt{98} = 7\sqrt{2}$$`, R`Sustituyo.$$3 \cdot 2\sqrt{2} - 5\sqrt{2} + 2 \cdot 7\sqrt{2} = 6\sqrt{2} - 5\sqrt{2} + 14\sqrt{2}$$`, R`Son semejantes.$$15\sqrt{2}$$`]],
 ["Sumas con raíces cúbicas y letras", R`Simplifica: $\;\sqrt[3]{81a^4} + 2a\sqrt[3]{24a}$`, [R`$$\sqrt[3]{3^4 a^4} = 3a\sqrt[3]{3a}$$`, R`$$2a\sqrt[3]{2^3 \cdot 3a} = 2a \cdot 2\sqrt[3]{3a} = 4a\sqrt[3]{3a}$$`, R`$$3a\sqrt[3]{3a} + 4a\sqrt[3]{3a} = 7a\sqrt[3]{3a}$$`]],
 ["Producto con paréntesis", R`Calcula: $\;(3\sqrt{2} + 5\sqrt{3}) \cdot (\sqrt{2} - 2\sqrt{3})$`, [R`Todos por todos.$$3\sqrt{2} \cdot \sqrt{2} - 6\sqrt{6} + 5\sqrt{6} - 10\sqrt{3} \cdot \sqrt{3}$$`, R`$\sqrt{2} \cdot \sqrt{2} = 2$ y $\sqrt{3} \cdot \sqrt{3} = 3$.$$6 - 6\sqrt{6} + 5\sqrt{6} - 30$$`, R`$$-24 - \sqrt{6}$$`]],
 ["Distinto índice", R`Escribe con una sola raíz: $\;\dfrac{\sqrt[3]{4} \cdot \sqrt{2}}{\sqrt[6]{2}}$`, [R`mcm de 3, 2 y 6: índice 6.$$\sqrt[3]{2^2} = \sqrt[6]{2^4} \qquad \sqrt{2} = \sqrt[6]{2^3}$$`, R`$$\sqrt[6]{\dfrac{2^4 \cdot 2^3}{2}} = \sqrt[6]{2^6} = 2$$`]]],
 o:[[1],[2,3,4],[5]],
 c:[
 I("Calcula:", [[R`$27^{\frac{1}{3}}$`,R`$\sqrt[3]{27} = 3$`],[R`$4^{\frac{5}{2}}$`,R`$(\sqrt{4})^5 = 2^5 = 32$`],[R`$\sqrt[4]{81}$`,"$3$"]]),
 I("Saca todos los factores que puedas:", [[R`$\sqrt{180}$`,R`$\sqrt{2^2 \cdot 3^2 \cdot 5} = 6\sqrt{5}$`],[R`$\sqrt[3]{54}$`,R`$\sqrt[3]{2 \cdot 3^3} = 3\sqrt[3]{2}$`],[R`$\sqrt{a^5 b^6}$`,R`$a^2 b^3 \sqrt{a}$`]]),
 [R`Simplifica: $\;\sqrt{12} + \sqrt{75} - \sqrt{27}$`, [R`$$2\sqrt{3} + 5\sqrt{3} - 3\sqrt{3} = 4\sqrt{3}$$`]],
 [R`Simplifica: $\;2\sqrt{45} - 3\sqrt{20} + \sqrt{5}$`, [R`$$2 \cdot 3\sqrt{5} - 3 \cdot 2\sqrt{5} + \sqrt{5} = 6\sqrt{5} - 6\sqrt{5} + \sqrt{5} = \sqrt{5}$$`]],
 I("Escribe con una sola raíz y simplifica:", [[R`$\sqrt{6} \cdot \sqrt{15}$`,R`$\sqrt{90} = 3\sqrt{10}$`],[R`$\sqrt[3]{40} : \sqrt[3]{5}$`,R`$\sqrt[3]{8} = 2$`],[R`$\sqrt[4]{\sqrt{x^{16}}}$`,R`$\sqrt[8]{x^{16}} = x^2$`]]),
 [R`Calcula: $\;(\sqrt{5} + 2)^2 - (\sqrt{5} + 2)(\sqrt{5} - 2)$`, [R`Cuadrado de una suma.$$(\sqrt{5} + 2)^2 = 5 + 4\sqrt{5} + 4 = 9 + 4\sqrt{5}$$`, R`Suma por diferencia.$$(\sqrt{5})^2 - 2^2 = 5 - 4 = 1$$`, R`$$9 + 4\sqrt{5} - 1 = 8 + 4\sqrt{5}$$`]],
 [R`Escribe con una sola raíz: $\;\sqrt[4]{3} \cdot \sqrt{3}$`, [R`$$\sqrt[4]{3} \cdot \sqrt[4]{3^2} = \sqrt[4]{3^3} = \sqrt[4]{27}$$`]],
 [R`Un rectángulo mide $\sqrt{18}$ cm de base y $\sqrt{8}$ cm de altura. Halla su área y su perímetro.`, [R`Simplifico los lados.$$\sqrt{18} = 3\sqrt{2} \qquad \sqrt{8} = 2\sqrt{2}$$`, R`Área:$$3\sqrt{2} \cdot 2\sqrt{2} = 6 \cdot 2 = 12$$`, R`Perímetro:$$2 \cdot (3\sqrt{2} + 2\sqrt{2}) = 10\sqrt{2} \approx 14,14$$El área mide <b>12 cm²</b> y el perímetro, <b>14,14 cm</b>.`]]]},
{t:"Radicales con letras", d:"Distinto índice y una raíz dentro de otra. Las letras son positivas.",
 f:[
 ["Simplificar el índice", R`<p>Divido el índice y los exponentes <b>entre lo mismo</b>.</p>$$\sqrt[6]{x^4} = \sqrt[3]{x^2}$$$$\sqrt[4]{9a^2} = \sqrt[4]{3^2a^2} = \sqrt{3a}$$<p>Después ya puedo sumar las raíces iguales.</p><p class="tc-ojo">En $\sqrt[4]{9 + a^2}$ no se simplifica nada: es una suma.</p>`],
 ["Una sola raíz", R`<p><b>Meter dentro</b>: lo de fuera entra elevado al índice.</p>$$a\sqrt{a} = \sqrt{a^2 \cdot a} = \sqrt{a^3}$$<p><b>Raíz dentro de raíz</b>: de dentro afuera, y multiplico los índices.</p>$$\sqrt[3]{a\sqrt{a}} = \sqrt[3]{\sqrt{a^3}} = \sqrt[6]{a^3} = \sqrt{a}$$<p><b>Distinto índice</b>: el mcm de los índices.</p>$$\sqrt{a} \cdot \sqrt[3]{b} = \sqrt[6]{a^3b^2}$$`]],
 e:[
 ["Con letras e índices distintos", R`Simplifica: $\;\dfrac{1}{4}\sqrt[6]{64x^4} - 3\sqrt[3]{\dfrac{x^2}{27}} + \dfrac{3}{2}\sqrt[9]{x^6}$`, [R`Todas son $\sqrt[3]{x^2}$.$$\sqrt[6]{2^6x^4} = 2\sqrt[3]{x^2}$$$$\sqrt[3]{\dfrac{x^2}{3^3}} = \dfrac{\sqrt[3]{x^2}}{3}$$$$\sqrt[9]{x^6} = \sqrt[3]{x^2}$$`, R`$$\left(\dfrac{2}{4} - \dfrac{3}{3} + \dfrac{3}{2}\right)\sqrt[3]{x^2} = \sqrt[3]{x^2}$$`]],
 ["Raíz dentro de raíz", R`Escribe con una sola raíz: $\;\sqrt[3]{27a^2\sqrt{a\sqrt{a}}}$`, [R`De dentro afuera. Lo que está fuera de una raíz entra elevado al índice.$$a\sqrt{a} = \sqrt{a^3}$$$$\sqrt{\sqrt{a^3}} = \sqrt[4]{a^3}$$`, R`$$a^2\sqrt[4]{a^3} = \sqrt[4]{a^8 \cdot a^3} = \sqrt[4]{a^{11}}$$`, R`$$\sqrt[3]{27} \cdot \sqrt[3]{\sqrt[4]{a^{11}}} = 3\sqrt[12]{a^{11}}$$`]],
 ["Un cociente con letras", R`Simplifica: $\;\dfrac{\sqrt[4]{8x^3y} \cdot \sqrt{2xy}}{2x\sqrt{y}}$`, [R`Índice común, 4.$$\dfrac{\sqrt[4]{8x^3y} \cdot \sqrt[4]{4x^2y^2}}{2x\sqrt[4]{y^2}}$$`, R`Una sola raíz.$$\dfrac{1}{2x}\sqrt[4]{\dfrac{32x^5y^3}{y^2}} = \dfrac{1}{2x}\sqrt[4]{32x^5y}$$`, R`Saco $2x$ y se va con el de abajo.$$\dfrac{2x}{2x}\sqrt[4]{2xy} = \sqrt[4]{2xy}$$`]]],
 o:[[1],[2,3]],
 c:[
 I("Simplifica el índice:", [[R`$\sqrt[8]{a^6}$`,R`$\sqrt[4]{a^3}$`],[R`$\sqrt[6]{x^2y^4}$`,R`$\sqrt[3]{xy^2}$`],[R`$\sqrt[9]{8b^3}$`,R`$\sqrt[9]{2^3b^3} = \sqrt[3]{2b}$`]]),
 [R`Escribe con una sola raíz: $\;\sqrt{x\sqrt{x}}$`, [R`$$x\sqrt{x} = \sqrt{x^3}$$`, R`$$\sqrt{\sqrt{x^3}} = \sqrt[4]{x^3}$$`]],
 [R`Escribe con una sola raíz: $\;\sqrt[3]{a^2\sqrt{a}}$`, [R`$$a^2\sqrt{a} = \sqrt{a^4 \cdot a} = \sqrt{a^5}$$`, R`$$\sqrt[3]{\sqrt{a^5}} = \sqrt[6]{a^5}$$`]],
 [R`Opera y simplifica: $\;\sqrt{a} \cdot \sqrt[3]{a^2}$`, [R`Índice común, 6.$$\sqrt[6]{a^3} \cdot \sqrt[6]{a^4} = \sqrt[6]{a^7}$$`, R`$$= a\sqrt[6]{a}$$`]],
 [R`Opera y simplifica: $\;\sqrt[3]{x^2} : \sqrt[6]{x}$`, [R`Índice común, 6.$$\sqrt[6]{x^4} : \sqrt[6]{x} = \sqrt[6]{x^3}$$`, R`$$= \sqrt{x}$$`]],
 [R`Simplifica: $\;2\sqrt[4]{9x^2} + \sqrt{12x} - \sqrt{27x}$`, [R`Todas son $\sqrt{3x}$.$$\sqrt[4]{3^2x^2} = \sqrt{3x}$$$$\sqrt{12x} = 2\sqrt{3x} \qquad \sqrt{27x} = 3\sqrt{3x}$$`, R`$$2\sqrt{3x} + 2\sqrt{3x} - 3\sqrt{3x} = \sqrt{3x}$$`]],
 [R`Opera y simplifica: $\;\sqrt{xy} \cdot \sqrt[4]{x^3y^2}$`, [R`Índice común, 4.$$\sqrt[4]{x^2y^2} \cdot \sqrt[4]{x^3y^2} = \sqrt[4]{x^5y^4}$$`, R`$$= xy\sqrt[4]{x}$$`]],
 [R`Escribe con una sola raíz: $\;\sqrt{2\sqrt{2\sqrt{2}}}$`, [R`De dentro afuera.$$2\sqrt{2} = \sqrt{2^3}$$$$\sqrt{\sqrt{2^3}} = \sqrt[4]{2^3}$$`, R`$$2\sqrt[4]{2^3} = \sqrt[4]{2^4 \cdot 2^3} = \sqrt[4]{2^7}$$`, R`$$\sqrt{\sqrt[4]{2^7}} = \sqrt[8]{2^7}$$`]]]},
{t:"Racionalizar", d:"Quitar las raíces del denominador.",
 f:[
 ["Una raíz en el denominador", R`<p><b>Raíz cuadrada</b>: multiplico arriba y abajo por la misma raíz.</p><div class='tc-ej'>$$\dfrac{6}{\sqrt{3}} = \dfrac{6 \cdot \sqrt{3}}{\sqrt{3} \cdot \sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$$</div><p><b>Otro índice</b>: multiplico por lo que falta para llegar al índice.</p><div class='tc-ej'>$$\dfrac{1}{\sqrt[5]{2^3}} = \dfrac{\sqrt[5]{2^2}}{\sqrt[5]{2^3} \cdot \sqrt[5]{2^2}} = \dfrac{\sqrt[5]{4}}{2}$$</div>`],
 ["Una suma en el denominador", R`<p>Multiplico arriba y abajo por el <b>conjugado</b>: lo mismo con el signo del medio cambiado.</p><div class='tc-reg'>$$(a + b)(a - b) = a^2 - b^2$$</div><div class='tc-ej'>$$\dfrac{4}{\sqrt{5} - 1} = \dfrac{4(\sqrt{5} + 1)}{(\sqrt{5} - 1)(\sqrt{5} + 1)} = \dfrac{4(\sqrt{5} + 1)}{5 - 1} = \sqrt{5} + 1$$</div><p class='tc-ojo'>El conjugado de $\sqrt{5} - 1$ es $\sqrt{5} + 1$, no $-\sqrt{5} + 1$.</p>`]],
 e:[
 ["Una raíz", ...I("Racionaliza:", [[R`$\dfrac{10}{\sqrt{5}}$`,R`$\dfrac{10\sqrt{5}}{5} = 2\sqrt{5}$`],[R`$\dfrac{5}{2\sqrt{10}}$`,R`$\dfrac{5\sqrt{10}}{2 \cdot 10} = \dfrac{\sqrt{10}}{4}$`],[R`$\dfrac{6}{\sqrt[3]{3}}$`,R`Falta $3^2$: $\dfrac{6\sqrt[3]{3^2}}{3} = 2\sqrt[3]{9}$`]])],
 ["Con el conjugado", R`Racionaliza: $\;\dfrac{\sqrt{2}}{\sqrt{3} + \sqrt{2}}$`, [R`Conjugado: $\sqrt{3} - \sqrt{2}$.$$\dfrac{\sqrt{2}(\sqrt{3} - \sqrt{2})}{(\sqrt{3} + \sqrt{2})(\sqrt{3} - \sqrt{2})}$$`, R`$$\dfrac{\sqrt{6} - 2}{3 - 2} = \sqrt{6} - 2$$`]],
 ["Un cociente", R`Racionaliza: $\;\dfrac{\sqrt{3} + 1}{\sqrt{3} - 1}$`, [R`Conjugado del denominador: $\sqrt{3} + 1$.$$\dfrac{(\sqrt{3} + 1)^2}{(\sqrt{3} - 1)(\sqrt{3} + 1)}$$`, R`$$\dfrac{3 + 2\sqrt{3} + 1}{3 - 1} = \dfrac{4 + 2\sqrt{3}}{2} = 2 + \sqrt{3}$$`]]],
 o:[[1],[2,3]],
 c:[
 I("Racionaliza:", [[R`$\dfrac{1}{\sqrt{7}}$`,R`$\dfrac{\sqrt{7}}{7}$`],[R`$\dfrac{8}{\sqrt{2}}$`,R`$\dfrac{8\sqrt{2}}{2} = 4\sqrt{2}$`]]),
 I("Racionaliza:", [[R`$\dfrac{5}{3\sqrt{5}}$`,R`$\dfrac{5\sqrt{5}}{3 \cdot 5} = \dfrac{\sqrt{5}}{3}$`],[R`$\dfrac{\sqrt{3}}{\sqrt{6}}$`,R`$\dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$`]]),
 [R`Racionaliza: $\;\dfrac{2}{\sqrt[4]{2}}$`, [R`Falta $2^3$ para completar el índice 4.$$\dfrac{2\sqrt[4]{2^3}}{\sqrt[4]{2^4}} = \dfrac{2\sqrt[4]{8}}{2} = \sqrt[4]{8}$$`]],
 [R`Racionaliza: $\;\dfrac{6}{\sqrt{7} + 2}$`, [R`$$\dfrac{6(\sqrt{7} - 2)}{(\sqrt{7})^2 - 2^2} = \dfrac{6(\sqrt{7} - 2)}{3} = 2\sqrt{7} - 4$$`]],
 [R`Racionaliza: $\;\dfrac{3}{\sqrt{5} - \sqrt{2}}$`, [R`$$\dfrac{3(\sqrt{5} + \sqrt{2})}{5 - 2} = \sqrt{5} + \sqrt{2}$$`]],
 [R`Racionaliza: $\;\dfrac{2\sqrt{3}}{3 - \sqrt{3}}$`, [R`$$\dfrac{2\sqrt{3}(3 + \sqrt{3})}{9 - 3} = \dfrac{6\sqrt{3} + 6}{6} = \sqrt{3} + 1$$`]],
 [R`Calcula: $\;\dfrac{15}{\sqrt{5}} - \sqrt{20}$`, [R`Racionalizo la fracción.$$\dfrac{15\sqrt{5}}{5} = 3\sqrt{5}$$`, R`$$3\sqrt{5} - 2\sqrt{5} = \sqrt{5}$$`]],
 [R`Un cuadrado tiene 10 cm de diagonal. ¿Cuánto mide el lado? Da el resultado racionalizado.`, [R`Pitágoras: $d = l\sqrt{2}$.$$l = \dfrac{10}{\sqrt{2}} = \dfrac{10\sqrt{2}}{2} = 5\sqrt{2} \approx 7,07$$El lado mide $5\sqrt{2}$ cm, unos <b>7,07 cm</b>.`]]]},
{t:"Logaritmos", d:"El exponente al que hay que elevar la base.",
 f:[
 ["Qué es un logaritmo", R`<div class='tc-reg'>$$\log_a b = c \quad \Leftrightarrow \quad a^c = b$$</div><p>Me pregunto: «¿a qué tengo que elevar $a$ para que dé $b$?».</p><div class='tc-ej'>$$\log_2 8 = 3 \qquad \text{porque } 2^3 = 8$$$$\log_5 \dfrac{1}{25} = -2 \qquad \text{porque } 5^{-2} = \dfrac{1}{25}$$</div><p>Siempre $\log_a 1 = 0$ y $\log_a a = 1$.</p><p>Sin base escrita, la base es <b>10</b>: $\log 1000 = 3$.</p><p class='tc-ojo'>La base es positiva y distinta de 1. No hay logaritmo de 0 ni de números negativos.</p>`],
 ["Propiedades", R`<div class='tc-reg'>$$\log_a (P \cdot Q) = \log_a P + \log_a Q$$$$\log_a \dfrac{P}{Q} = \log_a P - \log_a Q$$$$\log_a P^n = n \cdot \log_a P$$</div><p><b>Cambio de base</b>, para usar la calculadora:</p><div class='tc-reg'>$$\log_a P = \dfrac{\log P}{\log a}$$</div><p class='tc-ojo'>$\log (P + Q)$ no es $\log P + \log Q$.</p>`]],
 e:[
 ["Con la definición", ...I("Calcula sin calculadora:", [[R`$\log_3 81$`,R`$3^4 = 81$: es <b>4</b>.`],[R`$\log_2 \dfrac{1}{32}$`,R`$2^{-5} = \dfrac{1}{32}$: es <b>−5</b>.`],[R`$\log 0,001$`,R`$10^{-3} = 0,001$: es <b>−3</b>.`],[R`$\log_4 2$`,R`$4^{\frac{1}{2}} = \sqrt{4} = 2$: es $\dfrac{1}{2}$.`]])],
 ["Hallar la x", ...I("Halla $x$:", [[R`$\log_x \dfrac{1}{9} = -2$`,R`$x^{-2} = \dfrac{1}{9} = 3^{-2}$: $x = 3$`],[R`$\log_3 x = 4$`,R`$x = 3^4 = 81$`],[R`$\log_{\frac{1}{2}} 8 = x$`,R`$\left(\dfrac{1}{2}\right)^x = 8$, es decir, $2^{-x} = 2^3$: $x = -3$`]])],
 ["Usar las propiedades", R`Sabiendo que $\log 2 \approx 0,301$ y $\log 3 \approx 0,477$, calcula: <ol><li>a) $\log 12$</li><li>b) $\log 5$</li><li>c) $\log \sqrt{6}$</li></ol>`, [R`a) $12 = 2^2 \cdot 3$. Logaritmo de un producto y de una potencia.$$2 \cdot 0,301 + 0,477 = 1,079$$`, R`b) $5 = \dfrac{10}{2}$. Logaritmo de un cociente.$$\log 10 - \log 2 \approx 1 - 0,301 = 0,699$$`, R`c) $\sqrt{6} = 6^{\frac{1}{2}}$.$$\dfrac{1}{2} \cdot (0,301 + 0,477) = \dfrac{0,778}{2} = 0,389$$`]],
 ["Un solo logaritmo", R`Escribe con un solo logaritmo y calcula: $\;2\log 5 + \log 12 - \log 3$`, [R`El número de delante pasa al exponente.$$\log 5^2 + \log 12 - \log 3$$`, R`Suma: producto. Resta: cociente.$$\log \dfrac{25 \cdot 12}{3} = \log 100 = 2$$`]]],
 o:[[1,2],[3,4]],
 c:[
 I("Calcula sin calculadora:", [[R`$\log_2 64$`,"$6$"],[R`$\log 10\,000$`,"$4$"],[R`$\log_7 1$`,"$0$"],[R`$\log_5 5$`,"$1$"]]),
 I("Calcula sin calculadora:", [[R`$\log_3 \dfrac{1}{9}$`,"$-2$"],[R`$\log_9 3$`,R`$\dfrac{1}{2}$`],[R`$\log_2 \sqrt{8}$`,R`$\sqrt{8} = 2^{\frac{3}{2}}$: es $\dfrac{3}{2}$.`]]),
 I("Halla $x$:", [[R`$\log_2 x = 5$`,"$x = 2^5 = 32$"],[R`$\log_x 125 = 3$`,R`$x^3 = 125$: $x = 5$`],[R`$\log x = -1$`,R`$x = 10^{-1} = 0,1$`]]),
 I("¿Se cumple siempre, a veces o nunca, con $x > 0$?", [[R`$\sqrt{9x} = 3\sqrt{x}$`,"<b>Siempre</b>: es la raíz de un producto"],[R`$\sqrt{x + 9} = \sqrt{x} + 3$`,R`Elevo al cuadrado: $x + 9 = x + 6\sqrt{x} + 9$. Sale $x = 0$: <b>nunca</b>`],[R`$(x^2)^3 = x^5$`,"$x^6 = x^5$: <b>a veces</b>, solo con $x = 1$"],[R`$\log (100x) = 2 + \log x$`,R`$\log 100 = 2$: <b>siempre</b>`]]),
 [R`Escribe con un solo logaritmo y calcula: $\;\log 8 + \log 125$`, [R`$$\log (8 \cdot 125) = \log 1000 = 3$$`]],
 [R`Escribe con un solo logaritmo y calcula: $\;\log_2 48 - \log_2 3$`, [R`$$\log_2 \dfrac{48}{3} = \log_2 16 = 4$$`]],
 [R`Calcula $\log_5 30$ con la calculadora, con dos decimales.`, [R`Cambio de base.$$\log_5 30 = \dfrac{\log 30}{\log 5} \approx \dfrac{1,4771}{0,6990} \approx 2,11$$`]],
 [R`El pH de un líquido es $\text{pH} = -\log h$, donde $h$ es la concentración de hidrógeno. Un refresco tiene $h = 0,001$. ¿Cuál es su pH?`, [R`$$-\log 0,001 = -(-3) = 3$$El pH del refresco es <b>3</b>.`]]]}
]);
})();
window.TEMA.num = 2;
