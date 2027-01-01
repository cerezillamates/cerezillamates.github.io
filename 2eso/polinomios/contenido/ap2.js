/* 2.º ESO · Polinomios · Apartado 2: Monomios */
(function(){
const R = String.raw, A = window.ALG || {tabla:()=>""};
TEMA.registrar({
  num: 2, titulo: "Monomios",
  videos: [{t:"Vídeo. Monomios: coeficiente, parte literal y grado (Profesor10demates)", url:"https://www.youtube.com/watch?v=JkiAV2vtwr0&t=69s"}],
  clase: [
    { nivel:"Aplicación", min:4, enun:R`Di el coeficiente, la parte literal y el grado:<br><b>a)</b> $7x^3$ $\qquad$ <b>b)</b> $-x^2$ $\qquad$ <b>c)</b> $5a^2b$ $\qquad$ <b>d)</b> $\dfrac{x}{2}$`,
      pasos:[R`<b>a)</b> Coeficiente $7$, parte literal $x^3$, grado 3`, R`<b>b)</b> Coeficiente $-1$, parte literal $x^2$, grado 2`, R`<b>c)</b> Coeficiente $5$, parte literal $a^2b$, grado $2 + 1 = 3$`, R`<b>d)</b> Coeficiente $\dfrac{1}{2}$, parte literal $x$, grado 1`],
      clave:R`Si no se ve el coeficiente, es 1 (o −1). Si no se ve el exponente, también es 1.` },
    { nivel:"Aplicación", min:5, enun:R`Suma y resta, si se puede:<br><b>a)</b> $5x + 3x$ $\qquad$ <b>b)</b> $4x^2 - 9x^2$ $\qquad$ <b>c)</b> $7x + 2x^2$ $\qquad$ <b>d)</b> $6a - a$`,
      pasos:[R`<b>a)</b> $5x + 3x = 8x$`, R`<b>b)</b> $4x^2 - 9x^2 = -5x^2$`, R`<b>c)</b> $x$ y $x^2$ no son semejantes: se queda $7x + 2x^2$`, R`<b>d)</b> $6a - a = 6a - 1a = 5a$`],
      res:R`a) $8x$ &nbsp; b) $-5x^2$ &nbsp; c) no se puede &nbsp; d) $5a$`,
      clave:String.raw`En c) no se puede: $7x$ y $2x^2$ no son semejantes. En d), $a$ es $1a$.` },
    { nivel:"Práctica", min:5, enun:R`Reduce:<br><b>a)</b> $3x + 5 - x + 2$ $\qquad$ <b>b)</b> $4x^2 - 3x + 2x^2 + 7x$<br><b>c)</b> $5a - 2b - 3a + 6b$`,
      pasos:[R`<b>a)</b> $(3x - x) + (5 + 2) = 2x + 7$`, R`<b>b)</b> $(4x^2 + 2x^2) + (-3x + 7x) = 6x^2 + 4x$`, R`<b>c)</b> $(5a - 3a) + (-2b + 6b) = 2a + 4b$`],
      res:R`a) $2x+7$ &nbsp; b) $6x^2+4x$ &nbsp; c) $2a+4b$`,
      clave:"El signo que hay delante va pegado al monomio: muévelo con él al agrupar." },
    { nivel:"Práctica", min:6, enun:R`Multiplica:<br><b>a)</b> $3x \cdot 5x$ $\qquad$ <b>b)</b> $-2x^2 \cdot 4x^3$ $\qquad$ <b>c)</b> $(-x) \cdot (-6x^2)$ $\qquad$ <b>d)</b> $2a \cdot 3b$`,
      pasos:[R`<b>a)</b> $3 \cdot 5 = 15$ y $x \cdot x = x^2$, queda $15x^2$`, R`<b>b)</b> $-2 \cdot 4 = -8$ y $x^2 \cdot x^3 = x^5$, queda $-8x^5$`, R`<b>c)</b> Menos por menos, más: $6x^3$`, R`<b>d)</b> $6ab$`],
      res:R`a) $15x^2$ &nbsp; b) $-8x^5$ &nbsp; c) $6x^3$ &nbsp; d) $6ab$`,
      clave:String.raw`En d) las letras son distintas y también se multiplican: $2a \cdot 3b = 6ab$.` },
    { nivel:"Práctica", min:5, enun:R`Divide:<br><b>a)</b> $\dfrac{20x^7}{4x^3}$ $\qquad$ <b>b)</b> $\dfrac{-10x^3}{5x}$ $\qquad$ <b>c)</b> $\dfrac{6x^2}{9x^2}$`,
      pasos:[R`<b>a)</b> $20 : 4 = 5$ y $x^{7-3} = x^4$, queda $5x^4$`, R`<b>b)</b> $-10 : 5 = -2$ y $x^{3-1} = x^2$, queda $-2x^2$`, R`<b>c)</b> $x^2$ entre $x^2$ es 1: $\dfrac{6}{9} = \dfrac{2}{3}$`],
      res:R`a) $5x^4$ &nbsp; b) $-2x^2$ &nbsp; c) $\dfrac{2}{3}$`,
      clave:String.raw`En c) las $x^2$ se van y el número se simplifica: $\dfrac{6}{9} = \dfrac{2}{3}$.` },
    { nivel:"Problema", min:6, enun:R`Un rectángulo mide $5x$ de base y $2x$ de altura. Escribe y simplifica su perímetro y su área.`,
      pasos:[R`Perímetro: $5x + 2x + 5x + 2x = 14x$`, R`Área: $5x \cdot 2x = 10x^2$`],
      res:R`El perímetro es $14x$ y el área, $10x^2$.`,
      clave:R`Sumar da $x$ y multiplicar da $x^2$: como los metros y los metros cuadrados.` },
    { nivel:"Práctica", min:6, enun:R`Opera y reduce. Primero, los productos y las divisiones:<br><b>a)</b> $2x \cdot 3x + 4x^2$ $\qquad$ <b>b)</b> $\dfrac{10x^3}{2x} - x^2$ $\qquad$ <b>c)</b> $(3x)^2 - 5x^2$`,
      pasos:[R`<b>a)</b> $2x \cdot 3x = 6x^2$, y $6x^2 + 4x^2 = 10x^2$`, R`<b>b)</b> $\dfrac{10x^3}{2x} = 5x^2$, y $5x^2 - x^2 = 4x^2$`, R`<b>c)</b> $(3x)^2 = 3x \cdot 3x = 9x^2$, y $9x^2 - 5x^2 = 4x^2$`],
      res:R`a) $10x^2$ &nbsp; b) $4x^2$ &nbsp; c) $4x^2$`,
      clave:R`El orden es el mismo que con números. En c) el cuadrado también es del 3: $(3x)^2 = 9x^2$.` },
    { nivel:"Reto", min:6, enun:R`Una pirámide tiene en la fila de abajo $2x$, $3x$ y $-x$. Halla lo que va en lo más alto:<br><b>a)</b> si cada casilla es la <b>suma</b> de las dos que tiene debajo;<br><b>b)</b> si cada casilla es el <b>producto</b> de las dos que tiene debajo.`,
      pasos:[R`<b>a)</b> Fila del medio: $2x + 3x = 5x$ y $3x + (-x) = 2x$`, R`Arriba: $5x + 2x = 7x$`, R`<b>b)</b> Fila del medio: $2x \cdot 3x = 6x^2$ y $3x \cdot (-x) = -3x^2$`, R`Arriba: $6x^2 \cdot (-3x^2) = -18x^4$`],
      res:R`a) $7x$ &nbsp; b) $-18x^4$`,
      clave:R`Al sumar, la parte literal no cambia. Al multiplicar, los exponentes se suman.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Reduce: <b>a)</b> $8x - 3x$ $\quad$ <b>b)</b> $x^2 + 4x^2$ $\quad$ <b>c)</b> $2x - 7x + x$`,
      pasos:[R`<b>a)</b> $5x$`, R`<b>b)</b> $1x^2 + 4x^2 = 5x^2$`, R`<b>c)</b> $2 - 7 + 1 = -4$, queda $-4x$`], res:R`a) $5x$ &nbsp; b) $5x^2$ &nbsp; c) $-4x$` },
    { nivel:"Básico", enun:R`Multiplica: <b>a)</b> $4 \cdot 3x$ $\quad$ <b>b)</b> $2x \cdot x^4$ $\quad$ <b>c)</b> $-5x \cdot 2x$ $\quad$ <b>d)</b> $2a^2b \cdot 3ab$`,
      pasos:[R`<b>a)</b> $12x$`, R`<b>b)</b> $2x^{1+4} = 2x^5$`, R`<b>c)</b> $-10x^2$`, R`<b>d)</b> $2 \cdot 3 = 6$, $a^2 \cdot a = a^3$ y $b \cdot b = b^2$: queda $6a^3b^2$`], res:R`a) $12x$ &nbsp; b) $2x^5$ &nbsp; c) $-10x^2$ &nbsp; d) $6a^3b^2$` },
    { nivel:"Consolidación", enun:R`Reduce: <b>a)</b> $5x^2 - 3x + x^2 + x$ $\quad$ <b>b)</b> $7 - 2a + 4a - 10$ $\quad$ <b>c)</b> $3ab + 2ab - b$`,
      pasos:[R`<b>a)</b> $(5x^2 + x^2) + (-3x + x) = 6x^2 - 2x$`, R`<b>b)</b> $(-2a + 4a) + (7 - 10) = 2a - 3$`, R`<b>c)</b> $5ab - b$`], res:R`a) $6x^2-2x$ &nbsp; b) $2a-3$ &nbsp; c) $5ab-b$` },
    { nivel:"Consolidación", enun:R`Opera: <b>a)</b> $\dfrac{15x^4}{3x}$ $\quad$ <b>b)</b> $(3x)^2$ $\quad$ <b>c)</b> $2x \cdot 3x^2 - x^3$`,
      pasos:[R`<b>a)</b> $5x^3$`, R`<b>b)</b> $3x \cdot 3x = 9x^2$`, R`<b>c)</b> Primero el producto: $6x^3 - x^3 = 5x^3$`], res:R`a) $5x^3$ &nbsp; b) $9x^2$ &nbsp; c) $5x^3$` },
    { nivel:"Problema", enun:R`Un triángulo tiene $6x$ de base y $4x$ de altura. Escribe su área. ¿Cuánto mide si $x = 2$ cm?`,
      pasos:[R`$A = \dfrac{6x \cdot 4x}{2} = \dfrac{24x^2}{2} = 12x^2$`, R`Para $x = 2$: $12 \cdot 2^2 = 12 \cdot 4 = 48$`], res:R`El área es $12x^2$. Para $x = 2$ cm mide <b>48 cm²</b>.` },
    { nivel:"Para pensar", enun:R`Completa: <b>a)</b> $3x \cdot \square = 12x^3$ $\quad$ <b>b)</b> $\square - 5x^2 = 2x^2$`,
      pasos:[R`<b>a)</b> Divido: $\dfrac{12x^3}{3x} = 4x^2$`, R`<b>b)</b> Sumo: $2x^2 + 5x^2 = 7x^2$`], res:R`a) $4x^2$ &nbsp; b) $7x^2$` }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">¿Por qué 3 manzanas y 2 peras no son 5 manzanas?</p>`}] },
    { titulo:"¿Qué es un monomio?", cuerpo:[
      {def:["Un <b>monomio</b> es un número multiplicado por letras con exponente natural."], etq:"Monomio"},
      {html:A.tabla([["Monomio","Coeficiente","Parte literal","Grado"],["$5x^2$","$5$","$x^2$","2"],["$-3x$","$-3$","$x$","1"],["$x^4$","$1$","$x^4$","4"],["$2a^2b$","$2$","$a^2b$","$2 + 1 = 3$"]])}
    ], clave:"El coeficiente es el número, con su signo. El grado es la suma de los exponentes." },
    { titulo:"Monomios semejantes", cuerpo:[
      {def:["Son <b>semejantes</b> si tienen la <b>misma parte literal</b>: las mismas letras con los mismos exponentes."], etq:"Semejantes"},
      {ej:{enun:R`¿Cuáles son semejantes a $4x^2$? $\qquad -x^2 \qquad 4x \qquad 7x^2 \qquad 4a^2$`,
        pasos:[R`$-x^2$ y $7x^2$ tienen la misma parte literal, $x^2$: sí`, R`$4x$ tiene otro exponente: no`, R`$4a^2$ tiene otra letra: no`], res:R`Son semejantes $-x^2$ y $7x^2$.`,
        clave:"El coeficiente da igual. Lo que tiene que coincidir es la parte literal."}}
    ]},
    { titulo:"Sumar y restar", cuerpo:[
      {prop:["Solo se suman los <b>semejantes</b>: sumo los coeficientes y dejo la misma parte literal."], etq:"Suma y resta"},
      {ej:{enun:R`Reduce $\;3x^2 + 5x - x^2 + 2x$`,
        pasos:[R`Junto los semejantes: $(3x^2 - x^2) + (5x + 2x)$`, R`Sumo los coeficientes: $2x^2 + 7x$`], res:R`$2x^2 + 7x$, y ya no se puede reducir más.`,
        clave:R`$2x^2 + 7x$ no es $9x^3$. Si no son semejantes, se quedan como están.`}},
      {comp:{q:R`¿Cuánto es $7x - 9x$?`, opciones:["$2x$","$-2x$","$-2$"], ok:1, explic:R`$7 - 9 = -2$, y la $x$ se queda.`, pista:"Resta los coeficientes: 7 − 9."}}
    ]},
    { titulo:"Multiplicar y dividir", cuerpo:[
      {cols:[
        [{ej:{etq:"Multiplicar: los exponentes se suman", enun:R`$3x^2 \cdot 4x^3$`, pasos:[R`Números: $3 \cdot 4 = 12$`, R`Letras: $x^2 \cdot x^3 = x^{2+3} = x^5$`], res:R`$12x^5$`}}],
        [{ej:{etq:"Dividir: los exponentes se restan", enun:R`$\dfrac{12x^5}{3x^2}$`, pasos:[R`Números: $12 : 3 = 4$`, R`Letras: $x^{5-2} = x^3$`], res:R`$4x^3$`}}]
      ]}
    ], clave:"Números con números y letras con letras. Empieza siempre por el signo." },
    { titulo:"Errores típicos", cuerpo:[
      {aviso:[R`<b>Sumar los exponentes al sumar.</b> $x^2 + x^2 = 2x^2$, no $x^4$.`], etq:"Error 1"},
      {aviso:[R`<b>Sumar lo que no es semejante.</b> $3x + 2$ se queda así, no es $5x$.`], etq:"Error 2"},
      {aviso:[R`<b>Olvidar el 1 que no se ve.</b> $x \cdot x^3 = x^4$ y $5x - x = 4x$.`], etq:"Error 3"}
    ]}
  ]
});
})();
