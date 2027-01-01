/* 2.º ESO · Sistemas de ecuaciones · Apartado 2: Problemas con sistemas */
(function(){
const R = String.raw, A = window.ALG || {tabla:()=>"",sis:()=>""}, S = A.sis;
TEMA.registrar({
  num: 2, titulo: "Problemas con sistemas",
  videos: [{t:"Vídeo. Problema: cabezas y patas (Profesor10demates)", url:"https://www.youtube.com/watch?v=ibhC36gfelc&t=256s"}],
  clase: [
    { nivel:"Aplicación", min:5, enun:"Dos números suman 81 y su diferencia es 19. ¿Cuáles son?",
      pasos:[R`Número mayor: $x$. Número menor: $y$`, S("x + y = 81","x - y = 19"), R`Sumo: $2x = 100 \;\Rightarrow\; x = 50$`, R`$50 + y = 81 \;\Rightarrow\; y = 31$`],
      res:"Los números son <b>50</b> y <b>31</b>.",
      clave:"Suma y diferencia: por reducción sale en una línea." },
    { nivel:"Práctica", min:7, enun:"En una granja, entre gallinas y conejos, hay 100 cabezas y 252 patas. ¿Cuántas gallinas y cuántos conejos hay?",
      pasos:[R`Gallinas: $x$. Conejos: $y$`, R`Cabezas y patas: ${S("x + y = 100","2x + 4y = 252")}`, R`Despejo: $x = 100 - y$. Sustituyo: $2(100 - y) + 4y = 252$`, R`$200 + 2y = 252 \;\Rightarrow\; 2y = 52 \;\Rightarrow\; y = 26$`, R`$x = 100 - 26 = 74$`],
      res:"Hay <b>74 gallinas</b> y <b>26 conejos</b>.",
      clave:"Una ecuación cuenta animales y la otra cuenta patas. No mezcles las dos cosas en la misma." },
    { nivel:"Práctica", min:7, enun:"Por dos cafés y un refresco pagamos 2,70 €. Por un café y tres refrescos, 4,10 €. ¿Cuánto cuesta un café? ¿Y un refresco?",
      pasos:[R`Precio del café: $x$. Precio del refresco: $y$`, S("2x + y = 2{,}70","x + 3y = 4{,}10"), R`Despejo: $y = 2{,}70 - 2x$. Sustituyo: $x + 3(2{,}70 - 2x) = 4{,}10$`, R`$x + 8{,}10 - 6x = 4{,}10 \;\Rightarrow\; -5x = -4 \;\Rightarrow\; x = 0{,}80$`, R`$y = 2{,}70 - 2 \cdot 0{,}80 = 1{,}10$`],
      res:"Un café cuesta <b>0,80 €</b> y un refresco, <b>1,10 €</b>.",
      clave:"Cada compra es una ecuación. Las incógnitas son los precios, no los cafés." },
    { nivel:"Problema", min:8, enun:"María tiene el triple de años que su hermana Rosa, pero dentro de 5 años solo tendrá el doble. ¿Qué edad tiene cada una?",
      pasos:[A.tabla([["","Ahora","Dentro de 5 años"],["María",R`$x$`,R`$x + 5$`],["Rosa",R`$y$`,R`$y + 5$`]]), S("x = 3y","x + 5 = 2(y + 5)"), R`Sustituyo: $3y + 5 = 2y + 10 \;\Rightarrow\; y = 5$`, R`$x = 3 \cdot 5 = 15$`],
      res:"María tiene <b>15 años</b> y Rosa, <b>5</b>.",
      clave:"Una ecuación para ahora y otra para dentro de 5 años. Los 5 años se suman a las dos." },
    { nivel:"Problema", min:8, enun:"Una tienda pone a la venta 100 juegos de cama a 70 € cada uno. Cuando ha vendido una buena parte, los rebaja a 50 € y los vende todos. En total recauda 6600 €. ¿Cuántos ha vendido sin rebajar y cuántos rebajados?",
      pasos:[R`Sin rebajar: $x$. Rebajados: $y$`, R`Juegos y dinero: ${S("x + y = 100","70x + 50y = 6600")}`, R`Despejo: $y = 100 - x$. Sustituyo: $70x + 50(100 - x) = 6600$`, R`$20x + 5000 = 6600 \;\Rightarrow\; 20x = 1600 \;\Rightarrow\; x = 80$`, R`$y = 100 - 80 = 20$`],
      res:"Ha vendido <b>80</b> sin rebajar y <b>20</b> rebajados.",
      clave:"Cantidad por precio es dinero. Todos los términos de la segunda ecuación tienen que ser euros." },
    { nivel:"Reto", min:9, enun:"Un quesero mezcla leche de vaca, a 0,50 € el litro, con leche de oveja, a 0,80 € el litro, y obtiene 300 litros a 0,70 € el litro. ¿Cuántos litros de cada una ha usado?",
      pasos:[A.tabla([["","Litros","Precio","Dinero"],["Vaca",R`$x$`,"0,50",R`$0{,}50x$`],["Oveja",R`$y$`,"0,80",R`$0{,}80y$`],["Mezcla","300","0,70","210"]]), S("x + y = 300","0{,}50x + 0{,}80y = 210"), R`$x = 300 - y \;\Rightarrow\; 0{,}50(300 - y) + 0{,}80y = 210$`, R`$150 + 0{,}30y = 210 \;\Rightarrow\; 0{,}30y = 60 \;\Rightarrow\; y = 200$`, R`$x = 300 - 200 = 100$`],
      res:"Ha usado <b>100 litros</b> de vaca y <b>200 litros</b> de oveja.",
      clave:"En las mezclas, tabla: litros, precio y dinero. Una ecuación sale de los litros y la otra, del dinero." },
    { nivel:"Aplicación", min:6, enun:R`Un cuaderno y un bolígrafo cuestan 3,30 €. Tres cuadernos y dos bolígrafos, 8,50 €. ¿Cuánto cuesta cada cosa?`,
      pasos:[R`Cuaderno: $x$. Bolígrafo: $y$`, R`$x + y = 3{,}30$ $\;$ y $\;$ $3x + 2y = 8{,}50$`, R`Multiplico la primera por 2: $2x + 2y = 6{,}60$`, R`Resto: $x = 8{,}50 - 6{,}60 = 1{,}90$`, R`$y = 3{,}30 - 1{,}90 = 1{,}40$`],
      res:"El cuaderno cuesta <b>1,90 €</b> y el bolígrafo, <b>1,40 €</b>.",
      clave:R`Compruébalo: $3 \cdot 1{,}90 + 2 \cdot 1{,}40 = 5{,}70 + 2{,}80 = 8{,}50$.` },
    { nivel:"Práctica", min:6, enun:R`El perímetro de un rectángulo es de 34 cm y el largo mide 5 cm más que el ancho. ¿Cuánto mide cada lado?`,
      pasos:[R`Largo: $x$. Ancho: $y$`, R`Perímetro: $2x + 2y = 34 \;\Rightarrow\; x + y = 17$`, R`Diferencia: $x - y = 5$`, R`Sumo: $2x = 22 \;\Rightarrow\; x = 11$, y entonces $y = 17 - 11 = 6$`],
      res:"Mide <b>11 cm</b> de largo y <b>6 cm</b> de ancho.",
      clave:"Divide entre 2 la ecuación del perímetro: los números salen más pequeños." },
    { nivel:"Problema", min:7, enun:R`Un test tiene 20 preguntas. Cada acierto suma 2 puntos y cada fallo resta 0,5 puntos. Ana contesta a todas y saca 25 puntos. ¿Cuántas ha acertado?`,
      pasos:[R`Aciertos: $x$. Fallos: $y$`, R`Preguntas: $x + y = 20$`, R`Puntos: $2x - 0{,}5y = 25$`, R`Despejo $y = 20 - x$ y sustituyo: $2x - 0{,}5(20 - x) = 25$`, R`$2x - 10 + 0{,}5x = 25 \;\Rightarrow\; 2{,}5x = 35 \;\Rightarrow\; x = 14$`, R`$y = 20 - 14 = 6$`],
      res:"Ha acertado <b>14 preguntas</b> y ha fallado 6.",
      clave:R`Compruébalo: $14 \cdot 2 - 6 \cdot 0{,}5 = 28 - 3 = 25$.` }
  ],
  casa: [
    { nivel:"Básico", enun:"El perímetro de un rectángulo es 42 cm y la base mide 3 cm más que el doble de la altura. ¿Cuánto miden la base y la altura?", pasos:[R`Base: $x$. Altura: $y$`, S("2x + 2y = 42","x = 2y + 3"), R`Divido la primera entre 2: $x + y = 21$`, R`Sustituyo: $2y + 3 + y = 21 \;\Rightarrow\; 3y = 18 \;\Rightarrow\; y = 6$`, R`$x = 2 \cdot 6 + 3 = 15$`], res:"La base mide <b>15 cm</b> y la altura, <b>6 cm</b>." },
    { nivel:"Básico", enun:"En una tienda hay el triple de bicicletas que de triciclos. Entre todos tienen 54 ruedas. ¿Cuántas bicicletas y cuántos triciclos hay?", pasos:[R`Bicicletas: $x$. Triciclos: $y$`, S("x = 3y","2x + 3y = 54"), R`Sustituyo: $2 \cdot 3y + 3y = 54 \;\Rightarrow\; 9y = 54 \;\Rightarrow\; y = 6$`, R`$x = 3 \cdot 6 = 18$`], res:"Hay <b>18 bicicletas</b> y <b>6 triciclos</b>." },
    { nivel:"Consolidación", enun:"La diferencia de dos números es 16 y el doble del menor sobrepasa en cinco unidades al mayor. ¿Cuáles son?", pasos:[R`Mayor: $x$. Menor: $y$`, S("x - y = 16","2y = x + 5"), R`$x = y + 16 \;\Rightarrow\; 2y = y + 16 + 5 \;\Rightarrow\; y = 21$`, R`$x = 21 + 16 = 37$`], res:"Los números son <b>37</b> y <b>21</b>." },
    { nivel:"Consolidación", enun:"Entre Pedro y yo tenemos 12 €. Si yo le diera 1,70 €, él tendría el doble que yo. ¿Cuánto tenemos cada uno?", pasos:[R`Yo: $x$. Pedro: $y$`, R`Después de darle 1,70 €: yo tengo $x - 1{,}70$ y él, $y + 1{,}70$`, S("x + y = 12","y + 1{,}70 = 2(x - 1{,}70)"), R`$y = 12 - x \;\Rightarrow\; 13{,}70 - x = 2x - 3{,}40$`, R`$-3x = -17{,}10 \;\Rightarrow\; x = 5{,}70$`, R`$y = 12 - 5{,}70 = 6{,}30$`], res:"Yo tengo <b>5,70 €</b> y Pedro, <b>6,30 €</b>." },
    { nivel:"Problema", enun:"Un frutero pone a la venta 80 kg de cerezas. Gana 1 € por cada kilo que vende y pierde 2 € por cada kilo que tiene que retirar. Si en total ha ganado 56 €, ¿cuántos kilos ha vendido y cuántos ha retirado?", pasos:[R`Vendidos: $x$. Retirados: $y$`, S("x + y = 80","x - 2y = 56"), R`Resto: $3y = 24 \;\Rightarrow\; y = 8$`, R`$x = 80 - 8 = 72$`], res:"Ha vendido <b>72 kg</b> y ha retirado <b>8 kg</b>." },
    { nivel:"Para pensar", enun:"Un número de dos cifras suma 9. Si se cambia el orden de las cifras, el número que sale es 27 unidades menor. ¿Cuál es el número?", pasos:[R`Decenas: $x$. Unidades: $y$. El número es $10x + y$`, S("x + y = 9","10y + x = 10x + y - 27"), R`Ordeno la segunda: $9x - 9y = 27 \;\Rightarrow\; x - y = 3$`, R`Sumo con la primera: $2x = 12 \;\Rightarrow\; x = 6$`, R`$y = 9 - 6 = 3$`], res:"El número es el <b>63</b>." }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">Dos preguntas, dos incógnitas, dos ecuaciones.</p>`}] },
    { titulo:"Cantidades y dinero", cuerpo:[
      {ej:{enun:"Para una función se venden 60 entradas, unas de 5 € y otras de 8 €. Se recaudan 390 €. ¿Cuántas se han vendido de cada clase?",
        pasos:[R`De 5 €: $x$. De 8 €: $y$`, R`Entradas y dinero: ${S("x + y = 60","5x + 8y = 390")}`, R`Despejo: $x = 60 - y$. Sustituyo: $5(60 - y) + 8y = 390$`, R`$300 + 3y = 390 \;\Rightarrow\; y = 30$`, R`$x = 60 - 30 = 30$`,
             String.raw`<b>Otra forma:</b> por reducción. Primera por $-5$: $-5x - 5y = -300$. Sumo con la segunda: $3y = 90 \;\Rightarrow\; y = 30$, $\;x = 30$`], res:"Se han vendido <b>30</b> entradas de cada clase.",
        clave:"Una ecuación de cantidades y otra de dinero. No se pueden sumar entradas con euros."}}
    ]},
    { titulo:"Los cuatro pasos", cuerpo:[
      {html:`<ol class="lista"><li>Escribo <b>qué es la x y qué es la y</b>.</li><li>Busco <b>dos datos</b> y saco una ecuación de cada uno.</li><li><b>Resuelvo</b> el sistema por el método más corto.</li><li>Compruebo y <b>contesto con una frase</b>.</li></ol>`}
    ], clave:"Si tienes dos incógnitas y una sola ecuación, falta por usar un dato del enunciado." },
    { titulo:"Precios", cuerpo:[
      {ej:{enun:"2 cuadernos y 3 bolígrafos cuestan 8 €. 4 cuadernos y 1 bolígrafo cuestan 11 €. ¿Cuánto cuesta cada cosa?",
        pasos:[R`Precio del cuaderno: $x$. Precio del bolígrafo: $y$`, S("2x + 3y = 8","4x + y = 11"), R`Primera por $-2$: $-4x - 6y = -16$. Sumo con la segunda: $-5y = -5 \;\Rightarrow\; y = 1$`, R`$4x + 1 = 11 \;\Rightarrow\; x = 2{,}50$`], res:"Un cuaderno cuesta <b>2,50 €</b> y un bolígrafo, <b>1 €</b>.",
        clave:R`La $x$ es el precio de un cuaderno, no los cuadernos.`}},
      {comp:{q:"Dos números suman 20 y uno es el triple del otro. ¿Cuál es el mayor?", sol:15, explic:R`$y + 3y = 20 \Rightarrow y = 5$, y el mayor es 15.`, pista:"x + y = 20 y x = 3y."}}
    ]},
    { titulo:"Edades", cuerpo:[
      {ej:{enun:"Un padre tiene el cuádruple de la edad de su hijo. Dentro de 20 años, tendrá el doble. ¿Qué edad tiene cada uno?",
        pasos:[A.tabla([["","Ahora","Dentro de 20 años"],["Padre",R`$x$`,R`$x + 20$`],["Hijo",R`$y$`,R`$y + 20$`]]), S("x = 4y","x + 20 = 2(y + 20)"), R`$4y + 20 = 2y + 40 \;\Rightarrow\; 2y = 20 \;\Rightarrow\; y = 10$`, R`$x = 4 \cdot 10 = 40$`], res:"El padre tiene <b>40 años</b> y el hijo, <b>10</b>.",
        clave:"Cada columna de la tabla es una ecuación."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>No escribir qué es cada letra.</b> Al final no sabrás cuál es el conejo y cuál la gallina."], etq:"Error 1"},
      {aviso:["<b>Mezclar unidades.</b> En una ecuación, o todo son euros o todo son kilos."], etq:"Error 2"},
      {aviso:["<b>Contestar a medias.</b> Hay dos incógnitas: la frase final responde a las dos."], etq:"Error 3"}
    ]}
  ]
});
})();
