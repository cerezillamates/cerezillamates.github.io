/* 3.º ESO · Ecuaciones · REPASO PARA EL CONTROL: la batería de la que sale el control, sin cambiar los números.
   Hecha a partir de las fichas de la profesora (polinomios, ecuaciones, sistemas y pendientes de 3.º) y de los tipos de los exámenes de 3.º.
   Si se cambia un ejercicio, avisar a la profesora: puede estar en el control. */
(function(){
const R = String.raw, A = window.ALG || {sis:()=>"",division:()=>"",ruffini:()=>"",moviles:()=>"",tabla:()=>"",rectas:()=>""}, S = A.sis;
TEMA.registrar({
  num: "R", pref: "R", seccion: "Batería para el examen", titulo: "Batería para el examen",
  casa: [
    { nivel:"1. Ecuaciones de primer grado", enun:R`Resuelve y comprueba la solución del b):<br><b>a)</b> $5(4 - 2x) = 3 - (x - 4) + x - 3$ $\qquad$ <b>b)</b> $4 - \dfrac{x + 3}{6} = 2 + \dfrac{9 - 2x}{3}$`,
      pasos:[R`<b>a)</b> $20 - 10x = 3 - x + 4 + x - 3$`, R`$20 - 10x = 4 \;\Rightarrow\; -10x = -16 \;\Rightarrow\; x = \dfrac{8}{5}$`, R`<b>b)</b> Multiplico todo por 6: $24 - (x + 3) = 12 + 2(9 - 2x)$`, R`$24 - x - 3 = 12 + 18 - 4x$`, R`$3x = 9 \;\Rightarrow\; x = 3$`, R`Compruebo: $4 - \dfrac{6}{6} = 3 \;$ y $\; 2 + \dfrac{3}{3} = 3$ ✓`],
      res:R`a) $x = \dfrac{8}{5}$ &nbsp; b) $x = 3$` },
    { nivel:"1. Ecuaciones de primer grado", enun:R`Resuelve: $\;\dfrac{2x - 1}{3} - \dfrac{x - 4}{2} = \dfrac{x}{4}$`,
      pasos:[R`Multiplico todo por 12: $4(2x - 1) - 6(x - 4) = 3x$`, R`$8x - 4 - 6x + 24 = 3x$`, R`$2x + 20 = 3x \;\Rightarrow\; x = 20$`, R`Compruebo: $\dfrac{39}{3} - \dfrac{16}{2} = 5 \;$ y $\; \dfrac{20}{4} = 5$ ✓`],
      res:R`$x = 20$` },
    { nivel:"1. Ecuaciones de primer grado", enun:R`Resuelve sin multiplicar los paréntesis:<br><b>a)</b> $(x - 4)(3x + 2) = 0$ $\qquad$ <b>b)</b> $x(x^2 - 25) = 0$`,
      pasos:[R`<b>a)</b> $x - 4 = 0 \;\Rightarrow\; x = 4$`, R`$3x + 2 = 0 \;\Rightarrow\; x = -\dfrac{2}{3}$`, R`<b>b)</b> $x = 0 \;$ o $\; x^2 - 25 = 0$`, R`$x^2 = 25 \;\Rightarrow\; x = \pm 5$`],
      res:R`a) $x = 4$ y $x = -\dfrac{2}{3}$<br>b) $x = 0$, $x = 5$ y $x = -5$` },
    { nivel:"1. Ecuaciones de primer grado", enun:R`¿Cuántas soluciones tiene cada una?<br><b>a)</b> $2(x - 3) + 4 = 2x - 2$ $\qquad$ <b>b)</b> $3(x + 1) - x = 2x + 5$`,
      pasos:[R`<b>a)</b> $2x - 6 + 4 = 2x - 2 \;\Rightarrow\; -2 = -2$: se cumple siempre`, R`<b>b)</b> $3x + 3 - x = 2x + 5 \;\Rightarrow\; 3 = 5$: es falso`],
      res:"a) Tiene infinitas soluciones.<br>b) No tiene solución." },
    { nivel:"2. Ecuaciones de segundo grado", enun:R`Resuelve:<br><b>a)</b> $49x^2 - 9 = 0$ $\qquad$ <b>b)</b> $5x^2 - x = 0$ $\qquad$ <b>c)</b> $6x + 4x^2 = 4$`,
      pasos:[R`<b>a)</b> $x^2 = \dfrac{9}{49} \;\Rightarrow\; x = \pm\dfrac{3}{7}$`, R`<b>b)</b> $x(5x - 1) = 0$: $\;x = 0 \;$ o $\; x = \dfrac{1}{5}$`, R`<b>c)</b> Ordeno: $4x^2 + 6x - 4 = 0$. Entre 2: $2x^2 + 3x - 2 = 0$`, R`$x = \dfrac{-3 \pm \sqrt{9 + 16}}{4} = \dfrac{-3 \pm 5}{4}$`, R`$x = \dfrac{1}{2} \;$ y $\; x = -2$`],
      res:R`a) $x = \dfrac{3}{7}$ y $x = -\dfrac{3}{7}$<br>b) $x = 0$ y $x = \dfrac{1}{5}$<br>c) $x = \dfrac{1}{2}$ y $x = -2$` },
    { nivel:"2. Ecuaciones de segundo grado", enun:R`Sin resolverlas, di cuántas soluciones tiene cada una:<br><b>a)</b> $x^2 - 8x + 16 = 0$ $\qquad$ <b>b)</b> $2x^2 + x - 6 = 0$ $\qquad$ <b>c)</b> $x^2 - 2x + 5 = 0$`,
      pasos:[R`<b>a)</b> $\Delta = 64 - 64 = 0$`, R`<b>b)</b> $\Delta = 1 + 48 = 49 > 0$`, R`<b>c)</b> $\Delta = 4 - 20 = -16 < 0$`],
      res:"a) Tiene una solución (doble).<br>b) Tiene dos soluciones.<br>c) No tiene solución." },
    { nivel:"2. Ecuaciones de segundo grado", enun:R`Ordena y resuelve: $\;(x + 3)^2 - 2x = 30$`,
      pasos:[R`$x^2 + 6x + 9 - 2x = 30$`, R`$x^2 + 4x - 21 = 0$`, R`$x = \dfrac{-4 \pm \sqrt{16 + 84}}{2} = \dfrac{-4 \pm 10}{2}$`, R`$x = 3 \;$ y $\; x = -7$`],
      res:R`$x = 3$ y $x = -7$` },
    { nivel:"2. Ecuaciones de segundo grado", enun:R`Halla $k$ para que $x = -2$ sea solución de $\;x^2 + kx - 10 = 0$. ¿Cuál es la otra solución?`,
      pasos:[R`Cambio la $x$ por $-2$: $\;4 - 2k - 10 = 0$`, R`$-2k = 6 \;\Rightarrow\; k = -3$`, R`$x^2 - 3x - 10 = 0 \;\Rightarrow\; x = \dfrac{3 \pm \sqrt{9 + 40}}{2} = \dfrac{3 \pm 7}{2}$`, R`$x = 5 \;$ y $\; x = -2$`],
      res:R`$k = -3$ y la otra solución es $x = 5$.` },
    { nivel:"3. Problemas con ecuaciones", enun:"El perímetro de un rectángulo mide 100 m y su área, 600 m². ¿Cuáles son sus dimensiones?",
      pasos:[R`Base más altura es la mitad del perímetro: 50 m. Base: $x$. Altura: $50 - x$`, R`$x(50 - x) = 600$`, R`$x^2 - 50x + 600 = 0$`, R`$x = \dfrac{50 \pm \sqrt{2500 - 2400}}{2} = \dfrac{50 \pm 10}{2}$`, R`$x = 30 \;$ y $\; x = 20$`],
      res:"El rectángulo mide 30 m por 20 m." },
    { nivel:"3. Problemas con ecuaciones", enun:"Se mezclan 60 kg de café natural de 7,40 €/kg con café torrefacto de 6,80 €/kg. ¿Cuántos kilos de torrefacto hacen falta para que la mezcla salga a 7,04 €/kg?",
      pasos:[R`Kilos de torrefacto: $x$. Kilos de mezcla: $60 + x$`, R`Dinero: $7{,}4 \cdot 60 + 6{,}8x = 7{,}04(60 + x)$`, R`$444 + 6{,}8x = 422{,}4 + 7{,}04x$`, R`$21{,}6 = 0{,}24x \;\Rightarrow\; x = 90$`],
      res:"Hacen falta 90 kg de café torrefacto." },
    { nivel:"3. Problemas con ecuaciones", enun:"Un camión sale por una autopista a 80 km/h. Una hora más tarde sale tras él, del mismo sitio, un coche a 120 km/h. ¿Cuánto tarda el coche en alcanzarlo? ¿A qué distancia de la salida?",
      pasos:[A.moviles("120 km/h","80 km/h","El camión lleva 1 hora de ventaja",true), R`Tiempo del coche: $t$. Tiempo del camión: $t + 1$`, R`Han recorrido lo mismo: $120t = 80(t + 1)$`, R`$40t = 80 \;\Rightarrow\; t = 2$`, R`Distancia: $120 \cdot 2 = 240$ km`],
      res:"El coche lo alcanza en 2 horas, a 240 km de la salida." },
    { nivel:"3. Problemas con ecuaciones", enun:"Los lados de un triángulo rectángulo son tres números naturales consecutivos. ¿Cuánto miden?",
      pasos:[R`Catetos: $x$ y $x + 1$. Hipotenusa: $x + 2$`, R`Pitágoras: $x^2 + (x + 1)^2 = (x + 2)^2$`, R`$x^2 + x^2 + 2x + 1 = x^2 + 4x + 4 \;\Rightarrow\; x^2 - 2x - 3 = 0$`, R`$x = \dfrac{2 \pm \sqrt{4 + 12}}{2} = \dfrac{2 \pm 4}{2}$: $\;x = 3 \;$ y $\; x = -1$`, R`Un lado no puede ser negativo: $x = 3$`],
      res:"Los lados miden 3, 4 y 5." }
  ],
  laminas: []
});
})();
