/* 3.º ESO · Tema 3 · Apartado 2: Proporcionalidad simple
   Método de la profesora: tabla con dos columnas, ¿doble → doble (D) o doble → mitad (I)?,
   en las inversas «le damos la vuelta» a la fracción de la x, y comprobar si tiene sentido. */
(function(){
const R = String.raw;
// tabla con operaciones entre columnas: filas = [[nombre, v1, op, v2, op, v3...], ...]
const tabla = (filas) => `<table class="t tprop">${filas.map(f=>`<tr>${f.map((c,k)=>k===0?`<th>${c}</th>`:(k%2===0?`<td class="op">${c}</td>`:`<td>${c}</td>`)).join("")}</tr>`).join("")}</table>`;
const cuadro = (m1, m2, a, b, c, tipo) => `<table class="t cuadro"><tr><th>${m1}</th><th class="fl">${tipo==="I"?"(I)":"(D)"} ⟶</th><th>${m2}</th></tr><tr><td>${a[0]}</td><td></td><td>${a[1]}</td></tr><tr><td>${b[0]}</td><td></td><td class="x">${b[1]}</td></tr></table>`;

TEMA.registrar({
  num: 2,
  titulo: "Proporcionalidad simple",
  videos: [
    {t:"Cómo identificar si es directa o inversa", url:"https://www.youtube.com/watch?v=OyEcoAV3oFY"},
    {t:"Regla de tres simple directa e inversa", url:"https://www.youtube.com/watch?v=dHOBFb6SW-w"}
  ],

  /* ===== EJERCICIOS DE CLASE: primero todos juntos, luego corrección uno a uno ===== */
  clase: [
    { nivel:"Aplicación", min:4,
      enun:"¿Son D, I o N (no proporcionales)? Explica por qué.<br><b>a)</b> Los litros de gasolina que echas y lo que pagas.<br><b>b)</b> Los amigos que comparten una pizza y las porciones que toca a cada uno.<br><b>c)</b> La edad de una persona y su número de pie.<br><b>d)</b> La velocidad de un autobús y el tiempo que tarda de Sevilla a Madrid.",
      pasos:[
        "<b>a)</b> Doble de litros → doble de dinero: <b>D</b>",
        "<b>b)</b> Doble de amigos → mitad de porciones para cada uno: <b>I</b>",
        "<b>c)</b> Con el doble de años no tienes el doble de pie: <b>N</b>",
        "<b>d)</b> Doble de velocidad → mitad de tiempo: <b>I</b>"
      ],
      res:"a) Son <b>D</b>.<br>b) Son <b>I</b>.<br>c) Son <b>N</b>.<br>d) Son <b>I</b>." },
    { nivel:"Aplicación", min:5,
      enun:`El ticket de una gasolinera muestra estos datos. ¿Son directamente proporcionales? Calcula la constante y explica qué significa.`+tabla([["Litros","10","","20","","35"],["Precio (€)","15,50","","31","","54,25"]]),
      pasos:[
        R`$\dfrac{15,50}{10} = 1,55 \qquad \dfrac{31}{20} = 1,55 \qquad \dfrac{54,25}{35} = 1,55$`,
        "Siempre sale lo mismo → son <b>D</b>.",
        "La constante <b>1,55 €/L</b> es el precio de un litro de gasolina."
      ],
      res:"<b>Sí</b> son directamente proporcionales. La constante es <b>1,55 €/L</b>: cada litro cuesta 1,55 €." },
    { nivel:"Práctica", min:5,
      enun:"Un grifo llena un depósito de 2400 litros en 1 hora y 20 minutos. Con el mismo caudal, ¿cuánto tardará en llenar otro depósito de 1500 litros?",
      pasos:["Paso el tiempo a minutos: 1 h 20 min = 80 min.", cuadro("Litros","Minutos",["2400","80"],["1500","x"],"","D"),
             "Menos litros → menos tiempo: <b>D</b>.",
             R`$\dfrac{2400}{1500} = \dfrac{80}{x}$. En cruz: $2400 \cdot x = 1500 \cdot 80 \;\Rightarrow\; x = \dfrac{120\,000}{2400} = 50$`],
      res:"Tardará <b>50 minutos</b> en llenar el depósito de 1500 litros." },
    { nivel:"Práctica", min:6,
      enun:"Un tren a 85 km/h tarda 3 h 18 min en hacer un trayecto. A la vuelta va a 110 km/h. ¿Cuánto tarda en volver?",
      pasos:["Paso el tiempo a minutos: 3 h 18 min = 3 · 60 + 18 = 198 min.", cuadro("Velocidad (km/h)","Minutos",["85","198"],["110","x"],"","I"),
             "Más velocidad → menos tiempo: <b>I</b>. Le damos la vuelta a la fracción de la <i>x</i>.",
             R`$\dfrac{85}{110} = \dfrac{x}{198}$. En cruz: $110 \cdot x = 85 \cdot 198 = 16\,830 \;\Rightarrow\; x = 153$ min`,
             "153 min = 2 h 33 min"],
      res:"El tren tarda <b>2 h 33 min</b> en volver." },
    { nivel:"Problema", min:7,
      enun:"En un mapa de senderismo a escala 1 : 25 000, la ruta hasta el refugio mide 18,4 cm.<br><b>a)</b> ¿Cuántos km mide la ruta de verdad?<br><b>b)</b> Si caminamos a 4 km por hora, ¿cuánto tardaremos en llegar? Da el resultado en horas y minutos.",
      pasos:[
        "<b>a)</b> Escala 1 : 25 000 → 1 cm del mapa son 25 000 cm reales.",
        R`$18,4 \cdot 25\,000 = 460\,000$ cm $= 4,6$ km &nbsp;(100 000 cm = 1 km)`,
        "<b>b)</b> Km → Minutos: 4 km → 60 min &nbsp;y&nbsp; 4,6 km → <i>x</i>. Doble de km → doble de tiempo: <b>D</b>.",
        R`$\dfrac{4}{4,6} = \dfrac{60}{x} \;\Rightarrow\; x = \dfrac{4,6 \cdot 60}{4} = 69$ min $= 1$ h $9$ min`
      ],
      res:"a) La ruta mide <b>4,6 km</b> de verdad.<br>b) Tardaremos <b>1 h 9 min</b> en llegar al refugio." },
    { nivel:"Problema", min:8,
      enun:"Un campamento de verano tiene comida para 40 niños durante 15 días. A los 5 días llegan 10 niños más. Si cada niño come lo mismo, ¿para cuántos días más habrá comida?",
      pasos:[
        "<b>1.º</b> Han pasado 5 días: queda comida para 40 niños durante 15 − 5 = 10 días.",
        "<b>2.º</b> Ahora son 40 + 10 = 50 niños. Niños → Días: 40 → 10 &nbsp;y&nbsp; 50 → <i>x</i>",
        "Más niños → la comida dura menos días: <b>I</b>. Le damos la vuelta a la fracción de la <i>x</i>.",
        R`$\dfrac{40}{50} = \dfrac{x}{10} \;\Rightarrow\; x = \dfrac{40 \cdot 10}{50} = 8$`
      ],
      res:"Habrá comida para <b>8 días más</b>." },
    { nivel:"Práctica", min:6,
      enun:"Un coche a 90 km/h tarda 2 h 20 min en hacer un trayecto. ¿Cuánto tardará a 105 km/h?",
      pasos:["Paso el tiempo a minutos: 2 h 20 min = 140 min.", cuadro("km/h","Minutos",["90","140"],["105","x"],"","I"),
             "Más velocidad → menos tiempo: <b>I</b>. Le damos la vuelta a la fracción de la <i>x</i>.",
             R`$\dfrac{90}{105} = \dfrac{x}{140} \;\Rightarrow\; x = \dfrac{90 \cdot 140}{105} = 120$`, "120 minutos son 2 horas."],
      res:"Tardará <b>2 horas</b>." },
    { nivel:"Problema", min:6,
      enun:"Un reloj se adelanta 5 minutos cada 12 horas.<br><b>a)</b> ¿Cuánto se adelanta en una semana?<br><b>b)</b> ¿Cuántos días tarda en adelantarse 1 hora?",
      pasos:["Doble de tiempo → doble de adelanto: <b>D</b>.",
             R`<b>a)</b> Una semana son $7 \cdot 24 = 168$ horas: $\dfrac{12}{168} = \dfrac{5}{x} \;\Rightarrow\; x = \dfrac{168 \cdot 5}{12} = 70$ minutos`,
             R`<b>b)</b> 1 hora son 60 minutos: $\dfrac{5}{60} = \dfrac{12}{x} \;\Rightarrow\; x = \dfrac{60 \cdot 12}{5} = 144$ horas`, R`En días: $144 : 24 = 6$`],
      res:"a) Se adelanta <b>1 h 10 min</b>.<br>b) Tarda <b>6 días</b>." }
  ],

  /* ===== TAREAS PARA CASA ===== */
  casa: [
    { nivel:"Básico",
      enun:"Una fuente echa 18 litros de agua cada 4 minutos.<br><b>a)</b> ¿Cuántos litros echa en 1 h 10 min?<br><b>b)</b> ¿Cuánto tarda en llenar un barril de 225 litros? Resuélvelo por reducción a la unidad.",
      pasos:[R`En 1 minuto: $18 : 4 = 4,5$ litros`, R`<b>a)</b> 1 h 10 min = 70 min → $70 \cdot 4,5 = 315$ litros`, R`<b>b)</b> $225 : 4,5 = 50$ minutos`],
      res:"a) En 1 h 10 min echa <b>315 litros</b>.<br>b) Tarda <b>50 minutos</b> en llenar el barril." },
    { nivel:"Básico",
      enun:`Completa las tablas. Di si son D o I y escribe la constante.<br><b>a)</b> Sueldo de un trabajo de verano:`+tabla([["Horas","2","","5","","8","","b"],["Sueldo (€)","24","","a","","96","","120"]])+`<b>b)</b> Grifos iguales llenando una piscina:`+tabla([["Grifos","2","","3","","6"],["Horas","9","","a","","b"]]),
      pasos:[R`<b>a)</b> Doble de horas → doble de sueldo: D. Constante (cociente): $\dfrac{24}{2} = 12$ €/h`,
             R`$a = 5 \cdot 12 = 60$ € $\qquad b = 120 : 12 = 10$ horas`,
             R`<b>b)</b> Doble de grifos → mitad de horas: I. Constante (producto): $2 \cdot 9 = 18$`,
             R`$3 \cdot a = 18 \Rightarrow a = 6$ h $\qquad 6 \cdot b = 18 \Rightarrow b = 3$ h`],
      res:"a) Son <b>D</b>, la constante es 12 €/h, a = 60 € y b = 10 horas.<br>b) Son <b>I</b>, la constante es 18, a = 6 horas y b = 3 horas." },
    { nivel:"Consolidación",
      enun:"Un coche consume 6,5 litros de gasolina cada 100 km. ¿Cuántos litros gastará en un viaje de Madrid a Valencia (360 km)? Si el litro cuesta 1,60 €, ¿cuánto costará la gasolina del viaje?",
      pasos:[R`Km → Litros, <b>D</b>: $\dfrac{100}{360} = \dfrac{6,5}{x} \;\Rightarrow\; x = \dfrac{360 \cdot 6,5}{100} = 23,4$ L`,
             R`Litros → €, <b>D</b>: $23,4 \cdot 1,60 = 37,44$ €`,
             String.raw`<b>Otra forma:</b> reducción a la unidad. $6{,}5 : 100 = 0{,}065$ L por km; $360 \cdot 0{,}065 = 23{,}4$ L`],
      res:"En el viaje gastará <b>23,4 litros</b> y la gasolina costará <b>37,44 €</b>." },
    { nivel:"Consolidación",
      enun:"Con 18 tuberías iguales se vacía una balsa en 5 h 20 min. ¿Cuánto se tarda con 24 tuberías?",
      pasos:["5 h 20 min = 5 · 60 + 20 = 320 min", "Más tuberías → menos tiempo: <b>I</b>. Le damos la vuelta a la fracción de la <i>x</i>.",
             R`$\dfrac{18}{24} = \dfrac{x}{320}$. En cruz: $24 \cdot x = 18 \cdot 320 = 5760 \;\Rightarrow\; x = 240$ min`, "240 min = 4 h",
             String.raw`<b>Otra forma:</b> con la constante. $18 \cdot 320 = 5760$; $5760 : 24 = 240$ min`],
      res:"Con 24 tuberías se vacía en <b>4 horas</b>." },
    { nivel:"Problema",
      enun:"El plano de un piso está a escala 1 : 50. En el plano, el salón mide 9 cm de largo y 7 cm de ancho.<br><b>a)</b> ¿Cuáles son sus medidas reales?<br><b>b)</b> ¿Cuántos metros cuadrados tiene el salón?",
      pasos:[R`<b>a)</b> 1 cm del plano son 50 cm reales: $9 \cdot 50 = 450$ cm $= 4,5$ m &nbsp;y&nbsp; $7 \cdot 50 = 350$ cm $= 3,5$ m`,
             R`<b>b)</b> Área $= 4,5 \cdot 3,5 = 15,75$ m²`],
      res:"a) El salón mide <b>4,5 m</b> de largo y <b>3,5 m</b> de ancho.<br>b) El salón tiene <b>15,75 m²</b>." },
    { nivel:"Problema",
      enun:"Viaje de estudios a Londres. Supón que 1 € = 0,85 libras (£).<br><b>a)</b> Cambias 300 € antes de salir. ¿Cuántas libras te dan?<br><b>b)</b> Al volver te sobran 34 £. ¿Cuántos euros son?",
      pasos:["El cambio de moneda es una proporcionalidad <b>directa</b>: el doble de euros, el doble de libras.",
             R`<b>a)</b> De euros a libras, <b>multiplico</b>: $300 \cdot 0,85 = 255$ £`,
             R`<b>b)</b> De libras a euros, <b>divido</b>: $34 : 0,85 = 40$ €`],
      res:"a) Te dan <b>255 £</b>.<br>b) Las 34 £ son <b>40 €</b>." },
    { nivel:"Para pensar",
      enun:"En una bicicleta, el plato (donde están los pedales) tiene 48 dientes y el piñón de la rueda trasera tiene 16.<br><b>a)</b> Por cada vuelta de los pedales, ¿cuántas vueltas da la rueda?<br><b>b)</b> ¿Y si cambias a un piñón de 24 dientes?<br><b>c)</b> ¿Qué marcha es mejor para subir una cuesta? ¿Por qué?",
      pasos:["Por la cadena pasan los mismos dientes en el plato y en el piñón. Más dientes → menos vueltas: <b>I</b> (el producto dientes · vueltas es constante).",
             R`<b>a)</b> $48 \cdot 1 = 16 \cdot x \;\Rightarrow\; x = 3$ vueltas`,
             R`<b>b)</b> $48 \cdot 1 = 24 \cdot x \;\Rightarrow\; x = 2$ vueltas`,
             "<b>c)</b> Con el piñón de 24 la rueda da menos vueltas por pedalada: avanzas menos, pero cuesta menos esfuerzo. Es la marcha para subir."],
      res:"a) La rueda da <b>3 vueltas</b> por cada vuelta de los pedales.<br>b) Con el piñón de 24 dientes la rueda da <b>2 vueltas</b>.<br>c) Hay que poner el <b>piñón de 24</b>." },
    { nivel:"Para pensar",
      enun:"Una empresa de reformas ha pintado 1/4 de un colegio en 5 días, trabajando 6 horas al día. Si a partir de ahora trabaja 9 horas al día, ¿cuántos días tardará en terminar?",
      pasos:[R`<b>1.º</b> Le falta $\dfrac{3}{4}$ del colegio. Si $\dfrac{1}{4}$ son 5 días, $\dfrac{3}{4}$ son $3 \cdot 5 = 15$ días a 6 horas al día.`,
             "<b>2.º</b> Horas al día → Días: 6 → 15 &nbsp;y&nbsp; 9 → <i>x</i>. Más horas al día → menos días: <b>I</b>.",
             R`$\dfrac{6}{9} = \dfrac{x}{15} \;\Rightarrow\; x = \dfrac{6 \cdot 15}{9} = 10$`],
      res:"Tardará <b>10 días más</b> en terminar el colegio." }
  ],

  laminas: [
    { portada:true, cuerpo:[
      {html:`<p class="gancho">Si compro el doble, ¿pago el doble?</p>`}
    ]},

    { titulo:"¿Qué es una magnitud?", cuerpo:[
      {def:["Una <b>magnitud</b> es algo que se puede <b>medir o contar</b>: kilos, euros, horas, km/h, número de obreros, litros…"], etq:"Magnitud"},
      {p:"Muchas veces dos magnitudes están relacionadas: si cambia una, cambia la otra."},
      {cols:[
        [{nota:["🍊 Los <b>kilos</b> de naranjas y el <b>precio</b> que pagas."], etq:"Ejemplo"}],
        [{nota:["👷 Los <b>obreros</b> de una obra y los <b>días</b> que tardan."], etq:"Ejemplo"}]
      ]},
      {p:"Vamos a ver <b>cómo</b> cambian: ¿a la vez y en la misma proporción?, ¿una sube y la otra baja?, ¿o sin ninguna regla?"}
    ]},

    { titulo:"Magnitudes directamente proporcionales (D)", cuerpo:[
      {def:["Dos magnitudes son <b>directamente proporcionales</b> si al multiplicar una por un número, la otra queda <b>multiplicada por el mismo número</b>.",
            "<b>doble → doble &nbsp;·&nbsp; triple → triple &nbsp;·&nbsp; mitad → mitad</b>"], etq:"Directamente proporcionales (D)"},
      {html:tabla([["Kilos","1","×2 →","2","×2 →","4","×3 →","12"],["Precio (€)","3","×2 →","6","×2 →","12","×3 →","36"]])},
      {p:"Doble de kilos ⟹ doble de precio. Triple de kilos ⟹ triple de precio."}
    ]},

    { titulo:"En una directa, el cociente es constante", cuerpo:[
      {prop:[R`Si a un valor $a$ le corresponde $b$, y a $c$ le corresponde $d$, el <b>cociente</b> siempre es el mismo:`,
             {formula:R`\frac{b}{a} = \frac{d}{c} = k`},
             "Ese número <b>k</b> es la <b>constante de proporcionalidad</b>."], etq:"Constante (D)"},
      {ej:{enun:"Kilos: 2 y 5. Precio: 4,80 € y 12 €. ¿Cuál es la constante? ¿Qué significa?",
        pasos:[R`$\dfrac{4,80}{2} = 2,40 \qquad \dfrac{12}{5} = 2,40$`, "La constante <b>siempre lleva unidades y significado</b>: 2,40 €/kg"],
        res:"La constante es <b>2,40 €/kg</b>: cada kilo cuesta 2,40 €."}}
    ]},

    { titulo:"Magnitudes inversamente proporcionales (I)", cuerpo:[
      {def:["Dos magnitudes son <b>inversamente proporcionales</b> si al multiplicar una por un número, la otra queda <b>dividida entre ese número</b>.",
            "<b>doble → mitad &nbsp;·&nbsp; triple → tercera parte</b>"], etq:"Inversamente proporcionales (I)"},
      {html:tabla([["Obreros","2","×2 →","4","×2 →","8"],["Días","12",": 2 →","6",": 2 →","3"]])},
      {p:"Doble de obreros ⟹ mitad de días."}
    ]},

    { titulo:"En una inversa, el producto es constante", cuerpo:[
      {prop:["Ahora lo que no cambia es el <b>producto</b>:",
             {formula:R`a \cdot b = c \cdot d = k`}], etq:"Constante (I)"},
      {ej:{enun:"Pintores: 3, 6 y 9. Días: 12, 6 y 4. ¿Cuál es la constante? ¿Qué significa?",
        pasos:[R`$3 \cdot 12 = 36 \qquad 6 \cdot 6 = 36 \qquad 9 \cdot 4 = 36$`, "Siempre 36: un solo pintor tardaría 36 días."],
        res:"La constante es <b>36</b>: un pintor solo tardaría 36 días."}},
      {aviso:["En una inversa <b>no</b> se comprueba con cocientes: 12 : 3 = 4 y 6 : 6 = 1 no coinciden. Hay que multiplicar."]}
    ]},

    { titulo:"Cuidado: no siempre son proporcionales (N)", cuerpo:[
      {aviso:["Que las dos crezcan a la vez <b>no basta</b>. Tiene que ser «doble → doble»."], etq:"⚠️ «A más, más» no es suficiente"},
      {ej:{etq:"🚕 Un taxi", enun:"Un taxi cobra 3 € al subir y 1 € por cada km. ¿Son proporcionales los km y el precio?",
        pasos:["1 km → 3 + 1 = 4 € &nbsp;·&nbsp; 2 km → 3 + 2 = 5 €", "Doble de km, pero no doble de precio (5 ≠ 8)"],
        res:"<b>No</b> son proporcionales: el precio no se duplica al duplicar los km."}},
      {nota:["La edad y la altura de una persona crecen juntas, pero a los 10 años no mides el doble que a los 5. Tampoco son proporcionales."]}
    ]},

    { titulo:"¿D, I o N? Cómo decidirlo", cuerpo:[
      {prop:["Imagina que una magnitud se hace el <b>doble</b>. ¿Qué le pasa a la otra?",
             "<b>el doble → D</b> &nbsp;·&nbsp; <b>la mitad → I</b> &nbsp;·&nbsp; <b>ninguna de las dos → N</b>"], etq:"La pregunta clave"},
      {ej:{etq:"✍️ Practicamos", enun:"¿D, I o N?",
        pasos:["Litros de agua y lo que pesa el agua → <b>D</b>",
               "Grifos iguales abiertos y tiempo en llenar una piscina → <b>I</b>",
               "Velocidad de un tren y tiempo de un viaje → <b>I</b>",
               "Nota de un examen y horas que has dormido → <b>N</b>"]}}
    ]},

    { titulo:"Regla de tres simple directa", cuerpo:[
      {ej:{enun:"4 kg de naranjas cuestan 6 €. ¿Cuánto cuestan 10 kg?",
        pasos:[cuadro("Kilos","Precio (€)",["4","6"],["10","x"],"","D"),
               "Si los kilos se duplican, el precio se duplica: <b>DIRECTA (D)</b>.",
               R`Escribo las fracciones tal como están en el cuadro: $\dfrac{4}{10} = \dfrac{6}{x}$`,
               R`En cruz: $x = \dfrac{10 \cdot 6}{4} = \dfrac{60}{4} = 15$`],
        res:"10 kg de naranjas cuestan <b>15 €</b>."}}
    ]},

    { titulo:"Otra forma: reducción a la unidad", cuerpo:[
      {def:["Primero calculo cuánto vale <b>1</b> y después multiplico."], etq:"Reducción a la unidad"},
      {ej:{enun:"4 kg de naranjas cuestan 6 €. ¿Cuánto cuestan 10 kg?",
        pasos:[R`1 kg cuesta $\dfrac{6}{4} = 1,50$ €`, R`10 kg cuestan $10 \cdot 1,50 = 15$ €`],
        res:"10 kg de naranjas cuestan <b>15 €</b>, lo mismo que con la regla de tres."}},
      {nota:["El valor de 1 kg (1,50 €/kg) es justo la <b>constante de proporcionalidad</b>."]}
    ]},

    { titulo:"Regla de tres simple inversa", cuerpo:[
      {ej:{enun:"6 obreros tardan 15 días en hacer una obra. ¿Cuánto tardarán 9 obreros?",
        pasos:[cuadro("Obreros","Días",["6","15"],["9","x"],"","I"),
               "Si los obreros se duplican, los días se reducen a la mitad: <b>INVERSA (I)</b>.",
               R`<b>Le damos la vuelta</b> a la fracción de los días: $\dfrac{15}{x} \to \dfrac{x}{15}$`,
               R`$\dfrac{6}{9} = \dfrac{x}{15} \;\Rightarrow\; x = \dfrac{6 \cdot 15}{9} = \dfrac{90}{9} = 10$`,
               "Comprueba: con más obreros tienen que tardar menos. 10 < 15 ✓"],
        res:"9 obreros tardan <b>10 días</b> en hacer la obra."}}
    ]},

    { titulo:"La inversa por reducción a la unidad", cuerpo:[
      {ej:{enun:"6 obreros tardan 15 días. ¿Cuánto tardarán 9 obreros?",
        pasos:[R`Un obrero solo tardaría 6 veces más: $6 \cdot 15 = 90$ días`,
               R`9 obreros tardan 9 veces menos: $90 : 9 = 10$ días`],
        res:"9 obreros tardan <b>10 días</b> en hacer la obra."}},
      {aviso:[R`Si en una inversa no le das la vuelta: $\dfrac{6}{9} = \dfrac{15}{x}$ → $x = 22,5$ días. ¡Más obreros y más días! Por eso hay que comprobar siempre si tiene sentido.`]}
    ]},

    { titulo:"Problema: la receta de crepes", cuerpo:[
      {ej:{etq:"✍️ Problema resuelto", enun:"Una receta de crepes para 4 personas lleva 250 g de harina y 500 ml de leche. ¿Qué cantidades necesitas para 10 personas?",
        pasos:["Personas → Harina: doble de personas, doble de harina: <b>D</b>.",
               R`$\dfrac{4}{10} = \dfrac{250}{x} \;\Rightarrow\; x = \dfrac{10 \cdot 250}{4} = 625$ g de harina`,
               R`Leche: $\dfrac{4}{10} = \dfrac{500}{y} \;\Rightarrow\; y = \dfrac{10 \cdot 500}{4} = 1250$ ml`,
               "<b>Otra forma:</b> 10 personas son 2,5 veces 4 personas → todo se multiplica por 2,5."],
        res:"Para 10 personas necesito <b>625 g</b> de harina y <b>1,25 L</b> de leche."}}
    ]},

    { titulo:"Escalas: los planos y los mapas", cuerpo:[
      {def:["La <b>escala</b> es la razón entre una medida del plano y la medida real, en la <b>misma unidad</b>.",
            "Escala <b>1 : 50 000</b> → 1 cm del mapa son 50 000 cm reales (500 m)."], etq:"Escala"},
      {formula:R`\text{Real} = \text{plano} \cdot 50\,000 \qquad \text{Plano} = \text{real} : 50\,000`},
      {ej:{enun:"En un mapa a escala 1 : 50 000, dos pueblos están a 6 cm. ¿Qué distancia real hay?",
        pasos:[R`$6 \cdot 50\,000 = 300\,000$ cm`, "Paso a km: 100 000 cm = 1 km → 300 000 cm = 3 km"],
        res:"Los dos pueblos están a <b>3 km</b> de distancia."}}
    ]},

    { titulo:"Escalas: del real al plano y calcular la escala", cuerpo:[
      {cols:[
        [{ej:{etq:"✍️ Del real al plano", enun:"Una habitación mide 5 m. ¿Cuánto medirá en un plano a escala 1 : 200?",
          pasos:["Misma unidad: 5 m = 500 cm", R`$500 : 200 = 2,5$`], res:"En el plano, la habitación medirá <b>2,5 cm</b>."}}],
        [{ej:{etq:"✍️ Calcular la escala", enun:"Dos pueblos a 2 km aparecen a 4 cm en un mapa. ¿Cuál es la escala?",
          pasos:["Misma unidad: 2 km = 200 000 cm", R`$200\,000 : 4 = 50\,000$`], res:"La escala del mapa es <b>1 : 50 000</b>."}}]
      ]},
      {nota:["La escala siempre se escribe <b>1 : número</b>, con el plano y la realidad en la misma unidad."]}
    ]},

    { titulo:"Cambio de moneda (divisas)", cuerpo:[
      {def:["Cambiar euros por otra moneda es una proporcionalidad <b>directa</b>: el doble de euros, el doble de dólares.",
            "Si <b>1 € = 1,10 $</b> (tipo de cambio): de euros a dólares, <b>multiplico</b>; de dólares a euros, <b>divido</b>."], etq:"Divisas"},
      {cols:[
        [{ej:{etq:"✍️ € → $", enun:"¿Cuántos dólares son 250 €?", pasos:[R`$250 \cdot 1,10 = 275$`], res:R`250 € son <b>275 $</b>.`}}],
        [{ej:{etq:"✍️ $ → €", enun:"¿Cuántos euros son 88 $?", pasos:[R`$88 : 1,10 = 80$`], res:R`88 $ son <b>80 €</b>.`}}]
      ]},
      {nota:["Comprueba: como 1 € vale más de 1 $, siempre te dan <b>más dólares</b> que euros entregas."]}
    ]},

    { titulo:"🪄 Trucos para ir más rápido", cuerpo:[
      {truco:[R`<b>¿D o I? Piensa en las pizzas de tu cumpleaños.</b> Si compras el doble de pizzas, ¿pagas el doble? Sí → <b>D</b>. Si invitas al doble de amigos, ¿te tocan más o menos porciones? Menos → <b>I</b>.`], etq:"🪄 Truco 1"},
      {truco:[R`<b>En el súper la constante ya viene escrita:</b> la etiqueta pone el «precio por kilo» o «por litro». Es la reducción a la unidad hecha: sirve para comparar el paquete pequeño con el grande.`], etq:"🪄 Truco 2"},
      {truco:[R`<b>Escalas sin liarte con los ceros:</b> 1 : 100 000 → 1 cm = 1 km · 1 : 50 000 → 1 cm = 500 m · 1 : 25 000 → 1 cm = 250 m (los mapas de senderismo).`], etq:"🪄 Truco 3"}
    ]},

    { titulo:"⚠️ Errores típicos", cuerpo:[
      {aviso:["<b>Pensar que «a más, más» siempre es D</b> (el taxi) o que «a más, menos» siempre es I: hay que comprobar «doble → doble» o «doble → mitad»."], etq:"⚠️ Error 1"},
      {aviso:["<b>En una inversa, no darle la vuelta</b> a la fracción de la <i>x</i>: sale un resultado sin sentido (más obreros y más días)."], etq:"⚠️ Error 2"},
      {aviso:["<b>Mezclar unidades</b>: minutos con horas, gramos con kilos, cm del mapa con km reales."], etq:"⚠️ Error 3"}
    ]},

    { titulo:"📝 Resumen", cuerpo:[
      {resumen:[{cols:[
        ["<b>D</b>: doble → doble. Cociente constante $\\dfrac{b}{a} = k$. La fracción se queda igual.".replace(/\\\\/g,"\\"),
         R`<b>I</b>: doble → mitad. Producto constante $a \cdot b = k$. <b>Le damos la vuelta</b> a la fracción de la $x$.`,
         "<b>N</b>: ni doble ni mitad (taxi, edad y altura)."],
        ["<b>Regla de tres:</b> cuadro → ¿D o I? → fracciones → en cruz → ¿tiene sentido?",
         "<b>Reducción a la unidad:</b> cuánto vale 1 y multiplico.",
         "<b>Escala 1 : E:</b> real = plano · E. <b>Divisas:</b> € → otra, multiplico; otra → €, divido."]
      ]}]},
      {estudio:[
        {comp:{q:"3 cuadernos cuestan 4,50 €. ¿Cuánto cuestan 8 cuadernos?", sol:12, unidad:"€",
          explic:R`D: $\dfrac{3}{8} = \dfrac{4,50}{x} \Rightarrow x = \dfrac{8 \cdot 4,50}{3} = 12$ €`, pista:"Más cuadernos, más dinero: la fracción se queda igual."}},
        {comp:{q:"4 pintores tardan 9 días en pintar una casa. ¿Cuánto tardarán 6 pintores?", sol:6, unidad:"días",
          explic:R`I: $\dfrac{4}{6} = \dfrac{x}{9} \Rightarrow x = \dfrac{4 \cdot 9}{6} = 6$ días`, pista:"Más pintores, menos días: dale la vuelta a la fracción de la x."}},
        {comp:{q:"Velocidad de un coche y tiempo de un viaje. ¿Qué tipo de proporcionalidad es?", opciones:["D","I","N"], ok:1,
          explic:"Doble de velocidad → mitad de tiempo: inversa.", pista:"Si vas el doble de rápido, ¿tardas el doble o la mitad?"}},
        {comp:{q:"En un mapa a escala 1 : 100 000 hay 3,5 cm entre dos pueblos. ¿Cuántos km son?", sol:3.5, unidad:"km",
          explic:R`$3,5 \cdot 100\,000 = 350\,000$ cm = 3,5 km`, pista:"Multiplica por 100 000 y recuerda que 100 000 cm = 1 km."}}
      ]}
    ]}
  ]
});
})();
