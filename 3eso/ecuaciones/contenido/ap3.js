/* 3.º ESO · Ecuaciones · Apartado 3: Problemas con ecuaciones */
(function(){
const R = String.raw, A = window.ALG || {tabla:()=>"",rect:()=>"",moviles:()=>""};
TEMA.registrar({
  num: 3, titulo: "Problemas con ecuaciones",
  videos: [{t:"Vídeo. Problema: el área de un rectángulo (Profesor10demates)", url:"https://www.youtube.com/watch?v=3SYb0jiKFnw"}],
  clase: [
    { nivel:"Aplicación", min:6, enun:"Al multiplicar el número anterior y el siguiente a un número dado, sale 360. ¿De qué número se trata?",
      pasos:[R`Número: $x$. Anterior: $x - 1$. Siguiente: $x + 1$`, R`$(x - 1)(x + 1) = 360$`, R`$x^2 - 1 = 360 \;\Rightarrow\; x^2 = 361$`, R`$x = \pm\sqrt{361} = \pm 19$`],
      res:"Puede ser <b>19</b> o <b>−19</b>.",
      clave:"El enunciado no dice que sea positivo, así que valen las dos soluciones: 18 · 20 = 360 y (−20) · (−18) = 360." },
    { nivel:"Práctica", min:7, enun:"Se mezclan 30 kg de café de 2 €/kg con 50 kg de otro café más caro. La mezcla sale a 2,60 €/kg. ¿Cuánto cuesta el kilo del café caro?",
      pasos:[A.tabla([["","Kilos","Precio","Dinero"],["Café barato","30","2","60"],["Café caro","50",R`$x$`,R`$50x$`],["Mezcla","80","2,60","208"]]), R`El dinero de los dos es el de la mezcla: $60 + 50x = 208$`, R`$50x = 148 \;\Rightarrow\; x = 2{,}96$`],
      res:"El café caro cuesta <b>2,96 €/kg</b>.",
      clave:"Los precios no se suman. Lo que se suma es el dinero: kilos por precio." },
    { nivel:"Práctica", min:8, enun:"Si el lado de un cuadrado se alarga 4 cm, el área se hace 9 veces mayor. ¿Cuánto mide el lado?",
      pasos:[R`Lado: $x$. Área: $x^2$. Con 4 cm más, el área es $(x + 4)^2$`, R`$(x + 4)^2 = 9x^2$`, R`$x^2 + 8x + 16 = 9x^2 \;\Rightarrow\; 8x^2 - 8x - 16 = 0 \;\Rightarrow\; x^2 - x - 2 = 0$`, R`$x = \dfrac{1 \pm \sqrt{1 + 8}}{2} = \dfrac{1 \pm 3}{2}$: sale $2$ y $-1$`, "Una longitud no puede ser negativa: el lado es 2"],
      res:"El lado mide <b>2 cm</b>.",
      clave:R`Compruébalo: $6^2 = 36$ y $9 \cdot 2^2 = 36$. Y no olvides el doble producto en $(x + 4)^2$.` },
    { nivel:"Problema", min:7, enun:"Dos ciudades están a 120 km. A las 10:00 sale una moto de A hacia B a 70 km/h y, a la vez, un coche de B hacia A a 90 km/h. ¿A qué hora se cruzan? ¿A qué distancia de A?",
      pasos:[A.moviles("70 km/h","90 km/h","120 km"), R`Tiempo hasta cruzarse: $t$. La moto recorre $70t$ y el coche, $90t$`, R`Entre los dos, toda la distancia: $70t + 90t = 120$`, R`$160t = 120 \;\Rightarrow\; t = 0{,}75$ h, que son 45 min`, R`Distancia a A: $70 \cdot 0{,}75 = 52{,}5$`],
      res:"Se cruzan a las <b>10:45</b>, a <b>52,5 km</b> de A.",
      clave:"Si van uno hacia el otro, las distancias se suman. 0,75 horas no son 75 minutos: multiplica por 60." },
    { nivel:"Problema", min:8, enun:"Un ciclista sale a 18 km/h. Media hora después, desde el mismo sitio, sale una moto a 48 km/h por la misma carretera. ¿Cuánto tarda la moto en alcanzarlo? ¿A qué distancia de la salida?",
      pasos:[A.moviles("ciclista, 18 km/h","moto, 48 km/h","los dos recorren lo mismo", true), R`Tiempo de la moto: $t$. El ciclista lleva media hora más: $t + 0{,}5$`, R`Misma distancia: $18(t + 0{,}5) = 48t$`, R`$18t + 9 = 48t \;\Rightarrow\; 30t = 9 \;\Rightarrow\; t = 0{,}3$ h, que son 18 min`, R`Distancia: $48 \cdot 0{,}3 = 14{,}4$`],
      res:"La moto lo alcanza en <b>18 minutos</b>, a <b>14,4 km</b> de la salida.",
      clave:"Cuando uno alcanza al otro, los dos han recorrido lo mismo. La ecuación es distancia igual a distancia." },
    { nivel:"Reto", min:9, enun:"Una piscina de 10 m por 8 m está rodeada por un camino de la misma anchura en los cuatro lados. La piscina y el camino ocupan juntos 168 m². ¿Qué anchura tiene el camino?",
      pasos:[R`Anchura del camino: $x$. Crece por los dos lados: $10 + 2x$ y $8 + 2x$`, R`$(10 + 2x)(8 + 2x) = 168$`, R`$80 + 36x + 4x^2 = 168 \;\Rightarrow\; 4x^2 + 36x - 88 = 0 \;\Rightarrow\; x^2 + 9x - 22 = 0$`, R`$x = \dfrac{-9 \pm \sqrt{81 + 88}}{2} = \dfrac{-9 \pm 13}{2}$: sale $2$ y $-11$`],
      res:"El camino tiene <b>2 m</b> de anchura.",
      clave:R`El camino está a los dos lados, por eso se suma $2x$. Compruébalo: $14 \cdot 12 = 168$.` },
    { nivel:"Práctica", min:6, enun:R`La base de un triángulo mide 4 cm más que su altura y el área es de 30 cm². ¿Cuánto miden la base y la altura?`,
      pasos:[R`Altura: $x$. Base: $x + 4$`, R`Área: $\dfrac{x(x + 4)}{2} = 30 \;\Rightarrow\; x^2 + 4x - 60 = 0$`, R`$x = \dfrac{-4 \pm \sqrt{16 + 240}}{2} = \dfrac{-4 \pm 16}{2}$`, R`$x = 6$ o $x = -10$. Una longitud no puede ser negativa: $x = 6$`],
      res:"La altura mide <b>6 cm</b> y la base, <b>10 cm</b>.",
      clave:R`No olvides el 2 del área del triángulo. Compruébalo: $\dfrac{10 \cdot 6}{2} = 30$.` },
    { nivel:"Problema", min:6, enun:R`Un padre tiene 41 años y su hija, 9. ¿Dentro de cuántos años tendrá el padre el triple de la edad de la hija?`,
      pasos:[R`Años que tienen que pasar: $x$`, R`Entonces el padre tendrá $41 + x$ y la hija, $9 + x$`, R`$41 + x = 3(9 + x) \;\Rightarrow\; 41 + x = 27 + 3x$`, R`$14 = 2x \;\Rightarrow\; x = 7$`],
      res:"Dentro de <b>7 años</b>.",
      clave:R`Los años pasan para los dos. Compruébalo: 48 años y 16 años, y $3 \cdot 16 = 48$.` }
  ],
  casa: [
    { nivel:"Básico", enun:"Gasto la mitad de mi dinero en un libro y la tercera parte de lo que me queda, en un cuaderno. Me sobran 12 €. ¿Cuánto dinero tenía?",
      pasos:[R`Dinero que tenía: $x$. Libro: $\dfrac{x}{2}$. Me queda la otra mitad`, R`Cuaderno: la tercera parte de $\dfrac{x}{2}$, que es $\dfrac{x}{6}$`, R`$\dfrac{x}{2} + \dfrac{x}{6} + 12 = x$`, R`Por 6: $\;3x + x + 72 = 6x \;\Rightarrow\; 2x = 72 \;\Rightarrow\; x = 36$`], res:"Tenía <b>36 €</b>." },
    { nivel:"Básico", enun:"El cuadrado de un número menos su triple es 40. ¿Qué número puede ser?",
      pasos:[R`$x^2 - 3x = 40 \;\Rightarrow\; x^2 - 3x - 40 = 0$`, R`$x = \dfrac{3 \pm \sqrt{9 + 160}}{2} = \dfrac{3 \pm 13}{2}$`], res:"Puede ser <b>8</b> o <b>−5</b>." },
    { nivel:"Consolidación", enun:"Un grupo de amigos gana un premio y les tocan 75 € a cada uno. Si fueran 4 amigos más, les tocarían 45 €. ¿Cuántos amigos son? ¿De cuánto es el premio?",
      pasos:[R`Amigos: $x$`, R`El premio es el mismo: $75x = 45(x + 4)$`, R`$75x = 45x + 180 \;\Rightarrow\; 30x = 180 \;\Rightarrow\; x = 6$`, R`Premio: $75 \cdot 6 = 450$`], res:"Son <b>6 amigos</b> y el premio es de <b>450 €</b>." },
    { nivel:"Consolidación", enun:"Se quieren preparar 200 litros de aceite a 4,10 €/L mezclando uno de 5 €/L con otro de 3,50 €/L. ¿Cuántos litros de cada uno hacen falta?",
      pasos:[R`Del de 5 €: $x$. Del de 3,50 €: $200 - x$`, R`$5x + 3{,}50(200 - x) = 200 \cdot 4{,}10$`, R`$1{,}50x + 700 = 820 \;\Rightarrow\; x = 80$`], res:"Hacen falta <b>80 L</b> del de 5 € y <b>120 L</b> del de 3,50 €." },
    { nivel:"Problema", enun:"Dos ciudades, A y B, están a 380 km. A las 9:00 sale un camión de A hacia B a 80 km/h. Una hora después sale un coche de B hacia A a 120 km/h. ¿A qué hora se cruzan? ¿A qué distancia de A?",
      pasos:[A.moviles("camión, 80 km/h","coche, 120 km/h","380 km"), R`Tiempo del coche: $t$. El camión lleva $t + 1$`, R`$80(t + 1) + 120t = 380 \;\Rightarrow\; 200t = 300 \;\Rightarrow\; t = 1{,}5$ h`, R`El coche sale a las 10:00: se cruzan a las 11:30`, R`Distancia a A: $80 \cdot 2{,}5 = 200$`], res:"Se cruzan a las <b>11:30</b>, a <b>200 km</b> de A." },
    { nivel:"Problema", enun:"Los catetos de un triángulo rectángulo miden dos números enteros consecutivos y la hipotenusa mide 29 cm. ¿Cuánto miden los catetos?",
      pasos:[R`$x^2 + (x + 1)^2 = 29^2$`, R`$2x^2 + 2x - 840 = 0 \;\Rightarrow\; x^2 + x - 420 = 0$`, R`$x = \dfrac{-1 \pm \sqrt{1 + 1680}}{2} = \dfrac{-1 \pm 41}{2}$: sale $20$ y $-21$`], res:"Los catetos miden <b>20 cm</b> y <b>21 cm</b>." },
    { nivel:"Para pensar", enun:"La suma de los cuadrados de tres números naturales consecutivos es 149. ¿Cuáles son?",
      pasos:[R`Llamo $x$ al del medio: $(x - 1)^2 + x^2 + (x + 1)^2 = 149$`, R`$3x^2 + 2 = 149 \;\Rightarrow\; x^2 = 49 \;\Rightarrow\; x = \pm 7$`, "Son naturales: me quedo con 7"], res:"Los números son <b>6</b>, <b>7</b> y <b>8</b>." },
    { nivel:"Problema", enun:"Con 20 m de valla quieres cerrar un huerto rectangular.<br><b>a)</b> ¿Cuánto tienen que medir los lados para que el área sea de 24 m²?<br><b>b)</b> ¿Puede ser el área de 30 m²?",
      pasos:[R`Los dos lados suman la mitad del perímetro, 10 m: $x$ y $10 - x$`, R`<b>a)</b> $x(10 - x) = 24 \;\Rightarrow\; x^2 - 10x + 24 = 0$`, R`$x = \dfrac{10 \pm \sqrt{100 - 96}}{2} = \dfrac{10 \pm 2}{2}$: sale $6$ y $4$`, R`<b>b)</b> $x(10 - x) = 30 \;\Rightarrow\; x^2 - 10x + 30 = 0$`, R`$\Delta = 100 - 120 = -20 < 0$: no tiene solución`], res:"a) Los lados tienen que medir <b>6 m</b> y <b>4 m</b>.<br>b) No: con 20 m de valla no se puede cerrar un rectángulo de 30 m²." }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">Primero, un dibujo o una tabla. Después, la ecuación.</p>`}] },
    { titulo:"De números y de dinero", cuerpo:[
      {ej:{enun:"Con 20 € compro 3 cuadernos y me sobran 2,60 €. Otro día, un cuaderno me cuesta 0,40 € menos. ¿Cuántos puedo comprar con 27 €?",
        pasos:[R`Precio del primer día: $x$. $\;3x + 2{,}60 = 20$`, R`$3x = 17{,}40 \;\Rightarrow\; x = 5{,}80$`, R`El otro día cuesta $5{,}80 - 0{,}40 = 5{,}40$`, R`$27 : 5{,}40 = 5$`], res:"Puedo comprar <b>5 cuadernos</b>.",
        clave:"La x no siempre es lo que preguntan. Vuelve al enunciado antes de contestar."}}
    ]},
    { titulo:"Los pasos", cuerpo:[
      {html:`<ol class="lista"><li>Escribo <b>qué es la x</b> y los demás datos con la x.</li><li>Hago un <b>dibujo o una tabla</b>.</li><li><b>Planteo</b> la ecuación y la resuelvo.</li><li>Descarto las soluciones que <b>no tienen sentido</b>.</li><li>Contesto con una <b>frase</b> y sus unidades.</li></ol>`}
    ], clave:"Con una de segundo grado salen dos soluciones: mira si las dos valen para el problema." },
    { titulo:"De geometría", cuerpo:[
      {cols:[
        [{html:A.rect("x + 2","x",{diag:"10"})}],
        [{ej:{enun:"La base de un rectángulo mide 2 cm más que la altura y la diagonal, 10 cm. ¿Cuánto miden los lados?", pasos:[R`Teorema de Pitágoras: $x^2 + (x + 2)^2 = 10^2$`, R`$2x^2 + 4x - 96 = 0 \;\Rightarrow\; x^2 + 2x - 48 = 0$`, R`$x = \dfrac{-2 \pm 14}{2}$: sale $6$ y $-8$`], res:"La altura mide <b>6 cm</b> y la base, <b>8 cm</b>.",
          clave:"Diagonal en un rectángulo: teorema de Pitágoras."}}]
      ]}
    ]},
    { titulo:"De mezclas", cuerpo:[
      {ej:{enun:"Se mezclan 20 L de zumo de 1,50 €/L con zumo de 2,40 €/L y la mezcla sale a 1,80 €/L. ¿Cuántos litros del caro se han puesto?",
        pasos:[A.tabla([["","Litros","Precio","Dinero"],["Barato","20","1,50","30"],["Caro",R`$x$`,"2,40",R`$2{,}40x$`],["Mezcla",R`$20 + x$`,"1,80",R`$1{,}80(20 + x)$`]]), R`$30 + 2{,}40x = 1{,}80(20 + x)$`, R`$0{,}60x = 6 \;\Rightarrow\; x = 10$`], res:"Se han puesto <b>10 litros</b> del caro.",
        clave:"La ecuación sale siempre de la última columna: dinero más dinero, igual al dinero de la mezcla."}}
    ]},
    { titulo:"Móviles que se encuentran", cuerpo:[
      {ej:{enun:"Dos trenes salen a la vez, uno hacia el otro, de dos estaciones a 420 km. Uno va a 80 km/h y el otro, a 60 km/h. ¿Cuánto tardan en cruzarse?",
        pasos:[A.moviles("80 km/h","60 km/h","420 km"), R`Espacio igual a velocidad por tiempo: $80t \;$ y $\; 60t$`, R`$80t + 60t = 420 \;\Rightarrow\; 140t = 420 \;\Rightarrow\; t = 3$`], res:"Tardan <b>3 horas</b> en cruzarse.",
        clave:"Uno hacia el otro: las distancias se suman y dan la distancia total."}}
    ]},
    { titulo:"Un móvil alcanza a otro", cuerpo:[
      {ej:{enun:"Un autobús sale a 60 km/h. Dos horas después, sale un coche del mismo sitio a 100 km/h. ¿Cuánto tarda el coche en alcanzarlo?",
        pasos:[A.moviles("autobús, 60 km/h","coche, 100 km/h","los dos recorren lo mismo", true), R`Coche: $t$ horas. Autobús: $t + 2$ horas`, R`$60(t + 2) = 100t \;\Rightarrow\; 40t = 120 \;\Rightarrow\; t = 3$`], res:"El coche lo alcanza en <b>3 horas</b>.",
        clave:"El que sale antes lleva más tiempo en la carretera: súmale a él las horas, no al otro."}},
      {comp:{q:"En ese problema, ¿a cuántos kilómetros de la salida lo alcanza?", sol:300, explic:R`$100 \cdot 3 = 300$ y $60 \cdot 5 = 300$`, pista:"Velocidad del coche por su tiempo."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Hacer la media de los precios.</b> En una mezcla, depende de los kilos de cada clase."], etq:"Error 1"},
      {aviso:["<b>Leer 0,5 h como 5 minutos.</b> 0,5 h son 30 minutos: se multiplica por 60."], etq:"Error 2"},
      {aviso:["<b>Dar una solución negativa</b> para una longitud, una edad o un tiempo."], etq:"Error 3"}
    ]}
  ]
});
})();
