/* 1.º Bach. Ciencias · Funciones: apartado 5, que no está en Sociales */
(function(){
var R = String.raw, I = K.it, F = K.fl, C = K.co, A = K.ra, O = K.ob, V = window.TEMA, D = Math.PI / 180;
function gr(f, c){ return ["f", function(x){ return f(x * D); }, 0, 360, {c: c}]; }
K.tema(V.curso, V.pagina, V.tema, V.intro, [
{t:"Funciones trigonométricas", d:"Gráfica, periodo y amplitud. Las inversas.",
 tp:[
 ["Seno, coseno y tangente", C(["Características", TABLA([["","$\\sen x$","$\\cos x$","$\\tg x$"],["Dominio","$\\mathbb{R}$","$\\mathbb{R}$","$\\cos x \\ne 0$"],["Recorrido","$[-1, 1]$","$[-1, 1]$","$\\mathbb{R}$"],["Periodo","$2\\pi$","$2\\pi$","$\\pi$"],["Simetría","impar","par","impar"]])]) + O(R`Periodo: lo que tarda la gráfica en <b>repetirse</b>. La tangente tiene asíntotas verticales donde $\cos x = 0$.`),
  {x:[0,360,90],y:[-2,2,1],letra:30,alt:"Seno en azul y coseno en rojo, de 0° a 360°",e:[gr(Math.sin,"azul"),gr(Math.cos,"rojo"),["t",120,1.25,"sen x",{c:"azul"}],["t",318,1.25,"cos x",{c:"rojo"}]]},
  [["Leer la gráfica", ...I("Con las gráficas del seno y del coseno, entre 0 y $2\\pi$, di:", [["dónde crece el seno",R`En $\left(0, \dfrac{\pi}{2}\right)$ y en $\left(\dfrac{3\pi}{2}, 2\pi\right)$`],["el máximo y el mínimo del seno",R`Máximo $\left(\dfrac{\pi}{2}, 1\right)$ y mínimo $\left(\dfrac{3\pi}{2}, -1\right)$`],["dónde es negativo el coseno",R`En $\left(\dfrac{\pi}{2}, \dfrac{3\pi}{2}\right)$`]])],
   ["Dominio", R`Halla el dominio de $\;f(x) = \dfrac{1}{1 - \sen x}$.`, [R`El denominador no puede ser 0.$$\sen x = 1$$$$x = \dfrac{\pi}{2} + 2\pi k$$`, R`El dominio es $\mathbb{R}$ menos esos puntos, con $k$ entero.`]]]],
 ["Amplitud y periodo", F(["Amplitud: $|A|$", "Periodo: $2\\pi$ entre $|B|$", "Subo o bajo $C$", "Dibujo un periodo"]) + C(["$y = A\\sen(Bx) + C$", R`$$T = \dfrac{2\pi}{|B|}$$Va de $C - |A|$ a $C + |A|$.`], ["Para dibujar", "Parto el periodo en cuatro trozos iguales y calculo la función en cada marca."]) + O("Con el coseno es igual. Cuanto mayor es $B$, más apretadas están las ondas."),
  {x:[0,360,90],y:[-2,2,1],letra:30,alt:"Seno de x y 2 por seno de 2x",e:[gr(Math.sin,"gris"),gr(function(x){ return 2 * Math.sin(2 * x); },"azul"),["t",100,1.7,"2 sen 2x",{c:"azul",a:"start"}]]},
  [["De la fórmula a la gráfica", R`Halla la amplitud, el periodo y el recorrido de $\;y = 3\cos 2x - 1$, y los puntos para dibujar un periodo.`, [R`Amplitud 3.$$T = \dfrac{2\pi}{2} = \pi$$`, R`Va de $-1 - 3$ a $-1 + 3$: recorrido $[-4, 2]$.`, TABLA([["$x$","$0$",R`$\dfrac{\pi}{4}$`,R`$\dfrac{\pi}{2}$`,R`$\dfrac{3\pi}{4}$`,"$\\pi$"],["$y$","$2$","$-1$","$-4$","$-1$","$2$"]])], {x:[0,180,45],y:[-5,3,1],alt:"3 coseno de 2x, menos 1",e:[["f",function(x){ return 3 * Math.cos(2 * x * D) - 1; },0,180]]}],
   ["De la gráfica a la fórmula", "Una onda del tipo $y = A\\sen(Bx) + C$ va de 1 a 7 y se repite cada 4 unidades. Halla $A$, $B$ y $C$, con $A$ y $B$ positivos.", [R`$C$ está en el medio y $A$ es lo que sube desde ahí.$$C = \dfrac{1 + 7}{2} = 4 \qquad A = 7 - 4 = 3$$`, R`$$\dfrac{2\pi}{B} = 4$$$$B = \dfrac{\pi}{2}$$`, R`$$y = 3\sen \dfrac{\pi x}{2} + 4$$`]]]],
 ["Arco seno, arco coseno y arco tangente", F(["¿Qué ángulo tiene esa razón?", "Lo busco en su recorrido"]) + C(["Recorridos", TABLA([[R`$\operatorname{arcsen} x$`,R`$\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$`],[R`$\arccos x$`,"$[0, \\pi]$"],[R`$\arctg x$`,R`$\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$`]])], ["Dominios", R`Arco seno y arco coseno: $[-1, 1]$.<br>Arco tangente: $\mathbb{R}$.`]) + O("En la calculadora, $\\sen^{-1}$ es el arco seno, no $1$ entre el seno."), 0,
  [["Calcular", ...I("Calcula en radianes:", [[R`$\operatorname{arcsen} \dfrac{1}{2}$`,R`$\dfrac{\pi}{6}$`],[R`$\arccos\left(-\dfrac{\sqrt{2}}{2}\right)$`,R`Entre 0 y $\pi$, segundo cuadrante: $\dfrac{3\pi}{4}$`],[R`$\arctg(-1)$`,R`$-\dfrac{\pi}{4}$`]])],
   ["Función inversa", R`Halla la inversa de $\;f(x) = 2\sen x + 1$, con $x$ en $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$, y su dominio.`, [R`$$y = 2\sen x + 1$$$$\sen x = \dfrac{y - 1}{2}$$`, R`$$f^{-1}(x) = \operatorname{arcsen} \dfrac{x - 1}{2}$$`, R`$$-1 \le \dfrac{x - 1}{2} \le 1$$$$-1 \le x \le 3$$Dominio $[-1, 3]$.`]]]]],
 ojo:{ojo:["La calculadora, en RAD para dibujar estas funciones."], truco:["El coseno es el seno adelantado 90°: la misma onda, empezando arriba."]},
 c:[
 I("Halla la amplitud y el periodo:", [[R`$y = 4\sen x$`,R`Amplitud 4, periodo $2\pi$`],[R`$y = \cos 3x$`,R`Amplitud 1, periodo $\dfrac{2\pi}{3}$`],[R`$y = -2\sen \dfrac{x}{2}$`,R`Amplitud 2, periodo $4\pi$`]]),
 I("Halla el recorrido:", [[R`$y = \sen x + 5$`,"$[4, 6]$"],[R`$y = 2 - 3\cos x$`,"$[-1, 5]$"],[R`$y = \sen^2 x$`,"$[0, 1]$"]]),
 [R`Halla el dominio de $\;f(x) = \tg 2x$.`, [R`$$\cos 2x = 0$$$$2x = \dfrac{\pi}{2} + \pi k$$$$x = \dfrac{\pi}{4} + \dfrac{\pi k}{2}$$`, R`El dominio es $\mathbb{R}$ menos esos puntos, con $k$ entero.`]],
 [R`Da los puntos para dibujar un periodo de $\;y = 2\sen x + 1$.`, [R`Amplitud 2, periodo $2\pi$ y recorrido $[-1, 3]$.`, TABLA([["$x$","$0$",R`$\dfrac{\pi}{2}$`,"$\\pi$",R`$\dfrac{3\pi}{2}$`,"$2\\pi$"],["$y$","$1$","$3$","$1$","$-1$","$1$"]])], {x:[0,360,90],y:[-2,4,1],alt:"2 seno de x, más 1",e:[gr(function(x){ return 2 * Math.sin(x) + 1; },"azul")]}],
 I("Calcula en radianes:", [[R`$\operatorname{arcsen}(-1)$`,R`$-\dfrac{\pi}{2}$`],[R`$\arccos 0$`,R`$\dfrac{\pi}{2}$`],[R`$\arctg \sqrt{3}$`,R`$\dfrac{\pi}{3}$`]]),
 I("Di si es par, impar o ninguna de las dos:", [[R`$f(x) = x \cdot \sen x$`,R`$f(-x) = (-x)(-\sen x) = f(x)$: par`],[R`$f(x) = \sen x + \cos x$`,R`$f(-x) = -\sen x + \cos x$: ninguna`]]),
 [R`La altura de la marea, en metros, es $\;h(t) = 1,5\cos \dfrac{\pi t}{6} + 2$, con $t$ en horas. Halla la altura máxima y la mínima, y cada cuánto se repite.`, [R`Máxima: $2 + 1,5 = 3,5$ m. Mínima: $2 - 1,5 = 0,5$ m.`, R`$$T = \dfrac{2\pi}{\pi/6} = 12$$Se repite cada <b>12 horas</b>.`]],
 [R`Halla la inversa de $\;f(x) = \arctg(x + 2)$.`, [R`$$y = \arctg(x + 2)$$$$\tg y = x + 2$$`, R`$$f^{-1}(x) = \tg x - 2$$con $x$ en $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$.`]]]}
]);
V.apartados = V.apartados.concat(window.TEMA.apartados); window.TEMA = V;
window.SESION_EXTRA = {e: [
 ["¿Cuántos grados son $\\dfrac{3\\pi}{2}$ rad?", "$270°$"],
 ["¿Cuánto vale $\\operatorname{sen} 270°$?", "$-1$"],
 ["¿Entre qué valores está siempre el coseno?", "Entre $-1$ y $1$"],
 ["Calcula $2\\pi : 4$", "$\\dfrac{\\pi}{2}$"]],
m: [
 ["Halla el periodo de $y = \\operatorname{sen} 4x$.", ["$T = 4 \\cdot 2\\pi$", "$T = 8\\pi$"], 1, ["$T = \\dfrac{2\\pi}{4}$", "$T = \\dfrac{\\pi}{2}$"], "Al multiplicar la $x$ por 4, la onda se repite antes: se divide."],
 ["Halla el recorrido de $y = 3\\operatorname{sen} x + 2$.", ["El seno va de $-1$ a $1$", "Recorrido $[-3, 3]$"], 2, ["Recorrido $[-3 + 2, \\; 3 + 2] = [-1, 5]$"], "Falta subir las 2 unidades."]]};
})();
