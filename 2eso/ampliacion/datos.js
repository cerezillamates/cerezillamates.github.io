/* 2.º ESO · Ampliación: lo que no entra en los temas. Mismo formato que 2eso/funciones */
(function(){
var I = K.it, R = String.raw;
K.tema("2.º ESO", "2eso.html", "Ampliación", "Simplificar fracciones algebraicas.", [
{t:"Simplificar fracciones algebraicas", d:"Descomponer arriba y abajo y tachar los factores repetidos.",
 f:[
 ["Simplificar", R`<p>Una <b>fracción algebraica</b> tiene letras en el denominador. Se simplifica como las de números.</p><ol><li><b>Descompongo</b> arriba y abajo: factor común e identidades.</li><li><b>Tacho</b> lo que multiplica a todo.</li></ol>$$\dfrac{3x^2 + 6x}{5x + 10} = \dfrac{3x(x + 2)}{5(x + 2)} = \dfrac{3x}{5}$$<p>Con tres términos, miro si es un <b>cuadrado</b>: $x^2$, $3^2$ y el doble, $2 \cdot x \cdot 3$.</p>$$x^2 - 6x + 9 = (x - 3)^2$$<p class="tc-ojo">Los sumandos no se tachan: en $\dfrac{x + 5}{x}$ no se simplifica nada.</p>`]],
 e:[
 ["Con factor común", ...I("Simplifica:", [[R`$\dfrac{x}{x^2 + 2x}$`, R`$\dfrac{x}{x(x + 2)} = \dfrac{1}{x + 2}$`],[R`$\dfrac{2x^2 - 2x}{2x^3}$`, R`$\dfrac{2x(x - 1)}{2x^3} = \dfrac{x - 1}{x^2}$`],[R`$\dfrac{2x^2 + 10x}{3x^3 + 15x^2}$`, R`$\dfrac{2x(x + 5)}{3x^2(x + 5)} = \dfrac{2}{3x}$`]])],
 ["Con una identidad", R`Simplifica:$$\dfrac{x^2 + 5x}{x^2 - 25}$$`, ["Arriba, factor común. Abajo, resta de cuadrados." + R`$$= \dfrac{x(x + 5)}{(x + 5)(x - 5)}$$`, R`$$= \dfrac{x}{x - 5}$$`]]],
 o:[[1,2]],
 c:[
 I("Simplifica:", [[R`$\dfrac{6x}{9x^2}$`, R`$\dfrac{2}{3x}$`],[R`$\dfrac{10x^3}{5x}$`, R`$2x^2$`]]),
 I("Simplifica:", [[R`$\dfrac{5x - 15}{x - 3}$`, R`$\dfrac{5(x - 3)}{x - 3} = 5$`],[R`$\dfrac{x^2 + 4x}{x + 4}$`, R`$\dfrac{x(x + 4)}{x + 4} = x$`]]),
 I("¿Se puede simplificar? Si se puede, hazlo.", [[R`$\dfrac{x + 3}{x}$`, "<b>No</b>: la $x$ de arriba es un sumando."],[R`$\dfrac{3x}{x}$`, "<b>Sí</b>: queda 3."],[R`$\dfrac{x^2 + x}{x}$`, R`<b>Sí</b>: $\dfrac{x(x + 1)}{x} = x + 1$`]]),
 [R`Simplifica:$$\dfrac{3a}{3a^2 + 6a}$$`, [R`$$= \dfrac{3a}{3a(a + 2)}$$`, R`$$= \dfrac{1}{a + 2}$$`]],
 [R`Simplifica:$$\dfrac{x^2 - 16}{3x + 12}$$`, [R`$$= \dfrac{(x + 4)(x - 4)}{3(x + 4)}$$`, R`$$= \dfrac{x - 4}{3}$$`]],
 [R`Simplifica:$$\dfrac{x^2 + 2x + 1}{x^2 + x}$$`, [R`$$= \dfrac{(x + 1)^2}{x(x + 1)}$$`, R`$$= \dfrac{x + 1}{x}$$`]],
 [R`Simplifica:$$\dfrac{x^2 - 9}{x^2 - 6x + 9}$$`, [R`$$= \dfrac{(x + 3)(x - 3)}{(x - 3)^2}$$`, R`$$= \dfrac{x + 3}{x - 3}$$`]],
 [R`Simplifica:$$\dfrac{2x^2 - 8}{2x^2 - 8x + 8}$$`, ["Primero, factor común 2." + R`$$= \dfrac{2(x^2 - 4)}{2(x^2 - 4x + 4)}$$`, R`$$= \dfrac{(x + 2)(x - 2)}{(x - 2)^2} = \dfrac{x + 2}{x - 2}$$`]]]}
]);
TEMA.control = null; TEMA.num = 14;
})();
