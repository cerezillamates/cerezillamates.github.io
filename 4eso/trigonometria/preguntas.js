/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
function T(b, c, N, a, o){ return G.f([["p", [[0,0],[b,0],[0,c]], {lados: N}], ["r", [0,0],[b,0],[0,c]]].concat(a ? [["g", [b,0],[0,0],[0,c], a, o ? {sep: o} : {}]] : [])); }
B(1,R`¿Cuánto vale $\sen \alpha$?`,[R`$$\sen \alpha = \dfrac{3}{5}$$`],"Definición",[R`$\dfrac{3}{5}$`,R`$\dfrac{4}{5}$`,R`$\dfrac{3}{4}$`],"","Opuesto entre hipotenusa.",T(4,3,["4","5","3"],"α"));
B(1,R`Si $\cos \alpha = 0,6$ y $\alpha$ es agudo, ¿cuánto vale $\sen \alpha$?`,[R`$$\sen \alpha = \sqrt{1 - 0,36} = 0,8$$`],"Relación fundamental",0.8,"",R`$\sen^2 \alpha + \cos^2 \alpha = 1$`);
B(1,R`Si $\sen \alpha = \dfrac{1}{2}$ y $\alpha$ es agudo, $\tg \alpha$ vale…`,["Es el ángulo de 30°."],"Ángulos de 30°, 45° y 60°",[R`$\dfrac{\sqrt{3}}{3}$`,R`$\sqrt{3}$`,"$1$"],"","¿Qué ángulo es?");
B(1,R`¿Qué ángulo agudo tiene $\tg \alpha = 1$? Da los grados.`,["45°"],"Ángulos de 30°, 45° y 60°",45,"°","Los dos catetos son iguales.");
B(1,"¿Cuál de estos números no puede ser el seno de un ángulo?",["El seno está entre −1 y 1."],"Valores posibles",["$1,3$","$0,99$",R`$\dfrac{2}{3}$`],"","La hipotenusa es el lado mayor.");
B(2,"¿Cuánto mide $x$, en cm? Redondea a las décimas.",[R`$$x = 20 \cdot \sen 35^\circ \approx 11,47$$Redondeado, <b>11,5 cm</b>.`],"Hallar un lado",11.5,"cm","Opuesto e hipotenusa: seno.",T(16.38,11.47,["","20 cm","x"],"35°"));
B(2,"Para hallar $x$ hago…",[R`Contiguo e hipotenusa: coseno.$$x = 15 \cdot \cos 42^\circ$$`],"Elegir la razón",[R`$15 \cdot \cos 42^\circ$`,R`$15 \cdot \sen 42^\circ$`,R`$\dfrac{15}{\cos 42^\circ}$`],"","¿$x$ es el opuesto o el contiguo?",T(11.15,10.04,["x","15",""],"42°"));
B(2,"Los catetos miden 6 cm y 8 cm. ¿Cuánto mide el ángulo opuesto al de 6? Da los grados redondeados a las unidades.",[R`$$\tg \alpha = \dfrac{6}{8} = 0,75$$$$\alpha \approx 36,87^\circ$$Redondeado, <b>37°</b>.`],"Hallar un ángulo",37,"°","Opuesto entre contiguo.");
B(2,"Un ángulo agudo de un triángulo rectángulo mide 28,5°. ¿Cuánto mide el otro?",[R`$$90^\circ - 28,5^\circ = 61,5^\circ$$`],"Ángulos",61.5,"°","Suman 90°.");
B(2,"Un cateto mide 7 cm y su ángulo opuesto, 30°. ¿Cuánto mide la hipotenusa?",[R`$$\dfrac{7}{\sen 30^\circ} = \dfrac{7}{0,5} = 14$$`],"La hipotenusa",14,"cm","La incógnita queda abajo.");
B(3,"Una cometa tiene 60 m de cuerda, que forma 30° con el suelo. ¿A qué altura está?",[R`$$60 \cdot \sen 30^\circ = 30$$Está a <b>30 m</b>.`],"Altura",30,"m","La cuerda es la hipotenusa.");
B(3,"A 20 m del pie de un edificio, el ángulo de elevación es de 45°. ¿Cuánto mide?",[R`$$20 \cdot \tg 45^\circ = 20$$Mide <b>20 m</b>.`],"Altura",20,"m",R`$\tg 45^\circ = 1$`);
B(3,"Desde lo alto de un acantilado de 50 m se ve una boya con 20° de depresión. La distancia de la boya al pie es…",[R`$$\tg 20^\circ = \dfrac{50}{x}$$$$x = \dfrac{50}{\tg 20^\circ}$$`],"Depresión",[R`$\dfrac{50}{\tg 20^\circ}$`,R`$50 \cdot \tg 20^\circ$`,R`$\dfrac{50}{\sen 20^\circ}$`],"","El ángulo desde la boya también es de 20°.");
B(3,"Un triángulo tiene dos lados de 8 cm y 10 cm que forman 30°. ¿Cuál es su área, en cm²?",[R`Altura sobre el de 10:$$8 \cdot \sen 30^\circ = 4$$`,R`$$\dfrac{10 \cdot 4}{2} = 20$$`],"Área",20,"cm²","Primero, la altura.");
B(3,"Un hexágono regular tiene 6 cm de lado. Su apotema mide…",[R`El ángulo central es de 60°; la mitad, 30°.$$\dfrac{3}{\tg 30^\circ} = 3\sqrt{3} \approx 5,20$$`],"Polígono regular",["$5,20$ cm","$3$ cm","$6$ cm"],"","La apotema parte el lado por la mitad.");
B(4,"150° son…",[R`$$\dfrac{150\pi}{180} = \dfrac{5\pi}{6}$$`],"Radianes",[R`$\dfrac{5\pi}{6}$ rad`,R`$\dfrac{6\pi}{5}$ rad`,R`$\dfrac{2\pi}{3}$ rad`],"",R`180° son $\pi$.`);
B(4,R`¿Cuántos grados son $\dfrac{7\pi}{4}$ rad?`,[R`$$\dfrac{7 \cdot 180}{4} = 315$$`],"Radianes",315,"°",R`Cambia $\pi$ por 180°.`);
B(4,"En el segundo cuadrante…",["El punto está arriba y a la izquierda."],"Signos",["el seno es positivo y el coseno, negativo","el seno es negativo y el coseno, positivo","los dos son negativos"],"","Seno: eje Y. Coseno: eje X.");
B(4,R`¿Cuánto vale $\cos 240^\circ$? Da el resultado con decimales.`,[R`$$\cos 240^\circ = -\cos 60^\circ = -0,5$$`],"Reducir",-0.5,"","240° = 180° + 60°, tercer cuadrante.");
B(4,R`Si $\sen \alpha = 0,3$, ¿cuánto vale $\sen (180^\circ - \alpha)$?`,[R`Es igual: $0,3$.`],"Reducir",0.3,"","Los dos puntos están a la misma altura.");
})();
