/* 2.º ESO · Ecuaciones · REPASO PARA EL CONTROL: la batería de la que sale el control, sin cambiar los números.
   Hecha a partir del cuaderno de 2.º PMAR y de las fichas de pendientes de la profesora.
   Si se cambia un ejercicio, avisar a la profesora: puede estar en el control. */
(function(){
const R = String.raw, A = window.ALG || {sis:()=>""}, S = A.sis;
TEMA.registrar({
  num: "R", pref: "R", seccion: "Batería para el examen", titulo: "Batería para el examen",
  casa: [
    { nivel:"1. Ecuaciones de primer grado", enun:R`Resuelve y comprueba la solución del c):<br><b>a)</b> $6x - 5 = 8x + 7$ $\qquad$ <b>b)</b> $4(x + 5) = 5(x - 3)$<br><b>c)</b> $7(2x - 1) - 2(5x - 6) = 2(4x - 5) + 7$`,
      pasos:[R`<b>a)</b> $6x - 8x = 7 + 5 \;\Rightarrow\; -2x = 12 \;\Rightarrow\; x = -6$`, R`<b>b)</b> $4x + 20 = 5x - 15 \;\Rightarrow\; -x = -35 \;\Rightarrow\; x = 35$`, R`<b>c)</b> $14x - 7 - 10x + 12 = 8x - 10 + 7$`, R`$4x + 5 = 8x - 3 \;\Rightarrow\; -4x = -8 \;\Rightarrow\; x = 2$`, R`Compruebo: $7 \cdot 3 - 2 \cdot 4 = 13 \;$ y $\; 2 \cdot 3 + 7 = 13$ ✓`],
      res:R`a) $x = -6$ &nbsp; b) $x = 35$ &nbsp; c) $x = 2$` },
    { nivel:"1. Ecuaciones de primer grado", enun:R`Resuelve y di cuántas soluciones tiene cada una:<br><b>a)</b> $3x - (x - 4) = 2(x + 1)$ $\qquad$ <b>b)</b> $5(x + 2) - 2x = 3x + 10$`,
      pasos:[R`<b>a)</b> $3x - x + 4 = 2x + 2$`, R`$2x - 2x = 2 - 4 \;\Rightarrow\; 0 = -2$: es falso`, R`<b>b)</b> $5x + 10 - 2x = 3x + 10$`, R`$3x - 3x = 10 - 10 \;\Rightarrow\; 0 = 0$: se cumple siempre`],
      res:"a) No tiene solución.<br>b) Tiene infinitas soluciones." },
    { nivel:"2. Ecuaciones con denominadores", enun:R`Resuelve: $\;\dfrac{2x}{3} - \dfrac{1}{6} = \dfrac{3x}{4}$`,
      pasos:[R`El m.c.m. de 3, 6 y 4 es 12. Multiplico todo por 12:`, R`$8x - 2 = 9x$`, R`$-x = 2 \;\Rightarrow\; x = -2$`], res:R`$x = -2$` },
    { nivel:"2. Ecuaciones con denominadores", enun:R`Resuelve: $\;x - \dfrac{x - 3}{2} = \dfrac{x + 5}{3}$`,
      pasos:[R`Multiplico todo por 6: $6x - 3(x - 3) = 2(x + 5)$`, R`$6x - 3x + 9 = 2x + 10$`, R`$x = 1$`, R`Compruebo: $1 - \dfrac{-2}{2} = 2 \;$ y $\; \dfrac{6}{3} = 2$ ✓`], res:R`$x = 1$` },
    { nivel:"2. Ecuaciones con denominadores", enun:R`Resuelve: $\;\dfrac{x + 1}{2} + \dfrac{x - 2}{5} = 5$`,
      pasos:[R`Multiplico todo por 10: $5(x + 1) + 2(x - 2) = 50$`, R`$5x + 5 + 2x - 4 = 50$`, R`$7x = 49 \;\Rightarrow\; x = 7$`, R`Compruebo: $\dfrac{8}{2} + \dfrac{5}{5} = 4 + 1 = 5$ ✓`],
      res:R`$x = 7$` },
    { nivel:"3. Ecuaciones de segundo grado", enun:R`Resuelve sin la fórmula:<br><b>a)</b> $2x^2 - 8 = 0$ $\qquad$ <b>b)</b> $2x^2 - 6x = 0$ $\qquad$ <b>c)</b> $(x - 3)(x + 8) = 0$`,
      pasos:[R`<b>a)</b> $2x^2 = 8 \;\Rightarrow\; x^2 = 4 \;\Rightarrow\; x = \pm 2$`, R`<b>b)</b> $2x(x - 3) = 0$: $\;x = 0 \;$ o $\; x = 3$`, R`<b>c)</b> $x - 3 = 0 \;$ o $\; x + 8 = 0$: $\;x = 3 \;$ o $\; x = -8$`],
      res:R`a) $x = 2$ y $x = -2$<br>b) $x = 0$ y $x = 3$<br>c) $x = 3$ y $x = -8$` },
    { nivel:"3. Ecuaciones de segundo grado", enun:R`Resuelve con la fórmula:<br><b>a)</b> $x^2 + 5x + 6 = 0$ $\qquad$ <b>b)</b> $2x^2 + 3x - 2 = 0$`,
      pasos:[R`<b>a)</b> $x = \dfrac{-5 \pm \sqrt{25 - 24}}{2} = \dfrac{-5 \pm 1}{2}$`, R`$x = -2 \;$ y $\; x = -3$`, R`<b>b)</b> $x = \dfrac{-3 \pm \sqrt{9 + 16}}{4} = \dfrac{-3 \pm 5}{4}$`, R`$x = \dfrac{1}{2} \;$ y $\; x = -2$`],
      res:R`a) $x = -2$ y $x = -3$<br>b) $x = \dfrac{1}{2}$ y $x = -2$` },
    { nivel:"3. Ecuaciones de segundo grado", enun:R`Di cuántas soluciones tiene cada una:<br><b>a)</b> $x^2 - 6x + 9 = 0$ $\qquad$ <b>b)</b> $x^2 + x + 5 = 0$`,
      pasos:[R`Miro lo de dentro de la raíz, $b^2 - 4ac$`, R`<b>a)</b> $(-6)^2 - 4 \cdot 1 \cdot 9 = 36 - 36 = 0$: una solución`, R`<b>b)</b> $1^2 - 4 \cdot 1 \cdot 5 = 1 - 20 = -19$: negativo, ninguna`],
      res:R`a) Tiene una solución (doble).<br>b) No tiene solución.` },
    { nivel:"3. Ecuaciones de segundo grado", enun:R`Ordena y resuelve: $\;x(x - 2) = 15$`,
      pasos:[R`$x^2 - 2x - 15 = 0$`, R`$x = \dfrac{2 \pm \sqrt{4 + 60}}{2} = \dfrac{2 \pm 8}{2}$`, R`$x = 5 \;$ y $\; x = -3$`],
      res:R`$x = 5$ y $x = -3$` },
    { nivel:"4. Problemas con ecuaciones", enun:"Juan tiene 4 años menos que su hermano Víctor y un año más que su hermana Carol. Entre los tres suman 30 años. ¿Qué edad tiene cada uno?",
      pasos:[R`Edad de Juan: $x$. Víctor: $x + 4$. Carol: $x - 1$`, R`$x + x + 4 + x - 1 = 30$`, R`$3x + 3 = 30 \;\Rightarrow\; 3x = 27 \;\Rightarrow\; x = 9$`, "Compruebo: 9 + 13 + 8 = 30 ✓"],
      res:"Juan tiene 9 años, Víctor 13 y Carol 8." },
    { nivel:"4. Problemas con ecuaciones", enun:"La mitad, la tercera parte y la cuarta parte de la edad de una persona suman su edad más tres años. ¿Qué edad tiene?",
      pasos:[R`Su edad: $x$`, R`$\dfrac{x}{2} + \dfrac{x}{3} + \dfrac{x}{4} = x + 3$`, R`Multiplico todo por 12: $6x + 4x + 3x = 12x + 36$`, R`$x = 36$`, "Compruebo: 18 + 12 + 9 = 39 y 36 + 3 = 39 ✓"],
      res:"Tiene 36 años." },
    { nivel:"4. Problemas con ecuaciones", enun:"La base de un rectángulo mide 5 cm más que la altura y el perímetro mide 46 cm. ¿Cuáles son sus dimensiones?",
      pasos:[R`Altura: $x$. Base: $x + 5$`, R`$2x + 2(x + 5) = 46$`, R`$4x + 10 = 46 \;\Rightarrow\; 4x = 36 \;\Rightarrow\; x = 9$`, R`Base: $9 + 5 = 14$`],
      res:"La altura mide 9 cm y la base, 14 cm." },
    { nivel:"4. Problemas con ecuaciones", enun:"El producto de dos números naturales consecutivos es 56. ¿Cuáles son?",
      pasos:[R`Los números: $x$ y $x + 1$`, R`$x(x + 1) = 56 \;\Rightarrow\; x^2 + x - 56 = 0$`, R`$x = \dfrac{-1 \pm \sqrt{1 + 224}}{2} = \dfrac{-1 \pm 15}{2}$`, R`$x = 7 \;$ y $\; x = -8$. El $-8$ no es natural`],
      res:"Son el 7 y el 8." }
  ],
  laminas: []
});
})();
