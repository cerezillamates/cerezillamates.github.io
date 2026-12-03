/* 2.º ESO · Estadística · Apartado 1: Población, muestra y variables
   Ejemplos del ODS 11 (manual de la VII Gymkana «La Ciencia de los Datos»): transporte, zonas verdes, basura, ruido. */
(function(){
const puntos = (()=>{ let g = ""; for(let k=0;k<40;k++){ const x = 16 + (k%10)*26, y = 16 + Math.floor(k/10)*30, m = [3,12,17,26,38].includes(k);
  g += `<circle cx="${x}" cy="${y-5}" r="5" style="fill:${m?"#be123c":"#94a3b8"}"/><rect x="${x-7}" y="${y+1}" width="14" height="11" rx="5" style="fill:${m?"#be123c":"#94a3b8"}"/>`; }
  return `<svg viewBox="0 0 270 150" style="width:100%;max-width:17em;display:block;margin:auto;font-family:var(--f-b)">${g}<text x="135" y="144" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--muted)">cada muñeco = 10 alumnos</text></svg>`; })();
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
    { nivel:"Práctica", min:6,
      enun:"Vas a estudiar el uso del carril bici del pueblo. Escribe una pregunta que dé una variable de cada tipo: <b>a)</b> cualitativa nominal <b>b)</b> cualitativa ordinal <b>c)</b> cuantitativa discreta <b>d)</b> cuantitativa continua.",
      pasos:["<b>a)</b> Se responde con palabras sin orden: «¿Para qué usas el carril bici: ir a clase, al trabajo, pasear…?»",
             "<b>b)</b> Palabras con orden: «¿Te sientes seguro en el carril bici: nada, poco, bastante o mucho?»",
             "<b>c)</b> Un número que se cuenta: «¿Cuántos días a la semana usas el carril bici?»",
             "<b>d)</b> Un número que se mide: «¿Cuántos kilómetros recorres al día?» o «¿Cuántos minutos tardas?»"],
      res:"Hay muchas respuestas buenas: lo importante es que cada pregunta se responda como pide su tipo." },
    { nivel:"Práctica", min:5,
      enun:"¿Son representativas estas muestras? <b>a)</b> Para saber cuánto deporte hacen los jóvenes del pueblo, preguntamos en el polideportivo. <b>b)</b> Para saber cuánto tardan los alumnos en llegar, sorteamos 3 alumnos de cada clase. <b>c)</b> Para saber si se usa el autobús, preguntamos en la parada.",
      pasos:["Una muestra es <b>representativa</b> si se parece a la población: elegida <b>al azar</b> y con gente de todos los grupos.",
             "<b>a)</b> No: en el polideportivo está la gente que ya hace deporte.",
             "<b>b)</b> Sí: hay alumnos de todas las clases y elegidos al azar.",
             "<b>c)</b> No: en la parada solo está la gente que usa el autobús."],
      res:"Solo la b) es representativa." },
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
    { nivel:"Problema", min:7,
      enun:"Un instituto tiene 600 alumnos: 180 de 1.º, 150 de 2.º, 150 de 3.º y 120 de 4.º. Queremos preguntar a 60 sobre cómo vienen a clase. ¿A cuántos de cada curso preguntamos para que la muestra se parezca al instituto? ¿Cómo los elegimos?",
      pasos:["60 de 600 es la décima parte: $\\dfrac{60}{600} = 0,1$",
             "De cada curso, la décima parte: 1.º $180 \\cdot 0,1 = 18$; 2.º $150 \\cdot 0,1 = 15$; 3.º 15; 4.º $120 \\cdot 0,1 = 12$",
             "Compruebo: $18 + 15 + 15 + 12 = 60$ ✓",
             "Dentro de cada curso, los elegimos <b>al azar</b> (por sorteo con la lista de clase)."],
      res:"18 de 1.º, 15 de 2.º, 15 de 3.º y 12 de 4.º, sorteados en cada curso." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Población y muestra", cuerpo:[
      {p:"Queremos saber cómo vienen al instituto sus 400 alumnos. No preguntamos a todos: preguntamos a 50."},
      {cols:[
        [{html:puntos}],
        [{html:`<p><span class="boc">Población: <b>los 400 alumnos</b>, todos los que queremos estudiar</span></p><p><span class="boc" style="border-color:#be123c;background:#ffe4e6;color:#9f1239">Muestra: <b>los 50</b> a los que preguntamos</span></p><p><span class="boc" style="border-color:#94a3b8;background:#f1f5f9;color:#334155">Individuo: <b>cada alumno</b></span></p>`}]
      ], cols2:true}
    ]},
    { titulo:"¿Es representativa la muestra?", cuerpo:[
      {p:"La muestra tiene que parecerse a la población: elegida <b>al azar</b> y con gente de <b>todos los grupos</b>."},
      {cols:[
        [{aviso:["Preguntar en la parada del autobús si la gente usa el autobús."], etq:"No es representativa"}],
        [{def:["Sortear 3 alumnos de cada clase para saber cuánto tardan en llegar."], etq:"Sí es representativa"}]
      ]},
      {p:"Si la población es pequeña (los árboles de tu calle), se estudia entera: es un <b>censo</b>."}
    ]},
    { titulo:"Variables estadísticas", cuerpo:[
      {p:"La <b>variable</b> es lo que preguntamos o medimos a cada individuo. Estas son las respuestas de Lucía:"},
      {html:EST.desliza({cab:["Pregunta","Lucía","Tipo de variable"],
        filas:[["¿Cómo vienes al instituto?","andando",["cualitativa <b>nominal</b>",1]],
               ["¿Qué te parece el carril bici?","regular",["cualitativa <b>ordinal</b>",2]],
               ["¿Cuántos días vienes andando?","4",["cuantitativa <b>discreta</b>",3]],
               ["¿Cuántos minutos tardas?","12,5",["cuantitativa <b>continua</b>",4]]],
        pasos:["Unas respuestas son palabras y otras, números.",
               "Responde con una palabra y no hay orden entre «andando», «bus» o «coche».",
               "Palabra, pero con orden: mal, regular, bien.",
               "Es un número que se <b>cuenta</b>: 0, 1, 2… días. No puede ser 4,5.",
               "Es un número que se <b>mide</b> con el reloj: puede ser 12,5 minutos."]})}
    ]},
    { titulo:"Cómo distingo el tipo", cuerpo:[
      {p:"Me hago dos preguntas, una detrás de otra."},
      {html:`<div class="est-arbol">
  <div class="ea-q">¿Se responde con un <b>número</b> que cuenta o mide algo?</div>
  <div class="ea-ramas">
    <div class="ea-r c-rose"><span class="ea-no">NO</span><b>Cualitativa</b><small>se responde con palabras</small><i>con orden: <b>ordinal</b> (ruido: poco, normal, mucho)<br>sin orden: <b>nominal</b> (medio de transporte)</i></div>
    <div class="ea-r c-sky"><span class="ea-si">SÍ</span><b>Cuantitativa</b><small>¿se cuenta o se mide?</small>
      <div class="ea-sub"><div><span>se cuenta</span><b>Discreta</b><i>árboles de una calle</i></div><div><span>se mide</span><b>Continua</b><i>minutos de espera</i></div></div></div>
  </div></div>`},
      {ej:{enun:"Los kilos de basura que tira una casa en un día.",
        pasos:["Es un número → cuantitativa.", "Se mide con la báscula (2,3 kg) → continua."], res:"Cuantitativa continua."}}
    ]},
    { titulo:"Cuantitativas y cualitativos se completan", cuerpo:[
      {p:"Para estudiar el autobús del pueblo hacen falta los dos tipos de datos."},
      {cols:[
        [{def:["Cuántos autobuses pasan al día, cuántos minutos se espera, cuántos viajeros lleva cada línea.","Sirven para <b>medir y comparar</b>."], etq:"Cuantitativas"}],
        [{def:["Qué opinan los viajeros, si el autobús es cómodo, si las paradas son accesibles.","Sirven para saber <b>cómo lo vive la gente</b>."], etq:"Cualitativas"}]
      ]},
      {p:"Con solo números no sabemos qué siente la gente; con solo opiniones no podemos medir. En el trabajo final, recoged de los dos."}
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
