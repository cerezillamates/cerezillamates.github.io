/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,"¿Cuántos grados son $\\dfrac{5\\pi}{6}$ rad?",[R`$$\dfrac{5 \cdot 180}{6} = 150$$`],"Radianes",150,"°",R`Cambia $\pi$ por 180°.`);
B(1,R`Si $\sen \alpha < 0$ y $\tg \alpha > 0$, $\alpha$ está en el…`,["Seno negativo: 3.º o 4.º. Tangente positiva: 1.º o 3.º."],"Cuadrante",["tercer cuadrante","segundo cuadrante","cuarto cuadrante"],"","Mira los dos signos a la vez.");
B(1,R`¿Cuánto vale $\cos \dfrac{2\pi}{3}$? Da el resultado con decimales.`,[R`$$-\cos \dfrac{\pi}{3} = -0,5$$`],"Reducir",-0.5,"","Segundo cuadrante.");
B(1,R`Si $\cos \alpha = 0,6$ y $\alpha$ está en el cuarto cuadrante, ¿cuánto vale $\sen \alpha$?`,[R`$$\sen \alpha = -\sqrt{1 - 0,36} = -0,8$$`],"Sabiendo una razón",-0.8,"","En el cuarto, el seno es negativo.");
B(1,R`$\cos(\pi - \alpha)$ es igual que…`,["Segundo cuadrante: el coseno cambia de signo."],"Reducir",[R`$-\cos \alpha$`,R`$\cos \alpha$`,R`$\sen \alpha$`],"","Dibuja los dos puntos.");
B(2,R`$\cos(a + b)$ es igual a…`,["En el coseno, el signo cambia."],"Suma",[R`$\cos a \cos b - \sen a \sen b$`,R`$\cos a \cos b + \sen a \sen b$`,R`$\cos a + \cos b$`],"",R`Prueba con $a = b = 90^\circ$.`);
B(2,R`$\alpha$ es agudo y $\sen \alpha = 0,6$. ¿Cuánto vale $\sen 2\alpha$?`,[R`$\cos \alpha = 0,8$$$2 \cdot 0,6 \cdot 0,8 = 0,96$$`],"Ángulo doble",0.96,"","Primero, el coseno.");
B(2,R`Si $\cos \alpha = 0,8$, ¿cuánto vale $\cos 2\alpha$?`,[R`$$0,64 - 0,36 = 0,28$$`],"Ángulo doble",0.28,"",R`$\cos^2 \alpha - \sen^2 \alpha$`);
B(2,R`Si $\tg \alpha = 3$, ¿cuánto vale $\tg 2\alpha$? Da el resultado con decimales.`,[R`$$\dfrac{6}{1 - 9} = -0,75$$`],"Ángulo doble",-0.75,"","Abajo va 1 menos el cuadrado.");
B(2,R`$\dfrac{\sen 2\alpha}{2\cos \alpha}$ es igual a…`,[R`$$\dfrac{2\sen \alpha \cos \alpha}{2\cos \alpha} = \sen \alpha$$`],"Simplificar",[R`$\sen \alpha$`,R`$\tg \alpha$`,"$1$"],"","Desarrolla el ángulo doble.");
B(3,R`Las soluciones de $\cos x = \dfrac{1}{2}$ entre 0° y 360° son…`,["Coseno positivo: primer y cuarto cuadrante."],"Una sola razón",["60° y 300°","60° y 120°","30° y 330°"],"","¿En qué cuadrantes es positivo?");
B(3,R`¿Cuántas soluciones tiene $\sen x = 1,5$?`,["El seno nunca pasa de 1: ninguna."],"Una sola razón",0,"","¿Entre qué valores está el seno?");
B(3,R`¿Cuál es la menor solución positiva de $\tg x = 1$, en grados?`,["45°"],"Una sola razón",45,"°","Los dos catetos iguales.");
B(3,R`Para resolver $\sen 2x = \cos x$, lo primero es…`,["Así queda todo en función de $x$ y se saca factor común."],"Ángulo doble",[R`cambiar $\sen 2x$ por $2\sen x \cos x$`,"dividir entre 2",R`dividir entre $\cos x$`],"","Quiero un solo ángulo.");
B(3,R`Si $\sen^2 x = \sen x$, ¿cuál de estos ángulos <b>no</b> es solución?`,[R`$\sen x = 0$ o $\sen x = 1$. Con 270° el seno es $-1$.`],"Segundo grado",["270°","90°","180°"],"","Saca factor común.");
B(4,R`En un triángulo, $a = 8$ cm, $A = 30^\circ$ y $B = 90^\circ$. ¿Cuánto mide $b$?`,[R`$$\dfrac{b}{1} = \dfrac{8}{0,5}$$$$b = 16$$`],"Teorema del seno",16,"cm",R`$\dfrac{a}{\sen A} = \dfrac{b}{\sen B}$`);
B(4,"Dos lados miden 3 cm y 8 cm y forman 60°. ¿Cuánto mide el tercero?",[R`$$9 + 64 - 48 \cdot 0,5 = 49$$$$\sqrt{49} = 7$$`],"Teorema del coseno",7,"cm","Dos lados y su ángulo: coseno.");
B(4,"Sé los tres lados y quiero un ángulo. Uso…",["Es la fórmula que relaciona los tres lados con un ángulo."],"¿Seno o coseno?",["el teorema del coseno","el teorema del seno","Pitágoras"],"","Para el seno hace falta ya un ángulo.");
B(4,"Un triángulo tiene dos lados de 10 cm y 6 cm que forman 150°. ¿Cuál es su área, en cm²?",[R`$$\dfrac{1}{2} \cdot 10 \cdot 6 \cdot \sen 150^\circ = 15$$`],"Área",15,"cm²",R`$\sen 150^\circ = \sen 30^\circ$`);
B(4,"Los lados miden 3, 5 y 7 cm. ¿Cuántos grados mide el ángulo mayor?",[R`$$\cos A = \dfrac{9 + 25 - 49}{30} = -0,5$$$$A = 120^\circ$$`],"Teorema del coseno",120,"°","Enfrente del lado de 7.");
})();
