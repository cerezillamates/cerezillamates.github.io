/* 2.º ESO · Ecuaciones · Apartado 2: Ecuaciones con denominadores */
(function(){
const R = String.raw;
TEMA.registrar({
  num: 2, titulo: "Ecuaciones con denominadores",
  videos: [{t:"Vídeo. Ecuaciones con denominadores (Profesor10demates)", url:"https://www.youtube.com/watch?v=MYe2Rv-bttc"}],
  clase: [
    { nivel:"Aplicación", min:5, enun:R`Resuelve:<br><b>a)</b> $\dfrac{x}{3} = 5$ $\qquad$ <b>b)</b> $\dfrac{x}{2} + 3 = 7$ $\qquad$ <b>c)</b> $\dfrac{2x}{5} = 4$`,
      pasos:[R`<b>a)</b> $x = 5 \cdot 3 = 15$`, R`<b>b)</b> $\dfrac{x}{2} = 4 \;\Rightarrow\; x = 8$`, R`<b>c)</b> $2x = 20 \;\Rightarrow\; x = 10$`],
      res:R`a) $x = 15$ &nbsp; b) $x = 8$ &nbsp; c) $x = 10$`,
      clave:String.raw`En c) el 5 pasa multiplicando y el 2, dividiendo: $x = \dfrac{4 \cdot 5}{2} = 10$.` },
    { nivel:"Práctica", min:6, enun:R`Resuelve $\;\dfrac{x}{2} - \dfrac{2}{5} = \dfrac{x}{5} - \dfrac{1}{2}$`,
      pasos:[R`m.c.m.$(2, 5) = 10$. Multiplico todo por 10`, R`$5x - 4 = 2x - 5$`, R`$3x = -1$`, R`$x = -\dfrac{1}{3}$`],
      res:R`La solución es $x = -\dfrac{1}{3}$.`,
      clave:String.raw`$\dfrac{2}{5}$ por 10 es $2 \cdot 2 = 4$: el 10 se divide entre 5 y se multiplica por 2.` },
    { nivel:"Práctica", min:7, enun:R`Resuelve $\;1 - \dfrac{x + 1}{3} = 2x - \dfrac{1}{3}$`,
      pasos:[R`Multiplico todo por 3: $3 - (x + 1) = 6x - 1$`, R`Quito el paréntesis: $3 - x - 1 = 6x - 1$`, R`$-x - 6x = -1 - 3 + 1 \;\Rightarrow\; -7x = -3$`, R`$x = \dfrac{3}{7}$`],
      res:R`La solución es $x = \dfrac{3}{7}$.`,
      clave:"El 1 y el 2x también se multiplican por el m.c.m., aunque no tengan denominador." },
    { nivel:"Práctica", min:7, enun:R`Resuelve $\;\dfrac{2x + 1}{3} - \dfrac{x - 4}{5} = 3$`,
      pasos:[R`m.c.m.$(3, 5) = 15$: $5(2x + 1) - 3(x - 4) = 45$`, R`Quito paréntesis: $10x + 5 - 3x + 12 = 45$`, R`$7x = 45 - 5 - 12 \;\Rightarrow\; 7x = 28$`, R`$x = 4$`],
      res:R`La solución es $x = 4$.`,
      clave:R`Escribe siempre el numerador entre paréntesis: el menos de delante de la fracción afecta a los dos términos, $-3 \cdot (-4) = +12$.` },
    { nivel:"Problema", min:8, enun:R`Resuelve $\;\dfrac{x - 3}{4} - \dfrac{x - 5}{6} = \dfrac{x - 2}{9}$`,
      pasos:[R`m.c.m.$(4, 6, 9) = 36$: $9(x - 3) - 6(x - 5) = 4(x - 2)$`, R`$9x - 27 - 6x + 30 = 4x - 8$`, R`$3x - 4x = -8 - 3 \;\Rightarrow\; -x = -11$`, R`$x = 11$`],
      res:R`La solución es $x = 11$.`,
      clave:R`Compruébalo: $\dfrac{8}{4} - \dfrac{6}{6} = 2 - 1 = 1$ y $\dfrac{9}{9} = 1$.` },
    { nivel:"Reto", min:8, enun:R`Resuelve $\;4(x - 2) + \dfrac{x + 7}{2} = 8(1 - x)$`,
      pasos:[R`Multiplico todo por 2: $8(x - 2) + x + 7 = 16(1 - x)$`, R`$8x - 16 + x + 7 = 16 - 16x$`, R`$9x + 16x = 16 + 16 - 7 \;\Rightarrow\; 25x = 25$`, R`$x = 1$`],
      res:R`La solución es $x = 1$.`,
      clave:R`Al multiplicar $4(x-2)$ por 2, se multiplica solo el 4: queda $8(x - 2)$, no $8(2x - 4)$.` },
    { nivel:"Práctica", min:6, enun:R`Resuelve y comprueba la solución: $\;\dfrac{3x + 1}{4} - \dfrac{x - 3}{2} = 3$`,
      pasos:[R`El m.c.m. es 4. Multiplico todo por 4: $3x + 1 - 2(x - 3) = 12$`, R`$3x + 1 - 2x + 6 = 12$`, R`$x + 7 = 12 \;\Rightarrow\; x = 5$`, R`Compruebo: $\dfrac{16}{4} - \dfrac{2}{2} = 4 - 1 = 3$ ✓`],
      res:R`La solución es $x = 5$.`,
      clave:"El 3 de la derecha también se multiplica por 4." },
    { nivel:"Problema", min:6, enun:R`Gasto la mitad de mi dinero en el cine y la tercera parte de lo que tenía en la merienda. Me quedan 7 €. ¿Cuánto dinero tenía?`,
      pasos:[R`Dinero que tenía: $x$`, R`Lo que gasto más lo que queda es todo: $\dfrac{x}{2} + \dfrac{x}{3} + 7 = x$`, R`Multiplico todo por 6: $3x + 2x + 42 = 6x$`, R`$42 = 6x - 5x \;\Rightarrow\; x = 42$`],
      res:"Tenía <b>42 €</b>.",
      clave:R`Compruébalo: gasto 21 € y 14 €, que son 35 €, y quedan 7 €.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Resuelve: <b>a)</b> $\dfrac{x}{7} = 2$ $\quad$ <b>b)</b> $\dfrac{x}{3} - 5 = 3$ $\quad$ <b>c)</b> $\dfrac{3x}{4} = 6$`,
      pasos:[R`<b>a)</b> $x = 14$`, R`<b>b)</b> $\dfrac{x}{3} = 8 \;\Rightarrow\; x = 24$`, R`<b>c)</b> $3x = 24 \;\Rightarrow\; x = 8$`], res:R`a) $x = 14$ &nbsp; b) $x = 24$ &nbsp; c) $x = 8$` },
    { nivel:"Básico", enun:R`Resuelve: <b>a)</b> $\dfrac{x}{4} - \dfrac{x}{6} = 1$ $\quad$ <b>b)</b> $\dfrac{x + 3}{2} = \dfrac{2x - 1}{3}$`,
      pasos:[R`<b>a)</b> m.c.m.$(4, 6) = 12$: $3x - 2x = 12 \;\Rightarrow\; x = 12$`, R`<b>b)</b> Multiplico todo por 6: $3(x + 3) = 2(2x - 1)$`, R`$3x + 9 = 4x - 2 \;\Rightarrow\; -x = -11 \;\Rightarrow\; x = 11$`], res:R`a) $x = 12$ &nbsp; b) $x = 11$` },
    { nivel:"Consolidación", enun:R`Resuelve $\;1 - \dfrac{1 - x}{3} = x + \dfrac{1}{2}$`, pasos:[R`Multiplico todo por 6: $6 - 2(1 - x) = 6x + 3$`, R`$6 - 2 + 2x = 6x + 3$`, R`$2x - 6x = 3 - 4 \;\Rightarrow\; -4x = -1 \;\Rightarrow\; x = \dfrac{1}{4}$`], res:R`La solución es $x = \dfrac{1}{4}$.` },
    { nivel:"Consolidación", enun:R`Resuelve: <b>a)</b> $\dfrac{3x - 1}{2} - 1 = 2x - 2$ $\quad$ <b>b)</b> $\dfrac{5x - 1}{6} = \dfrac{1}{3}(4 + x) + 1$`,
      pasos:[R`<b>a)</b> Por 2: $3x - 1 - 2 = 4x - 4 \;\Rightarrow\; -x = -1 \;\Rightarrow\; x = 1$`, R`<b>b)</b> Por 6: $5x - 1 = 2(4 + x) + 6 \;\Rightarrow\; 5x - 1 = 2x + 14 \;\Rightarrow\; 3x = 15 \;\Rightarrow\; x = 5$`], res:R`a) $x = 1$ &nbsp; b) $x = 5$` },
    { nivel:"Consolidación", enun:R`Resuelve $\;2x - \dfrac{x + 3}{2} = \dfrac{x + 9}{4}$`, pasos:[R`Multiplico todo por 4: $8x - 2(x + 3) = x + 9$`, R`$8x - 2x - 6 = x + 9$`, R`$5x = 15 \;\Rightarrow\; x = 3$`], res:R`La solución es $x = 3$.` },
    { nivel:"Para pensar", enun:R`Resuelve $\;\dfrac{1 - x}{3} - \dfrac{x - 1}{12} = \dfrac{3x - 1}{4}$`, pasos:[R`Multiplico todo por 12: $4(1 - x) - (x - 1) = 3(3x - 1)$`, R`$4 - 4x - x + 1 = 9x - 3$`, R`$-5x - 9x = -3 - 5 \;\Rightarrow\; -14x = -8 \;\Rightarrow\; x = \dfrac{8}{14} = \dfrac{4}{7}$`], res:R`La solución es $x = \dfrac{4}{7}$.` }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">Con el m.c.m. quitamos todos los denominadores de una vez.</p>`}] },
    { titulo:"Un solo denominador", cuerpo:[
      {ej:{enun:R`Resuelve $\;\dfrac{x - 1}{4} = 3$`, pasos:[R`El 4 divide a todo, pasa multiplicando: $x - 1 = 3 \cdot 4$`, R`$x - 1 = 12$`, R`$x = 13$`], res:R`La solución es $x = 13$.`,
        clave:"La raya de la fracción funciona como un paréntesis: divide a todo el numerador."}}
    ]},
    { titulo:"El método, en cuatro pasos", cuerpo:[
      {html:`<ol class="lista"><li><b>Quito denominadores</b>: multiplico todo por el m.c.m.</li><li><b>Quito paréntesis</b>, con cuidado con los signos.</li><li><b>Agrupo</b>: las x a un lado y los números al otro.</li><li><b>Despejo</b> y compruebo.</li></ol>`}
    ], clave:"El orden no cambia nunca: denominadores, paréntesis, agrupar y despejar." },
    { titulo:"Quitar denominadores con el m.c.m.", cuerpo:[
      {ej:{enun:R`Resuelve $\;\dfrac{x}{2} + \dfrac{x}{3} = 5$`, pasos:[R`m.c.m.$(2, 3) = 6$. Multiplico todo por 6: $\dfrac{6x}{2} + \dfrac{6x}{3} = 30$`, R`Divido: $3x + 2x = 30$`, R`$5x = 30$`, R`$x = 6$`], res:R`La solución es $x = 6$.`,
        clave:R`El 5 también se multiplica por 6. Es lo que más se olvida.`}},
      {comp:{q:R`En $\dfrac{x}{4} + 1 = \dfrac{x}{2}$, ¿qué queda al multiplicar por 4?`, opciones:["$x + 1 = 2x$","$x + 4 = 2x$","$x + 4 = x$"], ok:1, explic:R`$4 \cdot 1 = 4$ y $4 \cdot \dfrac{x}{2} = 2x$`, pista:"El 1 también se multiplica por 4."}}
    ]},
    { titulo:"El menos delante de la fracción", cuerpo:[
      {ej:{enun:R`Resuelve $\;\dfrac{x + 1}{2} - \dfrac{x - 3}{4} = 3$`, pasos:[R`m.c.m. $= 4$, con paréntesis: $2(x + 1) - (x - 3) = 12$`, R`El menos cambia los dos signos: $2x + 2 - x + 3 = 12$`, R`Agrupo: $x = 12 - 2 - 3$`, R`$x = 7$`], res:R`La solución es $x = 7$.`,
        clave:R`$-(x - 3) = -x + 3$. Si no escribes el paréntesis, este signo se falla casi siempre.`}}
    ]},
    { titulo:"Con todo a la vez", cuerpo:[
      {ej:{enun:R`Resuelve $\;x + \dfrac{2 - 3x}{5} = \dfrac{x}{2} + 1$`, pasos:[R`m.c.m.$(5, 2) = 10$: $10x + 2(2 - 3x) = 5x + 10$`, R`Quito el paréntesis: $10x + 4 - 6x = 5x + 10$`, R`Agrupo: $10x - 6x - 5x = 10 - 4$`, R`$-x = 6$`, R`$x = -6$`], res:R`La solución es $x = -6$.`,
        clave:R`Compruébalo: $-6 + \dfrac{20}{5} = -2$ y $\dfrac{-6}{2} + 1 = -2$.`}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>No multiplicar los términos sin denominador.</b> El m.c.m. multiplica a todos."], etq:"Error 1"},
      {aviso:[R`<b>Olvidar el paréntesis del numerador.</b> $-\dfrac{x - 6}{7}$ pasa a $-5(x - 6)$, y queda $-5x + 30$.`], etq:"Error 2"},
      {aviso:["<b>Quitar los denominadores sin multiplicar.</b> No se borran: se multiplica todo por el m.c.m. para que se vayan."], etq:"Error 3"}
    ]}
  ]
});
})();
