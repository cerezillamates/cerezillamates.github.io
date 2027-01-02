/* 3.º ESO · Sistemas de ecuaciones · Apartado 2: Problemas con sistemas */
(function(){
const R = String.raw, A = window.ALG || {tabla:()=>"",sis:()=>""}, S = A.sis;
TEMA.registrar({
  num: 2, titulo: "Problemas con sistemas",
  videos: [{t:"Vídeo. Problema: billetes de 10 € y de 20 € (Profesor10demates)", url:"https://www.youtube.com/watch?v=ibhC36gfelc&t=638s"}, {t:"Vídeo. Problema de mezclas (Profesor10demates)", url:"https://www.youtube.com/watch?v=lLIclhQVtJc&t=2710s"}],
  clase: [
    { nivel:"Aplicación", min:6, enun:"En un garaje hay 44 vehículos entre coches y motos. En total suman 148 ruedas. ¿Cuántos hay de cada clase?",
      pasos:[R`Coches: $x$. Motos: $y$`, R`Vehículos y ruedas: ${S("x + y = 44","4x + 2y = 148")}`, R`Primera por $-2$: $-2x - 2y = -88$. Sumo con la segunda: $2x = 60 \;\Rightarrow\; x = 30$`, R`$30 + y = 44 \;\Rightarrow\; y = 14$`],
      res:"Hay <b>30 coches</b> y <b>14 motos</b>.",
      clave:"Una ecuación cuenta vehículos y la otra cuenta ruedas." },
    { nivel:"Práctica", min:7, enun:"En un rombo, cada ángulo obtuso mide el cuádruple que cada ángulo agudo. ¿Cuánto miden los ángulos?",
      pasos:[R`Ángulo agudo: $x$. Ángulo obtuso: $y$`, R`Los cuatro ángulos suman 360°: $2x + 2y = 360 \;\Rightarrow\; x + y = 180$`, S("x + y = 180","y = 4x"), R`Sustituyo: $x + 4x = 180 \;\Rightarrow\; 5x = 180 \;\Rightarrow\; x = 36$`, R`$y = 4 \cdot 36 = 144$`],
      res:"Los ángulos miden <b>36°</b> y <b>144°</b>, dos de cada uno.",
      clave:"La segunda ecuación no está en el enunciado, está en la figura: los ángulos de un cuadrilátero suman 360°." },
    { nivel:"Problema", min:8, enun:"La edad de Alberto es el doble que la de Coral. Hace 7 años, la suma de sus edades era igual a la edad que Alberto tiene ahora. ¿Qué edad tiene cada uno?",
      pasos:[A.tabla([["","Ahora","Hace 7 años"],["Alberto",R`$x$`,R`$x - 7$`],["Coral",R`$y$`,R`$y - 7$`]]), S("x = 2y","x - 7 + y - 7 = x"), R`En la segunda, la $x$ se va: $y - 14 = 0 \;\Rightarrow\; y = 14$`, R`$x = 2 \cdot 14 = 28$`],
      res:"Alberto tiene <b>28 años</b> y Coral, <b>14</b>.",
      clave:"Hace 7 años se restan 7 a cada uno: en total, 14. Y la edad de Alberto en el segundo miembro es la de ahora." },
    { nivel:"Problema", min:8, enun:"Un tostadero mezcla café de 12 €/kg con otro de 8 €/kg y consigue 60 kg a 9,50 €/kg. ¿Cuántos kilos ha usado de cada uno?",
      pasos:[A.tabla([["","Kilos","Precio","Dinero"],["Caro",R`$x$`,"12",R`$12x$`],["Barato",R`$y$`,"8",R`$8y$`],["Mezcla","60","9,50","570"]]), S("x + y = 60","12x + 8y = 570"), R`$y = 60 - x \;\Rightarrow\; 12x + 8(60 - x) = 570$`, R`$4x = 90 \;\Rightarrow\; x = 22{,}5$`, R`$y = 60 - 22{,}5 = 37{,}5$`],
      res:"Ha usado <b>22,5 kg</b> del caro y <b>37,5 kg</b> del barato.",
      clave:"Comprueba que tiene sentido: 9,50 está más cerca de 8 que de 12, así que tiene que haber más del barato." },
    { nivel:"Problema", min:9, enun:"Una tienda compra una bici y un patinete por 400 €. Vende la bici ganando un 20 % y el patinete ganando un 30 %, y saca 492 € por los dos. ¿Cuánto le costó cada uno?",
      pasos:[R`Lo que le costaron: bici, $x$; patinete, $y$`, R`Índices: $1 + 0{,}20 = 1{,}20 \;$ y $\; 1 + 0{,}30 = 1{,}30$`, S("x + y = 400","1{,}20x + 1{,}30y = 492"), R`$x = 400 - y \;\Rightarrow\; 480 - 1{,}20y + 1{,}30y = 492$`, R`$0{,}10y = 12 \;\Rightarrow\; y = 120$`, R`$x = 400 - 120 = 280$`],
      res:"La bici le costó <b>280 €</b> y el patinete, <b>120 €</b>.",
      clave:"Las dos ecuaciones son de dinero: una de lo que pagó y otra de lo que cobró. En la segunda van los índices, no los porcentajes." },
    { nivel:"Reto", min:9, enun:"Un barco recorre 36 km río abajo en 2 horas. Para volver, río arriba, tarda 3 horas. ¿Cuál es la velocidad del barco en aguas tranquilas? ¿Y la de la corriente?",
      pasos:[R`Barco: $x$ km/h. Corriente: $y$ km/h`, R`Río abajo: $x + y = 36 : 2 = 18$`, R`Río arriba: $x - y = 36 : 3 = 12$`, S("x + y = 18","x - y = 12"), R`Sumo: $2x = 30 \;\Rightarrow\; x = 15$. Entonces, $y = 3$`],
      res:"El barco va a <b>15 km/h</b> y la corriente, a <b>3 km/h</b>.",
      clave:"A favor de la corriente las velocidades se suman; en contra, se restan." },
    { nivel:"Práctica", min:6, enun:R`En un teatro, la entrada de adulto cuesta 9 € y la infantil, 5 €. Han entrado 80 personas y se han recaudado 620 €. ¿Cuántos adultos y cuántos niños han entrado?`,
      pasos:[R`Adultos: $x$. Niños: $y$`, R`Personas: $x + y = 80$. Dinero: $9x + 5y = 620$`, R`Multiplico la primera por 5: $5x + 5y = 400$`, R`Resto: $4x = 220 \;\Rightarrow\; x = 55$, y entonces $y = 80 - 55 = 25$`],
      res:"Han entrado <b>55 adultos</b> y <b>25 niños</b>.",
      clave:R`Compruébalo: $55 \cdot 9 + 25 \cdot 5 = 495 + 125 = 620$.` },
    { nivel:"Problema", min:8, enun:R`Si Ana le da 10 € a Luis, los dos tienen lo mismo. Si Luis le da 10 € a Ana, ella tiene el triple que él. ¿Cuánto dinero tiene cada uno?`,
      pasos:[R`Ana: $x$ euros. Luis: $y$ euros`, R`Ana le da 10 € a Luis: $x - 10 = y + 10$`, R`Luis le da 10 € a Ana: $x + 10 = 3(y - 10)$`, R`Despejo en la primera: $x = y + 20$`, R`Sustituyo: $y + 30 = 3y - 30 \;\Rightarrow\; 2y = 60 \;\Rightarrow\; y = 30$, y entonces $x = 50$`],
      res:"Ana tiene <b>50 €</b> y Luis, <b>30 €</b>.",
      clave:R`Lo que uno da, el otro lo recibe: cambian los dos. Compruébalo: $40 = 40$ y $60 = 3 \cdot 20$.` }
  ],
  casa: [
    { nivel:"Básico", enun:"El perímetro de un rectángulo es de 54 cm y la base mide 3 cm menos que el doble de la altura. Halla sus dimensiones.", pasos:[R`Base: $x$. Altura: $y$`, S("2x + 2y = 54","x = 2y - 3"), R`$2(2y - 3) + 2y = 54 \;\Rightarrow\; 6y = 60 \;\Rightarrow\; y = 10$`, R`$x = 2 \cdot 10 - 3 = 17$`], res:"La base mide <b>17 cm</b> y la altura, <b>10 cm</b>." },
    { nivel:"Básico", enun:"Un test tiene 20 preguntas. Cada acierto suma 0,50 puntos y cada fallo resta 0,25. Elena lo contesta todo y saca un 7. ¿Cuántas ha acertado?", pasos:[R`Aciertos: $x$. Fallos: $y$`, S("x + y = 20","0{,}50x - 0{,}25y = 7"), R`$y = 20 - x \;\Rightarrow\; 0{,}50x - 5 + 0{,}25x = 7$`, R`$0{,}75x = 12 \;\Rightarrow\; x = 16$`, R`$y = 20 - 16 = 4$`], res:"Ha acertado <b>16 preguntas</b> y ha fallado <b>4</b>." },
    { nivel:"Consolidación", enun:"Una madre tiene 26 años más que su hija. Hace 2 años, la edad de la madre era el triple que la de la hija. ¿Qué edad tiene cada una?", pasos:[R`Madre: $x$. Hija: $y$`, S("x = y + 26","x - 2 = 3(y - 2)"), R`Sustituyo: $y + 24 = 3y - 6 \;\Rightarrow\; 2y = 30 \;\Rightarrow\; y = 15$`, R`$x = 15 + 26 = 41$`], res:"La madre tiene <b>41 años</b> y la hija, <b>15</b>." },
    { nivel:"Consolidación", enun:"Una persona reparte 6000 € entre dos depósitos, uno al 2 % anual y otro al 3 %. En un año gana 160 € de intereses. ¿Cuánto ha puesto en cada uno?", pasos:[R`Al 2 %: $x$. Al 3 %: $y$`, S("x + y = 6000","0{,}02x + 0{,}03y = 160"), R`$x = 6000 - y \;\Rightarrow\; 120 - 0{,}02y + 0{,}03y = 160$`, R`$0{,}01y = 40 \;\Rightarrow\; y = 4000$`, R`$x = 6000 - 4000 = 2000$`], res:"Ha puesto <b>2000 €</b> al 2 % y <b>4000 €</b> al 3 %." },
    { nivel:"Problema", enun:"Las cifras de un número de dos cifras suman 12. Si se invierte el orden, sale un número 18 unidades mayor. ¿Cuál es el número?", pasos:[R`Decenas: $x$. Unidades: $y$. El número es $10x + y$`, S("x + y = 12","10y + x = 10x + y + 18"), R`Ordeno la segunda: $-9x + 9y = 18 \;\Rightarrow\; -x + y = 2$`, R`Sumo con la primera: $2y = 14 \;\Rightarrow\; y = 7$`, R`$x = 12 - 7 = 5$`], res:"El número es el <b>57</b>." },
    { nivel:"Para pensar", enun:"Un coche sale de A hacia B a 90 km/h y, a la vez, un camión sale de B hacia A a 60 km/h. A y B están a 300 km. Con un sistema, halla cuánto tardan en cruzarse y a qué distancia de A.", pasos:[R`Distancia a A: $d$. Tiempo: $t$`, R`Coche y camión: ${S("d = 90t","300 - d = 60t")}`, R`Sustituyo: $300 - 90t = 60t \;\Rightarrow\; 150t = 300 \;\Rightarrow\; t = 2$`, R`$d = 90 \cdot 2 = 180$`], res:"Se cruzan a las <b>2 horas</b>, a <b>180 km</b> de A." },
    { nivel:"Consolidación", enun:R`Inventa un problema que se resuelva con este sistema y resuélvelo: $\;$ ${S("x + y = 25","8x + 5y = 155")}`, pasos:["Por ejemplo: «En un teatro se venden 25 entradas, de adulto a 8 € e infantiles a 5 €, y se recaudan 155 €. ¿Cuántas se han vendido de cada clase?»", R`$y = 25 - x \;\Rightarrow\; 8x + 125 - 5x = 155$`, R`$3x = 30 \;\Rightarrow\; x = 10$`, R`$y = 25 - 10 = 15$`], res:"Se han vendido <b>10 entradas de adulto</b> y <b>15 infantiles</b>.", clave:R`Tu problema puede ser otro, pero la solución es la misma: $x = 10$, $y = 15$.` },
    { nivel:"Para pensar", enun:"Vais a encargar camisetas para un viaje. Una tienda cobra 30 € por el diseño y 5 € por camiseta. Otra cobra 12 € por el diseño y 6,50 € por camiseta.<br><b>a)</b> ¿Con cuántas camisetas cuesta lo mismo en las dos?<br><b>b)</b> Representa las dos rectas.<br><b>c)</b> Si sois 20, ¿qué tienda os conviene y cuánto pagáis?", pasos:[R`Camisetas: $x$. Precio total: $y$`, R`<b>a)</b> ${S("y = 30 + 5x","y = 12 + 6{,}5x")}`, R`Igualo: $30 + 5x = 12 + 6{,}5x \;\Rightarrow\; 18 = 1{,}5x \;\Rightarrow\; x = 12$`, R`$y = 30 + 5 \cdot 12 = 90$`, R`<b>b)</b> Una pasa por $(0, 30)$ y la otra, por $(0, 12)$. Se cortan en $(12, 90)$`, `<svg class="fa" viewBox="-10 -6 330 222" role="img" aria-label="Precio de las camisetas en las dos tiendas" style="max-width:19em"><path d="M23 193H305M23 0V205" style="stroke:var(--ink);stroke-width:1.6;fill:none"/><path d="M161.5 193V84.5H23" style="stroke:#8a92a1;stroke-dasharray:4 4;fill:none"/><path d="M23 156.9L300 12.1" style="stroke:var(--ind);stroke-width:3"/><path d="M23 178.6L285 .5" style="stroke:var(--rose);stroke-width:3"/><circle cx="161.5" cy="84.5" r="4.5" style="fill:var(--ink)"/><g font-size="14" style="fill:var(--ink)"><text x="161.5" y="209" text-anchor="middle">12</text><text x="17" y="161" text-anchor="end">30</text><text x="17" y="183" text-anchor="end">12</text><text x="17" y="89" text-anchor="end">90</text><text x="96" y="76">(12, 90)</text><text x="308" y="198">x</text><text x="30" y="8">y</text></g><g font-size="14"><text x="222" y="74" style="fill:var(--ind)">y = 30 + 5x</text><text x="200" y="24" text-anchor="end" style="fill:var(--rose)">y = 12 + 6,5x</text></g></svg>`, R`<b>c)</b> Primera tienda: $30 + 5 \cdot 20 = 130$ €. Segunda: $12 + 6{,}5 \cdot 20 = 142$ €`], res:"a) Con <b>12 camisetas</b> cuesta lo mismo, 90 €.<br>c) Conviene la primera tienda y se pagan <b>130 €</b>.", clave:"Desde el punto de corte, la recta que va por debajo es la más barata." }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">Dos incógnitas necesitan dos ecuaciones. A veces una está escondida.</p>`}] },
    { titulo:"Cantidades y dinero", cuerpo:[
      {ej:{enun:"Un hotel tiene 50 habitaciones, dobles e individuales, y 87 camas. ¿Cuántas habitaciones hay de cada tipo?",
        pasos:[R`Dobles: $x$. Individuales: $y$`, R`Habitaciones y camas: ${S("x + y = 50","2x + y = 87")}`, R`Resto la primera a la segunda: $x = 37$`, R`$y = 50 - 37 = 13$`], res:"Hay <b>37 dobles</b> y <b>13 individuales</b>.",
        clave:"Dato escondido: una habitación doble tiene dos camas y una individual, una."}}
    ]},
    { titulo:"Los pasos", cuerpo:[
      {html:`<ol class="lista"><li>Escribo <b>qué es la x y qué es la y</b>.</li><li>Saco <b>dos ecuaciones</b>, una de cada dato, con las mismas unidades en los dos miembros.</li><li><b>Resuelvo</b> por el método más corto.</li><li>Compruebo <b>en el enunciado</b> y contesto con una frase.</li></ol>`}
    ], clave:"Comprueba en el enunciado, no en el sistema: si el sistema está mal planteado, la cuenta cuadra igual." },
    { titulo:"Edades", cuerpo:[
      {ej:{enun:"Hace 4 años, Lucía tenía el triple de edad que Mario. Dentro de 6 años tendrá el doble. ¿Qué edad tienen?",
        pasos:[A.tabla([["","Hace 4 años","Ahora","Dentro de 6 años"],["Lucía",R`$x - 4$`,R`$x$`,R`$x + 6$`],["Mario",R`$y - 4$`,R`$y$`,R`$y + 6$`]]), S("x - 4 = 3(y - 4)","x + 6 = 2(y + 6)"), R`Ordeno: $x = 3y - 8 \;$ y $\; x = 2y + 6$`, R`Igualo: $3y - 8 = 2y + 6 \;\Rightarrow\; y = 14$, $\; x = 34$`], res:"Lucía tiene <b>34 años</b> y Mario, <b>14</b>.",
        clave:"La x y la y son las edades de ahora. Cada ecuación sale de una columna."}}
    ]},
    { titulo:"Mezclas", cuerpo:[
      {ej:{enun:"Se mezcla harina de 0,90 €/kg con otra de 1,40 €/kg para tener 50 kg a 1,10 €/kg. ¿Cuántos kilos de cada una?",
        pasos:[A.tabla([["","Kilos","Precio","Dinero"],["Barata",R`$x$`,"0,90",R`$0{,}90x$`],["Cara",R`$y$`,"1,40",R`$1{,}40y$`],["Mezcla","50","1,10","55"]]), S("x + y = 50","0{,}90x + 1{,}40y = 55"), R`$x = 50 - y \;\Rightarrow\; 45 + 0{,}50y = 55 \;\Rightarrow\; y = 20$, $\; x = 30$`], res:"Hacen falta <b>30 kg</b> de la barata y <b>20 kg</b> de la cara.",
        clave:"Una ecuación sale de la columna de los kilos y la otra, de la del dinero."}}
    ]},
    { titulo:"Con porcentajes", cuerpo:[
      {ej:{enun:"Entre dos institutos había 1500 alumnos. Este año el primero sube un 10 % y el segundo baja un 5 %, y son 1560. ¿Cuántos tenía cada uno?",
        pasos:[R`Alumnos del año pasado: $x$ e $y$`, R`Índices: $1 + 0{,}10 = 1{,}10 \;$ y $\; 1 - 0{,}05 = 0{,}95$`, S("x + y = 1500","1{,}10x + 0{,}95y = 1560"), R`$y = 1500 - x \;\Rightarrow\; 0{,}15x + 1425 = 1560 \;\Rightarrow\; x = 900$`, R`$y = 1500 - 900 = 600$`], res:"Tenían <b>900</b> y <b>600</b> alumnos.",
        clave:"Llama x e y a las cantidades de antes del cambio. El índice de variación hace el resto."}},
      {comp:{q:"¿Por qué número se multiplica una cantidad que baja un 5 %?", sol:0.95, explic:R`$1 - 0{,}05 = 0{,}95$`, pista:"Índice de variación: 1 menos el tanto por uno."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Mezclar unidades.</b> En una ecuación, o todo son camas o todo son habitaciones."], etq:"Error 1"},
      {aviso:["<b>En las edades, sumar los años a uno solo.</b> Pasan para los dos."], etq:"Error 2"},
      {aviso:["<b>No contestar a la pregunta.</b> Lee otra vez el enunciado y responde con una frase."], etq:"Error 3"}
    ]}
  ]
});
})();
