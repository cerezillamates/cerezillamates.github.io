/* 4.º ESO B · Ampliación: lo que no entra en los temas */
(function(){
var I = K.it, R = String.raw;
K.tema("4.º ESO B", "4eso.html", "Ampliación", "Radicales con letras y de distinto índice.", [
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
 [R`Escribe con una sola raíz: $\;\sqrt{2\sqrt{2\sqrt{2}}}$`, [R`De dentro afuera.$$2\sqrt{2} = \sqrt{2^3}$$$$\sqrt{\sqrt{2^3}} = \sqrt[4]{2^3}$$`, R`$$2\sqrt[4]{2^3} = \sqrt[4]{2^4 \cdot 2^3} = \sqrt[4]{2^7}$$`, R`$$\sqrt{\sqrt[4]{2^7}} = \sqrt[8]{2^7}$$`]]]}
]);
TEMA.control = null; TEMA.num = 11;
})();
