/* 2.º ESO · Ecuaciones · Apartado 3: Ecuaciones de segundo grado */
(function(){
const R = String.raw, A = window.ALG || {tabla:()=>"",rect:()=>""};
TEMA.registrar({
  num: 3, titulo: "Ecuaciones de segundo grado",
  videos: [{t:"Vídeo. Ecuaciones de segundo grado (Profesor10demates)", url:"https://www.youtube.com/watch?v=jTjjQXy2URs"}],
  clase: [
    { nivel:"Aplicación", min:5, enun:R`Resuelve, sin la fórmula:<br><b>a)</b> $x^2 = 49$ $\qquad$ <b>b)</b> $2x^2 - 50 = 0$ $\qquad$ <b>c)</b> $x^2 + 9 = 0$`,
      pasos:[R`<b>a)</b> $x = \pm\sqrt{49} = \pm 7$`, R`<b>b)</b> $2x^2 = 50 \;\Rightarrow\; x^2 = 25 \;\Rightarrow\; x = \pm 5$`, R`<b>c)</b> $x^2 = -9$. Ningún número al cuadrado da negativo: no tiene solución`],
      res:R`a) $x = 7$ y $x = -7$ &nbsp; b) $x = 5$ y $x = -5$<br>c) No tiene solución.`,
      clave:String.raw`En a) y b) hay dos soluciones. En c) ninguna: $x^2$ no puede ser $-9$.` },
    { nivel:"Aplicación", min:5, enun:R`Resuelve sacando factor común:<br><b>a)</b> $x^2 - 6x = 0$ $\qquad$ <b>b)</b> $3x^2 + 6x = 0$`,
      pasos:[R`<b>a)</b> $x(x - 6) = 0$`, R`$x = 0$ o bien $x - 6 = 0$, es decir, $x = 6$`, R`<b>b)</b> $3x(x + 2) = 0$`, R`$x = 0$ o bien $x + 2 = 0$, es decir, $x = -2$`],
      res:R`a) $x = 0$ y $x = 6$ &nbsp; b) $x = 0$ y $x = -2$`,
      clave:R`Si divides entre $x$, pierdes la solución $x = 0$. Saca factor común.` },
    { nivel:"Práctica", min:6, enun:R`Resuelve $\;x^2 - 5x + 6 = 0$`,
      pasos:[R`$a = 1$, $b = -5$, $c = 6$`, R`$x = \dfrac{5 \pm \sqrt{(-5)^2 - 4 \cdot 1 \cdot 6}}{2 \cdot 1} = \dfrac{5 \pm \sqrt{25 - 24}}{2}$`, R`$x = \dfrac{5 \pm 1}{2}$`, R`$x_1 = \dfrac{6}{2} = 3 \quad$ y $\quad x_2 = \dfrac{4}{2} = 2$`],
      res:R`Las soluciones son $x_1 = 3$ y $x_2 = 2$.`,
      clave:R`Escribe primero $a$, $b$ y $c$ con su signo. Si $b = -5$, entonces $-b = 5$.` },
    { nivel:"Práctica", min:7, enun:R`Resuelve $\;3x^2 - 6x - 24 = 0$`,
      pasos:[R`Divido todo entre 3: $x^2 - 2x - 8 = 0$`, R`$x = \dfrac{2 \pm \sqrt{4 + 32}}{2} = \dfrac{2 \pm \sqrt{36}}{2} = \dfrac{2 \pm 6}{2}$`, R`$x_1 = \dfrac{8}{2} = 4 \quad$ y $\quad x_2 = \dfrac{-4}{2} = -2$`],
      res:R`Las soluciones son $x_1 = 4$ y $x_2 = -2$.`,
      clave:R`Si $c$ es negativo, dentro de la raíz se suma: $-4 \cdot 1 \cdot (-8) = +32$.` },
    { nivel:"Problema", min:7, enun:R`Resuelve y di cuántas soluciones tiene:<br><b>a)</b> $x^2 + 6x + 9 = 0$ $\qquad$ <b>b)</b> $2x^2 + 4x + 3 = 0$`,
      pasos:[R`<b>a)</b> $x = \dfrac{-6 \pm \sqrt{36 - 36}}{2} = \dfrac{-6 \pm 0}{2} = -3$`, R`<b>b)</b> $x = \dfrac{-4 \pm \sqrt{16 - 24}}{4} = \dfrac{-4 \pm \sqrt{-8}}{4}$`, "No existe la raíz de un número negativo"],
      res:R`a) Tiene una solución: $x = -3$.<br>b) No tiene solución.`,
      clave:String.raw`En a) dentro de la raíz sale 0: una solución. En b) sale $-8$: ninguna.` },
    { nivel:"Reto", min:8, enun:"El producto de dos números consecutivos positivos es 72. ¿Cuáles son?",
      pasos:[R`Números: $x$ y $x + 1$`, R`$x(x + 1) = 72 \;\Rightarrow\; x^2 + x - 72 = 0$`, R`$x = \dfrac{-1 \pm \sqrt{1 + 288}}{2} = \dfrac{-1 \pm 17}{2}$`, R`$x_1 = 8 \quad$ y $\quad x_2 = -9$, que no es positivo`],
      res:"Los números son <b>8</b> y <b>9</b>.",
      clave:"La ecuación da dos soluciones, pero el problema manda: quédate solo con las que tienen sentido." },
    { nivel:"Práctica", min:7, enun:R`Elige el camino más corto y resuelve:<br><b>a)</b> $x^2 - 4x = 0$ $\qquad$ <b>b)</b> $5x^2 - 45 = 0$ $\qquad$ <b>c)</b> $x^2 + 2x - 15 = 0$`,
      pasos:[R`<b>a)</b> Falta el número: saco factor común. $x(x - 4) = 0 \;\Rightarrow\; x = 0$ o $x = 4$`, R`<b>b)</b> Falta la $x$: despejo. $x^2 = 9 \;\Rightarrow\; x = \pm 3$`, R`<b>c)</b> Está completa: uso la fórmula. $x = \dfrac{-2 \pm \sqrt{4 + 60}}{2} = \dfrac{-2 \pm 8}{2}$`, R`$x = 3$ o $x = -5$`],
      res:R`a) $x = 0$ y $x = 4$ &nbsp; b) $x = 3$ y $x = -3$<br>c) $x = 3$ y $x = -5$`,
      clave:"Antes de empezar, mira qué falta. La fórmula solo hace falta si están los tres términos." },
    { nivel:"Problema", min:7, enun:R`Un rectángulo mide 3 cm más de largo que de ancho y su área es de 40 cm². ¿Cuánto miden los lados?`,
      pasos:[R`Ancho: $x$. Largo: $x + 3$`, R`Área: $x(x + 3) = 40 \;\Rightarrow\; x^2 + 3x - 40 = 0$`, R`$x = \dfrac{-3 \pm \sqrt{9 + 160}}{2} = \dfrac{-3 \pm 13}{2}$`, R`$x = 5$ o $x = -8$. Una longitud no puede ser negativa: $x = 5$`, R`Largo: $5 + 3 = 8$`],
      res:"Mide <b>5 cm</b> de ancho y <b>8 cm</b> de largo.",
      clave:R`Pasa el 40 al otro lado antes de usar la fórmula: la ecuación tiene que estar igualada a 0.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Resuelve: <b>a)</b> $x^2 - 25 = 0$ $\quad$ <b>b)</b> $3x^2 - 27 = 0$ $\quad$ <b>c)</b> $4x^2 = 0$`,
      pasos:[R`<b>a)</b> $x^2 = 25 \;\Rightarrow\; x = \pm 5$`, R`<b>b)</b> $x^2 = 9 \;\Rightarrow\; x = \pm 3$`, R`<b>c)</b> $x^2 = 0 \;\Rightarrow\; x = 0$`], res:R`a) $x = \pm 5$ &nbsp; b) $x = \pm 3$ &nbsp; c) $x = 0$` },
    { nivel:"Básico", enun:R`Resuelve: <b>a)</b> $x^2 + 2x = 0$ $\quad$ <b>b)</b> $5x^2 = 2x$ $\quad$ <b>c)</b> $(x - 2)(x + 5) = 0$`,
      pasos:[R`<b>a)</b> $x(x + 2) = 0 \;\Rightarrow\; x = 0,\; x = -2$`, R`<b>b)</b> $5x^2 - 2x = 0 \;\Rightarrow\; x(5x - 2) = 0 \;\Rightarrow\; x = 0,\; x = \dfrac{2}{5}$`, R`<b>c)</b> $x - 2 = 0$ o $x + 5 = 0 \;\Rightarrow\; x = 2,\; x = -5$`], res:R`a) $x = 0$ y $x = -2$ &nbsp; b) $x = 0$ y $x = \dfrac{2}{5}$<br>c) $x = 2$ y $x = -5$` },
    { nivel:"Consolidación", enun:R`Resuelve: <b>a)</b> $x^2 - 7x + 10 = 0$ $\quad$ <b>b)</b> $x^2 + 4x - 12 = 0$`,
      pasos:[R`<b>a)</b> $x = \dfrac{7 \pm \sqrt{49 - 40}}{2} = \dfrac{7 \pm 3}{2}$: sale 5 y 2`, R`<b>b)</b> $x = \dfrac{-4 \pm \sqrt{16 + 48}}{2} = \dfrac{-4 \pm 8}{2}$: sale 2 y −6`], res:R`a) $x_1 = 5$, $x_2 = 2$ &nbsp; b) $x_1 = 2$, $x_2 = -6$` },
    { nivel:"Consolidación", enun:R`Resuelve: <b>a)</b> $3x^2 + 5x - 2 = 0$ $\quad$ <b>b)</b> $-x^2 - x + 2 = 0$`,
      pasos:[R`<b>a)</b> $x = \dfrac{-5 \pm \sqrt{25 + 24}}{6} = \dfrac{-5 \pm 7}{6}$: sale $\dfrac{1}{3}$ y $-2$`, R`<b>b)</b> Cambio los signos: $x^2 + x - 2 = 0$`, R`$x = \dfrac{-1 \pm \sqrt{1 + 8}}{2} = \dfrac{-1 \pm 3}{2}$: sale 1 y −2`], res:R`a) $x_1 = \dfrac{1}{3}$, $x_2 = -2$ &nbsp; b) $x_1 = 1$, $x_2 = -2$` },
    { nivel:"Problema", enun:R`Ordena primero y resuelve: <b>a)</b> $3x^2 + 2 = 2x^2 - 3x$ $\quad$ <b>b)</b> $(x + 2)^2 = 3x + 10$`,
      pasos:[R`<b>a)</b> Todo a un lado: $x^2 + 3x + 2 = 0$`, R`$x = \dfrac{-3 \pm \sqrt{9 - 8}}{2} = \dfrac{-3 \pm 1}{2}$: sale −1 y −2`, R`<b>b)</b> $x^2 + 4x + 4 = 3x + 10 \;\Rightarrow\; x^2 + x - 6 = 0$`, R`$x = \dfrac{-1 \pm \sqrt{1 + 24}}{2} = \dfrac{-1 \pm 5}{2}$: sale 2 y −3`], res:R`a) $x_1 = -1$, $x_2 = -2$ &nbsp; b) $x_1 = 2$, $x_2 = -3$` },
    { nivel:"Para pensar", enun:"Para cercar una parcela rectangular de 1000 m² se han necesitado 140 m de alambrada. ¿Cuáles son sus dimensiones?",
      pasos:[R`Los dos lados distintos suman la mitad de 140: 70 m. Lados: $x$ y $70 - x$`, R`$x(70 - x) = 1000 \;\Rightarrow\; x^2 - 70x + 1000 = 0$`, R`$x = \dfrac{70 \pm \sqrt{4900 - 4000}}{2} = \dfrac{70 \pm 30}{2}$: sale 50 y 20`], res:"La parcela mide <b>50 m</b> por <b>20 m</b>." }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:R`<p class="gancho">¿Cuántos números al cuadrado dan 9?</p>`}] },
    { titulo:"¿Qué es una ecuación de segundo grado?", cuerpo:[
      {def:[R`Es la que, ordenada, se escribe así, con $a \neq 0$:`, {formula:R`ax^2 + bx + c = 0`}], etq:"Segundo grado"},
      {html:A.tabla([["Ecuación","$a$","$b$","$c$","Cómo se resuelve"],[R`$x^2 - 9 = 0$`,"$1$","$0$","$-9$","Despejo y hago la raíz"],[R`$x^2 - 4x = 0$`,"$1$","$-4$","$0$","Saco factor común"],[R`$x^2 - 5x + 6 = 0$`,"$1$","$-5$","$6$","Uso la fórmula"]])}
    ], clave:R`Antes de nada, mira si falta $b$ o falta $c$: te ahorras la fórmula.` },
    { titulo:R`Si falta la $x$: despejo`, cuerpo:[
      {ej:{enun:R`Resuelve $\;3x^2 - 12 = 0$`, pasos:[R`Despejo el cuadrado: $3x^2 = 12$`, R`$x^2 = 4$`, R`Hago la raíz: $x = \pm\sqrt{4} = \pm 2$`], res:R`Las soluciones son $x_1 = 2$ y $x_2 = -2$.`,
        clave:R`Compruébalo: $2^2 = 4$ y también $(-2)^2 = 4$. Por eso son dos.`}}
    ]},
    { titulo:"Si falta el número: factor común", cuerpo:[
      {prop:[R`Si un producto es 0, alguno de los factores es 0: $\;A \cdot B = 0 \;\Rightarrow\; A = 0$ o $B = 0$.`], etq:"Producto cero"},
      {ej:{enun:R`Resuelve $\;x^2 - 4x = 0$`, pasos:[R`Factor común: $x(x - 4) = 0$`, R`Producto cero. Primer factor: $x = 0$`, R`Segundo factor: $x - 4 = 0 \;\Rightarrow\; x = 4$`], res:R`Las soluciones son $x_1 = 0$ y $x_2 = 4$.`,
        clave:R`Una de las dos soluciones es siempre $x = 0$.`}}
    ]},
    { titulo:"Completa: la fórmula", cuerpo:[
      {prop:[{formula:R`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`}], etq:"Fórmula"},
      {ej:{enun:R`Resuelve $\;x^2 - 3x - 10 = 0$`, pasos:[R`$a = 1$, $b = -3$, $c = -10$`, R`$x = \dfrac{3 \pm \sqrt{(-3)^2 - 4 \cdot 1 \cdot (-10)}}{2 \cdot 1} = \dfrac{3 \pm \sqrt{9 + 40}}{2} = \dfrac{3 \pm 7}{2}$`, R`$x_1 = \dfrac{10}{2} = 5 \quad$ y $\quad x_2 = \dfrac{-4}{2} = -2$`], res:R`Las soluciones son $x_1 = 5$ y $x_2 = -2$.`,
        clave:R`La raya de la fracción llega hasta debajo de $-b$: todo se divide entre $2a$.`}},
      {comp:{q:R`En $x^2 - 6x + 8 = 0$, ¿cuál es la solución mayor?`, sol:4, explic:R`$x = \dfrac{6 \pm 2}{2}$: sale 4 y 2.`, pista:"Dentro de la raíz: 36 − 32 = 4."}}
    ]},
    { titulo:"¿Cuántas soluciones tiene?", cuerpo:[
      {html:A.tabla([["Dentro de la raíz","Soluciones","Ejemplo"],[R`$b^2 - 4ac > 0$`,"Dos",R`$x^2 - 5x + 6 = 0$`],[R`$b^2 - 4ac = 0$`,"Una, doble",R`$x^2 - 6x + 9 = 0$`],[R`$b^2 - 4ac < 0$`,"Ninguna",R`$x^2 + x + 5 = 0$`]])}
    ], clave:"Calcula primero lo de dentro de la raíz: si sale negativo, ya has terminado." },
    { titulo:"Errores típicos", cuerpo:[
      {aviso:[R`<b>Olvidar el $\pm$.</b> $x^2 = 16$ tiene dos soluciones: 4 y −4.`], etq:"Error 1"},
      {aviso:[R`<b>El signo de $b$.</b> Si $b = -5$, $-b = +5$ y $b^2 = (-5)^2 = 25$.`], etq:"Error 2"},
      {aviso:["<b>Usar la fórmula sin ordenar.</b> Primero todo a un lado e igualado a 0."], etq:"Error 3"}
    ]}
  ]
});
})();
