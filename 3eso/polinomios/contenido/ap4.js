/* 3.º ESO · Polinomios · Apartado 4: Factorización y fracciones algebraicas */
(function(){
const R = String.raw, A = window.ALG || {ruffini:()=>""};
TEMA.registrar({
  num: 4, titulo: "Factorización y fracciones algebraicas",
  videos: [{t:"Vídeo. Factorizar un polinomio (Profesor10demates)", url:"https://www.youtube.com/watch?v=PMZkNgs8F3M&t=1996s"}],
  clase: [
    { nivel:"Aplicación", min:6, enun:R`Factoriza:<br><b>a)</b> $8x^5 + 4x^3$ $\qquad$ <b>b)</b> $3x^3 + 18x^2 + 27x$ $\qquad$ <b>c)</b> $x^4 - 16$`,
      pasos:[R`<b>a)</b> $4x^3(2x^2 + 1)$. El paréntesis no se puede descomponer más`, R`<b>b)</b> $3x(x^2 + 6x + 9) = 3x(x + 3)^2$`, R`<b>c)</b> Resta de cuadrados: $(x^2 + 4)(x^2 - 4) = (x^2 + 4)(x + 2)(x - 2)$`],
      res:R`a) $4x^3(2x^2 + 1)$ &nbsp; b) $3x(x + 3)^2$ &nbsp; c) $(x^2 + 4)(x + 2)(x - 2)$`,
      clave:String.raw`Mira siempre si lo que queda es otra identidad: en b) queda un cuadrado y en c), otra resta de cuadrados.` },
    { nivel:"Práctica", min:7, enun:R`Factoriza resolviendo la ecuación de segundo grado:<br><b>a)</b> $x^2 + 3x - 28$ $\qquad$ <b>b)</b> $2x^2 + 5x - 12$`,
      pasos:[R`<b>a)</b> $x = \dfrac{-3 \pm \sqrt{9 + 112}}{2} = \dfrac{-3 \pm 11}{2}$: raíces $4$ y $-7$`, R`$x^2 + 3x - 28 = (x - 4)(x + 7)$`, R`<b>b)</b> $x = \dfrac{-5 \pm \sqrt{25 + 96}}{4} = \dfrac{-5 \pm 11}{4}$: raíces $\dfrac{3}{2}$ y $-4$`, R`$2x^2 + 5x - 12 = 2\left(x - \dfrac{3}{2}\right)(x + 4) = (2x - 3)(x + 4)$`],
      res:R`a) $(x - 4)(x + 7)$ &nbsp; b) $(2x - 3)(x + 4)$`,
      clave:R`En b) el 2 no se pierde: multiplica al paréntesis de la fracción.` },
    { nivel:"Práctica", min:8, enun:R`Factoriza $\;2x^3 - 3x^2 - 8x - 3\;$ y escribe sus raíces.`,
      pasos:[R`Busco una raíz entre los divisores de 3. Con $1$ no sale; pruebo con $-1$:`, A.ruffini([2,-3,-8,-3],-1), R`$2x^2 - 5x - 3 = 0 \;\Rightarrow\; x = \dfrac{5 \pm 7}{4}$: raíces $3$ y $-\dfrac{1}{2}$`, R`$2x^2 - 5x - 3 = 2(x - 3)\left(x + \dfrac{1}{2}\right) = (x - 3)(2x + 1)$`],
      res:R`$(x + 1)(x - 3)(2x + 1)$. Las raíces son $-1$, $3$ y $-\dfrac{1}{2}$.`,
      clave:R`Las raíces enteras dividen al término independiente. Prueba en este orden: $1$, $-1$, $3$, $-3$.` },
    { nivel:"Práctica", min:7, enun:R`Simplifica:<br><b>a)</b> $\dfrac{6x^4 + 9x^3}{12x^3 - 3x^2}$ $\qquad$ <b>b)</b> $\dfrac{x^4 - 4x^2}{x^3 - 2x^2}$`,
      pasos:[R`<b>a)</b> $\dfrac{3x^3(2x + 3)}{3x^2(4x - 1)} = \dfrac{x(2x + 3)}{4x - 1}$`, R`<b>b)</b> Factor común: $\dfrac{x^2(x^2 - 4)}{x^2(x - 2)}$`, R`Identidad: $\dfrac{x^2(x + 2)(x - 2)}{x^2(x - 2)} = x + 2$`],
      res:R`a) $\dfrac{x(2x + 3)}{4x - 1}$ &nbsp; b) $x + 2$`,
      clave:String.raw`En b) $x^2 - 4$ es $(x + 2)(x - 2)$: así se simplifica $x - 2$.` },
    { nivel:"Problema", min:8, enun:R`Opera y simplifica:<br><b>a)</b> $\dfrac{x^2 - 9}{x^2 - x} \cdot \dfrac{x - 1}{x + 3}$ $\qquad$ <b>b)</b> $\dfrac{x^2 - 4}{x + 1} : \dfrac{x + 2}{x^2 + x}$`,
      pasos:[R`<b>a)</b> $\dfrac{(x + 3)(x - 3)(x - 1)}{x(x - 1)(x + 3)}$`, R`Simplifico: $\dfrac{x - 3}{x}$`, R`<b>b)</b> En cruz: $\dfrac{(x^2 - 4)(x^2 + x)}{(x + 1)(x + 2)} = \dfrac{(x + 2)(x - 2) \cdot x(x + 1)}{(x + 1)(x + 2)}$`, R`Simplifico: $x(x - 2)$`],
      res:R`a) $\dfrac{x - 3}{x}$ &nbsp; b) $x(x - 2)$`,
      clave:"No multipliques los paréntesis: déjalo todo factorizado, que así se ve lo que se puede tachar." },
    { nivel:"Reto", min:9, enun:R`Opera y simplifica: $\;\dfrac{x}{x - 1} - \dfrac{2}{x^2 - 1}$`,
      pasos:[R`Factorizo los denominadores: $x^2 - 1 = (x + 1)(x - 1)$. Es el m.c.m.`, R`Mismo denominador: $\dfrac{x(x + 1)}{(x + 1)(x - 1)} - \dfrac{2}{(x + 1)(x - 1)}$`, R`Resto: $\dfrac{x^2 + x - 2}{(x + 1)(x - 1)}$`, R`Factorizo arriba: $\dfrac{(x - 1)(x + 2)}{(x + 1)(x - 1)} = \dfrac{x + 2}{x + 1}$`],
      res:R`$\dfrac{x + 2}{x + 1}$`,
      clave:"Es como sumar fracciones de números: m.c.m. de los denominadores, y al final se simplifica." },
    { nivel:"Práctica", min:7, enun:R`Factoriza y escribe las raíces:<br><b>a)</b> $x^3 + 2x^2 - 5x - 6$ $\qquad$ <b>b)</b> $2x^3 - 18x$`,
      pasos:[R`<b>a)</b> Pruebo con los divisores de 6. Con $x = 2$: $8 + 8 - 10 - 6 = 0$`, R`Ruffini con 2: el cociente es $x^2 + 4x + 3$, que tiene raíces $-1$ y $-3$`, R`$x^3 + 2x^2 - 5x - 6 = (x - 2)(x + 1)(x + 3)$`, R`<b>b)</b> Factor común: $2x(x^2 - 9) = 2x(x + 3)(x - 3)$`],
      res:R`a) $(x - 2)(x + 1)(x + 3)$, raíces $2$, $-1$ y $-3$<br>b) $2x(x + 3)(x - 3)$, raíces $0$, $-3$ y $3$`,
      clave:R`En b) no hace falta Ruffini: primero, factor común. Y $x = 0$ también es raíz.` },
    { nivel:"Práctica", min:6, enun:R`Factoriza el numerador y el denominador, y simplifica:<br><b>a)</b> $\dfrac{x^2 - 5x + 6}{x^2 - 9}$ $\qquad$ <b>b)</b> $\dfrac{2x^2 - 8}{x^2 + 4x + 4}$`,
      pasos:[R`<b>a)</b> $\dfrac{(x - 2)(x - 3)}{(x + 3)(x - 3)} = \dfrac{x - 2}{x + 3}$`, R`<b>b)</b> $2x^2 - 8 = 2(x^2 - 4) = 2(x + 2)(x - 2)$`, R`$\dfrac{2(x + 2)(x - 2)}{(x + 2)^2} = \dfrac{2(x - 2)}{x + 2}$`],
      res:R`a) $\dfrac{x - 2}{x + 3}$ &nbsp; b) $\dfrac{2(x - 2)}{x + 2}$`,
      clave:R`Solo se tachan factores. En a) no se pueden tachar los $x^2$.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Factoriza: <b>a)</b> $6x^2 - 9x$ $\quad$ <b>b)</b> $x^3 - 16x$ $\quad$ <b>c)</b> $4x^3 - 4x^2 + x$`,
      pasos:[R`<b>a)</b> $3x(2x - 3)$`, R`<b>b)</b> $x(x^2 - 16) = x(x + 4)(x - 4)$`, R`<b>c)</b> $x(4x^2 - 4x + 1) = x(2x - 1)^2$`], res:R`a) $3x(2x - 3)$ &nbsp; b) $x(x + 4)(x - 4)$ &nbsp; c) $x(2x - 1)^2$` },
    { nivel:"Consolidación", enun:R`Factoriza: <b>a)</b> $5x^2 - 7x - 6$ $\quad$ <b>b)</b> $3x^2 - 2x - 5$`,
      pasos:[R`<b>a)</b> $x = \dfrac{7 \pm \sqrt{49 + 120}}{10} = \dfrac{7 \pm 13}{10}$: raíces $2$ y $-\dfrac{3}{5}$`, R`$5(x - 2)\left(x + \dfrac{3}{5}\right) = (x - 2)(5x + 3)$`, R`<b>b)</b> $x = \dfrac{2 \pm \sqrt{4 + 60}}{6} = \dfrac{2 \pm 8}{6}$: raíces $\dfrac{5}{3}$ y $-1$`, R`$3\left(x - \dfrac{5}{3}\right)(x + 1) = (3x - 5)(x + 1)$`], res:R`a) $(x - 2)(5x + 3)$ &nbsp; b) $(3x - 5)(x + 1)$` },
    { nivel:"Consolidación", enun:R`Factoriza: <b>a)</b> $x^3 - 3x + 2$ $\quad$ <b>b)</b> $x^3 - 2x^2 + x - 2$`,
      pasos:[R`<b>a)</b> Con un 0 en $x^2$, pruebo con $1$:`, A.ruffini([1,0,-3,2],1), R`$x^2 + x - 2 = 0 \;\Rightarrow\; x = \dfrac{-1 \pm 3}{2}$: raíces $1$ y $-2$`, R`$(x - 1)(x - 1)(x + 2) = (x - 1)^2(x + 2)$`, R`<b>b)</b> Con $1$ y $-1$ no sale; pruebo con $2$:`, A.ruffini([1,-2,1,-2],2), R`$x^2 + 1$ no tiene raíces: se queda como está`, R`$(x - 2)(x^2 + 1)$`], res:R`a) $(x - 1)^2(x + 2)$ &nbsp; b) $(x - 2)(x^2 + 1)$` },
    { nivel:"Consolidación", enun:R`Simplifica: <b>a)</b> $\dfrac{48x^8y^5z^3}{72x^7y^7z^3}$ $\quad$ <b>b)</b> $\dfrac{6x^3 - 12x^2}{15x^4 - 30x^3}$`,
      pasos:[R`<b>a)</b> $\dfrac{48}{72} = \dfrac{2}{3}$, y resto los exponentes: $\dfrac{2x}{3y^2}$`, R`<b>b)</b> $\dfrac{6x^2(x - 2)}{15x^3(x - 2)} = \dfrac{2}{5x}$`], res:R`a) $\dfrac{2x}{3y^2}$ &nbsp; b) $\dfrac{2}{5x}$` },
    { nivel:"Problema", enun:R`Simplifica: <b>a)</b> $\dfrac{x^2 - 10x + 25}{x^2 - 25}$ $\quad$ <b>b)</b> $\dfrac{x^2 + x - 6}{x^2 - 4}$`,
      pasos:[R`<b>a)</b> $\dfrac{(x - 5)^2}{(x + 5)(x - 5)} = \dfrac{x - 5}{x + 5}$`, R`<b>b)</b> $\dfrac{(x + 3)(x - 2)}{(x + 2)(x - 2)} = \dfrac{x + 3}{x + 2}$`], res:R`a) $\dfrac{x - 5}{x + 5}$ &nbsp; b) $\dfrac{x + 3}{x + 2}$` },
    { nivel:"Para pensar", enun:R`Factoriza $\;x^4 - x^3 - 4x^2 + 4x$. ¿Cuántas raíces tiene?`,
      pasos:[R`Factor común: $x(x^3 - x^2 - 4x + 4)$`, R`Ruffini con $1$:` + A.ruffini([1,-1,-4,4],1), R`$x^2 - 4 = (x + 2)(x - 2)$`], res:R`$x(x - 1)(x + 2)(x - 2)$. Tiene cuatro raíces: $0$, $1$, $-2$ y $2$.` },
    { nivel:"Consolidación", enun:R`Opera y simplifica: <b>a)</b> $\dfrac{x^2 - 1}{3x} \cdot \dfrac{6x^2}{x + 1}$ $\quad$ <b>b)</b> $\dfrac{x^2 - 16}{x^2} : \dfrac{x + 4}{x}$`,
      pasos:[R`<b>a)</b> En línea: $\dfrac{(x + 1)(x - 1) \cdot 6x^2}{3x(x + 1)} = 2x(x - 1)$`, R`<b>b)</b> En cruz: $\dfrac{(x + 4)(x - 4) \cdot x}{x^2(x + 4)} = \dfrac{x - 4}{x}$`], res:R`a) $2x(x - 1)$ &nbsp; b) $\dfrac{x - 4}{x}$` },
    { nivel:"Consolidación", enun:R`Opera: <b>a)</b> $\dfrac{3}{x^2} + \dfrac{2}{x}$ $\quad$ <b>b)</b> $\dfrac{5}{x + 2} - \dfrac{2}{x - 1}$`,
      pasos:[R`<b>a)</b> El m.c.m. es $x^2$: $\dfrac{3}{x^2} + \dfrac{2x}{x^2} = \dfrac{2x + 3}{x^2}$`, R`<b>b)</b> El m.c.m. es $(x + 2)(x - 1)$: $\dfrac{5(x - 1) - 2(x + 2)}{(x + 2)(x - 1)}$`, R`$\dfrac{5x - 5 - 2x - 4}{(x + 2)(x - 1)} = \dfrac{3x - 9}{(x + 2)(x - 1)}$`], res:R`a) $\dfrac{2x + 3}{x^2}$ &nbsp; b) $\dfrac{3x - 9}{(x + 2)(x - 1)}$` },
    { nivel:"Para pensar", enun:R`Escribe un polinomio de grado 3 que tenga por raíces $1$, $-2$ y $3$ y que cumpla $P(0) = 12$.`,
      pasos:[R`Cada raíz da un factor: $P(x) = a(x - 1)(x + 2)(x - 3)$`, R`$P(0) = a \cdot (-1) \cdot 2 \cdot (-3) = 6a$`, R`$6a = 12 \;\Rightarrow\; a = 2$`, R`$2(x - 1)(x + 2)(x - 3) = 2(x^2 + x - 2)(x - 3) = 2(x^3 - 2x^2 - 5x + 6)$`], res:R`$P(x) = 2x^3 - 4x^2 - 10x + 12$` },
    { nivel:"Consolidación", enun:R`Solo una de estas simplificaciones está bien. Di cuál y corrige las otras, si se pueden simplificar:<br><b>a)</b> $\dfrac{x + 6}{x + 2} = 3$ $\qquad$ <b>b)</b> $\dfrac{x^2 - 9}{x + 3} = x - 3$ $\qquad$ <b>c)</b> $\dfrac{4x + 8}{4} = x + 8$`,
      pasos:[R`<b>a)</b> La $x$ está sumando: no se puede tachar. Con $x = 1$ sale $\dfrac{7}{3}$, no $3$`, R`<b>b)</b> $\dfrac{(x + 3)(x - 3)}{x + 3} = x - 3$`, R`<b>c)</b> Saco factor común: $\dfrac{4(x + 2)}{4} = x + 2$`], res:R`a) Está mal: $\dfrac{x + 6}{x + 2}$ no se puede simplificar.<br>b) Está bien.<br>c) Está mal: es $x + 2$.`, clave:"Solo se tacha lo que multiplica a todo el numerador y a todo el denominador." }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:R`<p class="gancho">$60 = 2^2 \cdot 3 \cdot 5$. Con los polinomios se hace lo mismo: escribirlos como un producto.</p>`}] },
    { titulo:"Factor común e identidades", cuerpo:[
      {ej:{enun:R`Factoriza $\;2x^4 - 18x^2$`, sinMarca:true, pasos:[R`Factor común: $2x^2(x^2 - 9)$`, R`Resta de cuadrados: $2x^2(x + 3)(x - 3)$`],
        clave:"Empieza por el factor común: los números que quedan son más pequeños y la identidad se ve sola."}}
    ]},
    { titulo:"De segundo grado: con la fórmula", cuerpo:[
      {prop:[R`Si $x_1$ y $x_2$ son las soluciones de $ax^2 + bx + c = 0$:`,{formula:R`ax^2 + bx + c = a(x - x_1)(x - x_2)`}], etq:"Factorización"},
      {ej:{enun:R`Factoriza $\;2x^2 + 2x - 12$`, sinMarca:true, pasos:[R`$x = \dfrac{-2 \pm \sqrt{4 + 96}}{4} = \dfrac{-2 \pm 10}{4}$: soluciones $2$ y $-3$`, R`$2(x - 2)(x + 3)$`],
        clave:R`Las raíces entran con el signo cambiado: la raíz $-3$ da el factor $x + 3$.`}}
    ]},
    { titulo:"De grado tres o más: con Ruffini", cuerpo:[
      {ej:{enun:R`Factoriza $\;x^3 - 4x^2 + x + 6$`, sinMarca:true, pasos:[R`Posibles raíces, los divisores de 6: $\pm 1, \pm 2, \pm 3, \pm 6$`, R`$P(1) = 4$, no. $P(-1) = 0$, sí:` + A.ruffini([1,-4,1,6],-1), R`$x^2 - 5x + 6 = 0 \;\Rightarrow\; x = \dfrac{5 \pm 1}{2}$: soluciones $3$ y $2$`, R`$(x + 1)(x - 3)(x - 2)$`],
        clave:"En cuanto te quede uno de segundo grado, deja Ruffini y usa la fórmula."}}
    ]},
    { titulo:"Simplificar fracciones algebraicas", cuerpo:[
      {ej:{enun:R`Simplifica $\;\dfrac{x^2 - 2x}{x^2 - 4x + 4}$`, sinMarca:true, pasos:[R`Factorizo arriba: $x^2 - 2x = x(x - 2)$`, R`Factorizo abajo: $x^2 - 4x + 4 = (x - 2)^2$`, R`Tacho el factor repetido: $\dfrac{x(x - 2)}{(x - 2)^2} = \dfrac{x}{x - 2}$`],
        clave:R`En $\dfrac{x}{x - 2}$ ya no se puede tachar la $x$: abajo no multiplica, está restando.`}},
      {comp:{q:R`¿Cuánto vale $\dfrac{x^2 - 1}{x - 1}$ simplificada?`, opciones:["$x - 1$","$x + 1$","$x$"], ok:1, explic:R`$\dfrac{(x + 1)(x - 1)}{x - 1} = x + 1$`, pista:"Arriba hay una resta de cuadrados."}}
    ]},
    { titulo:"Sumar fracciones algebraicas", cuerpo:[
      {ej:{enun:R`Opera $\;\dfrac{2}{x} + \dfrac{3}{x - 2}$`, sinMarca:true, pasos:[R`m.c.m. de los denominadores: $x(x - 2)$`, R`$\dfrac{2(x - 2)}{x(x - 2)} + \dfrac{3x}{x(x - 2)}$`, R`$\dfrac{2x - 4 + 3x}{x(x - 2)} = \dfrac{5x - 4}{x(x - 2)}$`],
        clave:"Nunca se suman los denominadores. Se busca el común y se suman los numeradores."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:[R`<b>Tachar sumandos.</b> En $\dfrac{x + 3}{x}$ no se puede tachar nada.`], etq:"Error 1"},
      {aviso:[R`<b>Olvidar el número de delante.</b> $2x^2 - x - 3$ no es $(x - \frac{3}{2})(x + 1)$: falta el 2.`], etq:"Error 2"},
      {aviso:[R`<b>El signo de las raíces.</b> Si la raíz es $-1$, el factor es $x + 1$.`], etq:"Error 3"}
    ]}
  ]
});
})();
