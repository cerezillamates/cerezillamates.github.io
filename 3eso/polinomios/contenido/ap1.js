/* 3.º ESO · Polinomios · Apartado 1: Operaciones con polinomios */
(function(){
const R = String.raw, A = window.ALG || {rect:()=>"",area:()=>""};
TEMA.registrar({
  num: 1, titulo: "Operaciones con polinomios",
  clase: [
    { nivel:"Aplicación", min:5, enun:R`Dado $\;P(x) = 5x^2 - 3x^4 + 2x - 7$:<br><b>a)</b> Ordénalo y di su grado, su término independiente y el coeficiente de $x^3$.<br><b>b)</b> Calcula $P(-1)$.`,
      pasos:[R`<b>a)</b> $P(x) = -3x^4 + 5x^2 + 2x - 7$`, R`Grado 4. Término independiente: $-7$. No hay término en $x^3$: su coeficiente es 0`, R`<b>b)</b> $P(-1) = -3 \cdot (-1)^4 + 5 \cdot (-1)^2 + 2 \cdot (-1) - 7$`, R`$P(-1) = -3 + 5 - 2 - 7 = -7$`],
      res:R`a) Grado 4, término independiente $-7$ y coeficiente de $x^3$ igual a 0.<br>b) $P(-1) = -7$`,
      clave:R`El término que falta tiene coeficiente 0. Acuérdate de él: en la división y en Ruffini hay que dejarle su hueco.` },
    { nivel:"Práctica", min:7, enun:R`Con $\;P(x) = 2x^3 - x^2 + 4$, $\;Q(x) = -x^3 + 3x^2 - 5x + 1$ $\;$ y $\;R(x) = 4x^2 - x - 6$, calcula:<br><b>a)</b> $P(x) - Q(x) + R(x)$ $\qquad$ <b>b)</b> $2P(x) - 3Q(x)$`,
      pasos:[R`<b>a)</b> $2x^3 - x^2 + 4 + x^3 - 3x^2 + 5x - 1 + 4x^2 - x - 6$`, R`Agrupo por grados: $3x^3 + 4x - 3$`, R`<b>b)</b> $4x^3 - 2x^2 + 8 + 3x^3 - 9x^2 + 15x - 3$`, R`Agrupo por grados: $7x^3 - 11x^2 + 15x + 5$`],
      res:R`a) $3x^3 + 4x - 3$ &nbsp; b) $7x^3 - 11x^2 + 15x + 5$`,
      clave:R`El menos delante de $Q(x)$ cambia el signo de todos sus términos, no solo del primero.` },
    { nivel:"Práctica", min:7, enun:R`Multiplica: $\;(x^4 - 3x^2 + 2x - 1)(2x^3 + x - 2)$`,
      pasos:[R`Por $2x^3$: $\;2x^7 - 6x^5 + 4x^4 - 2x^3$`, R`Por $x$: $\;x^5 - 3x^3 + 2x^2 - x$`, R`Por $-2$: $\;-2x^4 + 6x^2 - 4x + 2$`, R`Sumo: $2x^7 - 5x^5 + 2x^4 - 5x^3 + 8x^2 - 5x + 2$`],
      res:R`$2x^7 - 5x^5 + 2x^4 - 5x^3 + 8x^2 - 5x + 2$`,
      clave:R`El grado del producto es la suma de los grados: $4 + 3 = 7$. Si no te sale 7, falta algo.` },
    { nivel:"Práctica", min:7, enun:R`Opera y reduce: $\;(x^2 + 2)(x^2 - 2) - 3x(-2x^3 + x^2 - 2)$`,
      pasos:[R`Primer producto: $(x^2 + 2)(x^2 - 2) = x^4 - 2x^2 + 2x^2 - 4 = x^4 - 4$`, R`El segundo producto, con su signo: $-3x(-2x^3 + x^2 - 2) = 6x^4 - 3x^3 + 6x$`, R`Junto todo: $x^4 - 4 + 6x^4 - 3x^3 + 6x$`, R`$7x^4 - 3x^3 + 6x - 4$`],
      res:R`$7x^4 - 3x^3 + 6x - 4$`,
      clave:R`Multiplica por $-3x$ con el signo incluido y luego solo tienes que sumar.` },
    { nivel:"Problema", min:8, enun:R`Un jardín rectangular mide $2x + 5$ metros de largo y $x + 3$ de ancho. Dentro hay una piscina de $x + 1$ metros por $x$ metros. Escribe el polinomio que da la superficie de césped y calcúlala para $x = 4$.`,
      pasos:[R`Jardín: $(2x + 5)(x + 3) = 2x^2 + 11x + 15$`, R`Piscina: $x(x + 1) = x^2 + x$`, R`Césped: $2x^2 + 11x + 15 - (x^2 + x) = x^2 + 10x + 15$`, R`Para $x = 4$: $4^2 + 10 \cdot 4 + 15 = 71$`],
      res:R`La superficie de césped es $x^2 + 10x + 15$. Para $x = 4$ son <b>71 m²</b>.`,
      clave:R`Lo que se resta va entre paréntesis. Compruébalo con números: $13 \cdot 7 - 5 \cdot 4 = 91 - 20 = 71$.` },
    { nivel:"Reto", min:8, enun:R`Halla $a$ y $b$ para que $\;(x + a)(x^2 - 3x + b) = x^3 - x^2 - 2x + 8$`,
      pasos:[R`Multiplico: $x^3 + (a - 3)x^2 + (b - 3a)x + ab$`, R`Igualo los coeficientes de $x^2$: $a - 3 = -1 \;\Rightarrow\; a = 2$`, R`Igualo los de $x$: $b - 6 = -2 \;\Rightarrow\; b = 4$`, R`Compruebo el término independiente: $a \cdot b = 2 \cdot 4 = 8$ ✓`],
      res:R`$a = 2$ y $b = 4$.`,
      clave:"Dos polinomios son iguales si coinciden, uno a uno, los coeficientes del mismo grado." },
    { nivel:"Práctica", min:6, enun:R`Opera y reduce: $\;(2x - 1)(x^2 + 3x) - x^2(2x - 5)$`,
      pasos:[R`Primer producto: $2x^3 + 6x^2 - x^2 - 3x = 2x^3 + 5x^2 - 3x$`, R`Segundo producto, con su signo: $-2x^3 + 5x^2$`, R`Lo junto: $2x^3 + 5x^2 - 3x - 2x^3 + 5x^2 = 10x^2 - 3x$`],
      res:R`$10x^2 - 3x$`,
      clave:R`Menos por menos, más: $-x^2 \cdot (-5) = +5x^2$.` },
    { nivel:"Problema", min:7, enun:R`Toma tres números enteros consecutivos. Multiplica el menor por el mayor y suma 1.<br><b>a)</b> Hazlo con 4, 5, 6 y con 9, 10, 11. ¿Qué sale?<br><b>b)</b> Demuestra que pasa siempre, llamando $n$ al número del medio.`,
      pasos:[R`<b>a)</b> $4 \cdot 6 + 1 = 25 = 5^2$ $\;$ y $\;$ $9 \cdot 11 + 1 = 100 = 10^2$`, R`<b>b)</b> Los tres números son $n - 1$, $n$ y $n + 1$`, R`$(n - 1)(n + 1) + 1 = n^2 + n - n - 1 + 1 = n^2$`],
      res:"Siempre sale <b>el cuadrado del número del medio</b>.",
      clave:R`Los ejemplos dan la idea. Con la $n$ queda demostrado para todos los enteros.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Dado $P(x) = x^3 - 2x^2 - 9$, calcula $P(2)$, $P(-2)$ y $P(3)$. ¿Alguno de esos números es raíz de $P(x)$?`,
      pasos:[R`$P(2) = 8 - 8 - 9 = -9$`, R`$P(-2) = -8 - 8 - 9 = -25$`, R`$P(3) = 27 - 18 - 9 = 0$`], res:R`$P(3) = 0$, así que 3 es raíz. El 2 y el $-2$ no lo son.` },
    { nivel:"Básico", enun:R`Opera: $\;(3x^2 - 5x + 2) - (x^2 - 4x - 6) + (2x - 1)$`,
      pasos:[R`$3x^2 - 5x + 2 - x^2 + 4x + 6 + 2x - 1$`, R`$2x^2 + x + 7$`], res:R`$2x^2 + x + 7$` },
    { nivel:"Consolidación", enun:R`Multiplica: $\;(2x^2 - x + 3)(x^2 + 4x - 5)$`,
      pasos:[R`$2x^4 + 8x^3 - 10x^2 - x^3 - 4x^2 + 5x + 3x^2 + 12x - 15$`, R`$2x^4 + 7x^3 - 11x^2 + 17x - 15$`], res:R`$2x^4 + 7x^3 - 11x^2 + 17x - 15$` },
    { nivel:"Consolidación", enun:R`Opera y reduce: $\;2x(3x^2 - 1) - (x + 2)(x^2 - 5)$`,
      pasos:[R`Primer producto: $6x^3 - 2x$`, R`Segundo producto: $(x + 2)(x^2 - 5) = x^3 + 2x^2 - 5x - 10$`, R`Resto: $6x^3 - 2x - x^3 - 2x^2 + 5x + 10 = 5x^3 - 2x^2 + 3x + 10$`], res:R`$5x^3 - 2x^2 + 3x + 10$` },
    { nivel:"Consolidación", enun:R`Multiplica: $\;\left(\dfrac{1}{2}x^2 - 3x + 2\right)(4x - 6)$`,
      pasos:[R`$2x^3 - 3x^2 - 12x^2 + 18x + 8x - 12$`, R`$2x^3 - 15x^2 + 26x - 12$`], res:R`$2x^3 - 15x^2 + 26x - 12$` },
    { nivel:"Para pensar", enun:R`En una cartulina de 30 cm por 20 cm se recorta un cuadrado de lado $x$ en cada esquina y se doblan los bordes para hacer una caja sin tapa. Escribe el polinomio que da su volumen y calcúlalo para $x = 4$.`,
      pasos:[R`Medidas de la caja: $30 - 2x$ de largo, $20 - 2x$ de ancho y $x$ de alto`, R`$V(x) = x(30 - 2x)(20 - 2x) = x(600 - 100x + 4x^2)$`, R`$V(x) = 4x^3 - 100x^2 + 600x$`, R`$V(4) = 256 - 1600 + 2400 = 1056$`], res:R`El volumen es $4x^3 - 100x^2 + 600x$. Para $x = 4$, la caja tiene <b>1056 cm³</b>.` },
    { nivel:"Para pensar", enun:R`Busca todos los números enteros $k$ para los que $\;x^2 + kx + 12\;$ se puede escribir como $(x + a)(x + b)$, con $a$ y $b$ enteros.`,
      pasos:[R`Multiplico: $(x + a)(x + b) = x^2 + (a + b)x + ab$`, R`Busco dos enteros que multiplicados den 12: $1 \cdot 12$, $2 \cdot 6$, $3 \cdot 4$ y los mismos con los dos negativos`, R`$k$ es su suma: $13$, $8$, $7$, $-13$, $-8$ y $-7$`], res:R`$k$ puede ser $7$, $8$, $13$, $-7$, $-8$ y $-13$.` }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">Un polinomio es una fórmula: con ella se calculan áreas y volúmenes de una vez para cualquier x.</p>`}] },
    { titulo:"Partes de un polinomio", cuerpo:[
      {ej:{enun:R`Ordena $\;P(x) = 4x - 2x^3 + 1\;$ y señala sus partes.`, sinMarca:true, pasos:[R`Ordenado: $P(x) = -2x^3 + 4x + 1$`, R`Grado: 3, el mayor exponente`, R`Coeficiente principal: $-2$. Término independiente: $1$`, R`Falta el término en $x^2$: su coeficiente es 0`],
        clave:R`Antes de operar, ordena de mayor a menor grado.`}},
      {def:[R`El <b>valor numérico</b> $P(a)$ es lo que sale al cambiar la $x$ por $a$. Si $P(a) = 0$, $a$ es una <b>raíz</b> del polinomio.`], etq:"Valor numérico"}
    ]},
    { titulo:"Suma y resta", cuerpo:[
      {ej:{enun:R`Con $P(x) = 3x^3 - 2x + 5$ y $Q(x) = x^3 + 4x^2 - 2x - 1$, calcula $\;P(x) - 2Q(x)$`, sinMarca:true, pasos:[R`Escribo $Q$ entre paréntesis: $3x^3 - 2x + 5 - 2(x^3 + 4x^2 - 2x - 1)$`, R`Quito el paréntesis: $3x^3 - 2x + 5 - 2x^3 - 8x^2 + 4x + 2$`, R`Agrupo por grados: $x^3 - 8x^2 + 2x + 7$`],
        clave:R`$-2$ multiplica a los cuatro términos de $Q(x)$ y les cambia el signo.`}}
    ]},
    { titulo:"Producto", cuerpo:[
      {cols:[
        [{html:A.area([["2x^2",140],["−3x",90],["+1",60]],[["x",74],["+4",66]],[["2x^3","−3x^2","x"],["8x^2","−12x","4"]])}],
        [{ej:{enun:R`Multiplica $\;(2x^2 - 3x + 1)(x + 4)$`, sinMarca:true, pasos:[R`Por $x$: $2x^3 - 3x^2 + x$`, R`Por $4$: $8x^2 - 12x + 4$`, R`Sumo: $2x^3 + 5x^2 - 11x + 4$`],
          clave:R`Cada término del primero por cada término del segundo: $3 \cdot 2 = 6$ productos.`}}]
      ]},
      {comp:{q:R`¿De qué grado es el producto de un polinomio de grado 5 por otro de grado 2?`, sol:7, explic:R`Los exponentes se suman: $5 + 2 = 7$.`, pista:R`Piensa en $x^5 \cdot x^2$.`}}
    ]},
    { titulo:"Operaciones combinadas", cuerpo:[
      {ej:{enun:R`Opera y reduce $\;(x - 2)(x^2 + 3) - x(x^2 - 4x + 1)$`, sinMarca:true, pasos:[R`Primer producto: $x^3 - 2x^2 + 3x - 6$`, R`Segundo, con su signo: $-x^3 + 4x^2 - x$`, R`Sumo: $2x^2 + 2x - 6$`],
        clave:"Primero los productos y después las sumas y restas, como con los números."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:[R`<b>Sumar los exponentes al sumar.</b> $x^3 + x^2$ se queda como está: no son semejantes.`], etq:"Error 1"},
      {aviso:[R`<b>Cambiar solo el primer signo.</b> $-(x^2 - 4x + 1) = -x^2 + 4x - 1$.`], etq:"Error 2"},
      {aviso:[R`<b>Olvidar el paréntesis con los negativos.</b> $(-3)^2 = 9$, pero $-3^2 = -9$.`], etq:"Error 3"}
    ]}
  ]
});
})();
