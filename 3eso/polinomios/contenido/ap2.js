/* 3.º ESO · Polinomios · Apartado 2: Identidades notables */
(function(){
const R = String.raw, A = window.ALG || {area:()=>""};
TEMA.registrar({
  num: 2, titulo: "Identidades notables",
  videos: [{t:"Vídeo. De un polinomio a una identidad notable (Profesor10demates)", url:"https://www.youtube.com/watch?v=VhNzjNUGjF4"}],
  clase: [
    { nivel:"Aplicación", min:5, enun:R`Desarrolla:<br><b>a)</b> $(5x - 4)^2$ $\qquad$ <b>b)</b> $(2x^2 + 3)^2$ $\qquad$ <b>c)</b> $(4x - 1)(4x + 1)$`,
      pasos:[R`<b>a)</b> $(5x)^2 - 2 \cdot 5x \cdot 4 + 4^2 = 25x^2 - 40x + 16$`, R`<b>b)</b> $(2x^2)^2 + 2 \cdot 2x^2 \cdot 3 + 3^2 = 4x^4 + 12x^2 + 9$`, R`<b>c)</b> $(4x)^2 - 1^2 = 16x^2 - 1$`],
      res:R`a) $25x^2 - 40x + 16$ &nbsp; b) $4x^4 + 12x^2 + 9$ &nbsp; c) $16x^2 - 1$`,
      clave:R`El cuadrado afecta al coeficiente y a la $x$: $(2x^2)^2 = 4x^4$.` },
    { nivel:"Práctica", min:6, enun:R`Desarrolla:<br><b>a)</b> $(x^3 - 2x)^2$ $\qquad$ <b>b)</b> $(-x + 6)^2$ $\qquad$ <b>c)</b> $\left(\dfrac{x}{2} + 4\right)^2$`,
      pasos:[R`<b>a)</b> $(x^3)^2 - 2 \cdot x^3 \cdot 2x + (2x)^2 = x^6 - 4x^4 + 4x^2$`, R`<b>b)</b> Es lo mismo que $(6 - x)^2 = 36 - 12x + x^2$`, R`<b>c)</b> $\left(\dfrac{x}{2}\right)^2 + 2 \cdot \dfrac{x}{2} \cdot 4 + 4^2 = \dfrac{x^2}{4} + 4x + 16$`],
      res:R`a) $x^6 - 4x^4 + 4x^2$ &nbsp; b) $x^2 - 12x + 36$ &nbsp; c) $\dfrac{x^2}{4} + 4x + 16$`,
      clave:R`En una potencia de potencia los exponentes se multiplican: $(x^3)^2 = x^6$. En el producto se suman: $x^3 \cdot x = x^4$.` },
    { nivel:"Práctica", min:6, enun:R`Escribe como identidad notable:<br><b>a)</b> $x^2 + 22x + 121$ $\qquad$ <b>b)</b> $9x^2 - 12x + 4$ $\qquad$ <b>c)</b> $25x^2 - 36$`,
      pasos:[R`<b>a)</b> $x^2$ y $11^2$; el doble: $2 \cdot x \cdot 11 = 22x$. Es $(x + 11)^2$`, R`<b>b)</b> $(3x)^2$ y $2^2$; el doble: $2 \cdot 3x \cdot 2 = 12x$. Es $(3x - 2)^2$`, R`<b>c)</b> Resta de cuadrados, $(5x)^2 - 6^2$. Es $(5x + 6)(5x - 6)$`],
      res:R`a) $(x + 11)^2$ &nbsp; b) $(3x - 2)^2$ &nbsp; c) $(5x + 6)(5x - 6)$`,
      clave:"Que haya dos cuadrados no basta: comprueba que el término del medio es el doble del producto." },
    { nivel:"Práctica", min:7, enun:R`Opera y reduce:<br><b>a)</b> $(3x - 1)^2 - (2x + 5)(2x - 5)$ $\qquad$ <b>b)</b> $3(x + 2)^2 - (2x - 1)^2$`,
      pasos:[R`<b>a)</b> $9x^2 - 6x + 1 - (4x^2 - 25)$`, R`$9x^2 - 6x + 1 - 4x^2 + 25 = 5x^2 - 6x + 26$`, R`<b>b)</b> $3(x^2 + 4x + 4) - (4x^2 - 4x + 1)$`, R`$3x^2 + 12x + 12 - 4x^2 + 4x - 1 = -x^2 + 16x + 11$`],
      res:R`a) $5x^2 - 6x + 26$ &nbsp; b) $-x^2 + 16x + 11$`,
      clave:"Desarrolla la identidad dentro de un paréntesis y quítalo en el paso siguiente. Así no se escapa ningún signo." },
    { nivel:"Problema", min:7, enun:R`Halla $k$ para que cada polinomio sea el cuadrado de un binomio:<br><b>a)</b> $4x^2 - 20x + k$ $\qquad$ <b>b)</b> $x^2 + kx + 36$`,
      pasos:[R`<b>a)</b> El primero es $2x$. El doble del producto: $2 \cdot 2x \cdot b = 20x \;\Rightarrow\; b = 5$`, R`$k = 5^2 = 25$, y queda $(2x - 5)^2$`, R`<b>b)</b> Los cuadrados son $x^2$ y $6^2$. El doble: $2 \cdot x \cdot 6 = 12x$`, R`Vale con más y con menos: $k = 12$ o $k = -12$`],
      res:R`a) $k = 25$ &nbsp; b) $k = 12$ o $k = -12$`,
      clave:R`En el b) hay dos respuestas, porque $(x + 6)^2$ y $(x - 6)^2$ terminan los dos en $+36$.` },
    { nivel:"Reto", min:7, enun:R`Calcula sin calculadora, usando identidades:<br><b>a)</b> $103^2$ $\qquad$ <b>b)</b> $96 \cdot 104$ $\qquad$ <b>c)</b> $57^2 - 43^2$`,
      pasos:[R`<b>a)</b> $(100 + 3)^2 = 10\,000 + 600 + 9 = 10\,609$`, R`<b>b)</b> $(100 - 4)(100 + 4) = 10\,000 - 16 = 9984$`, R`<b>c)</b> $(57 + 43)(57 - 43) = 100 \cdot 14 = 1400$`],
      res:"a) 10 609 &nbsp; b) 9984 &nbsp; c) 1400",
      clave:"Busca un número redondo cerca: 103 es 100 + 3, y 96 y 104 están a 4 de 100." },
    { nivel:"Práctica", min:7, enun:R`Opera y reduce. ¿Qué tiene de especial el resultado?<br>$(x + 3)^2 - (x + 1)(x - 1) - 2(3x + 5)$`,
      pasos:[R`$(x + 3)^2 = x^2 + 6x + 9$`, R`$(x + 1)(x - 1) = x^2 - 1$`, R`$x^2 + 6x + 9 - (x^2 - 1) - 6x - 10$`, R`$x^2 + 6x + 9 - x^2 + 1 - 6x - 10 = 0$`],
      res:R`Sale $0$: la expresión vale 0 para cualquier valor de $x$.`,
      clave:R`Compruébalo con $x = 1$: $16 - 0 - 16 = 0$.` },
    { nivel:"Problema", min:7, enun:R`<b>a)</b> Calcula $8^2 - 7^2$ y $8 + 7$. Haz lo mismo con 13 y 12.<br><b>b)</b> Demuestra que pasa con dos números consecutivos cualesquiera.<br><b>c)</b> Calcula de cabeza $50^2 - 49^2$.`,
      pasos:[R`<b>a)</b> $64 - 49 = 15 = 8 + 7$ $\;$ y $\;$ $169 - 144 = 25 = 13 + 12$`, R`<b>b)</b> Los números son $x$ y $x + 1$: $(x + 1)^2 - x^2 = x^2 + 2x + 1 - x^2 = 2x + 1$`, R`La suma de los dos: $x + (x + 1) = 2x + 1$ ✓`, R`<b>c)</b> $50 + 49 = 99$`],
      res:"La diferencia de los cuadrados de dos números consecutivos es igual a <b>su suma</b>.<br>c) 99",
      clave:R`También sale con suma por diferencia: $(50 + 49)(50 - 49) = 99 \cdot 1$.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Desarrolla: <b>a)</b> $(x + 8)^2$ $\quad$ <b>b)</b> $(5x - 2)^2$ $\quad$ <b>c)</b> $(9 + 2x)(9 - 2x)$`,
      pasos:[R`<b>a)</b> $x^2 + 16x + 64$`, R`<b>b)</b> $25x^2 - 20x + 4$`, R`<b>c)</b> $81 - 4x^2$`], res:R`a) $x^2 + 16x + 64$ &nbsp; b) $25x^2 - 20x + 4$ &nbsp; c) $81 - 4x^2$` },
    { nivel:"Consolidación", enun:R`Desarrolla: <b>a)</b> $(x^2 - 5x)^2$ $\quad$ <b>b)</b> $(2x^3 + 1)^2$`,
      pasos:[R`<b>a)</b> $(x^2)^2 - 2 \cdot x^2 \cdot 5x + (5x)^2 = x^4 - 10x^3 + 25x^2$`, R`<b>b)</b> $(2x^3)^2 + 2 \cdot 2x^3 \cdot 1 + 1^2 = 4x^6 + 4x^3 + 1$`], res:R`a) $x^4 - 10x^3 + 25x^2$ &nbsp; b) $4x^6 + 4x^3 + 1$` },
    { nivel:"Consolidación", enun:R`Escribe como identidad notable: <b>a)</b> $16x^2 + 24x + 9$ $\quad$ <b>b)</b> $x^4 - 10x^2 + 25$ $\quad$ <b>c)</b> $49 - 4x^2$`,
      pasos:[R`<b>a)</b> $(4x)^2$, $3^2$ y $2 \cdot 4x \cdot 3 = 24x$: $(4x + 3)^2$`, R`<b>b)</b> $(x^2)^2$, $5^2$ y $2 \cdot x^2 \cdot 5 = 10x^2$: $(x^2 - 5)^2$`, R`<b>c)</b> $7^2 - (2x)^2$: $(7 + 2x)(7 - 2x)$`], res:R`a) $(4x + 3)^2$ &nbsp; b) $(x^2 - 5)^2$ &nbsp; c) $(7 + 2x)(7 - 2x)$` },
    { nivel:"Consolidación", enun:R`Opera y reduce: $\;(3x + 2)^2 - (3x - 2)^2$`,
      pasos:[R`$9x^2 + 12x + 4 - (9x^2 - 12x + 4)$`, R`$9x^2 + 12x + 4 - 9x^2 + 12x - 4 = 24x$`,
             String.raw`<b>Otra forma:</b> es una resta de cuadrados, $a^2 - b^2 = (a + b)(a - b)$: $\;(3x + 2 + 3x - 2)(3x + 2 - 3x + 2) = 6x \cdot 4 = 24x$`], res:R`$24x$` },
    { nivel:"Problema", enun:R`A una plaza cuadrada de lado $x + 6$ metros se le pone en el centro una fuente cuadrada de lado $x$ metros. ¿Qué superficie queda libre? Calcúlala para $x = 5$.`,
      pasos:[R`Plaza menos fuente: $(x + 6)^2 - x^2$`, R`$x^2 + 12x + 36 - x^2 = 12x + 36$`, R`Para $x = 5$: $12 \cdot 5 + 36 = 96$`], res:R`Queda libre una superficie de $12x + 36$. Para $x = 5$ son <b>96 m²</b>.` },
    { nivel:"Para pensar", enun:R`Dos números suman 10 y su producto es 21. Sin calcular los números, halla la suma de sus cuadrados.`,
      pasos:[R`$(a + b)^2 = a^2 + 2ab + b^2$`, R`Despejo la suma de cuadrados: $a^2 + b^2 = (a + b)^2 - 2ab$`, R`$a^2 + b^2 = 10^2 - 2 \cdot 21 = 58$`], res:"La suma de sus cuadrados es <b>58</b>." },
    { nivel:"Consolidación", enun:R`Di si cada igualdad se cumple siempre, a veces o nunca. Si es a veces, di para qué valor de $x$:<br><b>a)</b> $(x - 3)^2 = x^2 - 9$ $\quad$ <b>b)</b> $(2x + 1)^2 = 4x(x + 1) + 1$ $\quad$ <b>c)</b> $(x + 1)^2 = x^2 + 2x$`,
      pasos:[R`<b>a)</b> $x^2 - 6x + 9 = x^2 - 9 \;\Rightarrow\; -6x = -18 \;\Rightarrow\; x = 3$`, R`<b>b)</b> $4x^2 + 4x + 1 = 4x^2 + 4x + 1$: los dos miembros son iguales`, R`<b>c)</b> $x^2 + 2x + 1 = x^2 + 2x \;\Rightarrow\; 1 = 0$, que es falso`], res:R`a) A veces: solo si $x = 3$.<br>b) Siempre.<br>c) Nunca.`, clave:"Que funcione con un número no quiere decir que funcione con todos." }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:R`<p class="gancho">¿Es lo mismo $(3 + 4)^2$ que $3^2 + 4^2$?</p>`}] },
    { titulo:"Cuadrado de una suma y de una resta", cuerpo:[
      {cols:[
        [{html:A.area([["a",140],["b",74]],[["a",122],["b",64]],[["a^2","ab"],["ab","b^2"]])}],
        [{prop:[{formula:R`(a + b)^2 = a^2 + 2ab + b^2`},{formula:R`(a - b)^2 = a^2 - 2ab + b^2`}], etq:"Identidades"},
         {ej:{enun:R`Desarrolla $\;(2x - 7)^2$`, sinMarca:true, pasos:[R`$(2x)^2 - 2 \cdot 2x \cdot 7 + 7^2$`, R`$4x^2 - 28x + 49$`],
          clave:R`El último término siempre lleva más, también en la resta: $(-7)^2 = +49$.`}}]
      ]}
    ]},
    { titulo:"Suma por diferencia", cuerpo:[
      {prop:[{formula:R`(a + b)(a - b) = a^2 - b^2`}], etq:"Identidad"},
      {ej:{enun:R`Desarrolla $\;(3x^2 + 4)(3x^2 - 4)$`, sinMarca:true, pasos:[R`Primero al cuadrado menos segundo al cuadrado: $(3x^2)^2 - 4^2$`, R`$9x^4 - 16$`],
        clave:R`Los dos productos cruzados, $-12x^2$ y $+12x^2$, se van. Por eso solo quedan dos términos.`}}
    ]},
    { titulo:"Con potencias dentro", cuerpo:[
      {ej:{enun:R`Desarrolla $\;(5x^2 - 2x)^2$`, sinMarca:true, pasos:[R`$a = 5x^2 \;$ y $\; b = 2x$`, R`$(5x^2)^2 - 2 \cdot 5x^2 \cdot 2x + (2x)^2$`, R`$25x^4 - 20x^3 + 4x^2$`],
        clave:R`Escribe aparte quién es $a$ y quién es $b$. La fórmula es la misma, aunque sean más largos.`}},
      {comp:{q:R`¿Cuál es el término del medio de $(x^2 + 3x)^2$?`, opciones:["$3x^3$","$6x^3$","$6x^2$"], ok:1, explic:R`$2 \cdot x^2 \cdot 3x = 6x^3$`, pista:"Es el doble del primero por el segundo."}}
    ]},
    { titulo:"Reconocer una identidad", cuerpo:[
      {ej:{enun:R`¿Es $\;4x^2 + 20x + 25\;$ el cuadrado de un binomio? ¿Y $\;x^2 + 5x + 9$?`, sinMarca:true, pasos:[R`El primero: $(2x)^2$ y $5^2$. El doble: $2 \cdot 2x \cdot 5 = 20x$ ✓`, R`Es $(2x + 5)^2$`, R`El segundo: $x^2$ y $3^2$. El doble: $2 \cdot x \cdot 3 = 6x$, y hay $5x$ ✗`, "No es el cuadrado de un binomio"],
        clave:"Dos cuadrados y el doble del producto: si falla el del medio, no es una identidad."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:[R`<b>Olvidar el doble producto.</b> $(3 + 4)^2 = 49$, pero $3^2 + 4^2 = 25$.`], etq:"Error 1"},
      {aviso:[R`<b>No elevar el coeficiente.</b> $(3x)^2 = 9x^2$.`], etq:"Error 2"},
      {aviso:[R`<b>Inventar una suma de cuadrados.</b> $x^2 + 9$ no se puede factorizar: no es $(x+3)(x-3)$ ni $(x+3)^2$.`], etq:"Error 3"}
    ]}
  ]
});
})();
