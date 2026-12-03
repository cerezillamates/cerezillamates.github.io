/* 3.º ESO · Estadística · Apartado 1: Población, muestra y caracteres
   Todo en el contexto del ODS 11 (ciudades y comunidades sostenibles). Rehecho el 1-dic-2026: una idea por pantalla,
   definición + ejemplo, sin tarjetas de frases sueltas. */
(function(){
const arbol = `<div class="est-arbol">
  <div class="ea-q">¿Se responde con un <b>número</b> que cuenta o mide algo?</div>
  <div class="ea-ramas">
    <div class="ea-r c-rose"><span class="ea-no">NO</span><b>Cualitativo</b><small>se responde con palabras</small><i>con orden: <b>ordinal</b> (ruido: poco, normal, mucho)<br>sin orden: <b>nominal</b> (medio de transporte)</i></div>
    <div class="ea-r c-sky"><span class="ea-si">SÍ</span><b>Cuantitativo</b><small>¿se cuenta o se mide?</small>
      <div class="ea-sub"><div><span>se cuenta</span><b>Discreto</b><i>árboles de una calle</i></div><div><span>se mide</span><b>Continuo</b><i>minutos de espera</i></div></div></div>
  </div></div>`;

TEMA.registrar({
  num: 1,
  titulo: "Población, muestra y caracteres",
  videos: [
    {t:"Tipos de variables estadísticas", url:"https://www.youtube.com/watch?v=nCszHELuwxk"},
    {t:"Cualitativas, cuantitativas, discretas y continuas", url:"https://www.youtube.com/watch?v=Tb3sgUSd2SQ"}
  ],

  clase: [
    { nivel:"Aplicación", min:5,
      enun:"Para saber cuántos litros de agua gasta al día cada familia del pueblo, el Ayuntamiento mide el consumo de 120 de las 2400 familias. ¿Cuál es la población? ¿Y la muestra? ¿Quién es un individuo? ¿Cuál es el carácter y de qué tipo es?",
      pasos:["Población: las <b>2400 familias</b> del pueblo.", "Muestra: las <b>120 familias</b> que se miden.", "Individuo: <b>cada familia</b>.",
             "Carácter: los litros de agua al día. Se mide: <b>cuantitativo continuo</b>."],
      res:"Población 2400 familias, muestra 120, individuo cada familia y carácter cuantitativo continuo." },
    { nivel:"Aplicación", min:5,
      enun:"Clasifica cada carácter: <b>a)</b> El barrio donde vives <b>b)</b> El número de bicis que hay en tu casa <b>c)</b> Los kilómetros que haces en bici a la semana <b>d)</b> La limpieza de tu calle: mala, regular, buena o excelente <b>e)</b> Los kilos de vidrio que recicla una familia al mes <b>f)</b> El número de la línea de autobús que coges",
      pasos:["<b>a)</b> Cualitativo nominal: palabras sin orden.", "<b>b)</b> Cuantitativo discreto: se cuenta.", "<b>c)</b> Cuantitativo continuo: se mide.",
             "<b>d)</b> Cualitativo ordinal: palabras con orden.", "<b>e)</b> Cuantitativo continuo: se pesa.",
             "<b>f)</b> Cualitativo nominal: el «número» de la línea es un nombre; no tiene sentido sumarlo."],
      res:"Nominales a) y f); ordinal d); discreto b); continuos c) y e)." },
    { nivel:"Práctica", min:5,
      enun:"¿Es representativa la muestra? <b>a)</b> Para saber si los vecinos quieren más carril bici, preguntamos en una tienda de bicis. <b>b)</b> Para medir el ruido del pueblo, medimos en las calles a las 3 de la mañana. <b>c)</b> Para saber cuántas personas viven en cada vivienda, sorteamos 50 viviendas del padrón.",
      pasos:["<b>a)</b> No: en la tienda hay sobre todo ciclistas, que quieren más carril bici. Tiene <b>sesgo</b>.",
             "<b>b)</b> No: de madrugada casi no hay tráfico. Hay que medir a distintas horas.",
             "<b>c)</b> Sí: están elegidas al azar entre todas las viviendas."],
      res:"Solo la c) es representativa." },
    { nivel:"Práctica", min:5,
      enun:"¿Parámetro o estadístico? <b>a)</b> Según el censo, la edad media de todos los vecinos es 43 años. <b>b)</b> De 200 vecinos encuestados, el 62 % usa el autobús. <b>c)</b> Según el inventario, el 100 % de las farolas del pueblo son LED. <b>d)</b> La espera media de 50 viajeros es de 7 minutos.",
      pasos:["Parámetro: sale de <b>toda</b> la población. Estadístico: sale de una <b>muestra</b>.",
             "<b>a)</b> Censo: todos → parámetro. <b>b)</b> 200 vecinos: muestra → estadístico.",
             "<b>c)</b> Inventario de todas las farolas → parámetro. <b>d)</b> 50 viajeros → estadístico."],
      res:"a) y c) parámetros; b) y d) estadísticos." },
    { nivel:"Práctica", min:4,
      enun:"¿Estudiarías a toda la población (censo) o a una muestra? <b>a)</b> Los árboles de las calles de tu barrio <b>b)</b> Qué opinan del metro los 3 millones de habitantes de Madrid <b>c)</b> Cuántas horas duran las farolas LED de un lote antes de fundirse",
      pasos:["<b>a)</b> Censo: son pocas calles y se pueden contar todas.", "<b>b)</b> Muestra: preguntar a 3 millones cuesta demasiado tiempo y dinero.",
             "<b>c)</b> Muestra: para saber cuánto dura una farola hay que gastarla. Si las pruebo todas, no queda ninguna."],
      res:"a) censo; b) y c) muestra." },
    { nivel:"Problema", min:6,
      enun:"Un pueblo tiene 3000 vecinos en tres barrios: Centro 1500, Norte 1000 y Sur 500. Queremos preguntar a 150 vecinos sobre el carril bici. ¿A cuántos de cada barrio, para que la muestra se parezca al pueblo?",
      pasos:["150 de 3000 es el 5 %: $\\dfrac{150}{3000} = 0,05$",
             "Tomo el 5 % de cada barrio: Centro $0,05 \\cdot 1500 = 75$, Norte $0,05 \\cdot 1000 = 50$ y Sur $0,05 \\cdot 500 = 25$",
             "Compruebo: $75 + 50 + 25 = 150$ ✓. Dentro de cada barrio, los sorteo."],
      res:"<b>75</b> del Centro, <b>50</b> del Norte y <b>25</b> del Sur, elegidos al azar." },
    { nivel:"Reto", min:5,
      enun:"La web del Ayuntamiento pone una encuesta: «¿Usas el carril bici?». Responden 400 personas y el 85 % dice que sí. El periódico titula: «El 85 % de los vecinos usa el carril bici». ¿Es correcto?",
      pasos:["Responde quien quiere: los que usan el carril bici tienen más interés en contestar.", "Además, solo responde quien entra en la web del Ayuntamiento.",
             "La muestra no es al azar: tiene sesgo. El 85 % es de los que contestaron, no de todos los vecinos."],
      res:"<b>No</b>: la muestra se elige sola y no representa a todo el pueblo." },
    { nivel:"Problema", min:7,
      enun:"Queremos saber si las calles con más árboles están más frescas en verano. ¿Cuál es la variable independiente y cuál la dependiente? ¿De qué tipo es cada una? ¿Cómo recogerías los datos?",
      pasos:["Lo que pensamos que influye es el número de árboles: <b>independiente</b>. Lo que cambia por él es la temperatura: <b>dependiente</b>.",
             "Árboles: cuantitativa discreta (se cuentan). Temperatura: cuantitativa continua (se mide).",
             "Muestra: unas 30 calles sorteadas de todos los barrios. En cada una cuento los árboles y mido la temperatura <b>el mismo día y a la misma hora</b>, para que solo cambie lo que estudiamos."],
      res:"Independiente: árboles (discreta). Dependiente: temperatura (continua). Calles al azar, medidas a la misma hora." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Población y muestra", cuerpo:[
      {def:["<b>Población</b>: todos los individuos que queremos estudiar.", "<b>Muestra</b>: la parte de la población que estudiamos de verdad.", "<b>Individuo</b>: cada uno de ellos.",
            "<b>Carácter</b> (o variable): lo que estudiamos de cada individuo."], etq:"Definición"},
      {ej:{enun:"El Ayuntamiento quiere saber cuánto tardan en llegar al instituto sus 600 alumnos. Pregunta a 60.",
        pasos:["Población: los 600 alumnos.", "Muestra: los 60 a los que pregunta.", "Individuo: cada alumno. Carácter: los minutos que tarda."], res:"Se estudia a 60 para saber cómo son los 600.", lineal:true}},
      {p:"Si estudiamos a toda la población, es un <b>censo</b>. Se hace cuando son pocos; si son muchos, se usa una muestra."}
    ]},
    { titulo:"Parámetro y estadístico", cuerpo:[
      {def:["<b>Parámetro</b>: un número que resume a toda la población.", "<b>Estadístico</b>: el mismo número calculado con la muestra. Sirve para estimar el parámetro."], etq:"Definición"},
      {ej:{enun:"Población: las ciudades europeas de más de 50 000 habitantes. Muestra: 100 de ellas elegidas al azar.",
        pasos:["Parámetro: el porcentaje de <b>todas</b> esas ciudades que tienen zona de bajas emisiones (ZBE).", "Estadístico: el porcentaje de las <b>100</b> de la muestra que la tienen. Si 38 la tienen, el estadístico es 38 %."],
        res:"Con el 38 % de la muestra estimamos el porcentaje de toda la población.", lineal:true}},
      {p:"Una <b>subpoblación</b> es una parte de la población con algo en común: por ejemplo, las ciudades españolas de más de 50 000 habitantes."}
    ]},
    { titulo:"Variables dependientes e independientes", cuerpo:[
      {def:["Dos variables son <b>dependientes</b> si están relacionadas: cuando cambia una, suele cambiar la otra. Si no tienen relación, son <b>independientes</b>."], etq:"Definición"},
      {cols:[
        [{ej:{etq:"Dependientes", enun:"Habitantes de una ciudad y número de líneas de autobús.", pasos:["Cuantos más habitantes, más líneas suele haber."], res:"Están relacionadas.", lineal:true}}],
        [{ej:{etq:"Independientes", enun:"Color de los autobuses y m² de zona verde de la ciudad.", pasos:["Uno no tiene nada que ver con el otro."], res:"No están relacionadas.", lineal:true}}]
      ]}
    ]},
    { titulo:"Tipos de carácter", cuerpo:[
      {html:arbol},
      {p:"Que la respuesta sea un número no basta: el número de la línea de autobús o el código postal son nombres, y por eso son cualitativos."}
    ]},
    { titulo:"Clasificamos datos del ODS 11", cuerpo:[
      {ej:{enun:"Medio de transporte, número de líneas de autobús de tu calle, minutos de espera en la parada, nivel de contaminación (bajo, medio, alto), metros cuadrados de zona verde por habitante.",
        pasos:["Medio de transporte: palabras sin orden → <b>cualitativo nominal</b>.", "Nivel de contaminación: palabras con orden → <b>cualitativo ordinal</b>.",
               "Líneas de autobús: se cuentan → <b>cuantitativo discreto</b>.", "Minutos de espera y m² de zona verde: se miden → <b>cuantitativo continuo</b>."],
        res:"Un carácter de cada tipo, y dos continuos."}}
    ]},
    { titulo:"Cuantitativos y cualitativos se completan", cuerpo:[
      {p:"Para estudiar el autobús del pueblo hacen falta los dos tipos de datos."},
      {cols:[
        [{def:["Cuántos autobuses pasan al día, cuántos minutos se espera, cuántos viajeros lleva cada línea.","Sirven para <b>medir y comparar</b>."], etq:"Cuantitativos"}],
        [{def:["Qué opinan los viajeros, si el autobús es cómodo, si las paradas son accesibles.","Sirven para saber <b>cómo lo vive la gente</b>."], etq:"Cualitativos"}]
      ]},
      {p:"Con solo números no sabemos qué siente la gente; con solo opiniones no podemos medir. En el trabajo final, recoged de los dos."}
    ]},
    { titulo:"¿Es representativa la muestra?", cuerpo:[
      {def:["Una muestra es <b>representativa</b> si se parece a la población: elegida <b>al azar</b> y con individuos de <b>todos los grupos</b>. Si no, tiene <b>sesgo</b>."], etq:"Definición"},
      {cols:[
        [{ej:{etq:"Con sesgo", enun:"Para saber si la gente usa el autobús, preguntamos en la parada.", pasos:["En la parada solo hay gente que usa el autobús."], res:"No es representativa.", lineal:true}}],
        [{ej:{etq:"Bien elegida", enun:"Para saber cuánto tardan en llegar los alumnos, sorteamos 5 de cada curso.", pasos:["Hay alumnos de todos los cursos, elegidos al azar."], res:"Sí es representativa.", lineal:true}}]
      ]}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Confundir población y muestra</b>: la muestra es solo la parte que estudiamos."], etq:"Error 1"},
      {aviso:["<b>Llamar cuantitativo a todo lo que lleva números</b>: la línea 7 del autobús o el código postal son cualitativos."], etq:"Error 2"},
      {aviso:["<b>Llamar discreto a lo que redondeamos</b>: los minutos o la temperatura se miden; son continuos aunque los apuntemos sin decimales."], etq:"Error 3"}
    ]},
    { titulo:"Resumen", cuerpo:[
      {resumen:[{lista:["Población: todos. Muestra: la parte que estudiamos. Censo: estudiar a todos.",
        "Cualitativo: palabras; ordinal si tienen orden, nominal si no.",
        "Cuantitativo: discreto si se cuenta, continuo si se mide.",
        "Muestra representativa: al azar y con todos los grupos; si no, tiene sesgo.",
        "Parámetro: de la población. Estadístico: de la muestra, para estimar el parámetro."]}]},
      {estudio:[
        {comp:{q:"Medimos el ruido en 30 de las 200 calles del pueblo. Las 30 calles son la…", opciones:["población","muestra"], ok:1, explic:"La muestra es la parte que estudiamos.", pista:"¿Son todas o una parte?"}},
        {comp:{q:"«El número de contenedores de una calle» es un carácter…", opciones:["cualitativo","cuantitativo discreto","cuantitativo continuo"], ok:1, explic:"Se cuenta.", pista:"¿Se cuenta o se mide?"}},
        {comp:{q:"«La calidad del aire: buena, regular o mala» es…", opciones:["nominal","ordinal"], ok:1, explic:"Tiene orden.", pista:"¿Se puede ordenar?"}}
      ]}
    ]}
  ]
});
})();
