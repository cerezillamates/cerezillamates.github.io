/* 2.º ESO · Polinomios · Apartado 3: Polinomios */
(function(){
const R = String.raw, A = window.ALG || {area:()=>""};
TEMA.registrar({
  num: 3, titulo: "Polinomios",
  videos: [{t:"Vídeo. Sumar, restar y multiplicar polinomios (Profesor10demates)", url:"https://www.youtube.com/watch?v=ShEPfc9TD0w"}],
  clase: [
    { nivel:"Aplicación", min:5, enun:R`Dado $P(x) = 2x^3 - 5x + 1$:<br><b>a)</b> Di su grado y su término independiente. $\qquad$ <b>b)</b> Calcula $P(2)$ y $P(-1)$.`,
      pasos:[R`<b>a)</b> El mayor exponente es 3: grado 3. Término independiente: $1$`, R`<b>b)</b> $P(2) = 2 \cdot 2^3 - 5 \cdot 2 + 1 = 16 - 10 + 1 = 7$`, R`$P(-1) = 2 \cdot (-1)^3 - 5 \cdot (-1) + 1 = -2 + 5 + 1 = 4$`],
      res:R`a) Grado 3 y término independiente 1.<br>b) $P(2) = 7$ y $P(-1) = 4$.`,
      clave:R`$P(2)$ no es $P$ por 2: es cambiar la $x$ por 2.` },
    { nivel:"Práctica", min:7, enun:R`Dados $P(x) = 3x^2 - 4x + 5$ y $Q(x) = x^2 + 2x - 3$, calcula:<br><b>a)</b> $P(x) + Q(x)$ $\qquad$ <b>b)</b> $P(x) - Q(x)$`,
      pasos:[R`<b>a)</b> $3x^2 - 4x + 5 + x^2 + 2x - 3 = 4x^2 - 2x + 2$`, R`<b>b)</b> Escribo el paréntesis: $3x^2 - 4x + 5 - (x^2 + 2x - 3)$`, R`Cambio todos los signos: $3x^2 - 4x + 5 - x^2 - 2x + 3 = 2x^2 - 6x + 8$`],
      res:R`a) $4x^2 - 2x + 2$ &nbsp; b) $2x^2 - 6x + 8$`,
      clave:"Al restar, el menos cambia el signo de todos los términos del segundo polinomio, no solo del primero." },
    { nivel:"Práctica", min:6, enun:R`Reduce:<br><b>a)</b> $2(3x - 1) + 3(x + 2)$ $\qquad$ <b>b)</b> $3(x^2 - 2x - 1) - 2(x + 5)$`,
      pasos:[R`<b>a)</b> $6x - 2 + 3x + 6 = 9x + 4$`, R`<b>b)</b> $3x^2 - 6x - 3 - 2x - 10 = 3x^2 - 8x - 13$`],
      res:R`a) $9x + 4$ &nbsp; b) $3x^2 - 8x - 13$`,
      clave:R`El número de fuera multiplica a todos los de dentro, con su signo: $-2 \cdot 5 = -10$.` },
    { nivel:"Práctica", min:7, enun:R`Multiplica:<br><b>a)</b> $(x - 1)(2x - 3)$ $\qquad$ <b>b)</b> $(3x - 2)(x - 5)$ $\qquad$ <b>c)</b> $(x + 1)(x^2 + x + 1)$`,
      pasos:[R`<b>a)</b> $2x^2 - 3x - 2x + 3 = 2x^2 - 5x + 3$`, R`<b>b)</b> $3x^2 - 15x - 2x + 10 = 3x^2 - 17x + 10$`, R`<b>c)</b> $x^3 + x^2 + x + x^2 + x + 1 = x^3 + 2x^2 + 2x + 1$`],
      res:R`a) $2x^2 - 5x + 3$ &nbsp; b) $3x^2 - 17x + 10$<br>c) $x^3 + 2x^2 + 2x + 1$`,
      clave:"Todos por todos: dos términos por dos términos dan cuatro productos; dos por tres, seis. Cuéntalos." },
    { nivel:"Práctica", min:7, enun:R`Opera y reduce:<br><b>a)</b> $(x + 1)(2x + 3) - 2(x^2 + 1)$ $\qquad$ <b>b)</b> $(2x - 5)(x + 2) + 3x(x + 2)$`,
      pasos:[R`<b>a)</b> $2x^2 + 3x + 2x + 3 - 2x^2 - 2 = 5x + 1$`, R`<b>b)</b> $2x^2 + 4x - 5x - 10 + 3x^2 + 6x = 5x^2 + 5x - 10$`],
      res:R`a) $5x + 1$ &nbsp; b) $5x^2 + 5x - 10$`,
      clave:"Primero los productos y después las sumas y restas, igual que con números." },
    { nivel:"Problema", min:6, enun:R`Una piscina rectangular mide $x + 6$ metros de largo y $x$ metros de ancho. Alrededor hay un pasillo de 1 metro. Escribe el área total, con el pasillo.`,
      pasos:[R`El pasillo añade 1 m a cada lado: largo $x + 8$, ancho $x + 2$`, R`Área: $(x + 8)(x + 2) = x^2 + 2x + 8x + 16 = x^2 + 10x + 16$`],
      res:R`El área total es $x^2 + 10x + 16$ metros cuadrados.`,
      clave:"Haz siempre el dibujo: el pasillo está a los dos lados, así que cada medida crece 2 metros, no 1." },
    { nivel:"Práctica", min:6, enun:R`Dados $P(x) = x^2 - 3x + 2$ y $Q(x) = 2x - 1$, calcula:<br><b>a)</b> $P(x) - 2 \cdot Q(x)$ $\qquad$ <b>b)</b> $x \cdot Q(x) + P(x)$`,
      pasos:[R`<b>a)</b> $2 \cdot Q(x) = 4x - 2$`, R`$x^2 - 3x + 2 - (4x - 2) = x^2 - 3x + 2 - 4x + 2 = x^2 - 7x + 4$`, R`<b>b)</b> $x \cdot Q(x) = 2x^2 - x$`, R`$2x^2 - x + x^2 - 3x + 2 = 3x^2 - 4x + 2$`],
      res:R`a) $x^2 - 7x + 4$ &nbsp; b) $3x^2 - 4x + 2$`,
      clave:R`Primero el producto y después la resta, con paréntesis: $-(4x - 2) = -4x + 2$.` },
    { nivel:"Problema", min:7, enun:R`Un polígono de $n$ lados tiene $D(n) = \dfrac{n^2 - 3n}{2}$ diagonales.<br><b>a)</b> Comprueba la fórmula con un cuadrado.<br><b>b)</b> ¿Cuántas diagonales tiene un hexágono? ¿Y un polígono de 10 lados?<br><b>c)</b> Calcula $D(3)$ y explica el resultado.`,
      pasos:[R`<b>a)</b> $D(4) = \dfrac{4^2 - 3 \cdot 4}{2} = \dfrac{16 - 12}{2} = 2$. Un cuadrado tiene 2 diagonales ✓`, R`<b>b)</b> $D(6) = \dfrac{6^2 - 3 \cdot 6}{2} = \dfrac{36 - 18}{2} = 9$`, R`$D(10) = \dfrac{10^2 - 3 \cdot 10}{2} = \dfrac{100 - 30}{2} = 35$`, R`<b>c)</b> $D(3) = \dfrac{3^2 - 3 \cdot 3}{2} = \dfrac{9 - 9}{2} = 0$`],
      res:R`a) Salen 2, las que tiene un cuadrado.<br>b) El hexágono tiene <b>9 diagonales</b> y el polígono de 10 lados, <b>35</b>.<br>c) Sale 0: un triángulo no tiene diagonales.`,
      clave:R`$D(6)$ es el valor numérico del polinomio para $n = 6$. Primero, las potencias.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Dado $A(x) = 5x - 2x^3 + 4 + 3x^3 - x$:<br><b>a)</b> Redúcelo, ordénalo y di su grado. <b>b)</b> Calcula $A(2)$.`,
      pasos:[R`<b>a)</b> Junto los semejantes: $-2x^3 + 3x^3 = x^3$ y $5x - x = 4x$`, R`$A(x) = x^3 + 4x + 4$, de grado 3`, R`<b>b)</b> $A(2) = 2^3 + 4 \cdot 2 + 4 = 8 + 8 + 4 = 20$`], res:R`a) $A(x) = x^3 + 4x + 4$, de grado 3.<br>b) $A(2) = 20$` },
    { nivel:"Básico", enun:R`Multiplica: <b>a)</b> $3(2x - 5)$ $\quad$ <b>b)</b> $x(x^2 - 4)$ $\quad$ <b>c)</b> $-2x(3x + 1)$`,
      pasos:[R`<b>a)</b> $6x - 15$`, R`<b>b)</b> $x^3 - 4x$`, R`<b>c)</b> $-6x^2 - 2x$`], res:R`a) $6x-15$ &nbsp; b) $x^3-4x$ &nbsp; c) $-6x^2-2x$` },
    { nivel:"Consolidación", enun:R`Reduce: <b>a)</b> $4(2x^2 - 5x + 3) - 3(x^2 + x + 1)$ $\quad$ <b>b)</b> $6(3x^2 - 4x + 4) - 5(3x^2 - 2x + 3)$`,
      pasos:[R`<b>a)</b> $8x^2 - 20x + 12 - 3x^2 - 3x - 3 = 5x^2 - 23x + 9$`, R`<b>b)</b> $18x^2 - 24x + 24 - 15x^2 + 10x - 15 = 3x^2 - 14x + 9$`], res:R`a) $5x^2 - 23x + 9$ &nbsp; b) $3x^2 - 14x + 9$` },
    { nivel:"Consolidación", enun:R`Multiplica: <b>a)</b> $(2x + 3)(3x - 4)$ $\quad$ <b>b)</b> $(x^2 + 1)(x - 2)$ $\quad$ <b>c)</b> $(2x - 3)(3x^3 - 2x + 2)$`,
      pasos:[R`<b>a)</b> $6x^2 - 8x + 9x - 12 = 6x^2 + x - 12$`, R`<b>b)</b> $x^3 - 2x^2 + x - 2$`, R`<b>c)</b> $6x^4 - 4x^2 + 4x - 9x^3 + 6x - 6 = 6x^4 - 9x^3 - 4x^2 + 10x - 6$`], res:R`a) $6x^2 + x - 12$ &nbsp; b) $x^3 - 2x^2 + x - 2$<br>c) $6x^4 - 9x^3 - 4x^2 + 10x - 6$` },
    { nivel:"Problema", enun:R`Una caja mide $x$ cm de ancho, $x + 2$ cm de largo y 3 cm de alto. Escribe su volumen y calcúlalo para $x = 4$.`,
      pasos:[R`$V = 3 \cdot x \cdot (x + 2) = 3x(x + 2) = 3x^2 + 6x$`, R`Para $x = 4$: $3 \cdot 16 + 6 \cdot 4 = 48 + 24 = 72$`], res:R`El volumen es $3x^2 + 6x$. Para $x = 4$ mide <b>72 cm³</b>.` },
    { nivel:"Para pensar", enun:R`Reduce $(x^2 - 3)(x + 1) - (x^2 + 5)(x - 2)$.`,
      pasos:[R`Primer producto: $x^3 + x^2 - 3x - 3$`, R`Segundo producto: $x^3 - 2x^2 + 5x - 10$`, R`Resto, con paréntesis: $x^3 + x^2 - 3x - 3 - (x^3 - 2x^2 + 5x - 10)$`, R`$x^3 + x^2 - 3x - 3 - x^3 + 2x^2 - 5x + 10 = 3x^2 - 8x + 7$`], res:R`$3x^2 - 8x + 7$` }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">Varios monomios juntos, sumando o restando, forman un polinomio.</p>`}] },
    { titulo:"¿Qué es un polinomio?", cuerpo:[
      {def:["Un <b>polinomio</b> es una suma o resta de monomios. Cada monomio es un <b>término</b>."], etq:"Polinomio"},
      {ej:{enun:R`$P(x) = 4x^3 - 2x^2 + 7$`, sinMarca:true,
        pasos:[R`Términos: $4x^3$, $\;-2x^2\;$ y $\;7$`, R`Grado, el mayor exponente: $3$`, R`Término independiente, el que no tiene letra: $7$`],
        clave:"Ordénalo siempre de mayor a menor grado: así el grado es el primero que se ve."}}
    ]},
    { titulo:"Valor numérico de un polinomio", cuerpo:[
      {ej:{enun:R`Calcula $P(-2)$ si $P(x) = x^3 - 3x + 4$.`, pasos:[R`Cambio la $x$ por $(-2)$: $(-2)^3 - 3 \cdot (-2) + 4$`, R`Potencia y producto: $-8 + 6 + 4$`, R`Sumo: $2$`], res:R`$P(-2) = 2$`,
        clave:R`Exponente impar, el signo menos se queda: $(-2)^3 = -8$. Exponente par, desaparece: $(-2)^2 = 4$.`}}
    ]},
    { titulo:"Sumar y restar", cuerpo:[
      {cols:[
        [{ej:{etq:"Suma", enun:R`$(2x^2 - 3x + 1) + (x^2 + 5x - 4)$`, pasos:[R`Quito los paréntesis: $2x^2 - 3x + 1 + x^2 + 5x - 4$`, R`Junto los semejantes: $3x^2 + 2x - 3$`]}}],
        [{ej:{etq:"Resta", enun:R`$(2x^2 - 3x + 1) - (x^2 + 5x - 4)$`, pasos:[R`Cambio los signos del segundo: $2x^2 - 3x + 1 - x^2 - 5x + 4$`, R`Junto los semejantes: $x^2 - 8x + 5$`]}}]
      ]}
    ], clave:"Un menos delante del paréntesis cambia el signo de todo lo que hay dentro." },
    { titulo:"Un número o un monomio por un polinomio", cuerpo:[
      {prop:[R`Multiplico el de fuera por <b>cada uno</b> de los de dentro.`, {formula:R`a \cdot (b + c) = a \cdot b + a \cdot c`}], etq:"Propiedad distributiva"},
      {ej:{enun:R`Multiplica $\;3x(2x^2 - 5x + 4)$`, pasos:[R`$3x \cdot 2x^2 = 6x^3$`, R`$3x \cdot (-5x) = -15x^2$`, R`$3x \cdot 4 = 12x$`], res:R`$6x^3 - 15x^2 + 12x$`, clave:"Hay tantos productos como términos dentro del paréntesis."}}
    ]},
    { titulo:"Polinomio por polinomio", cuerpo:[
      {cols:[
        [{html:A.area([["x",130],["+3",80]],[["x",100],["+2",62]],[["x^2","3x"],["2x","6"]])}],
        [{ej:{enun:R`Multiplica $\;(x + 2)(x + 3)$`, pasos:[R`La $x$ por todo: $x^2 + 3x$`, R`El 2 por todo: $2x + 6$`, R`Junto los semejantes: $x^2 + 5x + 6$`], res:R`$x^2 + 5x + 6$`,
          clave:"Es el área del rectángulo: cuatro trozos, cuatro productos. Si te faltan trozos, te faltan productos."}}]
      ]}
    ]},
    { titulo:"Operaciones combinadas", cuerpo:[
      {ej:{enun:R`Reduce $\;(x - 3)(x + 4) - 2(x - 5)$`, pasos:[R`Primer producto: $x^2 + 4x - 3x - 12 = x^2 + x - 12$`, R`Segundo producto, con su signo: $-2x + 10$`, R`Lo junto: $x^2 + x - 12 - 2x + 10 = x^2 - x - 2$`], res:R`$x^2 - x - 2$`,
        clave:R`Menos por menos, más: $-2 \cdot (-5) = +10$. Es el signo que más se falla.`}},
      {comp:{q:R`$-3(x - 2)$ es igual a…`, opciones:["$-3x - 6$","$-3x + 6$","$-3x - 2$"], ok:1, explic:R`$-3 \cdot (-2) = +6$`, pista:"El −3 multiplica también al −2."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:[R`<b>Multiplicar solo el primero.</b> $2(x + 5) = 2x + 10$, no $2x + 5$.`], etq:"Error 1"},
      {aviso:[R`<b>Cambiar solo un signo al restar.</b> $-(x^2 - 3x + 1) = -x^2 + 3x - 1$.`], etq:"Error 2"},
      {aviso:[R`<b>Multiplicar primero por primero y segundo por segundo.</b> $(x + 2)(x + 3)$ no es $x^2 + 6$: faltan dos productos.`], etq:"Error 3"}
    ]}
  ]
});
})();
