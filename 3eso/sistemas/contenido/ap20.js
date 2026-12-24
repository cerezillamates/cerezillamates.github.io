/* 3.º ESO · Sistemas de ecuaciones · REPASO PARA EL CONTROL: la batería de la que sale el control, sin cambiar los números.
   Hecha a partir de las fichas de la profesora (polinomios, ecuaciones, sistemas y pendientes de 3.º) y de los tipos de los exámenes de 3.º.
   Si se cambia un ejercicio, avisar a la profesora: puede estar en el control. */
(function(){
const R = String.raw, A = window.ALG || {sis:()=>"",division:()=>"",ruffini:()=>"",moviles:()=>"",tabla:()=>"",rectas:()=>""}, S = A.sis;
TEMA.registrar({
  num: "R", pref: "R", seccion: "Batería para el examen", titulo: "Batería para el examen",
  casa: [
    { nivel:"1. Sistemas de ecuaciones", enun:R`Resuelve:<br><b>a)</b> ${S("5x + 2y = 11","2x - 3y = 12")} $\qquad$ <b>b)</b> ${S(R`\dfrac{2(x + 1)}{3} - y = -3`,"3(x + 5 - y) + 3x = 12")}`,
      pasos:[R`<b>a)</b> La primera por 3 y la segunda por 2: ${S("15x + 6y = 33","4x - 6y = 24")}`, R`Sumo: $19x = 57 \;\Rightarrow\; x = 3$`, R`$15 + 2y = 11 \;\Rightarrow\; y = -2$`, R`<b>b)</b> Quito denominadores y paréntesis: ${S("2x - 3y = -11","6x - 3y = -3")}`, R`Resto la primera a la segunda: $4x = 8 \;\Rightarrow\; x = 2$`, R`$4 - 3y = -11 \;\Rightarrow\; y = 5$`],
      res:R`a) $x = 3$, $y = -2$<br>b) $x = 2$, $y = 5$` },
    { nivel:"1. Sistemas de ecuaciones", enun:R`Resuelve gráficamente y comprueba la solución: $\;$ ${S("3x - y = 5","x + 2y = 4")}`,
      pasos:[R`Despejo la $y$: $y = 3x - 5 \quad$ e $\quad y = \dfrac{4 - x}{2}$`, A.tabla([[R`$x$`,"0","2","4"],[R`$y = 3x - 5$`,"−5","1","7"],[R`$y = \dfrac{4 - x}{2}$`,"2","1","0"]]), "Se cortan en el punto (2, 1)", A.rectas([{m:3,n:-5,eq:"3x - y = 5"},{m:-0.5,n:2,eq:"x + 2y = 4"}],{corte:[2,1],lim:5}), R`Compruebo: $3 \cdot 2 - 1 = 5 \;$ y $\; 2 + 2 \cdot 1 = 4$ ✓`],
      res:R`$x = 2$, $y = 1$` },
    { nivel:"1. Sistemas de ecuaciones", enun:R`Resuelve por sustitución: $\;$ ${S("x - 3y = 7","2x + 5y = 3")}`,
      pasos:[R`Despejo: $x = 7 + 3y$`, R`$2(7 + 3y) + 5y = 3 \;\Rightarrow\; 14 + 11y = 3 \;\Rightarrow\; y = -1$`, R`$x = 7 - 3 = 4$`],
      res:R`$x = 4$, $y = -1$` },
    { nivel:"1. Sistemas de ecuaciones", enun:R`Resuelve: $\;$ ${S(R`\dfrac{x}{2} + \dfrac{y}{3} = 3`,R`\dfrac{x - 1}{3} + y = 4`)}`,
      pasos:[R`La primera por 6 y la segunda por 3: ${S("3x + 2y = 18","x - 1 + 3y = 12")}`, R`Ordeno: ${S("3x + 2y = 18","x + 3y = 13")}`, R`La segunda por $-3$: $\;-3x - 9y = -39$`, R`Sumo con la primera: $-7y = -21 \;\Rightarrow\; y = 3$`, R`$x = 13 - 9 = 4$`],
      res:R`$x = 4$, $y = 3$` },
    { nivel:"1. Sistemas de ecuaciones", enun:R`¿Cuántas soluciones tiene cada sistema? ¿Cómo son las dos rectas?<br><b>a)</b> ${S("2x - y = 3","-4x + 2y = -6")} $\qquad$ <b>b)</b> ${S("x + 3y = 2","2x + 6y = 5")}`,
      pasos:[R`<b>a)</b> La primera por 2 y sumo: $0 = 0$. Se cumple siempre`, R`<b>b)</b> La primera por $-2$ y sumo: $0 = 1$. Es falso`],
      res:"a) Tiene infinitas soluciones: es la misma recta.<br>b) No tiene solución: las rectas son paralelas." },
    { nivel:"2. Problemas con sistemas", enun:"Hace 10 años, la edad de una persona era cuatro veces la de otra. Dentro de 20 años será el doble. ¿Qué edades tienen ahora?",
      pasos:[R`Edades de ahora: $x$ (la mayor) e $y$`, S("x - 10 = 4(y - 10)","x + 20 = 2(y + 20)"), R`Ordeno: ${S("x - 4y = -30","x - 2y = 20")}`, R`Resto: $2y = 50 \;\Rightarrow\; y = 25$`, R`$x = 20 + 50 = 70$`, "Compruebo: 60 = 4 · 15 y 90 = 2 · 45 ✓"],
      res:"Tienen 70 y 25 años." },
    { nivel:"2. Problemas con sistemas", enun:"Ayer, 4 cafés y 3 tostadas costaron 9,30 €. Hoy, 3 cafés y 5 tostadas han costado 11,10 €. ¿Cuánto cuesta un café? ¿Y una tostada?",
      pasos:[R`Precio de un café: $x$. Precio de una tostada: $y$`, S("4x + 3y = 9{,}30","3x + 5y = 11{,}10"), R`La primera por $-3$ y la segunda por 4: ${S("-12x - 9y = -27{,}9","12x + 20y = 44{,}4")}`, R`Sumo: $11y = 16{,}5 \;\Rightarrow\; y = 1{,}5$`, R`$4x + 4{,}5 = 9{,}3 \;\Rightarrow\; x = 1{,}2$`],
      res:"Un café cuesta 1,20 € y una tostada, 1,50 €." },
    { nivel:"2. Problemas con sistemas", enun:"Un ordenador y una impresora costaban 700 €. En rebajas, el ordenador baja un 10 % y la impresora, un 20 %, y pago 620 € por los dos. ¿Cuánto costaba cada uno?",
      pasos:[R`Precio del ordenador: $x$. Precio de la impresora: $y$`, R`Índices: $1 - 0{,}10 = 0{,}90 \;$ y $\; 1 - 0{,}20 = 0{,}80$`, S("x + y = 700","0{,}90x + 0{,}80y = 620"), R`$y = 700 - x \;\Rightarrow\; 0{,}90x + 560 - 0{,}80x = 620$`, R`$0{,}10x = 60 \;\Rightarrow\; x = 600$`, R`$y = 700 - 600 = 100$`],
      res:"El ordenador costaba 600 € y la impresora, 100 €." },
    { nivel:"2. Problemas con sistemas", enun:"Las dos cifras de un número suman 11. Si cambio el orden de las cifras, el número aumenta en 27. ¿Qué número es?",
      pasos:[R`Cifra de las decenas: $x$. Cifra de las unidades: $y$`, R`El número vale $10x + y$ y, al cambiar el orden, $10y + x$`, S("x + y = 11","10y + x = 10x + y + 27"), R`La segunda: $9y - 9x = 27 \;\Rightarrow\; y - x = 3$`, R`Sumo con la primera: $2y = 14 \;\Rightarrow\; y = 7$`, R`$x = 11 - 7 = 4$`, "Compruebo: 74 − 47 = 27 ✓"],
      res:"Es el 47." },
    { nivel:"2. Problemas con sistemas", enun:"Se mezcla aceite de 4 €/L con otro de 7 €/L para conseguir 60 litros a 5 €/L. ¿Cuántos litros hacen falta de cada uno?",
      pasos:[A.tabla([["","Litros","Precio","Dinero"],["Barato",R`$x$`,"4",R`$4x$`],["Caro",R`$y$`,"7",R`$7y$`],["Mezcla","60","5","300"]]), S("x + y = 60","4x + 7y = 300"), R`$x = 60 - y \;\Rightarrow\; 4(60 - y) + 7y = 300$`, R`$240 + 3y = 300 \;\Rightarrow\; y = 20$`, R`$x = 60 - 20 = 40$`],
      res:"Hacen falta 40 litros del barato y 20 litros del caro." }
  ],
  laminas: []
});
})();
