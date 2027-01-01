/* 2.º ESO · Ecuaciones · Apartado 1: Ecuaciones de primer grado */
(function(){
const R = String.raw, A = window.ALG || {balanza:()=>""};
TEMA.registrar({
  num: 1, titulo: "Ecuaciones de primer grado",
  videos: [{t:"Vídeo. Ecuaciones con paréntesis (Profesor10demates)", url:"https://www.youtube.com/watch?v=9dLQXOwFd30"}],
  clase: [
    { nivel:"Aplicación", min:4, enun:R`Comprueba si el valor que se da es la solución:<br><b>a)</b> $3x - 7 = 20$, con $x = 9$ $\qquad$ <b>b)</b> $-5x - 4 = 11$, con $x = 2$`,
      pasos:[R`<b>a)</b> $3 \cdot 9 - 7 = 27 - 7 = 20$. Se cumple: sí`, R`<b>b)</b> $-5 \cdot 2 - 4 = -10 - 4 = -14$, y tenía que salir $11$: no`],
      res:R`a) $x = 9$ es la solución.<br>b) $x = 2$ no es la solución.`,
      clave:String.raw`En b) sustituyo con paréntesis: $-5 \cdot (2) - 4 = -14$, y no es 11.` },
    { nivel:"Práctica", min:5, enun:R`Resuelve:<br><b>a)</b> $3x - 5 = 7$ $\qquad$ <b>b)</b> $5x - 4 = 3x + 10$ $\qquad$ <b>c)</b> $7 - 4x = x + 8 - 6x$`,
      pasos:[R`<b>a)</b> $3x = 7 + 5 \;\Rightarrow\; 3x = 12 \;\Rightarrow\; x = 4$`, R`<b>b)</b> $5x - 3x = 10 + 4 \;\Rightarrow\; 2x = 14 \;\Rightarrow\; x = 7$`, R`<b>c)</b> $-4x - x + 6x = 8 - 7 \;\Rightarrow\; x = 1$`],
      res:R`a) $x = 4$ &nbsp; b) $x = 7$ &nbsp; c) $x = 1$`,
      clave:String.raw`En c) hay $x$ en los dos miembros: $-4x - x + 6x = 1$, así que $x = 1$.` },
    { nivel:"Práctica", min:6, enun:R`Resuelve:<br><b>a)</b> $2(x + 5) + 3(x - 2) = 24$ $\qquad$ <b>b)</b> $2(3x - 2) - (x - 4) = 10$`,
      pasos:[R`<b>a)</b> Quito paréntesis: $2x + 10 + 3x - 6 = 24$`, R`$5x = 24 - 10 + 6 \;\Rightarrow\; 5x = 20 \;\Rightarrow\; x = 4$`, R`<b>b)</b> Quito paréntesis: $6x - 4 - x + 4 = 10$`, R`$5x = 10 \;\Rightarrow\; x = 2$`],
      res:R`a) $x = 4$ &nbsp; b) $x = 2$`,
      clave:R`Un menos delante del paréntesis cambia los dos signos: $-(x - 4) = -x + 4$.` },
    { nivel:"Práctica", min:6, enun:R`Resuelve:<br><b>a)</b> $7x - 3(2x - 5) = 2(x + 4) + 9$ $\qquad$ <b>b)</b> $5x - 2(x + 3) = -3x + 12$`,
      pasos:[R`<b>a)</b> $7x - 6x + 15 = 2x + 8 + 9$`, R`$x - 2x = 17 - 15 \;\Rightarrow\; -x = 2 \;\Rightarrow\; x = -2$`, R`<b>b)</b> $5x - 2x - 6 = -3x + 12$`, R`$3x + 3x = 12 + 6 \;\Rightarrow\; 6x = 18 \;\Rightarrow\; x = 3$`],
      res:R`a) $x = -2$ &nbsp; b) $x = 3$`,
      clave:R`Si queda $-x = 2$, todavía no has terminado: cambia el signo a los dos lados, $x = -2$.` },
    { nivel:"Problema", min:6, enun:R`Resuelve y di qué pasa:<br><b>a)</b> $2(x + 3) = 2x + 5$ $\qquad$ <b>b)</b> $3(x - 1) + 3 = 3x$`,
      pasos:[R`<b>a)</b> $2x + 6 = 2x + 5 \;\Rightarrow\; 2x - 2x = 5 - 6 \;\Rightarrow\; 0 = -1$`, "Es imposible: no tiene solución", R`<b>b)</b> $3x - 3 + 3 = 3x \;\Rightarrow\; 3x - 3x = 0 \;\Rightarrow\; 0 = 0$`, "Se cumple siempre: cualquier número es solución"],
      res:"a) No tiene solución.<br>b) Tiene infinitas soluciones.",
      clave:R`Si las $x$ se van, mira lo que queda: $0 = -1$ es falso, no hay solución; $0 = 0$ es verdad, valen todos los números.` },
    { nivel:"Reto", min:6, enun:R`Alguien ha resuelto $4 - 2(x - 3) = 0$ así: $\;4 - 2x - 6 = 0 \Rightarrow -2x = 2 \Rightarrow x = -1$. Encuentra el error y resuélvela bien.`,
      pasos:[R`El error está en el paréntesis: $-2 \cdot (-3) = +6$, no $-6$`, R`$4 - 2x + 6 = 0$`, R`$-2x = -10 \;\Rightarrow\; x = \dfrac{-10}{-2} = 5$`],
      res:R`La solución es $x = 5$.`,
      clave:R`El número de fuera multiplica con su signo. Compruébalo: $4 - 2(5 - 3) = 4 - 4 = 0$.` },
    { nivel:"Práctica", min:6, enun:R`Resuelve:<br><b>a)</b> $4(x - 1) - (2x - 3) = 9$ $\qquad$ <b>b)</b> $3 - 2(4 - x) = 5x + 1$`,
      pasos:[R`<b>a)</b> $4x - 4 - 2x + 3 = 9$`, R`$2x - 1 = 9 \;\Rightarrow\; 2x = 10 \;\Rightarrow\; x = 5$`, R`<b>b)</b> $3 - 8 + 2x = 5x + 1$`, R`$2x - 5x = 1 + 5 \;\Rightarrow\; -3x = 6 \;\Rightarrow\; x = -2$`],
      res:R`a) $x = 5$ &nbsp; b) $x = -2$`,
      clave:R`En b) no se resta $3 - 2$: el 2 multiplica al paréntesis, y va primero.` },
    { nivel:"Problema", min:5, enun:R`Una balanza está en equilibrio. En un platillo hay 3 botes iguales y una pesa de 200 g. En el otro, un bote como los anteriores y una pesa de 800 g. ¿Cuánto pesa cada bote?`,
      pasos:[R`Peso de un bote, en gramos: $x$`, R`Los dos platillos pesan lo mismo: $3x + 200 = x + 800$`, R`Quito un bote de cada lado: $2x + 200 = 800$`, R`Quito 200 g de cada lado: $2x = 600 \;\Rightarrow\; x = 300$`],
      res:"Cada bote pesa <b>300 g</b>.",
      clave:R`Compruébalo: $3 \cdot 300 + 200 = 1100$ y $300 + 800 = 1100$.` }
  ],
  casa: [
    { nivel:"Básico", enun:R`Resuelve: <b>a)</b> $4x - 2 = 6$ $\quad$ <b>b)</b> $7 - 3x = 19$ $\quad$ <b>c)</b> $16 + 2x = 34$`,
      pasos:[R`<b>a)</b> $4x = 8 \;\Rightarrow\; x = 2$`, R`<b>b)</b> $-3x = 12 \;\Rightarrow\; x = \dfrac{12}{-3} = -4$`, R`<b>c)</b> $2x = 18 \;\Rightarrow\; x = 9$`], res:R`a) $x = 2$ &nbsp; b) $x = -4$ &nbsp; c) $x = 9$` },
    { nivel:"Básico", enun:R`Resuelve: <b>a)</b> $4x + 5 = 12 + 3x$ $\quad$ <b>b)</b> $2x - 5 = 15 - 2x$ $\quad$ <b>c)</b> $22 - 6x = 4x + 10$`,
      pasos:[R`<b>a)</b> $4x - 3x = 12 - 5 \;\Rightarrow\; x = 7$`, R`<b>b)</b> $4x = 20 \;\Rightarrow\; x = 5$`, R`<b>c)</b> $-10x = -12 \;\Rightarrow\; x = \dfrac{12}{10} = \dfrac{6}{5}$`], res:R`a) $x = 7$ &nbsp; b) $x = 5$ &nbsp; c) $x = \dfrac{6}{5}$` },
    { nivel:"Consolidación", enun:R`Resuelve: <b>a)</b> $3(6x + 2) = 60$ $\quad$ <b>b)</b> $8 - (6x + 7) = -19$ $\quad$ <b>c)</b> $6 + 5(x + 1) = 26$`,
      pasos:[R`<b>a)</b> $18x + 6 = 60 \;\Rightarrow\; 18x = 54 \;\Rightarrow\; x = 3$`, R`<b>b)</b> $8 - 6x - 7 = -19 \;\Rightarrow\; -6x = -20 \;\Rightarrow\; x = \dfrac{20}{6} = \dfrac{10}{3}$`, R`<b>c)</b> $6 + 5x + 5 = 26 \;\Rightarrow\; 5x = 15 \;\Rightarrow\; x = 3$`], res:R`a) $x = 3$ &nbsp; b) $x = \dfrac{10}{3}$ &nbsp; c) $x = 3$` },
    { nivel:"Consolidación", enun:R`Resuelve: <b>a)</b> $3x - 1 - 2x = 5(x + 1) - 3x$ $\quad$ <b>b)</b> $6x - 4(3x - 5) = 2(5x - 1) - 10$`,
      pasos:[R`<b>a)</b> $x - 1 = 5x + 5 - 3x \;\Rightarrow\; x - 2x = 5 + 1 \;\Rightarrow\; -x = 6 \;\Rightarrow\; x = -6$`, R`<b>b)</b> $6x - 12x + 20 = 10x - 2 - 10 \;\Rightarrow\; -16x = -32 \;\Rightarrow\; x = 2$`], res:R`a) $x = -6$ &nbsp; b) $x = 2$` },
    { nivel:"Problema", enun:R`Resuelve: <b>a)</b> $3x - 2(x + 3) = -6(x + 5) + 3$ $\quad$ <b>b)</b> $4 - 3(5x - 2) = -7(2x - 5)$`,
      pasos:[R`<b>a)</b> $3x - 2x - 6 = -6x - 30 + 3 \;\Rightarrow\; 7x = -21 \;\Rightarrow\; x = -3$`, R`<b>b)</b> $4 - 15x + 6 = -14x + 35 \;\Rightarrow\; -x = 25 \;\Rightarrow\; x = -25$`], res:R`a) $x = -3$ &nbsp; b) $x = -25$` },
    { nivel:"Para pensar", enun:R`¿Cuánto tiene que valer $a$ para que $x = 2$ sea la solución de $ax + 3 = 11$?`,
      pasos:[R`Cambio la $x$ por 2: $2a + 3 = 11$`, R`$2a = 8 \;\Rightarrow\; a = 4$`], res:R`Tiene que valer $a = 4$.` }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">Una ecuación es una balanza: lo que hago en un lado, lo hago en el otro.</p>`}] },
    { titulo:"¿Qué es una ecuación?", cuerpo:[
      {def:["Es una <b>igualdad con una letra</b>, la incógnita. <b>Resolverla</b> es encontrar el número que la cumple: la <b>solución</b>."], etq:"Ecuación"},
      {ej:{enun:R`¿Cuál es la solución de $5x - 4 = 11$: $x = 2$ o $x = 3$?`, sinMarca:true, pasos:[R`Con $x = 2$: $5 \cdot 2 - 4 = 6$, y tiene que dar 11. No`, R`Con $x = 3$: $5 \cdot 3 - 4 = 11$. Sí`], res:R`La solución es $x = 3$.`,
        clave:"Lo que está a la izquierda del igual es el primer miembro y lo de la derecha, el segundo. La solución los hace iguales."}}
    ]},
    { titulo:"La balanza", cuerpo:[
      {cols:[
        [{html:A.balanza(["x","x","1","1","1"],["11"],"2x + 3 = 11")}],
        [{ej:{enun:R`Resuelve $\;2x + 3 = 11$`, pasos:[R`Quito 3 de cada plato: $2x + 3 - 3 = 11 - 3$`, R`$2x = 8$`, R`Reparto cada plato en 2: $x = \dfrac{8}{2} = 4$`], res:R`La solución es $x = 4$.`,
          clave:"Si hago lo mismo en los dos platos, la balanza sigue en equilibrio. De ahí salen todas las reglas."}}]
      ]}
    ]},
    { titulo:"Pasar de un miembro a otro", cuerpo:[
      {prop:[{lista:["Lo que está <b>sumando</b> pasa <b>restando</b>, y al revés.", "Lo que está <b>multiplicando</b> pasa <b>dividiendo</b>, con su signo."]}], etq:"Regla"},
      {ej:{enun:R`Resuelve $\;5x - 4 = 2x + 8$`, pasos:[R`Las $x$ a un lado y los números al otro: $5x - 2x = 8 + 4$`, R`Reduzco: $3x = 12$`, R`El 3 multiplica, pasa dividiendo: $x = \dfrac{12}{3} = 4$`], res:R`La solución es $x = 4$.`,
        clave:R`Compruébalo: $5 \cdot 4 - 4 = 16$ y $2 \cdot 4 + 8 = 16$.`}},
      {comp:{q:R`Resuelve $3x + 2 = 17$. ¿Cuánto vale $x$?`, sol:5, explic:R`$3x = 15$, $x = 5$.`, pista:"Primero pasa el 2 restando."}}
    ]},
    { titulo:"Con paréntesis", cuerpo:[
      {ej:{enun:R`Resuelve $\;3(x - 2) - 2(x - 5) = 4x - 5$`, pasos:[R`Quito los paréntesis: $3x - 6 - 2x + 10 = 4x - 5$`, R`Agrupo: $3x - 2x - 4x = -5 + 6 - 10$`, R`Reduzco: $-3x = -9$`, R`Despejo: $x = \dfrac{-9}{-3} = 3$`], res:R`La solución es $x = 3$.`,
        clave:R`Al despejar, el número pasa dividiendo con su signo: $-3$ pasa como $-3$.`}}
    ]},
    { titulo:"¿Y si se van las x?", cuerpo:[
      {cols:[
        [{ej:{etq:"No tiene solución", enun:R`$2x + 1 = 2x + 7$`, pasos:[R`$2x - 2x = 7 - 1$`, R`$0 = 6$, y eso es falso: la ecuación no tiene solución.`]}}],
        [{ej:{etq:"Tiene infinitas soluciones", enun:R`$2(x + 1) = 2x + 2$`, pasos:[R`$2x - 2x = 2 - 2$`, R`$0 = 0$, y eso es siempre verdad: la ecuación tiene infinitas soluciones.`]}}]
      ]}
    ], clave:R`$0 = 6$ no significa que $x = 0$ ni que $x = 6$: significa que ningún número la cumple.` },
    { titulo:"Errores típicos", cuerpo:[
      {aviso:[R`<b>Pasar restando lo que multiplica.</b> De $3x = 12$ sale $x = \dfrac{12}{3}$, no $x = 12 - 3$.`], etq:"Error 1"},
      {aviso:[R`<b>El menos delante del paréntesis.</b> $-2(x - 5) = -2x + 10$.`], etq:"Error 2"},
      {aviso:[R`<b>Dividir al revés.</b> De $4x = 2$ sale $x = \dfrac{2}{4} = \dfrac{1}{2}$, no $x = 2$.`], etq:"Error 3"}
    ]}
  ]
});
})();
