/* 2.º ESO · Sistemas de ecuaciones · Apartado 1: Sistemas de ecuaciones */
(function(){
const R = String.raw, A = window.ALG || {rectas:()=>"",sis:()=>"",tabla:()=>""}, S = A.sis;
TEMA.registrar({
  num: 1, titulo: "Sistemas de ecuaciones",
  videos: [{t:"Vídeo. Resolver un sistema por los tres métodos (Profesor10demates)", url:"https://www.youtube.com/watch?v=pWnZrFMX2bA"}, {t:"Vídeo. Reducción, paso a paso (Profesor10demates)", url:"https://www.youtube.com/watch?v=FrMSQA1OQ64"}, {t:"Vídeo. Resolver un sistema con la gráfica (Profesor10demates)", url:"https://www.youtube.com/watch?v=wkfy5ai53Kk"}],
  clase: [
    { nivel:"Aplicación", min:5, enun:R`Comprueba si $x = 2$, $y = 1$ es solución de cada sistema:<br><b>a)</b> ${S("x + y = 3","2x - y = 3")} $\qquad$ <b>b)</b> ${S("x + 2y = 4","3x - y = 4")}`,
      pasos:[R`<b>a)</b> $2 + 1 = 3$ ✓ y $2 \cdot 2 - 1 = 3$ ✓. Sí`, R`<b>b)</b> $2 + 2 \cdot 1 = 4$ ✓, pero $3 \cdot 2 - 1 = 5$, y no 4 ✗. No`],
      res:"a) Sí es solución.<br>b) No es solución.",
      clave:"Tiene que cumplir las dos ecuaciones a la vez. Con una sola no basta." },
    { nivel:"Práctica", min:7, enun:R`Resuelve por sustitución: $\;$ ${S("3x - y = 1","5x + 2y = 9")}`,
      pasos:[R`Despejo la $y$ de la primera: $y = 3x - 1$`, R`Sustituyo en la segunda: $5x + 2(3x - 1) = 9$`, R`$5x + 6x - 2 = 9 \;\Rightarrow\; 11x = 11 \;\Rightarrow\; x = 1$`, R`Vuelvo a la despejada: $y = 3 \cdot 1 - 1 = 2$`],
      res:R`La solución es $x = 1$, $y = 2$.`,
      clave:String.raw`La $y$ de la primera es la más fácil: $y = 3x - 1$.` },
    { nivel:"Práctica", min:6, enun:R`Resuelve por igualación: $\;$ ${S("2y = x + 8","y = 2x + 10")}`,
      pasos:[R`Despejo la $y$ de la primera: $y = \dfrac{x + 8}{2}$. La segunda ya está despejada`, R`Igualo: $\dfrac{x + 8}{2} = 2x + 10$`, R`$x + 8 = 4x + 20 \;\Rightarrow\; -3x = 12 \;\Rightarrow\; x = -4$`, R`$y = 2 \cdot (-4) + 10 = 2$`],
      res:R`La solución es $x = -4$, $y = 2$.`,
      clave:String.raw`La $y$ de la segunda ya está despejada. En la primera, el 2 pasa dividiendo.` },
    { nivel:"Práctica", min:7, enun:R`Resuelve por reducción: $\;$ ${S("7x - 5y = 10","2x - 3y = -5")}`,
      pasos:[R`Primera por 3 y segunda por $-5$: ${S("21x - 15y = 30","-10x + 15y = 25")}`, R`Sumo las dos: $11x = 55 \;\Rightarrow\; x = 5$`, R`Sustituyo en la segunda: $2 \cdot 5 - 3y = -5$`, R`$-3y = -15 \;\Rightarrow\; y = 5$`],
      res:R`La solución es $x = 5$, $y = 5$.`,
      clave:String.raw`Multiplico también el 10 y el $-5$ que están después del igual.` },
    { nivel:"Práctica", min:7, enun:R`Resuelve por el método que prefieras:<br><b>a)</b> ${S("x + y = -4","2x + y = -1")} $\qquad$ <b>b)</b> ${S("x + 2y = -5","x - 3y = 5")}`,
      pasos:[R`<b>a)</b> Resto la primera a la segunda: $x = -1 - (-4) = 3$`, R`$3 + y = -4 \;\Rightarrow\; y = -7$`, R`<b>b)</b> Resto la segunda a la primera: $5y = -10 \;\Rightarrow\; y = -2$`, R`$x + 2 \cdot (-2) = -5 \;\Rightarrow\; x = -1$`],
      res:R`a) $x = 3$, $y = -7$ &nbsp; b) $x = -1$, $y = -2$`,
      clave:"Antes de empezar, mira los coeficientes: si hay dos iguales, restar es lo más corto." },
    { nivel:"Problema", min:8, enun:R`Representa las dos rectas y di la solución: $\;$ ${S("x - y = -1","2x + y = 4")}`,
      pasos:[R`Despejo la $y$: $y = x + 1 \quad$ e $\quad y = 4 - 2x$`, A.tabla([[R`$x$`,"0","1","2"],[R`$y = x + 1$`,"1","2","3"],[R`$y = 4 - 2x$`,"4","2","0"]]), "Se cortan en el punto (1, 2)", A.rectas([{m:1,n:1,eq:"x - y = -1"},{m:-2,n:4,eq:"2x + y = 4"}],{corte:[1,2],lim:5})],
      res:R`La solución es $x = 1$, $y = 2$.`,
      clave:String.raw`Compruebo el punto $(1, 2)$: $1 - 2 = -1$ y $2 \cdot 1 + 2 = 4$.` },
    { nivel:"Práctica", min:7, enun:R`Quita el paréntesis, ordena y resuelve: $\;$ ${S("2(x - 1) + y = 5","x - y = -1")}`,
      pasos:[R`La primera: $2x - 2 + y = 5 \;\Rightarrow\; 2x + y = 7$`, R`Sumo las dos ecuaciones: $3x = 6 \;\Rightarrow\; x = 2$`, R`En la segunda: $2 - y = -1 \;\Rightarrow\; y = 3$`],
      res:R`La solución es $x = 2$, $y = 3$.`,
      clave:R`Antes de elegir el método, deja cada ecuación ordenada: las letras a un lado y el número al otro.` },
    { nivel:"Reto", min:5, enun:R`La solución de este sistema es $x = 3$, $y = -1$. Halla los números que faltan: $\;$ ${S("2x + y = a","x - by = 5")}`,
      pasos:[R`La solución cumple las dos ecuaciones: cambio $x$ por 3 e $y$ por $-1$`, R`Primera: $2 \cdot 3 + (-1) = a \;\Rightarrow\; a = 5$`, R`Segunda: $3 - b \cdot (-1) = 5 \;\Rightarrow\; 3 + b = 5 \;\Rightarrow\; b = 2$`],
      res:R`$a = 5$ y $b = 2$.`,
      clave:"Si conoces la solución, sustitúyela: lo que queda por hallar son a y b." }
  ],
  casa: [
    { nivel:"Básico", enun:R`Resuelve por reducción: $\;$ ${S("x + 3y = 10","x - y = 2")}`, pasos:[R`Resto la segunda a la primera y se va la $x$: $4y = 8 \;\Rightarrow\; y = 2$`, R`$x - 2 = 2 \;\Rightarrow\; x = 4$`], res:R`La solución es $x = 4$, $y = 2$.` },
    { nivel:"Básico", enun:R`Resuelve por sustitución: $\;$ ${S("y = 2x","x + y = 9")}`, pasos:[R`Sustituyo: $x + 2x = 9 \;\Rightarrow\; 3x = 9 \;\Rightarrow\; x = 3$`, R`$y = 2 \cdot 3 = 6$`], res:R`La solución es $x = 3$, $y = 6$.` },
    { nivel:"Consolidación", enun:R`Resuelve: $\;$ ${S("6x - 2y = 0","3x - 5y = 12")}`, pasos:[R`Despejo de la primera: $y = 3x$`, R`Sustituyo: $3x - 5 \cdot 3x = 12 \;\Rightarrow\; -12x = 12 \;\Rightarrow\; x = -1$`, R`$y = 3 \cdot (-1) = -3$`], res:R`La solución es $x = -1$, $y = -3$.` },
    { nivel:"Consolidación", enun:R`Resuelve por reducción: $\;$ ${S("3x + 2y = 7","5x - 2y = 1")}`, pasos:[R`Sumo: $8x = 8 \;\Rightarrow\; x = 1$`, R`$3 \cdot 1 + 2y = 7 \;\Rightarrow\; 2y = 4 \;\Rightarrow\; y = 2$`], res:R`La solución es $x = 1$, $y = 2$.` },
    { nivel:"Problema", enun:R`Primero quita los paréntesis y ordena: $\;$ ${S("2(3x + y) + x = 4(x + 1)","6(x - 2) + y = 2(y - 1) + 3")}`,
      pasos:[R`Primera: $6x + 2y + x = 4x + 4 \;\Rightarrow\; 3x + 2y = 4$`, R`Segunda: $6x - 12 + y = 2y - 2 + 3 \;\Rightarrow\; 6x - y = 13$`, R`Despejo: $y = 6x - 13$. Sustituyo: $3x + 2(6x - 13) = 4$`, R`$15x = 30 \;\Rightarrow\; x = 2$`, R`$y = 6 \cdot 2 - 13 = -1$`], res:R`La solución es $x = 2$, $y = -1$.` },
    { nivel:"Para pensar", enun:R`Intenta resolver y explica qué pasa:<br><b>a)</b> ${S("x + y = 3","2x + 2y = 8")} $\qquad$ <b>b)</b> ${S("x - 2y = 3","3x - 6y = 9")}`,
      pasos:[R`<b>a)</b> Divido la segunda entre 2: $x + y = 4$. La suma no puede ser 3 y 4 a la vez`, "Las dos rectas son paralelas: no se cortan", R`<b>b)</b> Divido la segunda entre 3: $x - 2y = 3$. Es la primera`, "Las dos rectas son la misma: valen todos sus puntos"], res:"a) No tiene solución.<br>b) Tiene infinitas soluciones." }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">Dos números suman 10 y se diferencian en 4. Con una sola ecuación no basta.</p>`}] },
    { titulo:"¿Qué es un sistema?", cuerpo:[
      {def:["Son <b>dos ecuaciones con dos incógnitas</b>. La <b>solución</b> es la pareja de números que cumple <b>las dos a la vez</b>."], etq:"Sistema"},
      {ej:{enun:R`¿Es $x = 7$, $y = 3$ solución de ${S("x + y = 10","x - y = 4")}?`, sinMarca:true, pasos:[R`Primera: $7 + 3 = 10$ ✓`, R`Segunda: $7 - 3 = 4$ ✓`], res:R`Sí, es la solución.`, clave:R`La solución son dos números: hay que dar la $x$ y la $y$.`}}
    ]},
    { titulo:"Sustitución", cuerpo:[
      {ej:{enun:R`Resuelve $\;$ ${S("x + 2y = 7","3x - y = 7")}`, pasos:[R`Despejo la $x$ de la primera: $x = 7 - 2y$`, R`Sustituyo en la segunda: $3(7 - 2y) - y = 7$`, R`$21 - 6y - y = 7 \;\Rightarrow\; -7y = -14 \;\Rightarrow\; y = 2$`, R`Vuelvo a la despejada: $x = 7 - 2 \cdot 2 = 3$`,
             String.raw`<b>Otra forma:</b> por reducción. Segunda por 2: $6x - 2y = 14$. Sumo con la primera: $7x = 21 \;\Rightarrow\; x = 3$, y de la primera $3 + 2y = 7 \;\Rightarrow\; y = 2$`], res:R`La solución es $x = 3$, $y = 2$.`,
        clave:"Despejo en una y sustituyo en la otra. Si sustituyes en la misma, se te van las letras."}}
    ]},
    { titulo:"Igualación", cuerpo:[
      {ej:{enun:R`Resuelve $\;$ ${S("y - 2x = 1","y + x = 7")}`, pasos:[R`Despejo la $y$ en las dos: $y = 2x + 1 \quad$ e $\quad y = 7 - x$`, R`Igualo: $2x + 1 = 7 - x$`, R`$3x = 6 \;\Rightarrow\; x = 2$`, R`$y = 7 - 2 = 5$`,
             String.raw`<b>Otra forma:</b> por reducción. Resto la primera a la segunda: $3x = 6 \;\Rightarrow\; x = 2$, y de la segunda $y = 7 - 2 = 5$`], res:R`La solución es $x = 2$, $y = 5$.`,
        clave:"Es el mejor método cuando la misma letra está casi despejada en las dos ecuaciones."}}
    ]},
    { titulo:"Reducción", cuerpo:[
      {ej:{enun:R`Resuelve $\;$ ${S("2x + 3y = 8","5x - y = 3")}`, pasos:[R`Multiplico la segunda por 3: ${S("2x + 3y = 8","15x - 3y = 9")}`, R`Sumo y se va la $y$: $17x = 17 \;\Rightarrow\; x = 1$`, R`Sustituyo en la primera: $2 \cdot 1 + 3y = 8 \;\Rightarrow\; 3y = 6 \;\Rightarrow\; y = 2$`], res:R`La solución es $x = 1$, $y = 2$.`,
        clave:"Elígelo cuando, multiplicando una ecuación o las dos, una letra queda con coeficientes opuestos."}},
      {comp:{q:R`En ${S("x + y = 8","x - y = 2")} ¿cuánto vale $x$?`, sol:5, explic:R`Al sumar: $2x = 10$.`, pista:"Suma las dos ecuaciones."}}
    ]},
    { titulo:"Con la gráfica", cuerpo:[
      {cols:[
        [{html:A.rectas([{m:-1,n:5,eq:"x + y = 5"},{m:1,n:-1,eq:"x - y = 1"}],{corte:[3,2]})}],
        [{ej:{enun:R`Resuelve gráficamente $\;$ ${S("x + y = 5","x - y = 1")}`, pasos:[R`Despejo la $y$: $y = 5 - x \;$ e $\; y = x - 1$`, "Doy valores y represento las dos rectas", "Se cortan en el punto (3, 2)"], res:R`La solución es $x = 3$, $y = 2$.`,
          clave:"Si las rectas son paralelas, no hay solución. Si son la misma recta, hay infinitas."}}]
      ]}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Dar solo la x.</b> Siempre faltaría la y."], etq:"Error 1"},
      {aviso:[R`<b>Sustituir sin paréntesis.</b> $3x - (2x - 1) = 3x - 2x + 1$.`], etq:"Error 2"},
      {aviso:["<b>En reducción, no multiplicar el número de después del igual.</b> Se multiplica la ecuación entera."], etq:"Error 3"}
    ]}
  ]
});
})();
