/* 2.º ESO · Polinomios · REPASO PARA EL CONTROL: la batería de la que sale el control, sin cambiar los números.
   Hecha a partir del cuaderno de 2.º PMAR y de las fichas de pendientes de la profesora.
   Si se cambia un ejercicio, avisar a la profesora: puede estar en el control. */
(function(){
const R = String.raw, A = window.ALG || {sis:()=>""}, S = A.sis;
TEMA.registrar({
  num: "R", pref: "R", seccion: "Repaso para el control", titulo: "Repaso para el control",
  casa: [
    { nivel:"1. Lenguaje algebraico", enun:R`Escribe en lenguaje algebraico:<br><b>a)</b> La suma de un número y su cuadrado.<br><b>b)</b> El producto de un número por su consecutivo.<br><b>c)</b> La suma de un número y el doble de otro.<br><b>d)</b> La diferencia entre un número y la mitad de otro.`,
      pasos:[R`Un número: $x$. Otro número: $y$`, R`<b>a)</b> $x + x^2$`, R`<b>b)</b> El consecutivo es $x + 1$: $\;x(x + 1)$`, R`<b>c)</b> $x + 2y$`, R`<b>d)</b> $x - \dfrac{y}{2}$`],
      res:R`a) $x + x^2$<br>b) $x(x + 1)$<br>c) $x + 2y$<br>d) $x - \dfrac{y}{2}$` },
    { nivel:"1. Lenguaje algebraico", enun:R`Calcula el valor numérico de $\;3x^2 - 2x + 1\;$ para <b>a)</b> $x = 2$ y <b>b)</b> $x = -1$.`,
      pasos:[R`<b>a)</b> $3 \cdot 2^2 - 2 \cdot 2 + 1 = 12 - 4 + 1 = 9$`, R`<b>b)</b> $3 \cdot (-1)^2 - 2 \cdot (-1) + 1 = 3 + 2 + 1 = 6$`],
      res:"a) Vale 9.<br>b) Vale 6." },
    { nivel:"2. Monomios", enun:R`Opera:<br><b>a)</b> $7x^2 - 2x^2 + x^2$ $\qquad$ <b>b)</b> $4x^3 \cdot (-3x^2)$ $\qquad$ <b>c)</b> $\dfrac{15x^4}{5x}$`,
      pasos:[R`<b>a)</b> $(7 - 2 + 1)x^2 = 6x^2$`, R`<b>b)</b> $4 \cdot (-3) = -12$ y $x^3 \cdot x^2 = x^5$: queda $-12x^5$`, R`<b>c)</b> $15 : 5 = 3$ y $x^4 : x = x^3$: queda $3x^3$`],
      res:R`a) $6x^2$ &nbsp; b) $-12x^5$ &nbsp; c) $3x^3$` },
    { nivel:"2. Monomios", enun:R`Opera y reduce:<br><b>a)</b> $3x^2y \cdot (-2xy^3)$ $\qquad$ <b>b)</b> $(-2x^3)^2$ $\qquad$ <b>c)</b> $\dfrac{12x^5}{-4x^3} + x^2$`,
      pasos:[R`<b>a)</b> $3 \cdot (-2) = -6$, $x^2 \cdot x = x^3$ e $y \cdot y^3 = y^4$: queda $-6x^3y^4$`, R`<b>b)</b> $(-2)^2 = 4$ y $(x^3)^2 = x^6$: queda $4x^6$`, R`<b>c)</b> $-3x^2 + x^2 = -2x^2$`],
      res:R`a) $-6x^3y^4$ &nbsp; b) $4x^6$ &nbsp; c) $-2x^2$` },
    { nivel:"3. Polinomios", enun:R`Dado $\;A(x) = 3x^2 - x^4 + 2x + 5x^4 - 1$:<br><b>a)</b> Redúcelo y ordénalo.<br><b>b)</b> Di su grado, su término principal y su término independiente.`,
      pasos:[R`<b>a)</b> Junto los de $x^4$: $-x^4 + 5x^4 = 4x^4$`, R`$A(x) = 4x^4 + 3x^2 + 2x - 1$`, R`<b>b)</b> El mayor exponente es 4: término principal $4x^4$`, R`El que no lleva $x$ es $-1$`],
      res:R`a) $A(x) = 4x^4 + 3x^2 + 2x - 1$<br>b) Es de grado 4, su término principal es $4x^4$ y el independiente, $-1$.` },
    { nivel:"3. Polinomios", enun:R`Dados $\;P(x) = x^3 - 4x + 2$, $\;Q(x) = x^2 + 3x - 2\;$ y $\;R(x) = x^2 + 3$, calcula:<br><b>a)</b> $P(x) + Q(x)$ $\qquad$ <b>b)</b> $P(x) - Q(x)$ $\qquad$ <b>c)</b> $P(x) \cdot R(x)$`,
      pasos:[R`<b>a)</b> $x^3 - 4x + 2 + x^2 + 3x - 2 = x^3 + x^2 - x$`, R`<b>b)</b> $x^3 - 4x + 2 - x^2 - 3x + 2 = x^3 - x^2 - 7x + 4$`, R`<b>c)</b> $x^5 + 3x^3 - 4x^3 - 12x + 2x^2 + 6 = x^5 - x^3 + 2x^2 - 12x + 6$`],
      res:R`a) $x^3 + x^2 - x$<br>b) $x^3 - x^2 - 7x + 4$<br>c) $x^5 - x^3 + 2x^2 - 12x + 6$` },
    { nivel:"3. Polinomios", enun:R`Opera y reduce: $\;5(x^2 - 2x + 1) - (x - 1)(x + 4)$`,
      pasos:[R`$5x^2 - 10x + 5 - (x^2 + 4x - x - 4)$`, R`$5x^2 - 10x + 5 - x^2 - 3x + 4$`, R`$4x^2 - 13x + 9$`], res:R`$4x^2 - 13x + 9$` },
    { nivel:"3. Polinomios", enun:R`El lado de un cuadrado mide $x + 2$ centímetros.<br><b>a)</b> Escribe el polinomio del perímetro y el del área.<br><b>b)</b> ¿Cuánto valen si $x = 3$?`,
      pasos:[R`<b>a)</b> Perímetro: $4(x + 2) = 4x + 8$`, R`Área: $(x + 2)(x + 2) = x^2 + 2x + 2x + 4 = x^2 + 4x + 4$`, R`<b>b)</b> Perímetro: $4 \cdot 3 + 8 = 20$`, R`Área: $3^2 + 4 \cdot 3 + 4 = 25$`],
      res:R`a) El perímetro es $4x + 8$ y el área, $x^2 + 4x + 4$.<br>b) El perímetro mide 20 cm y el área, 25 cm².` },
    { nivel:"4. Identidades notables y factor común", enun:R`Desarrolla:<br><b>a)</b> $(x + 3)^2$ $\qquad$ <b>b)</b> $(4 - 3x)^2$ $\qquad$ <b>c)</b> $(7 - 3x)(7 + 3x)$`,
      pasos:[R`<b>a)</b> $x^2 + 2 \cdot x \cdot 3 + 3^2 = x^2 + 6x + 9$`, R`<b>b)</b> $4^2 - 2 \cdot 4 \cdot 3x + (3x)^2 = 16 - 24x + 9x^2$`, R`<b>c)</b> $7^2 - (3x)^2 = 49 - 9x^2$`],
      res:R`a) $x^2 + 6x + 9$ &nbsp; b) $16 - 24x + 9x^2$ &nbsp; c) $49 - 9x^2$` },
    { nivel:"4. Identidades notables y factor común", enun:R`Saca factor común:<br><b>a)</b> $x^3y + 8xy^2 + 6xy$ $\qquad$ <b>b)</b> $9x^5 + 15x^3 - 6x^2 + 18x$`,
      pasos:[R`<b>a)</b> Se repite $xy$: $\;xy(x^2 + 8y + 6)$`, R`<b>b)</b> Se repite $3x$: $\;3x(3x^4 + 5x^2 - 2x + 6)$`],
      res:R`a) $xy(x^2 + 8y + 6)$ &nbsp; b) $3x(3x^4 + 5x^2 - 2x + 6)$` },
    { nivel:"4. Identidades notables y factor común", enun:R`Descompón en factores:<br><b>a)</b> $x^2 - 64$ $\qquad$ <b>b)</b> $2x^3 - 12x^2 + 18x$`,
      pasos:[R`<b>a)</b> $x^2 - 8^2 = (x + 8)(x - 8)$`, R`<b>b)</b> Factor común: $2x(x^2 - 6x + 9)$`, R`Es una resta al cuadrado: $2x(x - 3)^2$`],
      res:R`a) $(x + 8)(x - 8)$ &nbsp; b) $2x(x - 3)^2$` },
    { nivel:"4. Identidades notables y factor común", enun:R`Opera y reduce: $\;(x + 2)^2 - (x + 1)(x - 1)$`,
      pasos:[R`$x^2 + 4x + 4 - (x^2 - 1)$`, R`$x^2 + 4x + 4 - x^2 + 1$`, R`$4x + 5$`],
      res:R`$4x + 5$` }
  ],
  laminas: []
});
})();
