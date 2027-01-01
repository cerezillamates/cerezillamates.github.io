/* 1.º Bach. Ciencias · Derivadas: apartado 5, que no está en Sociales */
(function(){
var R = String.raw, I = K.it, F = K.fl, C = K.co, A = K.ra, O = K.ob, V = window.TEMA;
K.tema(V.curso, V.pagina, V.tema, V.intro, [
{t:"Derivadas de seno, coseno y tangente", d:"Con la regla de la cadena, la recta tangente y los extremos.",
 tp:[
 ["La tabla", C(["Seno, coseno y tangente", TABLA([["$f(x)$","$f'(x)$"],[R`$\sen u$`,R`$u' \cdot \cos u$`],[R`$\cos u$`,R`$-u' \cdot \sen u$`],[R`$\tg u$`,R`$\dfrac{u'}{\cos^2 u}$`]])], ["Las inversas", TABLA([["$f(x)$","$f'(x)$"],[R`$\operatorname{arcsen} u$`,R`$\dfrac{u'}{\sqrt{1 - u^2}}$`],[R`$\arccos u$`,R`$\dfrac{-u'}{\sqrt{1 - u^2}}$`],[R`$\arctg u$`,R`$\dfrac{u'}{1 + u^2}$`]])]) + O(R`El signo menos es del <b>coseno</b>. Otra forma: $(\tg u)' = u'(1 + \tg^2 u)$. Siempre en radianes.`), 0,
  [["Con la tabla y la cadena", ...I("Deriva:", [[R`$f(x) = \sen 3x$`,R`$f'(x) = 3\cos 3x$`],[R`$f(x) = \cos(x^2 + 1)$`,R`$f'(x) = -2x\sen(x^2 + 1)$`],[R`$f(x) = \tg 5x$`,R`$f'(x) = \dfrac{5}{\cos^2 5x}$`],[R`$f(x) = \arctg x^2$`,R`$f'(x) = \dfrac{2x}{1 + x^4}$`]])],
   ["El cuadrado no es lo mismo fuera que dentro", ...I("Deriva:", [[R`$f(x) = \sen^2 x$`,R`Fuera está el cuadrado: $f'(x) = 2\sen x \cos x = \sen 2x$`],[R`$f(x) = \sen x^2$`,R`Fuera está el seno: $f'(x) = 2x\cos x^2$`]])]]],
 ["Producto, cociente y cadena", F(["¿Cuál es la última operación?", "Su regla", "Cadena en cada trozo", "Simplifico"]) + C(["Para simplificar", R`$$\sen^2 x + \cos^2 x = 1$$$$2\sen x \cos x = \sen 2x$$`], ["De fuera adentro", R`En $e^{\cos 2x}$: primero la exponencial, después el coseno y al final $2x$.`]), 0,
  [["Producto", R`Deriva y simplifica: $\;f(x) = e^x(\sen x - \cos x)$`, [R`$$f'(x) = e^x(\sen x - \cos x) + e^x(\cos x + \sen x)$$`, R`$$f'(x) = 2e^x\sen x$$`]],
   ["Cociente", R`Deriva y simplifica: $\;f(x) = \dfrac{\cos x}{1 + \sen x}$`, [R`$$f'(x) = \dfrac{-\sen x(1 + \sen x) - \cos x \cdot \cos x}{(1 + \sen x)^2}$$`, R`$$\dfrac{-\sen x - \sen^2 x - \cos^2 x}{(1 + \sen x)^2} = \dfrac{-(1 + \sen x)}{(1 + \sen x)^2}$$`, R`$$f'(x) = \dfrac{-1}{1 + \sen x}$$`]],
   ["Varias cadenas seguidas", ...I("Deriva:", [[R`$f(x) = e^{\cos 2x}$`,R`$f'(x) = -2\sen 2x \cdot e^{\cos 2x}$`],[R`$f(x) = \ln(\sen x)$`,R`$f'(x) = \dfrac{\cos x}{\sen x} = \operatorname{cotg} x$`],[R`$f(x) = \cos^3 2x$`,R`$f'(x) = 3\cos^2 2x \cdot (-2\sen 2x) = -6\cos^2 2x \cdot \sen 2x$`]])]]],
 ["Tangente y extremos", F(["Derivo", "$f'(x) = 0$ en el intervalo", "Signo de $f'$", "Crece, decrece, extremos"]) + C(["Recta tangente", R`$$y - f(a) = f'(a)(x - a)$$`], ["En un intervalo cerrado", "Para el máximo y el mínimo absolutos comparo también los <b>extremos del intervalo</b>."]), 0,
  [["Recta tangente", R`Halla la recta tangente a $\;f(x) = x + \sen 2x\;$ en $x = 0$.`, [R`$$f(0) = 0 \qquad f'(x) = 1 + 2\cos 2x$$$$f'(0) = 1 + 2 = 3$$`, R`$$y = 3x$$`]],
   ["Monotonía y extremos", R`Estudia la monotonía y los extremos relativos de $\;f(x) = x - 2\sen x\;$ en $(0, 2\pi)$.`, [R`$$f'(x) = 1 - 2\cos x = 0$$$$\cos x = \dfrac{1}{2}$$$$x = \dfrac{\pi}{3} \qquad x = \dfrac{5\pi}{3}$$`, TABLA([["$x$",R`$\left(0, \dfrac{\pi}{3}\right)$`,R`$\left(\dfrac{\pi}{3}, \dfrac{5\pi}{3}\right)$`,R`$\left(\dfrac{5\pi}{3}, 2\pi\right)$`],["$f'(x)$","−","+","−"],["$f(x)$","↘","↗","↘"]]), R`Crece en $\left(\dfrac{\pi}{3}, \dfrac{5\pi}{3}\right)$. Decrece en $\left(0, \dfrac{\pi}{3}\right)$ y en $\left(\dfrac{5\pi}{3}, 2\pi\right)$.`, R`Mínimo relativo:$$\left(\dfrac{\pi}{3}, \dfrac{\pi}{3} - \sqrt{3}\right)$$Máximo relativo:$$\left(\dfrac{5\pi}{3}, \dfrac{5\pi}{3} + \sqrt{3}\right)$$`]]]]],
 ojo:{ojo:["La derivada del coseno lleva un menos; la del seno, no."], truco:[R`$\sen^2 x$ es $(\sen x)^2$: escríbelo así antes de derivar.`]},
 c:[
 I("Deriva:", [[R`$f(x) = 3\sen x - 2\cos x$`,R`$f'(x) = 3\cos x + 2\sen x$`],[R`$f(x) = \sen(4x - 1)$`,R`$f'(x) = 4\cos(4x - 1)$`],[R`$f(x) = \cos \dfrac{x}{2}$`,R`$f'(x) = -\dfrac{1}{2}\sen \dfrac{x}{2}$`]]),
 I("Deriva:", [[R`$f(x) = \cos^2 x$`,R`$f'(x) = -2\cos x \sen x = -\sen 2x$`],[R`$f(x) = \arctg 3x$`,R`$f'(x) = \dfrac{3}{1 + 9x^2}$`],[R`$f(x) = \operatorname{arcsen} 2x$`,R`$f'(x) = \dfrac{2}{\sqrt{1 - 4x^2}}$`]]),
 [R`Deriva y simplifica: $\;f(x) = x\sen x + \cos x$`, [R`$$f'(x) = \sen x + x\cos x - \sen x = x\cos x$$`]],
 [R`Con la regla del cociente, comprueba que la derivada de $\;\tg x = \dfrac{\sen x}{\cos x}\;$ es $\dfrac{1}{\cos^2 x}$.`, [R`$$\dfrac{\cos x \cdot \cos x - \sen x \cdot (-\sen x)}{\cos^2 x}$$`, R`$$\dfrac{\cos^2 x + \sen^2 x}{\cos^2 x} = \dfrac{1}{\cos^2 x}$$`]],
 I("Deriva:", [[R`$f(x) = e^{\sen x}$`,R`$f'(x) = \cos x \cdot e^{\sen x}$`],[R`$f(x) = \ln(\cos x)$`,R`$f'(x) = \dfrac{-\sen x}{\cos x} = -\tg x$`],[R`$f(x) = \sqrt{\sen x}$`,R`$f'(x) = \dfrac{\cos x}{2\sqrt{\sen x}}$`]]),
 [R`Halla la recta tangente a $\;f(x) = \cos x\;$ en $x = \dfrac{\pi}{2}$.`, [R`$$f\left(\dfrac{\pi}{2}\right) = 0 \qquad f'(x) = -\sen x$$$$f'\left(\dfrac{\pi}{2}\right) = -1$$`, R`$$y = -x + \dfrac{\pi}{2}$$`]],
 [R`Halla los extremos relativos de $\;f(x) = \sen x + \cos x\;$ en $(0, 2\pi)$.`, [R`$$f'(x) = \cos x - \sen x = 0$$$$\tg x = 1$$$$x = \dfrac{\pi}{4} \qquad x = \dfrac{5\pi}{4}$$`, R`$f'$ pasa de positiva a negativa en $\dfrac{\pi}{4}$ y de negativa a positiva en $\dfrac{5\pi}{4}$.`, R`Máximo relativo $\left(\dfrac{\pi}{4}, \sqrt{2}\right)$ y mínimo relativo $\left(\dfrac{5\pi}{4}, -\sqrt{2}\right)$.`]],
 [R`Dos lados de un triángulo miden 6 cm y 10 cm. ¿Qué ángulo tienen que formar para que el área sea máxima?`, [R`$$A(x) = \dfrac{1}{2} \cdot 6 \cdot 10 \cdot \sen x = 30\sen x$$con $x$ en $(0, \pi)$.`, R`$$A'(x) = 30\cos x = 0$$$$x = \dfrac{\pi}{2}$$`, R`Antes de $\dfrac{\pi}{2}$ crece y después decrece: es el máximo. Tienen que formar <b>90°</b>, y el área es de 30 cm².`]]]}
]);
V.apartados = V.apartados.concat(window.TEMA.apartados); window.TEMA = V;
window.SESION_EXTRA = {e: [
 ["Deriva $f(x) = (3x + 1)^2$", "$f'(x) = 6(3x + 1)$"],
 ["¿Cuánto vale $\\cos 0$?", "$1$"],
 ["¿Cuánto vale $\\operatorname{sen}^2 x + \\cos^2 x$?", "$1$"],
 ["Deriva $f(x) = e^{2x}$", "$f'(x) = 2e^{2x}$"]],
m: [
 ["Deriva $f(x) = \\operatorname{sen} 2x$.", ["La derivada del seno es el coseno", "$f'(x) = \\cos 2x$"], 2, ["$f'(x) = 2\\cos 2x$"], "Falta multiplicar por la derivada de lo de dentro."],
 ["Deriva $f(x) = \\cos^2 x$.", ["$f'(x) = 2\\cos x$", "No hay nada más que derivar"], 2, ["Falta la derivada del coseno", "$f'(x) = 2\\cos x \\cdot (-\\operatorname{sen} x)$"], "Es $(\\cos x)^2$: dentro del cuadrado está el coseno."]]};
})();
