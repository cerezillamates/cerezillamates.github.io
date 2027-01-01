/* 3.º ESO · Sistemas de ecuaciones · Apartado 1: Sistemas de ecuaciones */
(function(){
const R = String.raw, A = window.ALG || {rectas:()=>"",sis:()=>"",tabla:()=>""}, S = A.sis;
TEMA.registrar({
  num: 1, titulo: "Sistemas de ecuaciones",
  videos: [{t:"Vídeo. Resolver un sistema por los tres métodos (Profesor10demates)", url:"https://www.youtube.com/watch?v=pWnZrFMX2bA"}, {t:"Vídeo. Reducción, paso a paso (Profesor10demates)", url:"https://www.youtube.com/watch?v=FrMSQA1OQ64"}],
  clase: [
    { nivel:"Aplicación", min:6, enun:R`Resuelve por sustitución: $\;$ ${S("4x + y = -5","3x - 2y = -12")}`,
      pasos:[R`Despejo la $y$ de la primera: $y = -5 - 4x$`, R`Sustituyo en la segunda: $3x - 2(-5 - 4x) = -12$`, R`$3x + 10 + 8x = -12 \;\Rightarrow\; 11x = -22 \;\Rightarrow\; x = -2$`, R`$y = -5 - 4 \cdot (-2) = 3$`],
      res:R`La solución es $x = -2$, $y = 3$.`,
      clave:R`Se sustituye con paréntesis: $-2(-5 - 4x) = 10 + 8x$.` },
    { nivel:"Práctica", min:7, enun:R`Resuelve por reducción: $\;$ ${S("3x + 4y = -1","5x - 6y = 11")}`,
      pasos:[R`Primera por 3 y segunda por 2: ${S("9x + 12y = -3","10x - 12y = 22")}`, R`Sumo: $19x = 19 \;\Rightarrow\; x = 1$`, R`Sustituyo en la primera: $3 + 4y = -1 \;\Rightarrow\; 4y = -4 \;\Rightarrow\; y = -1$`],
      res:R`La solución es $x = 1$, $y = -1$.`,
      clave:R`Con el m.c.m. de 4 y 6 los números salen más pequeños: basta llegar a $12y$, no a $24y$.` },
    { nivel:"Práctica", min:9, enun:R`Resuelve: $\;$ ${S(R`\dfrac{x}{4} + \dfrac{y}{3} = 3`,R`\dfrac{x + 2}{3} - \dfrac{y - 2}{4} = 1`)}`,
      pasos:[R`Primera por 12: $3x + 4y = 36$`, R`Segunda por 12: $4(x + 2) - 3(y - 2) = 12 \;\Rightarrow\; 4x + 8 - 3y + 6 = 12 \;\Rightarrow\; 4x - 3y = -2$`, R`Por 3 y por 4: ${S("9x + 12y = 108","16x - 12y = -8")}`, R`Sumo: $25x = 100 \;\Rightarrow\; x = 4$`, R`$3 \cdot 4 + 4y = 36 \;\Rightarrow\; 4y = 24 \;\Rightarrow\; y = 6$`],
      res:R`La solución es $x = 4$, $y = 6$.`,
      clave:R`Primero deja cada ecuación en la forma $ax + by = c$. El método se elige después.` },
    { nivel:"Práctica", min:7, enun:R`Di cuántas soluciones tiene cada sistema:<br><b>a)</b> ${S("2x - 3y = 1","4x - 6y = 5")} $\qquad$ <b>b)</b> ${S("x - 2y = 3","-3x + 6y = -9")}`,
      pasos:[R`<b>a)</b> Primera por $-2$: $-4x + 6y = -2$. Sumo con la segunda: $0 = 3$`, "Es falso: no tiene solución. Las rectas son paralelas", R`<b>b)</b> Primera por 3: $3x - 6y = 9$. Sumo con la segunda: $0 = 0$`, "Se cumple siempre: infinitas soluciones. Las dos ecuaciones son la misma recta"],
      res:"a) Incompatible, no tiene solución.<br>b) Compatible indeterminado, tiene infinitas soluciones.",
      clave:R`Si se van las dos letras, no te has equivocado: mira si lo que queda es verdad o es falso.` },
    { nivel:"Problema", min:8, enun:R`Resuelve gráficamente y comprueba la solución: $\;$ ${S("2x - y = 1","x + y = 5")}`,
      pasos:[R`Despejo la $y$: $y = 2x - 1 \quad$ e $\quad y = 5 - x$`, A.tabla([[R`$x$`,"0","1","2"],[R`$y = 2x - 1$`,"−1","1","3"],[R`$y = 5 - x$`,"5","4","3"]]), A.rectas([{m:2,n:-1,eq:"2x - y = 1"},{m:-1,n:5,eq:"x + y = 5"}],{corte:[2,3]}), R`Compruebo: $2 \cdot 2 - 3 = 1$ ✓ y $2 + 3 = 5$ ✓`],
      res:R`La solución es $x = 2$, $y = 3$.`,
      clave:"El punto de corte está en las dos rectas: por eso cumple las dos ecuaciones." },
    { nivel:"Reto", min:7, enun:R`¿Para qué valor de $m$ no tiene solución el sistema $\;$ ${S("2x + 3y = 5","4x + my = 1")}?`,
      pasos:[R`Primera por 2: $4x + 6y = 10$`, R`La segunda tiene también $4x$. Las rectas son paralelas si los coeficientes de $y$ coinciden: $m = 6$`, R`Con $m = 6$: $4x + 6y = 10 \;$ y $\; 4x + 6y = 1$. Es imposible`],
      res:R`Para $m = 6$ el sistema no tiene solución.`,
      clave:String.raw`De 2 a 4 es el doble, así que $m$ es el doble de 3. Pero 1 no es el doble de 5.` },
    { nivel:"Práctica", min:6, enun:R`Resuelve por igualación: $\;$ ${S("2x + y = 1","5x + y = 10")}`,
      pasos:[R`Despejo la $y$ en las dos: $y = 1 - 2x$ $\;$ e $\;$ $y = 10 - 5x$`, R`Igualo: $1 - 2x = 10 - 5x \;\Rightarrow\; 3x = 9 \;\Rightarrow\; x = 3$`, R`$y = 1 - 2 \cdot 3 = -5$`],
      res:R`La solución es $x = 3$, $y = -5$.`,
      clave:R`Compruébalo en la otra ecuación: $5 \cdot 3 + (-5) = 10$.` },
    { nivel:"Práctica", min:7, enun:R`Ordena cada ecuación y resuelve: $\;$ ${S("3(x - 2) + 2y = 7",R`\dfrac{x + 1}{2} - y = 0`)}`,
      pasos:[R`La primera: $3x - 6 + 2y = 7 \;\Rightarrow\; 3x + 2y = 13$`, R`La segunda, por 2: $x + 1 - 2y = 0 \;\Rightarrow\; x - 2y = -1$`, R`Sumo: $4x = 12 \;\Rightarrow\; x = 3$`, R`$3 - 2y = -1 \;\Rightarrow\; 2y = 4 \;\Rightarrow\; y = 2$`],
      res:R`La solución es $x = 3$, $y = 2$.`,
      clave:R`Al multiplicar por 2, la $y$ también se multiplica: queda $2y$.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Resuelve por sustitución: $\;$ ${S("x - 2y = 7","3x + y = 0")}`, pasos:[R`Despejo de la segunda: $y = -3x$`, R`$x - 2 \cdot (-3x) = 7 \;\Rightarrow\; 7x = 7 \;\Rightarrow\; x = 1$`, R`$y = -3 \cdot 1 = -3$`], res:R`La solución es $x = 1$, $y = -3$.` },
    { nivel:"Básico", enun:R`Resuelve por igualación: $\;$ ${S("x + 2y = 8","x - y = -1")}`, pasos:[R`$x = 8 - 2y \quad$ y $\quad x = y - 1$`, R`$8 - 2y = y - 1 \;\Rightarrow\; -3y = -9 \;\Rightarrow\; y = 3$`, R`$x = 3 - 1 = 2$`], res:R`La solución es $x = 2$, $y = 3$.` },
    { nivel:"Consolidación", enun:R`Resuelve por reducción: $\;$ ${S("4x - 3y = 2","2x + 5y = 14")}`, pasos:[R`Segunda por $-2$: $-4x - 10y = -28$`, R`Sumo con la primera: $-13y = -26 \;\Rightarrow\; y = 2$`, R`$4x - 6 = 2 \;\Rightarrow\; x = 2$`], res:R`La solución es $x = 2$, $y = 2$.` },
    { nivel:"Consolidación", enun:R`Resuelve: $\;$ ${S("3(x - 1) + 2y = 7","4x - 2(y + 1) = 2")}`, pasos:[R`Ordeno: ${S("3x + 2y = 10","4x - 2y = 4")}`, R`Sumo: $7x = 14 \;\Rightarrow\; x = 2$`, R`$6 + 2y = 10 \;\Rightarrow\; y = 2$`], res:R`La solución es $x = 2$, $y = 2$.` },
    { nivel:"Problema", enun:R`Resuelve: $\;$ ${S(R`\dfrac{x + y}{5} = 2`,R`\dfrac{x}{3} - \dfrac{y}{4} = 1`)}`, pasos:[R`Primera por 5: $x + y = 10$. Segunda por 12: $4x - 3y = 12$`, R`$y = 10 - x \;\Rightarrow\; 4x - 3(10 - x) = 12$`, R`$7x = 42 \;\Rightarrow\; x = 6$`, R`$y = 10 - 6 = 4$`], res:R`La solución es $x = 6$, $y = 4$.` },
    { nivel:"Para pensar", enun:R`Halla $a$ y $b$ para que $x = 2$, $y = -1$ sea la solución de $\;$ ${S("ax + by = 7","bx - ay = 1")}`, pasos:[R`Sustituyo: ${S("2a - b = 7","2b + a = 1")}`, R`De la primera: $b = 2a - 7$`, R`$2(2a - 7) + a = 1 \;\Rightarrow\; 5a = 15 \;\Rightarrow\; a = 3$`, R`$b = 2 \cdot 3 - 7 = -1$`], res:R`$a = 3$ y $b = -1$.` },
    { nivel:"Básico", enun:R`Di cuántas soluciones tiene cada sistema:<br><b>a)</b> ${S("x - 3y = 2","-2x + 6y = -4")} $\quad$ <b>b)</b> ${S("3x + 2y = 1","6x + 4y = 5")} $\quad$ <b>c)</b> ${S("x + y = 4","x - y = 4")}`, pasos:[R`<b>a)</b> Primera por 2 y sumo: $0 = 0$. Se cumple siempre: es la misma recta`, R`<b>b)</b> Primera por $-2$ y sumo: $0 = 3$. Es falso: son paralelas`, R`<b>c)</b> Sumo: $2x = 8 \;\Rightarrow\; x = 4$, $\; y = 0$. Se cortan en un punto`], res:"a) Tiene infinitas soluciones.<br>b) No tiene solución.<br>c) Tiene una solución." },
    { nivel:"Consolidación", enun:R`Representa las dos rectas y di cuántas soluciones tiene: $\;$ ${S("x - y = 1","2x - 2y = -4")}`, pasos:[R`Despejo la $y$: $y = x - 1 \quad$ e $\quad y = x + 2$`, A.tabla([[R`$x$`,"0","1","2"],[R`$y = x - 1$`,"−1","0","1"],[R`$y = x + 2$`,"2","3","4"]]), A.rectas([{m:1,n:-1,eq:"x - y = 1"},{m:1,n:2,eq:"2x - 2y = -4"}],{lim:5,pie:"paralelas"})], res:"Las rectas son paralelas: el sistema no tiene solución." },
    { nivel:"Consolidación", enun:R`La primera ecuación de un sistema es $2x - y = 3$. Escribe otra ecuación para que el sistema:<br><b>a)</b> No tenga solución.<br><b>b)</b> Tenga infinitas soluciones.<br><b>c)</b> Tenga una sola solución, $x = 2$, $y = 1$.`, pasos:[R`<b>a)</b> Multiplico por 2 el primer miembro y cambio el resultado: $4x - 2y = 1$. Son paralelas`, R`<b>b)</b> Multiplico por 2 toda la ecuación: $4x - 2y = 6$. Es la misma recta`, R`<b>c)</b> Busco otra que se cumpla con $x = 2$, $y = 1$. Como $2 + 1 = 3$, vale $x + y = 3$`], res:R`Por ejemplo:<br>a) $4x - 2y = 1$ &nbsp; b) $4x - 2y = 6$ &nbsp; c) $x + y = 3$` }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">Tres métodos y la misma solución. Lo importante es elegir el más corto.</p>`}] },
    { titulo:"Sustitución", cuerpo:[
      {ej:{enun:R`Resuelve $\;$ ${S("3x + y = 5","2x - 3y = 7")}`, sinMarca:true, pasos:[R`Despejo la $y$ de la primera: $y = 5 - 3x$`, R`Sustituyo en la segunda: $2x - 3(5 - 3x) = 7$`, R`$2x - 15 + 9x = 7 \;\Rightarrow\; 11x = 22 \;\Rightarrow\; x = 2$`, R`$y = 5 - 3 \cdot 2 = -1$`,
             String.raw`<b>Otra forma:</b> por reducción. Primera por 3: $9x + 3y = 15$. Sumo con la segunda: $11x = 22 \;\Rightarrow\; x = 2$, y de la primera $6 + y = 5 \;\Rightarrow\; y = -1$`], res:R`La solución es $x = 2$, $y = -1$.`,
        clave:R`Elígelo cuando haya una letra con coeficiente $1$ o $-1$.`}}
    ]},
    { titulo:"Igualación", cuerpo:[
      {ej:{enun:R`Resuelve $\;$ ${S("x + 3y = 7","x + y = 3")}`, sinMarca:true, pasos:[R`Despejo la $x$ en las dos: $x = 7 - 3y \quad$ y $\quad x = 3 - y$`, R`Igualo: $7 - 3y = 3 - y$`, R`$-2y = -4 \;\Rightarrow\; y = 2$`, R`$x = 3 - 2 = 1$`,
             String.raw`<b>Otra forma:</b> por reducción. Resto la segunda a la primera: $2y = 4 \;\Rightarrow\; y = 2$, y de la segunda $x = 3 - 2 = 1$`], res:R`La solución es $x = 1$, $y = 2$.`,
        clave:"Elígelo cuando la misma letra se despeje fácil en las dos ecuaciones."}}
    ]},
    { titulo:"Reducción", cuerpo:[
      {ej:{enun:R`Resuelve $\;$ ${S("2x + 5y = 1","3x - 2y = 11")}`, sinMarca:true, pasos:[R`Primera por 2 y segunda por 5: ${S("4x + 10y = 2","15x - 10y = 55")}`, R`Sumo: $19x = 57 \;\Rightarrow\; x = 3$`, R`$2 \cdot 3 + 5y = 1 \;\Rightarrow\; 5y = -5 \;\Rightarrow\; y = -1$`], res:R`La solución es $x = 3$, $y = -1$.`,
        clave:"Elígelo cuando ninguna letra tenga coeficiente 1. Te ahorras las fracciones."}},
      {comp:{q:R`En ${S("3x + y = 11","x - y = 1")} ¿cuánto vale $x$?`, sol:3, explic:R`Al sumar: $4x = 12$.`, pista:"Suma las dos ecuaciones."}}
    ]},
    { titulo:"¿Cuántas soluciones hay?", cuerpo:[
      {cols:[
        [{html:A.rectas([{m:1,n:1,eq:"x - y = -1"},{m:-1,n:3,eq:"x + y = 3"}],{corte:[1,2],lim:4})},{p:"<b>Una.</b> Se cortan: compatible determinado"}],
        [{html:A.rectas([{m:1,n:2,eq:"x - y = -2"},{m:1,n:-1,eq:"x - y = 1"}],{lim:4,pie:"paralelas"})},{p:"<b>Ninguna.</b> Paralelas: incompatible"}],
        [{html:A.rectas([{m:1,n:1,eq:"x - y = -1"},{m:1,n:1,eq:"2x - 2y = -2",guion:true}],{lim:4,pie:"la misma"})},{p:"<b>Infinitas.</b> La misma recta: compatible indeterminado"}]
      ]}
    ], clave:R`Al resolver: si queda $x = 3$, una; si queda $0 = 5$, ninguna; si queda $0 = 0$, infinitas.` },
    { titulo:"Con denominadores y paréntesis", cuerpo:[
      {ej:{enun:R`Resuelve $\;$ ${S(R`\dfrac{x}{3} + \dfrac{y}{2} = 3`,"2(x - 1) - y = 2")}`, sinMarca:true, pasos:[R`Ordeno las dos: ${S("2x + 3y = 18","2x - y = 4")}`, R`Resto la segunda a la primera: $4y = 14 \;\Rightarrow\; y = \dfrac{7}{2}$`, R`$2x - \dfrac{7}{2} = 4 \;\Rightarrow\; 2x = \dfrac{15}{2} \;\Rightarrow\; x = \dfrac{15}{4}$`], res:R`La solución es $x = \dfrac{15}{4}$, $y = \dfrac{7}{2}$.`,
        clave:"Que salgan fracciones no quiere decir que esté mal. Compruébalo en las dos ecuaciones."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Sustituir en la misma ecuación que has despejado.</b> Sale 0 = 0 y no avanzas."], etq:"Error 1"},
      {aviso:["<b>Al restar ecuaciones, cambiar solo el primer signo.</b> Mejor multiplica por un negativo y suma."], etq:"Error 2"},
      {aviso:[R`<b>Escribir $x = 0$ cuando queda $0 = 0$.</b> Quiere decir que hay infinitas soluciones.`], etq:"Error 3"}
    ]}
  ]
});
})();
