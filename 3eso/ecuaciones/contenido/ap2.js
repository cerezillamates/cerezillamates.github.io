/* 3.º ESO · Ecuaciones · Apartado 2: Ecuaciones de segundo grado */
(function(){
const R = String.raw, A = window.ALG || {tabla:()=>""};
TEMA.registrar({
  num: 2, titulo: "Ecuaciones de segundo grado",
  videos: [{t:"Vídeo. Ecuaciones de segundo grado completas (Profesor10demates)", url:"https://www.youtube.com/watch?v=jTjjQXy2URs"}, {t:"Vídeo. Ecuaciones de segundo grado incompletas (Profesor10demates)", url:"https://www.youtube.com/watch?v=ddUSNV8UX5A"}],
  clase: [
    { nivel:"Aplicación", min:6, enun:R`Resuelve sin la fórmula:<br><b>a)</b> $4x^2 - 5x = 0$ $\qquad$ <b>b)</b> $9x^2 - 4 = 0$ $\qquad$ <b>c)</b> $2x^2 + 18 = 0$`,
      pasos:[R`<b>a)</b> $x(4x - 5) = 0$: $\;x = 0 \;$ o $\; 4x - 5 = 0 \;\Rightarrow\; x = \dfrac{5}{4}$`, R`<b>b)</b> $x^2 = \dfrac{4}{9} \;\Rightarrow\; x = \pm\sqrt{\dfrac{4}{9}} = \pm\dfrac{2}{3}$`, R`<b>c)</b> $x^2 = -9$: no tiene solución`],
      res:R`a) $x = 0$ y $x = \dfrac{5}{4}$ &nbsp; b) $x = \dfrac{2}{3}$ y $x = -\dfrac{2}{3}$<br>c) No tiene solución.`,
      clave:String.raw`En a) una solución es 0. En c) $x^2 = -9$: no tiene solución.` },
    { nivel:"Práctica", min:7, enun:R`Resuelve:<br><b>a)</b> $2x^2 + 5x - 3 = 0$ $\qquad$ <b>b)</b> $4x^2 - 7x - 2 = 0$`,
      pasos:[R`<b>a)</b> $x = \dfrac{-5 \pm \sqrt{5^2 - 4 \cdot 2 \cdot (-3)}}{2 \cdot 2} = \dfrac{-5 \pm \sqrt{49}}{4} = \dfrac{-5 \pm 7}{4}$`, R`$x_1 = \dfrac{2}{4} = \dfrac{1}{2} \quad$ y $\quad x_2 = \dfrac{-12}{4} = -3$`, R`<b>b)</b> $x = \dfrac{7 \pm \sqrt{(-7)^2 - 4 \cdot 4 \cdot (-2)}}{2 \cdot 4} = \dfrac{7 \pm \sqrt{81}}{8} = \dfrac{7 \pm 9}{8}$`, R`$x_1 = \dfrac{16}{8} = 2 \quad$ y $\quad x_2 = \dfrac{-2}{8} = -\dfrac{1}{4}$`],
      res:R`a) $x_1 = \dfrac{1}{2}$, $x_2 = -3$ &nbsp; b) $x_1 = 2$, $x_2 = -\dfrac{1}{4}$`,
      clave:R`Abajo va $2a$, no 2. Con $a = 4$, el denominador es 8.` },
    { nivel:"Práctica", min:7, enun:R`Ordena y resuelve: $\;(x + 2)(x - 1) = 3x + 6$`,
      pasos:[R`Multiplico: $x^2 + x - 2 = 3x + 6$`, R`Todo a un lado: $x^2 - 2x - 8 = 0$`, R`$x = \dfrac{2 \pm \sqrt{4 + 32}}{2} = \dfrac{2 \pm 6}{2}$`, R`$x_1 = 4 \quad$ y $\quad x_2 = -2$`],
      res:R`Las soluciones son $x_1 = 4$ y $x_2 = -2$.`,
      clave:R`El producto no está igualado a 0, así que no vale hacer $x + 2 = 0$ y $x - 1 = 0$.` },
    { nivel:"Práctica", min:6, enun:R`Sin resolverlas, di cuántas soluciones tiene cada una:<br><b>a)</b> $x^2 - 5x + 3 = 0$ $\qquad$ <b>b)</b> $3x^2 - 7x + 5 = 0$ $\qquad$ <b>c)</b> $x^2 - 10x + 25 = 0$`,
      pasos:[R`<b>a)</b> $\Delta = (-5)^2 - 4 \cdot 1 \cdot 3 = 13 > 0$`, R`<b>b)</b> $\Delta = (-7)^2 - 4 \cdot 3 \cdot 5 = 49 - 60 = -11 < 0$`, R`<b>c)</b> $\Delta = (-10)^2 - 4 \cdot 1 \cdot 25 = 0$`],
      res:"a) Tiene dos soluciones.<br>b) No tiene solución.<br>c) Tiene una solución doble.",
      clave:R`Basta con el signo de $\Delta = b^2 - 4ac$. Y $(-5)^2$ es siempre positivo.` },
    { nivel:"Problema", min:8, enun:R`Resuelve: $\;\dfrac{x^2}{2} - \dfrac{x + 1}{3} = 1$`,
      pasos:[R`Multiplico todo por 6: $3x^2 - 2(x + 1) = 6$`, R`Ordeno: $3x^2 - 2x - 8 = 0$`, R`$x = \dfrac{2 \pm \sqrt{4 + 96}}{6} = \dfrac{2 \pm 10}{6}$`, R`$x_1 = \dfrac{12}{6} = 2 \quad$ y $\quad x_2 = \dfrac{-8}{6} = -\dfrac{4}{3}$`],
      res:R`Las soluciones son $x_1 = 2$ y $x_2 = -\dfrac{4}{3}$.`,
      clave:R`Igual que en las de primer grado: primero denominadores, luego paréntesis. Solo al final, con todo ordenado, se identifican $a$, $b$ y $c$.` },
    { nivel:"Reto", min:7, enun:R`<b>a)</b> Escribe una ecuación de segundo grado con soluciones $-4$ y $1$.<br><b>b)</b> Halla $k$ para que $x^2 - 6x + k = 0$ tenga una sola solución.`,
      pasos:[R`<b>a)</b> Cada solución da un factor: $(x + 4)(x - 1) = 0$`, R`Multiplico: $x^2 + 3x - 4 = 0$`, R`<b>b)</b> Una sola solución: $\Delta = 0$`, R`$36 - 4k = 0 \;\Rightarrow\; k = 9$`],
      res:R`a) $x^2 + 3x - 4 = 0$ &nbsp; b) $k = 9$`,
      clave:String.raw`En a) parto de $(x + 4)(x - 1) = 0$. En b) la raíz tiene que ser 0: $36 - 4k = 0$.` },
    { nivel:"Práctica", min:6, enun:R`Ordena, resuelve y comprueba las soluciones: $\;(x - 3)^2 = 2(x + 1)$`,
      pasos:[R`Desarrollo: $x^2 - 6x + 9 = 2x + 2$`, R`Paso todo a un lado: $x^2 - 8x + 7 = 0$`, R`$x = \dfrac{8 \pm \sqrt{64 - 28}}{2} = \dfrac{8 \pm 6}{2}$`, R`$x = 7$ o $x = 1$`, R`Compruebo: $(7 - 3)^2 = 16 = 2 \cdot 8$ $\;$ y $\;$ $(1 - 3)^2 = 4 = 2 \cdot 2$ ✓`],
      res:R`Las soluciones son $x = 7$ y $x = 1$.`,
      clave:R`$(x - 3)^2 = x^2 - 6x + 9$: no olvides el doble producto.` },
    { nivel:"Problema", min:8, enun:R`Se lanza una pelota hacia arriba. Su altura en metros a los $t$ segundos es $\;h = 20t - 5t^2$.<br><b>a)</b> ¿Cuándo vuelve al suelo?<br><b>b)</b> ¿Cuándo está a 15 m de altura?<br><b>c)</b> ¿Llega a los 25 m?`,
      pasos:[R`<b>a)</b> $20t - 5t^2 = 0 \;\Rightarrow\; 5t(4 - t) = 0 \;\Rightarrow\; t = 0$ o $t = 4$`, R`<b>b)</b> $20t - 5t^2 = 15 \;\Rightarrow\; t^2 - 4t + 3 = 0 \;\Rightarrow\; t = 1$ o $t = 3$`, R`<b>c)</b> $20t - 5t^2 = 25 \;\Rightarrow\; t^2 - 4t + 5 = 0$`, R`Discriminante: $16 - 20 = -4 < 0$, no tiene solución`],
      res:"a) A los <b>4 segundos</b>.<br>b) Al <b>primer segundo</b>, subiendo, y a los <b>3 segundos</b>, bajando.<br>c) No llega.",
      clave:R`En a), $t = 0$ es el momento del lanzamiento. Aquí, que no haya solución significa que nunca alcanza esa altura.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Resuelve: <b>a)</b> $16x^2 - 25 = 0$ $\quad$ <b>b)</b> $3x^2 + 12x = 0$`,
      pasos:[R`<b>a)</b> $x^2 = \dfrac{25}{16} \;\Rightarrow\; x = \pm\dfrac{5}{4}$`, R`<b>b)</b> $3x(x + 4) = 0 \;\Rightarrow\; x = 0,\; x = -4$`], res:R`a) $x = \dfrac{5}{4}$ y $x = -\dfrac{5}{4}$ &nbsp; b) $x = 0$ y $x = -4$` },
    { nivel:"Básico", enun:R`Resuelve: $\;15x^2 - x - 6 = 0$`,
      pasos:[R`$x = \dfrac{1 \pm \sqrt{1 + 360}}{30} = \dfrac{1 \pm 19}{30}$`, R`$x_1 = \dfrac{20}{30} = \dfrac{2}{3} \quad$ y $\quad x_2 = \dfrac{-18}{30} = -\dfrac{3}{5}$`], res:R`$x_1 = \dfrac{2}{3}$ y $x_2 = -\dfrac{3}{5}$` },
    { nivel:"Consolidación", enun:R`Resuelve: $\;(2x - 1)^2 = (x + 1)^2$`,
      pasos:[R`$4x^2 - 4x + 1 = x^2 + 2x + 1$`, R`$3x^2 - 6x = 0 \;\Rightarrow\; 3x(x - 2) = 0$`,
             String.raw`<b>Otra forma:</b> hago la raíz en los dos miembros, con $\pm$. Si $2x - 1 = x + 1$, $x = 2$. Si $2x - 1 = -(x + 1)$, $3x = 0 \;\Rightarrow\; x = 0$`], res:R`$x = 0$ y $x = 2$` },
    { nivel:"Consolidación", enun:R`Resuelve: $\;\dfrac{x(x + 1)}{3} = 4$`,
      pasos:[R`$x(x + 1) = 12 \;\Rightarrow\; x^2 + x - 12 = 0$`, R`$x = \dfrac{-1 \pm \sqrt{1 + 48}}{2} = \dfrac{-1 \pm 7}{2}$`], res:R`$x_1 = 3$ y $x_2 = -4$` },
    { nivel:"Consolidación", enun:R`Calcula el discriminante de $\;3x^2 + 13x - 10 = 0\;$ y resuélvela.`,
      pasos:[R`$\Delta = 13^2 - 4 \cdot 3 \cdot (-10) = 169 + 120 = 289$: dos soluciones`, R`$x = \dfrac{-13 \pm 17}{6}$`, R`$x_1 = \dfrac{4}{6} = \dfrac{2}{3} \quad$ y $\quad x_2 = \dfrac{-30}{6} = -5$`], res:R`$\Delta = 289$. Las soluciones son $x_1 = \dfrac{2}{3}$ y $x_2 = -5$.` },
    { nivel:"Para pensar", enun:R`Una solución de $\;2x^2 + kx - 6 = 0\;$ es $x = -3$. Halla $k$ y la otra solución.`,
      pasos:[R`Sustituyo: $2 \cdot 9 - 3k - 6 = 0 \;\Rightarrow\; k = 4$`, R`$2x^2 + 4x - 6 = 0 \;\Rightarrow\; x^2 + 2x - 3 = 0$`, R`$x = \dfrac{-2 \pm \sqrt{4 + 12}}{2} = \dfrac{-2 \pm 4}{2}$: sale $1$ y $-3$`], res:R`$k = 4$ y la otra solución es $x = 1$.` },
    { nivel:"Consolidación", enun:R`Resuelve por el camino más corto. Solo una necesita la fórmula:<br><b>a)</b> $(x - 4)(x + 1) = 0$ $\qquad$ <b>b)</b> $2x^2 - 14x = 0$<br><b>c)</b> $(x - 2)^2 = 9$ $\qquad$ <b>d)</b> $2x^2 - 9x - 5 = 0$`,
      pasos:[R`<b>a)</b> Un producto es 0 si lo es alguno de sus factores: $x = 4 \;$ o $\; x = -1$`, R`<b>b)</b> Factor común: $2x(x - 7) = 0 \;\Rightarrow\; x = 0 \;$ o $\; x = 7$`, R`<b>c)</b> Hago la raíz: $x - 2 = \pm 3 \;\Rightarrow\; x = 5 \;$ o $\; x = -1$`, R`<b>d)</b> Con la fórmula: $x = \dfrac{9 \pm \sqrt{81 + 40}}{4} = \dfrac{9 \pm 11}{4}$: sale $5$ y $-\dfrac{1}{2}$`], res:R`a) $x = 4$ y $x = -1$ &nbsp; b) $x = 0$ y $x = 7$<br>c) $x = 5$ y $x = -1$ &nbsp; d) $x = 5$ y $x = -\dfrac{1}{2}$` }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:R`<p class="gancho">Dos soluciones, una o ninguna. Se sabe antes de terminar.</p>`}] },
    { titulo:"Incompletas", cuerpo:[
      {cols:[
        [{ej:{etq:R`Falta el número`, enun:R`$2x^2 - 7x = 0$`, sinMarca:true, pasos:[R`Factor común: $x(2x - 7) = 0$`, R`Producto cero: $x = 0$`, R`$2x - 7 = 0 \;\Rightarrow\; x = \dfrac{7}{2}$`]}}],
        [{ej:{etq:R`Falta la $x$`, enun:R`$25x^2 - 9 = 0$`, sinMarca:true, pasos:[R`Despejo: $x^2 = \dfrac{9}{25}$`, R`Hago la raíz: $x = \pm\dfrac{3}{5}$`]}}]
      ]}
    ], clave:R`Si dividieras $2x^2 = 7x$ entre $x$, perderías la solución $x = 0$.` },
    { titulo:"Completas: la fórmula", cuerpo:[
      {prop:[{formula:R`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`}], etq:"Fórmula"},
      {ej:{enun:R`Resuelve $\;3x^2 - 5x - 2 = 0$`, sinMarca:true, pasos:[R`$a = 3$, $b = -5$, $c = -2$`, R`$x = \dfrac{5 \pm \sqrt{(-5)^2 - 4 \cdot 3 \cdot (-2)}}{2 \cdot 3} = \dfrac{5 \pm \sqrt{49}}{6} = \dfrac{5 \pm 7}{6}$`, R`$x_1 = \dfrac{12}{6} = 2 \quad$ y $\quad x_2 = \dfrac{-2}{6} = -\dfrac{1}{3}$`],
        clave:R`Escribe $a$, $b$ y $c$ con su signo y sustitúyelos entre paréntesis.`}},
      {comp:{q:R`¿Cuál es la solución positiva de $x^2 + 2x - 15 = 0$?`, sol:3, explic:R`$x = \dfrac{-2 \pm 8}{2}$: sale 3 y −5.`, pista:R`Dentro de la raíz: $4 + 60 = 64$.`}}
    ]},
    { titulo:"El discriminante", cuerpo:[
      {def:[R`Es lo que hay dentro de la raíz: $\;\Delta = b^2 - 4ac$`], etq:"Discriminante"},
      {html:A.tabla([["Discriminante","Soluciones","Ejemplo"],[R`$\Delta > 0$`,"Dos",R`$x^2 - 3x + 1 = 0$, $\;\Delta = 5$`],[R`$\Delta = 0$`,"Una, doble",R`$x^2 + 8x + 16 = 0$, $\;\Delta = 0$`],[R`$\Delta < 0$`,"Ninguna",R`$2x^2 + x + 1 = 0$, $\;\Delta = -7$`]])}
    ], clave:R`Si $\Delta$ es un cuadrado perfecto (1, 4, 9, 16…), las soluciones salen sin raíces.` },
    { titulo:"Cuando no está ordenada", cuerpo:[
      {ej:{enun:R`Resuelve $\;(x - 3)^2 = 2x - 3$`, sinMarca:true, pasos:[R`Desarrollo el cuadrado: $x^2 - 6x + 9 = 2x - 3$`, R`Todo a un lado: $x^2 - 8x + 12 = 0$`, R`$x = \dfrac{8 \pm \sqrt{64 - 48}}{2} = \dfrac{8 \pm 4}{2}$`, R`$x_1 = 6 \quad$ y $\quad x_2 = 2$`],
        clave:"Denominadores, paréntesis y todo a un lado igualado a 0. Entonces, y solo entonces, la fórmula."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:[R`<b>El signo de $-4ac$.</b> Si $c$ es negativo, dentro de la raíz se suma.`], etq:"Error 1"},
      {aviso:[R`<b>Dividir solo la raíz entre $2a$.</b> La raya llega hasta debajo de $-b$.`], etq:"Error 2"},
      {aviso:[R`<b>Raíz de una suma.</b> $\sqrt{9 + 16} = 5$, no $3 + 4$.`], etq:"Error 3"}
    ]}
  ]
});
})();
