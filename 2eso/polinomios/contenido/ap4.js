/* 2.º ESO · Polinomios · Apartado 4: Identidades notables y factor común */
(function(){
const R = String.raw, A = window.ALG || {area:()=>""};
TEMA.registrar({
  num: 4, titulo: "Identidades notables y factor común",
  videos: [{t:"Vídeo. Binomios al cuadrado (Profesor10demates)", url:"https://www.youtube.com/watch?v=JkiAV2vtwr0&t=3031s"}, {t:"Vídeo. Sacar factor común (Profesor10demates)", url:"https://www.youtube.com/watch?v=2yKQ-Uy2eH0"}],
  clase: [
    { nivel:"Aplicación", min:5, enun:R`Desarrolla:<br><b>a)</b> $(x + 4)^2$ $\qquad$ <b>b)</b> $(x - 3)^2$ $\qquad$ <b>c)</b> $(x - 3)(x + 3)$`,
      pasos:[R`<b>a)</b> $x^2 + 2 \cdot x \cdot 4 + 4^2 = x^2 + 8x + 16$`, R`<b>b)</b> $x^2 - 2 \cdot x \cdot 3 + 3^2 = x^2 - 6x + 9$`, R`<b>c)</b> $x^2 - 3^2 = x^2 - 9$`],
      res:R`a) $x^2 + 8x + 16$ &nbsp; b) $x^2 - 6x + 9$ &nbsp; c) $x^2 - 9$`,
      clave:String.raw`En a) el término del medio es $2 \cdot x \cdot 4 = 8x$. En c) los términos del medio se van.` },
    { nivel:"Práctica", min:6, enun:R`Desarrolla:<br><b>a)</b> $(1 + 2x)^2$ $\qquad$ <b>b)</b> $(3x - 5)^2$ $\qquad$ <b>c)</b> $(2x + 1)(2x - 1)$`,
      pasos:[R`<b>a)</b> $1^2 + 2 \cdot 1 \cdot 2x + (2x)^2 = 1 + 4x + 4x^2$`, R`<b>b)</b> $(3x)^2 - 2 \cdot 3x \cdot 5 + 5^2 = 9x^2 - 30x + 25$`, R`<b>c)</b> $(2x)^2 - 1^2 = 4x^2 - 1$`],
      res:R`a) $4x^2 + 4x + 1$ &nbsp; b) $9x^2 - 30x + 25$ &nbsp; c) $4x^2 - 1$`,
      clave:R`El cuadrado afecta también al número: $(3x)^2 = 9x^2$, no $3x^2$. Por eso va entre paréntesis.` },
    { nivel:"Práctica", min:5, enun:R`Saca factor común:<br><b>a)</b> $3x + 3y + 3z$ $\qquad$ <b>b)</b> $a^2 + 3a$ $\qquad$ <b>c)</b> $4x - 8x^2 + 12x^3$`,
      pasos:[R`<b>a)</b> Se repite el 3: $3(x + y + z)$`, R`<b>b)</b> Se repite la $a$: $a(a + 3)$`, R`<b>c)</b> Se repite $4x$: $4x(1 - 2x + 3x^2)$`],
      res:R`a) $3(x+y+z)$ &nbsp; b) $a(a+3)$ &nbsp; c) $4x(1 - 2x + 3x^2)$`,
      clave:R`Si sacas el término entero, dentro queda un 1: $4x : 4x = 1$. Compruébalo multiplicando.` },
    { nivel:"Práctica", min:6, enun:R`Escribe como producto usando las identidades:<br><b>a)</b> $x^2 - 6x + 9$ $\qquad$ <b>b)</b> $4x^2 + 4x + 1$ $\qquad$ <b>c)</b> $x^2 - 25$`,
      pasos:[R`<b>a)</b> $x^2$ y $3^2$; el doble: $2 \cdot x \cdot 3 = 6x$. Es $(x - 3)^2$`, R`<b>b)</b> $(2x)^2$ y $1^2$; el doble: $2 \cdot 2x \cdot 1 = 4x$. Es $(2x + 1)^2$`, R`<b>c)</b> Resta de cuadrados, $x^2 - 5^2$: $(x + 5)(x - 5)$`],
      res:R`a) $(x-3)^2$ &nbsp; b) $(2x+1)^2$ &nbsp; c) $(x+5)(x-5)$`,
      clave:String.raw`En a) compruebo el del medio: $2 \cdot x \cdot 3 = 6x$.` },
    { nivel:"Problema", min:7, enun:R`Descompón en factores. Primero, factor común:<br><b>a)</b> $x^3 - 9x$ $\qquad$ <b>b)</b> $3x^2 + 6x + 3$`,
      pasos:[R`<b>a)</b> Factor común $x$: $x(x^2 - 9)$`, R`Resta de cuadrados: $x(x + 3)(x - 3)$`, R`<b>b)</b> Factor común 3: $3(x^2 + 2x + 1)$`, R`Cuadrado de una suma: $3(x + 1)^2$`],
      res:R`a) $x(x+3)(x-3)$ &nbsp; b) $3(x+1)^2$`,
      clave:String.raw`En a) queda $x^2 - 9$ y en b), $x^2 + 2x + 1$: las dos son identidades.` },
    { nivel:"Reto", min:7, enun:R`Ampliación. Simplifica:<br><b>a)</b> $\dfrac{3a}{3a^2 + 6a}$ $\qquad$ <b>b)</b> $\dfrac{x^2 - 9}{x^2 - 6x + 9}$`,
      pasos:[R`<b>a)</b> Factor común abajo: $\dfrac{3a}{3a(a + 2)} = \dfrac{1}{a + 2}$`, R`<b>b)</b> Descompongo los dos: $\dfrac{(x + 3)(x - 3)}{(x - 3)^2} = \dfrac{x + 3}{x - 3}$`],
      res:R`a) $\dfrac{1}{a+2}$ &nbsp; b) $\dfrac{x+3}{x-3}$`,
      clave:R`Solo se tacha lo que multiplica a todo. En $\dfrac{x^2-9}{x^2-6x+9}$ no se pueden tachar los $x^2$.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Desarrolla: <b>a)</b> $(x + 1)^2$ $\quad$ <b>b)</b> $(x - 5)^2$ $\quad$ <b>c)</b> $(x + 7)(x - 7)$`,
      pasos:[R`<b>a)</b> $x^2 + 2x + 1$`, R`<b>b)</b> $x^2 - 10x + 25$`, R`<b>c)</b> $x^2 - 49$`], res:R`a) $x^2+2x+1$ &nbsp; b) $x^2-10x+25$ &nbsp; c) $x^2-49$` },
    { nivel:"Básico", enun:R`Saca factor común: <b>a)</b> $3a - 6b$ $\quad$ <b>b)</b> $5x^2y + 10xy$ $\quad$ <b>c)</b> $3a^2 + 6a$`,
      pasos:[R`<b>a)</b> $3(a - 2b)$`, R`<b>b)</b> $5xy(x + 2)$`, R`<b>c)</b> $3a(a + 2)$`], res:R`a) $3(a-2b)$ &nbsp; b) $5xy(x+2)$ &nbsp; c) $3a(a+2)$` },
    { nivel:"Consolidación", enun:R`Saca factor común: <b>a)</b> $4x^3 + 6x^2 - 2x$ $\quad$ <b>b)</b> $9a + 6a^2 + 3a^3$ $\quad$ <b>c)</b> $2a^2 - 5a^3 + a^4$`,
      pasos:[R`<b>a)</b> $2x(2x^2 + 3x - 1)$`, R`<b>b)</b> $3a(3 + 2a + a^2)$`, R`<b>c)</b> $a^2(2 - 5a + a^2)$`], res:R`a) $2x(2x^2+3x-1)$ &nbsp; b) $3a(3+2a+a^2)$<br>c) $a^2(2-5a+a^2)$` },
    { nivel:"Consolidación", enun:R`Descompón en factores: <b>a)</b> $x^2 + 10x + 25$ $\quad$ <b>b)</b> $9x^2 - 4$ $\quad$ <b>c)</b> $x^4 - x^2$`,
      pasos:[R`<b>a)</b> $(x + 5)^2$`, R`<b>b)</b> $(3x)^2 - 2^2 = (3x + 2)(3x - 2)$`, R`<b>c)</b> $x^2(x^2 - 1) = x^2(x + 1)(x - 1)$`], res:R`a) $(x+5)^2$ &nbsp; b) $(3x+2)(3x-2)$ &nbsp; c) $x^2(x+1)(x-1)$` },
    { nivel:"Problema", enun:R`Descompón $x^4 - 10x^3 + 25x^2$.`,
      pasos:[R`Factor común $x^2$: $x^2(x^2 - 10x + 25)$`, R`Cuadrado de una resta: $x^2(x - 5)^2$`], res:R`$x^2(x - 5)^2$` },
    { nivel:"Problema", enun:R`Ampliación. Simplifica: <b>a)</b> $\dfrac{x}{x^2 + 2x}$ $\quad$ <b>b)</b> $\dfrac{2x^2 + 10x}{3x^3 + 15x^2}$ $\quad$ <b>c)</b> $\dfrac{2x^2 - 2x}{2x^3}$`,
      pasos:[R`<b>a)</b> $\dfrac{x}{x(x + 2)} = \dfrac{1}{x + 2}$`, R`<b>b)</b> $\dfrac{2x(x + 5)}{3x^2(x + 5)} = \dfrac{2}{3x}$`, R`<b>c)</b> $\dfrac{2x(x - 1)}{2x^3} = \dfrac{x - 1}{x^2}$`], res:R`a) $\dfrac{1}{x+2}$ &nbsp; b) $\dfrac{2}{3x}$ &nbsp; c) $\dfrac{x-1}{x^2}$` },
    { nivel:"Para pensar", enun:R`Calcula sin calculadora: <b>a)</b> $101^2$ $\quad$ <b>b)</b> $98 \cdot 102$`,
      pasos:[R`<b>a)</b> $(100 + 1)^2 = 10\,000 + 200 + 1 = 10\,201$`, R`<b>b)</b> $(100 - 2)(100 + 2) = 10\,000 - 4 = 9996$`], res:"a) 10 201 &nbsp; b) 9996" }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:R`<p class="gancho">¿Es lo mismo $(3 + 2)^2$ que $3^2 + 2^2$?</p>`}] },
    { titulo:"Cuadrado de una suma", cuerpo:[
      {cols:[
        [{html:A.area([["a",140],["b",74]],[["a",122],["b",64]],[["a^2","ab"],["ab","b^2"]])}],
        [{prop:[{formula:R`(a + b)^2 = a^2 + 2ab + b^2`}, "El cuadrado del primero, más el doble del primero por el segundo, más el cuadrado del segundo."], etq:"Cuadrado de una suma"},
         {ej:{enun:R`$(x + 5)^2$`, pasos:[R`$x^2 + 2 \cdot x \cdot 5 + 5^2$`, R`$x^2 + 10x + 25$`]}}]
      ]}
    ], clave:R`En el dibujo hay dos rectángulos $ab$. Quien escribe $a^2 + b^2$ se los ha dejado.` },
    { titulo:"Cuadrado de una resta", cuerpo:[
      {prop:[{formula:R`(a - b)^2 = a^2 - 2ab + b^2`}], etq:"Cuadrado de una resta"},
      {ej:{enun:R`Desarrolla $\;(2x - 3)^2$`, pasos:[R`$(2x)^2 - 2 \cdot 2x \cdot 3 + 3^2$`, R`$4x^2 - 12x + 9$`], res:R`$4x^2 - 12x + 9$`,
        clave:"El último siempre es positivo: es un cuadrado. El signo menos solo va en el término del medio."}}
    ]},
    { titulo:"Suma por diferencia", cuerpo:[
      {prop:[{formula:R`(a + b)(a - b) = a^2 - b^2`}], etq:"Suma por diferencia"},
      {ej:{enun:R`Desarrolla $\;(x + 6)(x - 6)$`, pasos:[R`Todos por todos: $x^2 - 6x + 6x - 36$`, R`$-6x$ y $+6x$ se van: $x^2 - 36$`], res:R`$x^2 - 36$`,
        clave:R`Los términos del medio se van. Por eso quedan solo dos: cuadrado menos cuadrado.`}},
      {comp:{q:R`$(x - 4)^2$ es igual a…`, opciones:["$x^2 - 16$","$x^2 - 8x + 16$","$x^2 + 16$"], ok:1, explic:R`$x^2 - 2 \cdot x \cdot 4 + 16$`, pista:"Es un cuadrado: tiene que tener tres términos."}}
    ]},
    { titulo:"Sacar factor común", cuerpo:[
      {def:["Es la propiedad distributiva <b>al revés</b>: lo que se repite en todos los términos sale fuera."], etq:"Factor común"},
      {ej:{enun:R`Saca factor común en $\;6x^3 - 9x^2 + 3x$`, pasos:[R`Números: el mayor que divide a 6, 9 y 3 es $3$`, R`Letras: la $x$ con el menor exponente, $x$`, R`Divido cada término entre $3x$: $3x(2x^2 - 3x + 1)$`], res:R`$3x(2x^2 - 3x + 1)$`,
        clave:R`Compruébalo multiplicando. Y no te olvides del 1: $3x : 3x = 1$.`}}
    ]},
    { titulo:"Descomponer en factores", cuerpo:[
      {ej:{enun:R`Descompón $\;2x^3 - 50x$`, pasos:[R`Factor común: $2x(x^2 - 25)$`, R`Resta de cuadrados: $2x(x + 5)(x - 5)$`], res:R`$2x(x + 5)(x - 5)$`,
        clave:"Primero, factor común. Después, ¿queda una identidad notable?"}},
      {ej:{etq:"Simplificar", enun:R`Ampliación. Simplifica $\;\dfrac{x^2 + 5x}{x^2 - 25}$`, pasos:[R`$\dfrac{x(x + 5)}{(x + 5)(x - 5)} = \dfrac{x}{x - 5}$`]}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:[R`<b>El cuadrado de cada uno.</b> $(x + 3)^2$ no es $x^2 + 9$. Falta $6x$.`], etq:"Error 1"},
      {aviso:[R`<b>No elevar el número.</b> $(5x)^2 = 25x^2$, no $5x^2$.`], etq:"Error 2"},
      {aviso:[R`<b>Tachar sumandos.</b> En $\dfrac{x + 5}{x}$ no se puede simplificar nada.`], etq:"Error 3"}
    ]}
  ]
});
})();
