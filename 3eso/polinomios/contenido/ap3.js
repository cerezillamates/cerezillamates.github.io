/* 3.º ESO · Polinomios · Apartado 3: División de polinomios y Ruffini */
(function(){
const R = String.raw, A = window.ALG || {division:()=>"",ruffini:()=>""};
TEMA.registrar({
  num: 3, titulo: "División de polinomios y Ruffini",
  videos: [{t:"Vídeo. División de polinomios (Profesor10demates)", url:"https://www.youtube.com/watch?v=jfoz8cyl4S8"}, {t:"Vídeo. Dividir por Ruffini (Profesor10demates)", url:"https://www.youtube.com/watch?v=YcP3-Piymlc"}],
  clase: [
    { nivel:"Aplicación", min:7, enun:R`Divide: $\;(2x^3 - 3x^2 + 5x - 1) : (x^2 - 2x + 1)$`,
      pasos:[A.division([2,-3,5,-1],[1,-2,1]), R`Compruebo el grado: el resto es de grado 1, menor que 2 ✓`],
      res:R`Cociente: $C(x) = 2x + 1$ &nbsp; Resto: $R(x) = 5x - 2$`,
      clave:R`Divide solo los primeros términos: $2x^3 : x^2 = 2x$. Al multiplicar, escribe cada término debajo de su semejante y con el signo cambiado.` },
    { nivel:"Práctica", min:9, enun:R`Divide: $\;(3x^5 - 5x^4 + 8x^2 - 3x + 12) : (x^3 - 2x + 3)$`,
      pasos:[R`En el dividendo falta $x^3$ y en el divisor, $x^2$: dejo el hueco con un 0`, A.division([3,-5,0,8,-3,12],[1,0,-2,3])],
      res:R`Cociente: $C(x) = 3x^2 - 5x + 6$<br>Resto: $R(x) = -11x^2 + 24x - 6$`,
      clave:"Si falta un término en el dividendo, deja su hueco. Si no, acabarás sumando términos que no son semejantes." },
    { nivel:"Práctica", min:7, enun:R`Divide por Ruffini:<br><b>a)</b> $(x^5 - 6x^3 + 5x^2 - 7) : (x - 2)$ $\qquad$ <b>b)</b> $(x^4 - 3x^2 + 2x - 9) : (x + 2)$`,
      pasos:[R`<b>a)</b> ` + A.ruffini([1,0,-6,5,0,-7],2), R`$C(x) = x^4 + 2x^3 - 2x^2 + x + 2 \;$ y $\; R = -3$`, R`<b>b)</b> ` + A.ruffini([1,0,-3,2,-9],-2), R`$C(x) = x^3 - 2x^2 + x \;$ y $\; R = -9$`],
      res:R`a) $C(x) = x^4 + 2x^3 - 2x^2 + x + 2$, $R = -3$<br>b) $C(x) = x^3 - 2x^2 + x$, $R = -9$`,
      clave:R`A la izquierda va el número que anula al divisor: con $x + 2$ se pone $-2$. Y un 0 por cada término que falte.` },
    { nivel:"Práctica", min:6, enun:R`Sin hacer la división:<br><b>a)</b> Calcula el resto de $(x^3 - 5x^2 + 4) : (x - 2)$.<br><b>b)</b> ¿Son $x = 3$ y $x = -3$ raíces de $P(x) = x^3 - 13x + 12$?`,
      pasos:[R`<b>a)</b> El resto es $P(2) = 2^3 - 5 \cdot 2^2 + 4 = 8 - 20 + 4 = -8$`, R`<b>b)</b> $P(3) = 27 - 39 + 12 = 0$: sí es raíz`, R`$P(-3) = -27 + 39 + 12 = 24$: no es raíz`],
      res:R`a) El resto es $-8$.<br>b) $x = 3$ es raíz y $x = -3$ no lo es.`,
      clave:R`Teorema del resto: el resto de dividir entre $x - a$ es $P(a)$. Si da 0, $a$ es raíz y la división es exacta.` },
    { nivel:"Problema", min:7, enun:R`Halla $k$ para que el resto de $\;(x^3 + kx^2 - x - 8) : (x + 2)\;$ sea 10.`,
      pasos:[R`Por el teorema del resto: $P(-2) = 10$`, R`$(-2)^3 + k \cdot (-2)^2 - (-2) - 8 = 10$`, R`$-8 + 4k + 2 - 8 = 10$`, R`$4k = 24 \;\Rightarrow\; k = 6$`],
      res:R`$k = 6$.`,
      clave:R`Con $x + 2$ se sustituye $-2$, siempre entre paréntesis. Es mucho más corto que hacer Ruffini con la $k$.` },
    { nivel:"Reto", min:8, enun:R`El área de un rectángulo es $2x^2 + x - 3$ y su altura, $x - 1$. Halla la base y el perímetro. ¿Cuánto miden los lados para $x = 5$?`,
      pasos:[R`La base es el área entre la altura: $(2x^2 + x - 3) : (x - 1)$`, A.ruffini([2,1,-3],1), R`Resto 0. Base: $2x + 3$`, R`Perímetro: $2(2x + 3) + 2(x - 1) = 6x + 4$`, R`Para $x = 5$: base 13 y altura 4`],
      res:R`La base es $2x + 3$ y el perímetro, $6x + 4$. Para $x = 5$, los lados miden <b>13</b> y <b>4</b>.`,
      clave:R`Compruébalo con números: $13 \cdot 4 = 52$ y $2 \cdot 25 + 5 - 3 = 52$.` },
    { nivel:"Práctica", min:6, enun:R`Divide por Ruffini $\;(2x^3 - x + 4) : (x + 1)\;$ y comprueba que el dividendo es el divisor por el cociente más el resto.`,
      pasos:[R`Falta el término en $x^2$: los coeficientes son $2, \; 0, \; -1, \; 4$. Divido con $-1$`, R`Salen $2, \; -2, \; 1$ y de resto $3$`, R`Cociente: $2x^2 - 2x + 1$. Resto: $3$`, R`Compruebo: $(x + 1)(2x^2 - 2x + 1) + 3 = 2x^3 - 2x^2 + x + 2x^2 - 2x + 1 + 3 = 2x^3 - x + 4$ ✓`],
      res:R`Cociente $2x^2 - 2x + 1$ y resto $3$.`,
      clave:"Si falta un término, pon un 0 en su sitio antes de empezar." },
    { nivel:"Problema", min:7, enun:R`El volumen de una caja es $\;x^3 + 6x^2 + 11x + 6\;$ y su altura, $x + 1$.<br><b>a)</b> Halla el polinomio que da el área de la base.<br><b>b)</b> Calcula el área de la base, la altura y el volumen para $x = 2$.`,
      pasos:[R`<b>a)</b> Volumen = área de la base por altura: divido entre $x + 1$`, R`Ruffini con $-1$: de $1, \; 6, \; 11, \; 6$ salen $1, \; 5, \; 6$ y resto $0$`, R`Área de la base: $x^2 + 5x + 6$`, R`<b>b)</b> Base: $4 + 10 + 6 = 20$. Altura: $2 + 1 = 3$`, R`Volumen: $20 \cdot 3 = 60$`],
      res:R`a) $x^2 + 5x + 6$<br>b) La base mide 20, la altura 3 y el volumen <b>60</b>.`,
      clave:R`Compruébalo en el polinomio del volumen: $8 + 24 + 22 + 6 = 60$.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Divide: $\;(x^3 - 4x^2 + 6x - 2) : (x^2 - x + 2)$`,
      pasos:[A.division([1,-4,6,-2],[1,-1,2])], res:R`$C(x) = x - 3$ y $R(x) = x + 4$` },
    { nivel:"Básico", enun:R`Divide por Ruffini: $\;(x^4 - 2x^3 - x - 5) : (x - 3)$`,
      pasos:[A.ruffini([1,-2,0,-1,-5],3), R`El cociente tiene un grado menos que el dividendo`], res:R`$C(x) = x^3 + x^2 + 3x + 8$ y $R = 19$` },
    { nivel:"Consolidación", enun:R`Divide: $\;(4x^5 - 12x^4 - 7x^2 - 12x - 3) : (x^2 - 3x - 1)$`,
      pasos:[A.division([4,-12,0,-7,-12,-3],[1,-3,-1])], res:R`$C(x) = 4x^3 + 4x + 5$ y $R(x) = 7x + 2$` },
    { nivel:"Consolidación", enun:R`Sin dividir, halla el resto de $P(x) = 4x^3 + 2x - 3$ entre $x - 2$ y entre $x + 2$.`,
      pasos:[R`Teorema del resto: $P(2) = 32 + 4 - 3 = 33$`, R`$P(-2) = -32 - 4 - 3 = -39$`], res:R`Los restos son 33 y $-39$.` },
    { nivel:"Problema", enun:R`Halla $k$ para que $\;x^4 - 2x^3 - x^2 + kx + 6\;$ sea divisible por $x + 3$.`,
      pasos:[R`Divisible quiere decir resto 0: $P(-3) = 0$`, R`$81 + 54 - 9 - 3k + 6 = 0$`, R`$132 = 3k \;\Rightarrow\; k = 44$`], res:R`$k = 44$.` },
    { nivel:"Para pensar", enun:R`En una división, el divisor es $x^2 + 1$, el cociente $2x - 3$ y el resto $x + 5$. ¿Cuál es el dividendo?`,
      pasos:[R`Dividendo $=$ divisor $\cdot$ cociente $+$ resto`, R`$(x^2 + 1)(2x - 3) + x + 5 = 2x^3 - 3x^2 + 2x - 3 + x + 5$`, R`$2x^3 - 3x^2 + 3x + 2$`], res:R`El dividendo es $2x^3 - 3x^2 + 3x + 2$.` }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">Se divide como con los números, pero ordenando por grados.</p>`}] },
    { titulo:"División de polinomios", cuerpo:[
      {ej:{enun:R`Divide $\;(2x^3 + x^2 - 3x + 5) : (x^2 - x + 1)$`, sinMarca:true, pasos:[A.division([2,1,-3,5],[1,-1,1]), R`$2x^3 : x^2 = 2x \;$ y después $\; 3x^2 : x^2 = 3$`, R`Paro cuando el resto tiene menos grado que el divisor`], res:R`$C(x) = 2x + 3$ y $R(x) = -2x + 2$`,
        clave:R`Divido los primeros términos, multiplico por todo el divisor cambiando el signo y sumo. Y vuelta a empezar.`}}
    ]},
    { titulo:"La prueba de la división", cuerpo:[
      {prop:[{formula:R`D(x) = d(x) \cdot C(x) + R(x)`}], etq:"Prueba"},
      {ej:{enun:R`Comprueba la división anterior.`, sinMarca:true, pasos:[R`$(x^2 - x + 1)(2x + 3) = 2x^3 + x^2 - x + 3$`, R`Sumo el resto: $2x^3 + x^2 - x + 3 + (-2x + 2)$`, R`$2x^3 + x^2 - 3x + 5$ ✓`],
        clave:"Si la prueba falla, mira primero los signos de las restas."}}
    ]},
    { titulo:R`Regla de Ruffini: dividir entre $x - a$`, cuerpo:[
      {ej:{enun:R`Divide $\;(2x^3 - 5x^2 + 3) : (x - 2)$`, sinMarca:true, pasos:[R`Coeficientes, con un 0 en la $x$: $2$, $-5$, $0$, $3$`, A.ruffini([2,-5,0,3],2), R`Bajo el primero; multiplico por 2, sumo, y repito`], res:R`$C(x) = 2x^2 - x - 2$ y $R = -1$`,
        clave:R`El último número es el resto. Los demás son el cociente, que empieza un grado por debajo.`}}
    ]},
    { titulo:"Teorema del resto", cuerpo:[
      {prop:[R`El resto de dividir $P(x)$ entre $x - a$ es $P(a)$.`], etq:"Teorema del resto"},
      {ej:{enun:R`Halla, sin dividir, el resto de $\;(2x^3 - 5x^2 + 3) : (x - 2)$`, sinMarca:true, pasos:[R`Teorema del resto: $P(2) = 2 \cdot 2^3 - 5 \cdot 2^2 + 3$`, R`$P(2) = 16 - 20 + 3 = -1$`], res:R`El resto es $-1$, igual que con Ruffini.`,
        clave:R`Si $P(a) = 0$, entonces $a$ es raíz, la división es exacta y $x - a$ es un factor.`}},
      {comp:{q:R`¿Cuál es el resto de $(x^2 - 3x + 1) : (x - 4)$?`, sol:5, explic:R`$16 - 12 + 1 = 5$`, pista:R`Calcula $P(4)$.`}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:[R`<b>El signo en Ruffini.</b> Si se divide entre $x + 3$, se pone $-3$.`], etq:"Error 1"},
      {aviso:[R`<b>No poner los ceros.</b> En $x^4 - 3x^2 + 1$ los coeficientes son $1, 0, -3, 0, 1$.`], etq:"Error 2"},
      {aviso:[R`<b>Usar Ruffini cuando no se puede.</b> Solo sirve si el divisor es de la forma $x - a$. Con $x^2 - 1$, división normal.`], etq:"Error 3"}
    ]}
  ]
});
})();
