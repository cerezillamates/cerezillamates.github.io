/* 2.º ESO · Estadística · SITUACIÓN DE APRENDIZAJE «Datos de nuestro pueblo (ODS 11)»
   Concurso: VII Gymkana «La Ciencia de los Datos» (UC3M), ODS 11. En 2.º el producto final es una PRESENTACIÓN
   en clase (sin vídeo). Todo se hace en clase; lo que no se termine, en casa.
   Del manual: las etapas de la ciencia de datos, Marta González, los tipos de datos y las bases de datos. */
(function(){
const F = EST.F;
const min = [5,7,8,10,10,12,12,12,15,15,18,20,20,22,25,25,28,30,32,34], MIN = min;
const flujo = `<div class="sa-flujo">${[
  ["1","Pregunta y datos","encuesta, medir, contar o descargar"],
  ["2","La tabla","nᵢ, fᵢ y %"],
  ["3","El gráfico","el que toca, con título y ejes"],
  ["4","Las medidas","media, mediana, moda y rango"],
  ["5","Concluir y proponer","con números y una mejora para el pueblo"]].map(([n,t,d])=>`<div><b>${n}</b><span>${t}</span><i>${d}</i></div>`).join("<em>→</em>")}</div>`;
const grupos = EST.tabla(["Grupo","Pregunta","Qué recogéis","ODS 11"],[
  ["1","¿Se puede venir andando al instituto?","Minutos que tardáis y cómo venís","11.2 transporte"],
  ["2","¿Cuánto tráfico pasa por la puerta del instituto?","Coches que pasan en 5 minutos (20 recuentos) y cuántas personas van en cada coche","11.6 aire"],
  ["3","¿Cuánta basura tiramos en clase?","Gramos de cada tipo de basura al día","11.6 residuos"],
  ["4","¿Cómo es nuestra calle?","Papeleras, árboles, bancos y farolas de 15 calles o más","11.3 y 11.7 barrio"]], null, "tw");
const diapos = `<div class="sa-diapos">${[
  ["1. Título","la pregunta, el grupo y el pueblo"],
  ["2. Por qué","qué tiene que ver con el ODS 11"],
  ["3. Los datos","cuántos, cómo y cuándo los recogimos"],
  ["4. La tabla","con $n_i$, $f_i$ y %"],
  ["5. El gráfico","el que toca, con título"],
  ["6. Las medidas","media, mediana, moda y rango, explicadas"],
  ["7. Conclusiones","tres frases con números"],
  ["8. Propuesta","una mejora para el pueblo"]].map(([t,d])=>`<div class="sa-d"><b>${t}</b><small>${d}</small></div>`).join("")}</div>`;
const rubrica = EST.tabla(["Se evalúa","Cuenta"],[
  ["Los datos: cuántos, cómo y cuándo","20 %"],["La tabla y el gráfico, bien hechos","25 %"],
  ["Las medidas, bien calculadas y explicadas en el contexto","25 %"],["Conclusiones con números y una propuesta","15 %"],
  ["La presentación: clara, 5 minutos y habla todo el grupo","15 %"]], null, "tw");
const sesiones = EST.tabla(["Sesión","En clase"],[
  ["1","La pregunta y la encuesta (o cómo vais a medir). Recogéis los datos: mínimo 20 por variable. El grupo 2 hace 20 recuentos de 5 minutos; el grupo 4, con todas las calles que podáis (mínimo 15)."],
  ["2","La tabla y el gráfico (pasos 2 y 3), con la hoja de cálculo."],
  ["3","Las medidas y las conclusiones (pasos 4 y 5). Comprobad las cuentas con la calculadora del trabajo (web)."],
  ["4","Montar la presentación: 8 diapositivas."],
  ["5","Presentamos: 5 minutos por grupo."]], null, "tw");

TEMA.registrar({
  num: "SA", pref: "SA", seccion: "Situación de aprendizaje",
  titulo: "Datos de nuestro pueblo (ODS 11)",
  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"De dónde sale el trabajo", cuerpo:[
      {p:"El trabajo sale de la <b>VII Gymkana «La Ciencia de los Datos»</b> de la Universidad Carlos III. El tema es el <b>ODS 11: ciudades y comunidades sostenibles</b>: que en el pueblo se pueda vivir bien, moverse sin contaminar, tener zonas verdes y menos basura. En 2.º <b>no nos presentamos al concurso</b>: es un trabajo de clase."},
      {p:"Este año está dedicada a <b>Marta González</b>, investigadora de la Universidad de Berkeley. Estudia con datos cómo nos movemos por las ciudades, para decidir dónde poner una parada de autobús o un carril bici."},
      {def:["En grupos, recogéis <b>datos reales del pueblo</b>, los estudiáis y los contáis en una <b>presentación de 5 minutos</b> en clase."], etq:"Nuestro trabajo"}
    ]},
    { titulo:"Cómo trabaja un científico de datos", cuerpo:[
      {p:"Siempre los mismos pasos. Son los que vais a seguir vosotros."},
      {html:flujo},
    ]},
    { titulo:"Los grupos", cuerpo:[ {html:grupos} ]},
    { titulo:"Otras preguntas para elegir", cuerpo:[
      {p:"Como en 2.º no vamos a concurso, un grupo puede cambiar su pregunta por una de estas. Todas se miden con un cronómetro, una cinta métrica, el móvil o una encuesta."},
      {lista:["¿Cuántas horas dormimos entre semana y cuántas el fin de semana?",
        "¿Cuánto tardamos en llegar al instituto según cómo venimos?",
        "¿Cuántos minutos al día pasamos con el móvil? Se mira en el tiempo de pantalla.",
        "¿Cuánto mide la cuarta de la mano comparada con la altura?",
        "¿Cuántos segundos aguantamos sin parpadear? ¿Cuál es nuestro tiempo de reacción atrapando una regla al vuelo?",
        "¿Cuántos pasos damos en el recreo? Lo cuenta el móvil.",
        "¿Cuántos libros leemos al año? ¿Cuántos mensajes recibimos en una hora?",
        "¿Cuánto pesa la mochila cada día de la semana?"]},
      {p:"Los pasos son los mismos: la pregunta y los datos, la tabla, el gráfico, las medidas y las conclusiones."}
    ]},
    { titulo:"Mi trabajo: la pregunta y los datos", cuerpo:[
      {p:"Os enseño el mío entero. Pregunté a <b>20 compañeros de 2.º</b>: ¿cuántos minutos tardas en llegar al instituto? ¿Cómo vienes?"},
      {html:EST.tabla(["Variable","Tipo","Respuestas"],[
        ["Minutos hasta el instituto","cuantitativa continua",min.join(", ")],
        ["Cómo vienes","cualitativa nominal","a pie 9, autobús 5, coche 4, bici 2"]], null, "tw")},
      {p:"Los 4 que vienen en coche tardan 8, 12, 20 y 28 minutos."}
    ]},
    { titulo:"El transporte: tabla y sectores", cuerpo:[
      {p:"Cómo vienen mis 20 compañeros."},
      {html:EST.tablaFrec({valores:["A pie","Autobús","Coche","Bici"], ns:[9,5,4,2], cols:["n","f","%","ang"], xi:"Transporte", X:"cómo vienes al instituto (cualitativa)", nombre:"compañeros",
        lado:EST.sectores(["A pie","Autobús","Coche","Bici"],[9,5,4,2]),
        fin:"Moda: a pie, casi la mitad (45 %). No hay media: es cualitativa."})}
    ]},
    { titulo:"Los minutos: el histograma", cuerpo:[
      {p:"Los minutos tienen muchos valores distintos: para el gráfico los agrupo de 10 en 10."},
      {html:EST.tablaFrec({datos:MIN, intervalos:[[0,10],[10,20],[20,30],[30,40]], cols:["n","%"], xi:"Minutos", nombre:"compañeros",
        lado:EST.histo(["0","10","20","30","40"],[3,8,6,3],{titulo:"minutos hasta el instituto"}),
        fin:"El intervalo con más compañeros es [10, 20). Las barras van pegadas porque los minutos siguen sin saltos."})}
    ]},
    { titulo:"Los minutos: las medidas", cuerpo:[
      {html:EST.desliza({datos:MIN, cab:["Medida","Cuenta","Resultado"],
        filas:[[["Media",1],["$\\frac{360}{20}$",1],["18 min",1]],
               [["Mediana",2],["lugares 10.º y 11.º: $\\frac{15 + 18}{2}$",2],["16,5 min",2]],
               [["Moda",3],["el 12 sale 3 veces",3],["12 min",3]],
               [["Rango",4],["$34 - 5$",4],["29 min",4]],
               [["Menos de 20 min",5],["$\\frac{11}{20} = 0,55$",5],["55 %",5]]],
        marcas:{3:12},
        pasos:["Mis 20 datos, ya ordenados (minutos hasta el instituto).",
               "Media: sumo todos, 360, y divido entre 20.",
               "Mediana: $N = 20$ es par; en el centro están el 10.º (15) y el 11.º (18).",
               "Moda: el 12 es el que más se repite.",
               "Rango: el mayor menos el menor.",
               "Tardan menos de 20 minutos 11 compañeros de 20."]})}
    ]},
    { titulo:"Mis conclusiones y mi propuesta", cuerpo:[
      {def:[{lista:["El <b>55 %</b> tarda menos de 20 minutos: el instituto está cerca para la mayoría.",
        "El <b>20 %</b> viene en coche, y la mitad de ellos (2) tarda menos de 15 minutos.",
        "La media (18 min) es mayor que la mediana (16,5 min): hay unos pocos que tardan mucho (30 o más)."]}], etq:"Conclusiones"},
      {prop:["Un paso de peatones en la calle del polideportivo y un aparcabicis en la puerta.", "Si esos 2 compañeros vinieran andando, «a pie» pasaría del 45 % al 55 %."], etq:"Propuesta"}
    ]},
    { titulo:"Mi presentación", cuerpo:[
      {p:"Ocho diapositivas, una idea en cada una. Mucho gráfico y poco texto: lo explicáis hablando."},
      {html:diapos}
    ]},
    { titulo:"Las sesiones", cuerpo:[
      {html:sesiones},
      {aviso:["Todo se hace en clase. Lo que vuestro grupo no termine, lo termina en casa para la sesión siguiente."], etq:"En clase"}
    ]},
    { titulo:"Cómo se evalúa", cuerpo:[ {html:rubrica} ]},
    { titulo:"Las herramientas", cuerpo:[
      {cols:[
        [{p:"<b>La calculadora del trabajo (web)</b>: escribís los datos y salen la tabla, las medidas y los gráficos."}, {html:`<p><a class="btn main" href="situacion.html">Abrir la calculadora del trabajo</a></p>`}],
        [{p:"<b>La hoja de cálculo</b> (Google o Excel), como en el apartado 6. Los gráficos se copian en la presentación."}, {html:`<p><a class="btn" href="index.html#6-ficha-1">Apartado 6</a></p>`}]
      ]},
      {p:"La calculadora del trabajo sirve para comprobar las cuentas y ver los gráficos. Los gráficos que van en la presentación se hacen con la hoja de cálculo."},
      {p:"Si un grupo no puede recoger datos, puede usar datos oficiales (INE, Eurostat, datos abiertos de Madrid). Están en el apartado 6."}
    ]},
    { titulo:"Para qué sirven los datos en un pueblo", cuerpo:[
      {html:EST.tabla(["Tema del ODS 11","Qué datos","Para decidir…"],[
        ["Movilidad y transporte","viajeros, esperas, atascos, uso de la bici","rutas y frecuencias del autobús, carriles bici"],
        ["Contaminación","sensores de aire, ruido y temperatura","qué zonas necesitan árboles o menos tráfico"],
        ["Zonas verdes","parques por barrio, m² por habitante","dónde hace falta un parque nuevo"],
        ["Vivienda","alquileres, ingresos, viviendas vacías","ayudas y dónde construir"],
        ["Residuos","kilos de basura, reciclaje, contenedores","rutas de recogida y campañas de reciclaje"]], null, "tw")},
      {p:"Y después de una mejora (una línea de autobús nueva, un parque), se recogen datos otra vez para <b>comprobar si ha funcionado</b>."}
    ]},
    { titulo:"Datos con responsabilidad", cuerpo:[
      {def:["<b>Que sean fiables</b>: de dónde salen, cuántos son y cuándo se tomaron.", "<b>Sin conclusiones precipitadas</b>: con 10 datos no se puede hablar de todo el pueblo.",
            "<b>Privacidad</b>: la encuesta es anónima; no se publican nombres ni direcciones.", "<b>Pensar en todos</b>: mayores, niños, personas con discapacidad, los que no tienen móvil…"], etq:"Cuatro reglas"},
      {p:"Las aplicaciones de mapas y de transporte saben por dónde nos movemos. Esos datos ayudan a mejorar la ciudad, pero hay que usarlos bien."}
    ]},
    { titulo:"Para consultar en casa: descargar datos oficiales", cuerpo:[
      {cols:[
        [{def:[`<ol class="lista"><li>Entra en el <a href="https://ec.europa.eu/eurostat/databrowser/view/sdg_11_60/default/table" target="_blank" rel="noopener">indicador de reciclaje de Eurostat</a>.</li><li><b>Customise your dataset</b>: elige países (España, Francia, Italia…) y años (2015 a 2023).</li><li><b>Save and go to data view</b>.</li><li><b>Download</b> → Spreadsheet (.xlsx).</li><li>Ábrelo en Excel y trabaja como con tus datos.</li></ol>`], etq:"Eurostat: % de reciclaje"}],
        [{def:[`<ol class="lista"><li>Entra en los <a href="https://www.ine.es/dyngs/ODS/es/objetivo.htm?id=4907" target="_blank" rel="noopener">indicadores del ODS 11 del INE</a>.</li><li>Meta 11.1 → indicador 11.1.1 (vivienda en malas condiciones).</li><li>Pestaña <b>CCAA</b> → icono de tabla.</li><li>Icono de descarga → Excel.</li></ol>`], etq:"INE: vivienda por comunidades"}]
      ]},
      {p:"Con estos datos: comparar países o comunidades, ver cómo cambian con los años y hacer un gráfico de barras o de líneas."}
    ]},
    { titulo:"Para consultar en casa: mapas con vuestros datos", cuerpo:[
      {def:["<b><a href=\"http://mapinseconds.com/\" target=\"_blank\" rel=\"noopener\">MapInSeconds</a></b>: pegas una tabla de Excel (provincias o países y un número) y sale el mapa coloreado. Sin registrarse.",
            "<b><a href=\"https://www.instamaps.cat/\" target=\"_blank\" rel=\"noopener\">Instamaps</a></b>: mapas con puntos (parques, contenedores, paradas) a partir de un Excel. Está en catalán: arriba, Idioma → Español."], etq:"Dos programas"},
      {p:"Vídeo del manual: <a href=\"https://www.youtube.com/watch?v=K8aEUtG36Vw\" target=\"_blank\" rel=\"noopener\">Instamaps: un mapa a partir de un archivo Excel</a> (con subtítulos en español)."}
    ]},
    { titulo:"Para consultar en casa: programas del concurso", cuerpo:[
      {p:"El manual del concurso explica estos programas. Podéis usar el que queráis para los gráficos."},
      {html:EST.tabla(["Programa","Para qué"],[
  [`<a href="https://www.geogebra.org" target="_blank" rel="noopener">GeoGebra</a>`,"hoja de cálculo, medidas y gráficos estadísticos"],
  ["Hojas de cálculo de Google","tablas, fórmulas y gráficos, en grupo y en la nube"],
  [`<a href="https://www.chartgo.com/index_es.jsp" target="_blank" rel="noopener">Chartgo</a>`,"gráficos rápidos pegando los datos"],
  [`<a href="https://www.datawrapper.de/" target="_blank" rel="noopener">Datawrapper</a>`,"gráficos y mapas muy limpios para presentar"],
  [`<a href="https://www.tableau.com/es-es/products/trial" target="_blank" rel="noopener">Tableau</a>`,"gráficos interactivos (pide registrarse con el correo del centro)"],
  [`<a href="https://www.instamaps.cat/" target="_blank" rel="noopener">Instamaps</a>`,"mapas con vuestros datos (parques, contenedores…)"],
  [`<a href="http://mapinseconds.com/" target="_blank" rel="noopener">MapInSeconds</a>`,"mapas coloreados pegando una tabla"],
  ["R Commander","estadística con R, para quien quiera ir más allá"]], null, "tw")}
    ]},
    { titulo:"Para consultar en casa: bases de datos oficiales", cuerpo:[
      {p:"Si un grupo no puede recoger sus datos, o quiere compararlos con los de España o Europa. Todas se descargan en Excel."},
      {html:EST.tabla(["Base de datos","Qué tiene"],[
  [`<a href="https://www.ine.es/dyngs/ODS/es/objetivo.htm?id=4907" target="_blank" rel="noopener">INE</a>`,"indicadores del ODS 11 en España por comunidades (vivienda, población)"],
  [`<a href="https://ec.europa.eu/eurostat/databrowser/view/sdg_11_60/default/table" target="_blank" rel="noopener">Eurostat</a>`,"reciclaje de residuos urbanos en los países europeos"],
  [`<a href="https://datos.madrid.es/" target="_blank" rel="noopener">Datos abiertos de Madrid</a>`,"viajeros de la EMT, recogida de residuos por distritos"],
  [`<a href="https://ourworldindata.org/grapher/average-exposure-pm25-pollution" target="_blank" rel="noopener">Banco Mundial (en Our World in Data)</a>`,"contaminación del aire por partículas PM2,5 por países"],
  [`<a href="https://unstats.un.org/sdgs/dataportal" target="_blank" rel="noopener">Naciones Unidas (SDG Data Portal)</a>`,"espacio público abierto en ciudades de todo el mundo (meta 11.7)"]], null, "tw")}
    ]},
    { titulo:"Para el profesor", soloEstudio:true, cuerpo:[
      {prop:[{lista:["Saberes: población y muestra, tipos de variables, tablas, gráficos, media, mediana, moda, rango, hoja de cálculo y porcentajes.",
        "El grupo 2 necesita un cronómetro (vale el del móvil) y permiso para contar coches desde un sitio seguro de la puerta; el 3, una báscula de cocina y permiso para pesar la basura de clase.",
        "Conexiones: Geografía (la ciudad sostenible), Biología (residuos), Tecnología (hoja de cálculo y presentación) y tutoría."]}], etq:"Notas"}
    ]}
  ]
});
})();
