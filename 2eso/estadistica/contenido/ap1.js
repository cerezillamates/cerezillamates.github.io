/* 2.º ESO · Estadística · Apartado 1: Población, muestra y variables
   Ejemplos del ODS 11 (manual de la VII Gymkana «La Ciencia de los Datos»): transporte, zonas verdes, basura, ruido. */
(function(){
const tipos = EST.tabla(["Pregunta","Variable","Tipo"],[
  ["¿Cómo vienes al instituto?","medio de transporte","cualitativa nominal"],
  ["¿Qué te parece el carril bici: mal, regular o bien?","opinión","cualitativa ordinal"],
  ["¿Cuántas veces a la semana vienes andando?","días andando","cuantitativa discreta"],
  ["¿Cuántos minutos tardas?","tiempo","cuantitativa continua"]], null, "tw");

TEMA.registrar({
  num: 1,
  titulo: "Población, muestra y variables",
  videos: [
    {t:"Tipos de variables estadísticas", url:"https://www.youtube.com/watch?v=nCszHELuwxk"},
    {t:"Cualitativas, cuantitativas, discretas y continuas", url:"https://www.youtube.com/watch?v=Tb3sgUSd2SQ"}
  ],

  clase: [
    { nivel:"Aplicación", min:4,
      enun:"Para saber cuántos minutos tardan en llegar al instituto sus 600 alumnos, el instituto pregunta a 60. ¿Cuál es la población? ¿Y la muestra? ¿Quién es un individuo? ¿Cuál es la variable?",
      pasos:["Población: <b>los 600 alumnos</b> del instituto (todos los que queremos estudiar).",
             "Muestra: <b>los 60 alumnos</b> a los que se pregunta.",
             "Individuo: <b>cada alumno</b>.",
             "Variable: <b>los minutos que tarda</b> en llegar."],
      res:"Población 600 alumnos, muestra 60 alumnos, individuo cada alumno y variable el tiempo hasta el instituto." },
    { nivel:"Aplicación", min:5,
      enun:"¿Cualitativa o cuantitativa? <b>a)</b> El color de los autobuses <b>b)</b> El número de bicis aparcadas en la puerta <b>c)</b> La temperatura de la plaza a las 12 <b>d)</b> El ruido que notas en tu calle: poco, normal o mucho <b>e)</b> Los kilos de basura de una casa en un día",
      pasos:["Si la respuesta es una <b>palabra</b>, es cualitativa. Si es un <b>número</b> que se cuenta o se mide, es cuantitativa.",
             "<b>a)</b> cualitativa (rojo, verde…)", "<b>b)</b> cuantitativa (se cuenta)", "<b>c)</b> cuantitativa (se mide)",
             "<b>d)</b> cualitativa (poco, normal, mucho)", "<b>e)</b> cuantitativa (se mide)"],
      res:"Cualitativas: a) y d). Cuantitativas: b), c) y e)." },
    { nivel:"Aplicación", min:4,
      enun:"Estas variables son cualitativas. ¿Nominales u ordinales? <b>a)</b> El barrio donde vives <b>b)</b> El nivel de contaminación: bajo, medio o alto <b>c)</b> El medio de transporte <b>d)</b> La limpieza de tu calle: mala, regular, buena o excelente",
      pasos:["<b>Ordinal</b> si las respuestas tienen un orden (de menos a más). <b>Nominal</b> si no lo tienen.",
             "<b>a)</b> nominal: ningún barrio va «antes» que otro.", "<b>b)</b> ordinal: bajo < medio < alto.",
             "<b>c)</b> nominal.", "<b>d)</b> ordinal: de peor a mejor."],
      res:"Nominales: a) y c). Ordinales: b) y d)." },
    { nivel:"Aplicación", min:4,
      enun:"Estas variables son cuantitativas. ¿Discretas o continuas? <b>a)</b> Los árboles de una calle <b>b)</b> Los litros de agua que gasta una casa <b>c)</b> Los minutos esperando el autobús <b>d)</b> Los viajeros de un autobús",
      pasos:["<b>Discreta</b> si se cuenta (1, 2, 3…, sin valores en medio). <b>Continua</b> si se mide (puede valer 12,5 o 12,53).",
             "<b>a)</b> discreta: se cuentan.", "<b>b)</b> continua: se miden (125,4 L).",
             "<b>c)</b> continua: se mide (6,5 min).", "<b>d)</b> discreta: se cuentan."],
      res:"Discretas: a) y d). Continuas: b) y c)." },
    { nivel:"Práctica", min:5,
      enun:"En una encuesta del concurso preguntamos: <b>1)</b> ¿Cómo vienes al instituto? <b>2)</b> ¿Cuántos minutos tardas? <b>3)</b> ¿Cuántos días a la semana vienes en bici? <b>4)</b> ¿Qué te parece el carril bici: mal, regular o bien? Escribe la variable de cada pregunta y su tipo.",
      pasos:[tipos.replace("¿Cómo vienes al instituto?","1)").replace("¿Qué te parece el carril bici: mal, regular o bien?","4)").replace("¿Cuántas veces a la semana vienes andando?","3)").replace("¿Cuántos minutos tardas?","2)").replace("días andando","días en bici")],
      res:"1) nominal, 2) continua, 3) discreta y 4) ordinal." },
    { nivel:"Práctica", min:5,
      enun:"¿Son representativas estas muestras? <b>a)</b> Para saber cuánto deporte hacen los jóvenes del pueblo, preguntamos en el polideportivo. <b>b)</b> Para saber cuánto tardan los alumnos en llegar, sorteamos 3 alumnos de cada clase. <b>c)</b> Para saber si se usa el autobús, preguntamos en la parada.",
      pasos:["Una muestra es <b>representativa</b> si se parece a la población: elegida <b>al azar</b> y con gente de todos los grupos.",
             "<b>a)</b> No: en el polideportivo está la gente que ya hace deporte.",
             "<b>b)</b> Sí: hay alumnos de todas las clases y elegidos al azar.",
             "<b>c)</b> No: en la parada solo está la gente que usa el autobús."],
      res:"Solo la b) es representativa." },
    { nivel:"Práctica", min:5,
      enun:"¿Por qué se usa una muestra y no toda la población? Di en cada caso si preguntarías a todos o a una muestra. <b>a)</b> Cuántas horas dura cada bombilla de una fábrica <b>b)</b> Qué opinan los 47 millones de españoles sobre el transporte público <b>c)</b> Las notas de Matemáticas de tu clase",
      pasos:["<b>a)</b> Muestra: para saber cuánto dura, la bombilla se gasta. Si las pruebo todas, no queda ninguna para vender.",
             "<b>b)</b> Muestra: preguntar a 47 millones cuesta muchísimo dinero y tiempo.",
             "<b>c)</b> A todos: son pocos y las notas ya las tenemos."],
      res:"a) y b) con una muestra; c) a toda la población." },
    { nivel:"Problema", min:6,
      enun:"El Ayuntamiento quiere saber si los 3000 vecinos están contentos con la recogida de basura. Su plan: preguntar a 30 personas a la salida del supermercado un martes a las 11 de la mañana. ¿Qué problemas tiene? Propón un plan mejor.",
      pasos:["A las 11 de un martes casi no hay gente que trabaja ni estudiantes: faltan grupos.",
             "Solo pregunta a gente que va a ese supermercado (puede que vivan cerca, en la misma zona).",
             "30 de 3000 es solo el 1 %: es una muestra pequeña.",
             "Plan mejor: elegir al azar, por ejemplo, 300 vecinos del padrón, de todas las calles y edades, y preguntarles por teléfono o por carta."],
      res:"La muestra no es representativa (una hora, un sitio y pocos). Mejor: muchos más vecinos elegidos al azar de todo el pueblo." },
    { nivel:"Problema", min:5,
      enun:"Marta dice: «El código postal es un número, así que es cuantitativo». ¿Tiene razón? Calcula la «media» de los códigos postales 18001 y 18015. ¿Significa algo?",
      pasos:["$\\dfrac{18\\,001 + 18\\,015}{2} = \\dfrac{36\\,016}{2} = 18\\,008$",
             "18008 no es «el código postal medio»: no tiene sentido sumar códigos postales.",
             "El código postal es una <b>etiqueta</b>, como el nombre de la calle: es <b>cualitativo nominal</b>.",
             "Lo mismo pasa con el dorsal de un jugador o un número de teléfono."],
      res:"No tiene razón: el código postal es <b>cualitativo</b>. Que sea un número no basta: tiene que contar o medir algo." },
    { nivel:"Reto", min:6,
      enun:"Inventa una encuesta de 4 preguntas sobre tu pueblo (ODS 11: transporte, zonas verdes, basura o ruido) que tenga una variable de cada tipo: nominal, ordinal, discreta y continua.",
      pasos:["Nominal: «¿En qué zona del pueblo vives: centro, norte, sur?»",
             "Ordinal: «¿Cómo valoras los parques: mal, regular, bien o muy bien?»",
             "Discreta: «¿Cuántas papeleras hay en tu calle?»",
             "Continua: «¿Cuántos minutos tardas andando hasta el parque más cercano?»"],
      res:"Hay muchas respuestas. Comprueba cada una: ¿palabras o números? ¿Con orden? ¿Se cuenta o se mide?" }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Población y muestra", cuerpo:[
      {p:"Para estudiar algo de un grupo de personas o cosas, primero hay que decir a quién estudiamos."},
      {def:["<b>Población</b>: todos los individuos que queremos estudiar.", "<b>Muestra</b>: la parte de la población a la que preguntamos o medimos.", "<b>Individuo</b>: cada uno de los elementos."], etq:"Definición"},
      {ej:{enun:"Queremos saber cómo vienen al instituto sus 400 alumnos. Preguntamos a 50.",
        pasos:["Población: los 400 alumnos.", "Muestra: los 50 alumnos a los que preguntamos.", "Individuo: cada alumno."],
        res:"Población 400 alumnos, muestra 50 alumnos."}}
    ]},
    { titulo:"¿Es representativa la muestra?", cuerpo:[
      {p:"Con la muestra queremos sacar conclusiones de toda la población. Para eso tiene que parecerse a ella."},
      {def:["Una muestra es <b>representativa</b> si está elegida <b>al azar</b> y tiene individuos de <b>todos los grupos</b> de la población."], etq:"Muestra representativa"},
      {cols:[
        [{p:"<b>No</b> es representativa: preguntar en la parada del autobús si la gente usa el autobús."}],
        [{p:"<b>Sí</b> es representativa: sortear 3 alumnos de cada clase para saber cuánto tardan en llegar."}]
      ]},
      {nota:["Si toda la población es pequeña (las notas de tu clase), se estudia entera y no hace falta muestra."]}
    ]},
    { titulo:"Variables estadísticas", cuerpo:[
      {p:"La <b>variable</b> es lo que estudiamos de cada individuo. Puede ser una palabra o un número."},
      {def:["<b>Cualitativa</b>: se responde con palabras. <b>Nominal</b> si no hay orden (medio de transporte, barrio). <b>Ordinal</b> si hay orden (nivel de contaminación: bajo, medio, alto).",
            "<b>Cuantitativa</b>: se responde con un número. <b>Discreta</b> si se cuenta (número de parques). <b>Continua</b> si se mide (minutos, temperatura, m² de zona verde)."], etq:"Tipos de variables"},
      {html:tipos}
    ]},
    { titulo:"Cómo distingo el tipo", cuerpo:[
      {p:"Me hago dos preguntas, una detrás de otra."},
      {html:`<div class="est-arbol"><p><b>¿Palabras o números?</b></p>
        <p>Palabras → <b>cualitativa</b>. ¿Tienen orden? Sí → <b>ordinal</b>. No → <b>nominal</b>.</p>
        <p>Números → <b>cuantitativa</b>. ¿Se cuenta o se mide? Se cuenta → <b>discreta</b>. Se mide → <b>continua</b>.</p></div>`},
      {ej:{enun:"Los kilos de basura que tira una casa en un día.",
        pasos:["Es un número → cuantitativa.", "Se mide con la báscula (2,3 kg) → continua."], res:"Cuantitativa continua."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Pensar que todo número es cuantitativo</b>: el código postal, el dorsal o el teléfono son etiquetas. No tiene sentido sumarlos: son <b>cualitativos</b>."], etq:"Error 1"},
      {aviso:["<b>Confundir la muestra con la población</b>: la población son todos; la muestra, los que preguntamos."], etq:"Error 2"},
      {aviso:["<b>Creer que cualquier muestra vale</b>: si solo pregunto a un tipo de gente, la conclusión sale mal."], etq:"Error 3"}
    ]},
    { titulo:"Resumen", cuerpo:[
      {resumen:[{lista:["Población: todos. Muestra: los que preguntamos. Individuo: cada uno.",
        "La muestra tiene que ser representativa: al azar y de todos los grupos.",
        "Cualitativa (palabras): nominal (sin orden) u ordinal (con orden).",
        "Cuantitativa (números): discreta (se cuenta) o continua (se mide)."]}]},
      {estudio:[
        {comp:{q:"Preguntamos a 40 de los 500 vecinos. Los 40 son la…", opciones:["población","muestra"], ok:1, explic:"La muestra es la parte a la que preguntamos.", pista:"¿Son todos o una parte?"}},
        {comp:{q:"«El número de papeleras de tu calle» es una variable…", opciones:["cualitativa","cuantitativa discreta","cuantitativa continua"], ok:1, explic:"Se cuenta.", pista:"¿Se cuenta o se mide?"}},
        {comp:{q:"«La limpieza del parque: mala, regular, buena» es…", opciones:["nominal","ordinal"], ok:1, explic:"Tiene orden: de peor a mejor.", pista:"¿Se puede ordenar?"}},
        {comp:{q:"«El tiempo que tardas en llegar al parque» es…", opciones:["discreta","continua"], ok:1, explic:"Se mide.", pista:"¿Se cuenta o se mide?"}}
      ]}
    ]}
  ]
});
})();
