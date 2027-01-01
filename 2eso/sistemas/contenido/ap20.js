/* 2.º ESO · Sistemas de ecuaciones · REPASO PARA EL CONTROL: la batería de la que sale el control, sin cambiar los números.
   Hecha a partir del cuaderno de 2.º PMAR y de las fichas de pendientes de la profesora.
   Si se cambia un ejercicio, avisar a la profesora: puede estar en el control. */
(function(){
const R = String.raw, A = window.ALG || {sis:()=>""}, S = A.sis;
TEMA.registrar({
  num: "R", pref: "R", seccion: "Batería para el examen", titulo: "Batería para el examen",
  casa: [
    { nivel:"1. Sistemas de ecuaciones", enun:R`Resuelve:<br><b>a)</b> Por sustitución: ${S("x + 2y = 5","4x - 3y = -2")} $\qquad$ <b>b)</b> Por reducción: ${S("2x + 3y = 13","4x - 2y = 2")}`,
      pasos:[R`<b>a)</b> Despejo: $x = 5 - 2y$`, R`$4(5 - 2y) - 3y = -2 \;\Rightarrow\; 20 - 11y = -2 \;\Rightarrow\; y = 2$`, R`$x = 5 - 2 \cdot 2 = 1$`, R`<b>b)</b> La primera por $-2$: $\;-4x - 6y = -26$`, R`Sumo con la segunda: $-8y = -24 \;\Rightarrow\; y = 3$`, R`$2x + 9 = 13 \;\Rightarrow\; x = 2$`],
      res:R`a) $x = 1$, $y = 2$<br>b) $x = 2$, $y = 3$` },
    { nivel:"1. Sistemas de ecuaciones", enun:R`Resuelve gráficamente: $\;$ ${S("x + y = 6","x - 2y = 0")}`,
      pasos:[R`Despejo la $y$: $y = 6 - x \quad$ e $\quad y = \dfrac{x}{2}$`, A.tabla([[R`$x$`,"0","2","4"],[R`$y = 6 - x$`,"6","4","2"],[R`$y = \dfrac{x}{2}$`,"0","1","2"]]), "Se cortan en el punto (4, 2)", A.rectas([{m:-1,n:6,eq:"x + y = 6"},{m:0.5,n:0,eq:"x - 2y = 0"}],{corte:[4,2],lim:6})],
      res:R`$x = 4$, $y = 2$` },
    { nivel:"1. Sistemas de ecuaciones", enun:R`Comprueba si $x = 3$, $y = -1$ es la solución de cada sistema:<br><b>a)</b> ${S("2x + y = 5","x - y = 4")} $\qquad$ <b>b)</b> ${S("x + 3y = 0","x + y = 4")}`,
      pasos:[R`<b>a)</b> $2 \cdot 3 + (-1) = 5$ ✓ $\;$ y $\;3 - (-1) = 4$ ✓`, R`<b>b)</b> $3 + 3 \cdot (-1) = 0$ ✓ $\;$ pero $\;3 + (-1) = 2$, y no 4`],
      res:"a) Sí es la solución.<br>b) No es la solución." },
    { nivel:"1. Sistemas de ecuaciones", enun:R`Resuelve por igualación: $\;$ ${S("x - y = 1","x + 2y = 10")}`,
      pasos:[R`Despejo la $x$ en las dos: $x = 1 + y \quad$ y $\quad x = 10 - 2y$`, R`$1 + y = 10 - 2y \;\Rightarrow\; 3y = 9 \;\Rightarrow\; y = 3$`, R`$x = 1 + 3 = 4$`],
      res:R`$x = 4$, $y = 3$` },
    { nivel:"1. Sistemas de ecuaciones", enun:R`Resuelve por el método que prefieras:<br><b>a)</b> ${S("3x + y = 7","x - y = 1")} $\qquad$ <b>b)</b> ${S("2x + 5y = 1","x - y = 4")}`,
      pasos:[R`<b>a)</b> Sumo las dos: $4x = 8 \;\Rightarrow\; x = 2$`, R`$2 - y = 1 \;\Rightarrow\; y = 1$`, R`<b>b)</b> Despejo: $x = 4 + y$`, R`$2(4 + y) + 5y = 1 \;\Rightarrow\; 7y = -7 \;\Rightarrow\; y = -1$`, R`$x = 4 - 1 = 3$`],
      res:R`a) $x = 2$, $y = 1$<br>b) $x = 3$, $y = -1$` },
    { nivel:"1. Sistemas de ecuaciones", enun:R`Resuelve y di cuántas soluciones tiene: $\;$ ${S("x + 2y = 3","2x + 4y = 10")}`,
      pasos:[R`Por reducción. La primera por $-2$: $\;-2x - 4y = -6$`, R`Sumo con la segunda: $0 = 4$. Es falso`],
      res:"No tiene solución. Las rectas son paralelas." },
    { nivel:"2. Problemas con sistemas", enun:"Dos números suman 19 y su diferencia, multiplicada por 6, es 54. ¿Cuáles son?",
      pasos:[R`Los números: $x$ (el mayor) e $y$`, S("x + y = 19","6(x - y) = 54"), R`La segunda, entre 6: $x - y = 9$`, R`Sumo las dos: $2x = 28 \;\Rightarrow\; x = 14$`, R`$y = 19 - 14 = 5$`],
      res:"Los números son 14 y 5." },
    { nivel:"2. Problemas con sistemas", enun:"Un ganadero vende 7 cerdos y 9 corderos por 660 €. Después vende 10 cerdos y 5 corderos, también por 660 €. ¿Cuál es el precio de cada animal?",
      pasos:[R`Precio de un cerdo: $x$. Precio de un cordero: $y$`, S("7x + 9y = 660","10x + 5y = 660"), R`La segunda, entre 5: $2x + y = 132 \;\Rightarrow\; y = 132 - 2x$`, R`$7x + 9(132 - 2x) = 660 \;\Rightarrow\; -11x = -528 \;\Rightarrow\; x = 48$`, R`$y = 132 - 96 = 36$`],
      res:"Un cerdo cuesta 48 € y un cordero, 36 €." },
    { nivel:"2. Problemas con sistemas", enun:"Un padre tiene el triple de edad que su hijo. Dentro de 10 años tendrá el doble. ¿Qué edad tiene cada uno?",
      pasos:[R`Edad del padre: $x$. Edad del hijo: $y$`, A.tabla([["","Ahora","Dentro de 10 años"],["Padre",R`$x$`,R`$x + 10$`],["Hijo",R`$y$`,R`$y + 10$`]]), S("x = 3y","x + 10 = 2(y + 10)"), R`$3y + 10 = 2y + 20 \;\Rightarrow\; y = 10$`, R`$x = 3 \cdot 10 = 30$`, "Compruebo: dentro de 10 años, 40 y 20 ✓"],
      res:"El padre tiene 30 años y el hijo, 10." },
    { nivel:"2. Problemas con sistemas", enun:"Tengo 20 monedas, unas de 1 € y otras de 2 €. En total son 32 €. ¿Cuántas monedas hay de cada clase?",
      pasos:[R`Monedas de 1 €: $x$. Monedas de 2 €: $y$`, S("x + y = 20","x + 2y = 32"), R`Resto la primera a la segunda: $y = 12$`, R`$x = 20 - 12 = 8$`],
      res:"Hay 8 monedas de 1 € y 12 de 2 €." },
    { nivel:"2. Problemas con sistemas", enun:"Se mezcla café de 8 €/kg con otro de 12 €/kg y se consiguen 20 kg a 9 €/kg. ¿Cuántos kilos se han usado de cada uno?",
      pasos:[A.tabla([["","Kilos","Precio","Dinero"],["Barato",R`$x$`,"8",R`$8x$`],["Caro",R`$y$`,"12",R`$12y$`],["Mezcla","20","9","180"]]), S("x + y = 20","8x + 12y = 180"), R`$x = 20 - y \;\Rightarrow\; 8(20 - y) + 12y = 180$`, R`$160 + 4y = 180 \;\Rightarrow\; y = 5$`, R`$x = 20 - 5 = 15$`],
      res:"Se han usado 15 kg del barato y 5 kg del caro." }
  ],
  laminas: []
});
})();
