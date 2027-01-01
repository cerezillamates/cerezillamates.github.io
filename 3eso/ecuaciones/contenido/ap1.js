/* 3.º ESO · Ecuaciones · Apartado 1: Ecuaciones de primer grado */
(function(){
const R = String.raw;
TEMA.registrar({
  num: 1, titulo: "Ecuaciones de primer grado",
  videos: [{t:"Vídeo. Ecuaciones con paréntesis y fracciones (Profesor10demates)", url:"https://www.youtube.com/watch?v=WTVrK2zeGQo"}],
  clase: [
    { nivel:"Aplicación", min:6, enun:R`Resuelve: $\;3(x + 1) - 2x = 7 - 2(x - 4) + 5(x + 2)$`,
      pasos:[R`Quito paréntesis: $3x + 3 - 2x = 7 - 2x + 8 + 5x + 10$`, R`Reduzco cada miembro: $x + 3 = 3x + 25$`, R`$x - 3x = 25 - 3 \;\Rightarrow\; -2x = 22$`, R`$x = \dfrac{22}{-2} = -11$`],
      res:R`La solución es $x = -11$.`,
      clave:"Reduce cada miembro antes de pasar términos de un lado a otro: la mitad de los errores desaparecen." },
    { nivel:"Práctica", min:8, enun:R`Resuelve: $\;\dfrac{3x + 2}{5} - \dfrac{x - 3}{6} = \dfrac{x + 5}{2} - x$`,
      pasos:[R`m.c.m.$(5, 6, 2) = 30$: $\;6(3x + 2) - 5(x - 3) = 15(x + 5) - 30x$`, R`$18x + 12 - 5x + 15 = 15x + 75 - 30x$`, R`$13x + 27 = -15x + 75$`, R`$28x = 48 \;\Rightarrow\; x = \dfrac{48}{28} = \dfrac{12}{7}$`],
      res:R`La solución es $x = \dfrac{12}{7}$.`,
      clave:R`La $x$ que va sola también se multiplica por 30. Y cada numerador, entre paréntesis.` },
    { nivel:"Práctica", min:7, enun:R`Resuelve: $\;2 - \dfrac{x + 1}{6} = \dfrac{x}{2} + \dfrac{x - 3}{3}$`,
      pasos:[R`Multiplico todo por 6: $\;12 - (x + 1) = 3x + 2(x - 3)$`, R`$12 - x - 1 = 3x + 2x - 6$`, R`$11 - x = 5x - 6 \;\Rightarrow\; -6x = -17$`, R`$x = \dfrac{17}{6}$`],
      res:R`La solución es $x = \dfrac{17}{6}$.`,
      clave:R`$-(x + 1) = -x - 1$: el menos de la fracción llega a los dos términos.` },
    { nivel:"Práctica", min:8, enun:R`Resuelve y di cuántas soluciones tiene cada una:<br><b>a)</b> $5x - 2(x - 1) = 3(x + 2) - 4$ $\qquad$ <b>b)</b> $\dfrac{x + 1}{2} - \dfrac{x}{6} = \dfrac{x}{3} + 1$ $\qquad$ <b>c)</b> $4(x - 2) = x - 8$`,
      pasos:[R`<b>a)</b> $5x - 2x + 2 = 3x + 6 - 4 \;\Rightarrow\; 3x + 2 = 3x + 2 \;\Rightarrow\; 0 = 0$`, R`<b>b)</b> Multiplico todo por 6: $\;3(x + 1) - x = 2x + 6$`, R`$2x + 3 = 2x + 6 \;\Rightarrow\; 0 = 3$, que es falso`, R`<b>c)</b> $4x - 8 = x - 8 \;\Rightarrow\; 3x = 0 \;\Rightarrow\; x = 0$`],
      res:R`a) Tiene infinitas soluciones.<br>b) No tiene solución.<br>c) Tiene una solución, $x = 0$.`,
      clave:R`No confundas $3x = 0$ con $0 = 3$: la primera sí tiene solución, el 0.` },
    { nivel:"Problema", min:6, enun:R`Resuelve sin multiplicar los paréntesis:<br><b>a)</b> $x(x - 7)(5x - 4) = 0$ $\qquad$ <b>b)</b> $(2x + 1)(x^2 - 9) = 0$`,
      pasos:[R`<b>a)</b> $x = 0$; $\;x - 7 = 0 \;\Rightarrow\; x = 7$`, R`$5x - 4 = 0 \;\Rightarrow\; x = \dfrac{4}{5}$`, R`<b>b)</b> $2x + 1 = 0 \;\Rightarrow\; x = -\dfrac{1}{2}$`, R`$x^2 - 9 = 0 \;\Rightarrow\; x = \pm 3$`],
      res:R`a) $x = 0$, $x = 7$ y $x = \dfrac{4}{5}$<br>b) $x = -\dfrac{1}{2}$, $x = 3$ y $x = -3$`,
      clave:"Un producto es 0 si lo es alguno de sus factores. Si multiplicas, conviertes una ecuación fácil en una muy difícil." },
    { nivel:"Reto", min:8, enun:R`Halla $k$ para que $x = 2$ sea la solución de $\;\dfrac{kx + 1}{3} - x = k - 4$`,
      pasos:[R`Cambio la $x$ por 2: $\dfrac{2k + 1}{3} - 2 = k - 4$`, R`Multiplico todo por 3: $2k + 1 - 6 = 3k - 12$`, R`$-k = -7 \;\Rightarrow\; k = 7$`],
      res:R`$k = 7$.`,
      clave:R`Si conoces la solución, sustitúyela: la incógnita pasa a ser $k$.` },
    { nivel:"Práctica", min:6, enun:R`Resuelve y comprueba la solución: $\;\dfrac{2x - 1}{3} - \dfrac{x + 2}{4} = \dfrac{x + 1}{6}$`,
      pasos:[R`El m.c.m. es 12. Multiplico todo por 12: $4(2x - 1) - 3(x + 2) = 2(x + 1)$`, R`$8x - 4 - 3x - 6 = 2x + 2$`, R`$5x - 2x = 2 + 10 \;\Rightarrow\; 3x = 12 \;\Rightarrow\; x = 4$`, R`Compruebo: $\dfrac{7}{3} - \dfrac{6}{4} = \dfrac{28 - 18}{12} = \dfrac{5}{6}$ $\;$ y $\;$ $\dfrac{4 + 1}{6} = \dfrac{5}{6}$ ✓`],
      res:R`La solución es $x = 4$.`,
      clave:R`El menos de delante de la fracción cambia los dos signos: $-3(x + 2) = -3x - 6$.` },
    { nivel:"Problema", min:6, enun:R`De un depósito lleno se gasta la cuarta parte el lunes y dos quintos del depósito el martes. Quedan 140 litros. ¿Cuántos litros caben en el depósito?`,
      pasos:[R`Litros que caben: $x$`, R`$x - \dfrac{x}{4} - \dfrac{2x}{5} = 140$`, R`Multiplico todo por 20: $20x - 5x - 8x = 2800$`, R`$7x = 2800 \;\Rightarrow\; x = 400$`],
      res:"En el depósito caben <b>400 litros</b>.",
      clave:R`Las dos fracciones son del depósito entero. Compruébalo: $400 - 100 - 160 = 140$.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Resuelve: $\;4 - 2(x - 5) - 5(x + 3) = 1 - 3(x + 4)$`,
      pasos:[R`$4 - 2x + 10 - 5x - 15 = 1 - 3x - 12$`, R`$-7x - 1 = -3x - 11$`, R`$-4x = -10 \;\Rightarrow\; x = \dfrac{5}{2}$`], res:R`La solución es $x = \dfrac{5}{2}$.` },
    { nivel:"Básico", enun:R`Resuelve: <b>a)</b> $x(x - 3)(x + 2) = 0$ $\quad$ <b>b)</b> $(3x - 1)(x + 4) = 0$`,
      pasos:[R`<b>a)</b> $x = 0$, $\;x - 3 = 0$, $\;x + 2 = 0$`, R`<b>b)</b> $3x - 1 = 0 \;\Rightarrow\; x = \dfrac{1}{3}$`, R`$x + 4 = 0 \;\Rightarrow\; x = -4$`], res:R`a) $x = 0$, $x = 3$ y $x = -2$ &nbsp; b) $x = \dfrac{1}{3}$ y $x = -4$` },
    { nivel:"Consolidación", enun:R`Resuelve: $\;\dfrac{x - 1}{4} - \dfrac{x}{2} = 1 - \dfrac{2x - 5}{6}$`,
      pasos:[R`Por 12: $\;3(x - 1) - 6x = 12 - 2(2x - 5)$`, R`$3x - 3 - 6x = 12 - 4x + 10$`, R`$-3x + 4x = 22 + 3 \;\Rightarrow\; x = 25$`], res:R`La solución es $x = 25$.` },
    { nivel:"Consolidación", enun:R`Resuelve: $\;\dfrac{3(x - 1)}{4} - \dfrac{2(x + 2)}{3} = \dfrac{x}{6} - 2$`,
      pasos:[R`Por 12: $\;9(x - 1) - 8(x + 2) = 2x - 24$`, R`$9x - 9 - 8x - 16 = 2x - 24$`, R`$x - 25 = 2x - 24 \;\Rightarrow\; -x = 1 \;\Rightarrow\; x = -1$`], res:R`La solución es $x = -1$.` },
    { nivel:"Problema", enun:R`Resuelve: $\;\dfrac{x + 1}{6} - \dfrac{x - 4}{3} = \dfrac{9}{4}$`,
      pasos:[R`Por 12: $\;2(x + 1) - 4(x - 4) = 27$`, R`$2x + 2 - 4x + 16 = 27$`, R`$-2x = 9 \;\Rightarrow\; x = -\dfrac{9}{2}$`], res:R`La solución es $x = -\dfrac{9}{2}$.` },
    { nivel:"Para pensar", enun:R`Según lo que valga $a$, ¿cuántas soluciones tiene $\;2(x + a) = 2x + 6$?`,
      pasos:[R`$2x + 2a = 2x + 6 \;\Rightarrow\; 2x - 2x = 6 - 2a \;\Rightarrow\; 0 = 6 - 2a$`, R`Si $a = 3$, queda $0 = 0$: se cumple siempre`, R`Si $a \neq 3$, queda una igualdad falsa: no se cumple nunca`], res:R`Si $a = 3$, tiene infinitas soluciones. Si $a \neq 3$, no tiene ninguna.` }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">Denominadores, paréntesis, agrupar y despejar. Siempre en ese orden.</p>`}] },
    { titulo:"Con paréntesis", cuerpo:[
      {ej:{enun:R`Resuelve $\;5x - 3(2x - 1) = 4 - 2(x + 3)$`, sinMarca:true, pasos:[R`Quito paréntesis: $5x - 6x + 3 = 4 - 2x - 6$`, R`Reduzco cada miembro: $-x + 3 = -2x - 2$`, R`Agrupo: $-x + 2x = -2 - 3$`, R`$x = -5$`],
        clave:R`Compruébalo: $-25 + 33 = 8 \;$ y $\; 4 + 4 = 8$.`}}
    ]},
    { titulo:"Con denominadores", cuerpo:[
      {ej:{enun:R`Resuelve $\;\dfrac{2x - 1}{3} - \dfrac{x + 2}{4} = x - 3$`, sinMarca:true, pasos:[R`m.c.m.$(3, 4) = 12$: $\;4(2x - 1) - 3(x + 2) = 12x - 36$`, R`Quito paréntesis: $8x - 4 - 3x - 6 = 12x - 36$`, R`Agrupo: $5x - 12x = -36 + 10$`, R`$-7x = -26 \;\Rightarrow\; x = \dfrac{26}{7}$`],
        clave:R`El segundo miembro no tiene denominador, pero también se multiplica: $12(x - 3) = 12x - 36$.`}},
      {comp:{q:R`Resuelve $\dfrac{x}{3} - \dfrac{x - 2}{6} = 1$.`, sol:4, explic:R`$2x - (x - 2) = 6 \Rightarrow x = 4$`, pista:"Multiplica todo por 6 y cuidado con el menos."}}
    ]},
    { titulo:"¿Cuántas soluciones puede tener?", cuerpo:[
      {cols:[
        [{ej:{etq:"Ninguna", enun:R`$3(x - 1) = 3x + 2$`, sinMarca:true, pasos:[R`$3x - 3 = 3x + 2$`, R`$0 = 5$, falso: la ecuación no tiene solución.`]}}],
        [{ej:{etq:"Infinitas", enun:R`$\dfrac{4x - 2}{2} = 2x - 1$`, sinMarca:true, pasos:[R`$4x - 2 = 4x - 2$`, R`$0 = 0$, verdad siempre: tiene infinitas soluciones.`]}}]
      ]}
    ], clave:R`Si queda $5x = 0$, sí hay solución: $x = 0$. No es lo mismo que $0 = 5$.` },
    { titulo:"Ecuaciones factorizadas", cuerpo:[
      {prop:[R`$A \cdot B \cdot C = 0 \;$ si $\; A = 0$, o $B = 0$, o $C = 0$.`], etq:"Producto cero"},
      {ej:{enun:R`Resuelve $\;x(2x - 5)(x + 1) = 0$`, sinMarca:true, pasos:[R`Producto cero: $x = 0$`, R`$2x - 5 = 0 \;\Rightarrow\; x = \dfrac{5}{2}$`, R`$x + 1 = 0 \;\Rightarrow\; x = -1$`], res:R`$x = 0$, $x = \dfrac{5}{2}$ y $x = -1$`,
        clave:"Cada factor con x se iguala a 0 por separado."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>No multiplicar todos los términos por el m.c.m.</b> También los que no tienen denominador."], etq:"Error 1"},
      {aviso:[R`<b>El menos delante de la fracción.</b> $-\dfrac{x - 3}{6}$ por 30 es $-5(x - 3) = -5x + 15$.`], etq:"Error 2"},
      {aviso:[R`<b>Igualar a 0 cuando el producto no es 0.</b> En $(x - 1)(x + 2) = 4$ hay que multiplicar y ordenar.`], etq:"Error 3"}
    ]}
  ]
});
})();
