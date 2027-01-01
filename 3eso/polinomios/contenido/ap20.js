/* 3.º ESO · Polinomios · REPASO PARA EL CONTROL: la batería de la que sale el control, sin cambiar los números.
   Hecha a partir de las fichas de la profesora (polinomios, ecuaciones, sistemas y pendientes de 3.º) y de los tipos de los exámenes de 3.º.
   Si se cambia un ejercicio, avisar a la profesora: puede estar en el control. */
(function(){
const R = String.raw, A = window.ALG || {sis:()=>"",division:()=>"",ruffini:()=>"",moviles:()=>"",tabla:()=>"",rectas:()=>""}, S = A.sis;
TEMA.registrar({
  num: "R", pref: "R", seccion: "Batería para el examen", titulo: "Batería para el examen",
  casa: [
    { nivel:"1. Operaciones con polinomios", enun:R`Escribe en lenguaje algebraico:<br><b>a)</b> El cuadrado de la suma de dos números consecutivos.<br><b>b)</b> La suma de los cuadrados de dos números consecutivos.<br><b>c)</b> El perímetro de un rectángulo que mide 3 cm más de base que de altura.<br><b>d)</b> El precio de una camisa rebajada un 20 %.`,
      pasos:[R`<b>a)</b> Primero sumo y después elevo: $(x + x + 1)^2 = (2x + 1)^2$`, R`<b>b)</b> Primero elevo y después sumo: $x^2 + (x + 1)^2$`, R`<b>c)</b> Altura $x$ y base $x + 3$: $\;2x + 2(x + 3) = 4x + 6$`, R`<b>d)</b> Baja un 20 %: $I_V = 1 - 0{,}20 = 0{,}80$. Precio: $0{,}80x$`],
      res:R`a) $(2x + 1)^2$ &nbsp; b) $x^2 + (x + 1)^2$ &nbsp; c) $4x + 6$ &nbsp; d) $0{,}80x$` },
    { nivel:"1. Operaciones con polinomios", enun:R`Dados $\;P(x) = x^2 - 2x - 5\;$ y $\;Q(x) = 2 - x^2$:<br><b>a)</b> Calcula $Q(x) - P(x)$ y $P(x) \cdot Q(x)$.<br><b>b)</b> Di el grado, el término principal y el término independiente de $P(x) \cdot Q(x)$.`,
      pasos:[R`<b>a)</b> $2 - x^2 - x^2 + 2x + 5 = -2x^2 + 2x + 7$`, R`$P(x) \cdot Q(x) = 2x^2 - x^4 - 4x + 2x^3 - 10 + 5x^2$`, R`$-x^4 + 2x^3 + 7x^2 - 4x - 10$`, R`<b>b)</b> Grado 4, término principal $-x^4$ y término independiente $-10$`],
      res:R`a) $-2x^2 + 2x + 7\;$ y $\;-x^4 + 2x^3 + 7x^2 - 4x - 10$<br>b) Es de grado 4, su término principal es $-x^4$ y el independiente, $-10$.` },
    { nivel:"1. Operaciones con polinomios", enun:R`Opera y reduce: $\;(2x - 1)(x^2 + 3x) - 2x(x - 4)$`,
      pasos:[R`$2x^3 + 6x^2 - x^2 - 3x - 2x^2 + 8x$`, R`$2x^3 + 3x^2 + 5x$`],
      res:R`$2x^3 + 3x^2 + 5x$` },
    { nivel:"2. Identidades notables", enun:R`Desarrolla:<br><b>a)</b> $(3x + 7)^2$ $\qquad$ <b>b)</b> $(3y - x)(3y + x)$ $\qquad$ <b>c)</b> $(x^2 - 4)^2$`,
      pasos:[R`<b>a)</b> $(3x)^2 + 2 \cdot 3x \cdot 7 + 7^2 = 9x^2 + 42x + 49$`, R`<b>b)</b> $(3y)^2 - x^2 = 9y^2 - x^2$`, R`<b>c)</b> $(x^2)^2 - 2 \cdot x^2 \cdot 4 + 4^2 = x^4 - 8x^2 + 16$`],
      res:R`a) $9x^2 + 42x + 49$ &nbsp; b) $9y^2 - x^2$ &nbsp; c) $x^4 - 8x^2 + 16$` },
    { nivel:"2. Identidades notables", enun:R`Escribe como identidad notable:<br><b>a)</b> $4x^6 - 16$ $\qquad$ <b>b)</b> $9x^2 + 30x + 25$ $\qquad$ <b>c)</b> $x^4 - 4x^2 + 4$`,
      pasos:[R`<b>a)</b> $(2x^3)^2 - 4^2 = (2x^3 + 4)(2x^3 - 4)$`, R`<b>b)</b> $(3x)^2$ y $5^2$, con $2 \cdot 3x \cdot 5 = 30x$ ✓: $\;(3x + 5)^2$`, R`<b>c)</b> $(x^2)^2$ y $2^2$, con $2 \cdot x^2 \cdot 2 = 4x^2$ ✓: $\;(x^2 - 2)^2$`],
      res:R`a) $(2x^3 + 4)(2x^3 - 4)$ &nbsp; b) $(3x + 5)^2$ &nbsp; c) $(x^2 - 2)^2$` },
    { nivel:"2. Identidades notables", enun:R`Opera y reduce: $\;(2x - 3)^2 - (x + 4)(x - 4)$`,
      pasos:[R`$4x^2 - 12x + 9 - (x^2 - 16)$`, R`$4x^2 - 12x + 9 - x^2 + 16$`, R`$3x^2 - 12x + 25$`],
      res:R`$3x^2 - 12x + 25$` },
    { nivel:"3. División de polinomios y Ruffini", enun:R`Divide: $\;(2x^5 - 3x^4 + 2x^2 - x + 1) : (x^3 - 2x + 1)$`,
      pasos:["Dejo el hueco de los términos que faltan", A.division([2,-3,0,2,-1,1],[1,0,-2,1])],
      res:R`Cociente $\;C(x) = 2x^2 - 3x + 4\;$ y resto $\;R(x) = -6x^2 + 10x - 3$.` },
    { nivel:"3. División de polinomios y Ruffini", enun:R`Divide por Ruffini $\;(x^4 - 3x^3 + 2x^2 + 5) : (x + 1)\;$ y comprueba el resto con el teorema del resto.`,
      pasos:[A.ruffini([1,-3,2,0,5],-1), R`$C(x) = x^3 - 4x^2 + 6x - 6 \;$ y $\; R = 11$`, R`$P(-1) = 1 + 3 + 2 + 5 = 11$ ✓`],
      res:R`Cociente $\;x^3 - 4x^2 + 6x - 6\;$ y resto 11.` },
    { nivel:"3. División de polinomios y Ruffini", enun:R`Halla $k$ para que la división $\;(x^3 - kx^2 + 5x - 2) : (x - 2)\;$ sea exacta.`,
      pasos:[R`Exacta: el resto es 0, así que $P(2) = 0$`, R`$8 - 4k + 10 - 2 = 0$`, R`$16 = 4k \;\Rightarrow\; k = 4$`], res:R`$k = 4$.` },
    { nivel:"4. Factorización y fracciones algebraicas", enun:R`Factoriza:<br><b>a)</b> $12x^3y^2 - 18x^2y + 6xy^2$ $\qquad$ <b>b)</b> $3x^2 + x - 2$ $\qquad$ <b>c)</b> $x^3 - 3x^2 - 4x + 12$`,
      pasos:[R`<b>a)</b> En los tres se repite $6xy$: $\;6xy(2x^2y - 3x + y)$`, R`<b>b)</b> $x = \dfrac{-1 \pm \sqrt{1 + 24}}{6}$: $\;x = \dfrac{2}{3}\;$ y $\;x = -1$`, R`$3\left(x - \dfrac{2}{3}\right)(x + 1) = (3x - 2)(x + 1)$`, R`<b>c)</b> Pruebo con los divisores de 12:`, A.ruffini([1,-3,-4,12],2), R`$x^2 - x - 6 = (x - 3)(x + 2)$`, R`$(x - 2)(x - 3)(x + 2)$`],
      res:R`a) $6xy(2x^2y - 3x + y)$<br>b) $(3x - 2)(x + 1)$<br>c) $(x - 2)(x - 3)(x + 2)$` },
    { nivel:"4. Factorización y fracciones algebraicas", enun:R`Simplifica:<br><b>a)</b> $\dfrac{x^2 - 4}{x^2 + 4x + 4}$ $\qquad$ <b>b)</b> $\dfrac{3x^3 - 12x}{6x^2 - 12x}$`,
      pasos:[R`<b>a)</b> $\dfrac{(x + 2)(x - 2)}{(x + 2)^2} = \dfrac{x - 2}{x + 2}$`, R`<b>b)</b> $\dfrac{3x(x + 2)(x - 2)}{6x(x - 2)} = \dfrac{x + 2}{2}$`],
      res:R`a) $\dfrac{x - 2}{x + 2}$ &nbsp; b) $\dfrac{x + 2}{2}$` },
    { nivel:"4. Factorización y fracciones algebraicas", enun:R`Opera y simplifica:<br><b>a)</b> $\dfrac{2x + 4}{x - 1} \cdot \dfrac{x^2 - 1}{x^2 + 2x}$ $\qquad$ <b>b)</b> $\dfrac{3}{x} + \dfrac{2}{x + 1}$`,
      pasos:[R`<b>a)</b> $\dfrac{2(x + 2)(x + 1)(x - 1)}{(x - 1) \cdot x(x + 2)} = \dfrac{2(x + 1)}{x}$`, R`<b>b)</b> $\dfrac{3(x + 1) + 2x}{x(x + 1)} = \dfrac{5x + 3}{x(x + 1)}$`],
      res:R`a) $\dfrac{2(x + 1)}{x}$ &nbsp; b) $\dfrac{5x + 3}{x(x + 1)}$` },
    { nivel:"4. Factorización y fracciones algebraicas", enun:R`Opera y simplifica:<br><b>a)</b> $\dfrac{x^2 - 9}{x^2 + 2x} : \dfrac{x - 3}{x}$ $\qquad$ <b>b)</b> $\dfrac{5}{x - 2} - \dfrac{3}{x + 2}$`,
      pasos:[R`<b>a)</b> En cruz y factorizo: $\dfrac{(x + 3)(x - 3) \cdot x}{x(x + 2)(x - 3)} = \dfrac{x + 3}{x + 2}$`, R`<b>b)</b> $\dfrac{5(x + 2) - 3(x - 2)}{(x - 2)(x + 2)} = \dfrac{5x + 10 - 3x + 6}{(x - 2)(x + 2)}$`, R`$\dfrac{2x + 16}{(x - 2)(x + 2)}$`],
      res:R`a) $\dfrac{x + 3}{x + 2}$ &nbsp; b) $\dfrac{2x + 16}{(x - 2)(x + 2)}$` }
  ],
  laminas: []
});
})();
