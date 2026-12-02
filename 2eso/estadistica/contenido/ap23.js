/* 2.º ESO · Estadística · SITUACIÓN DE APRENDIZAJE «Datos de nuestro pueblo (ODS 11)»
   Concurso: VII Gymkana «La Ciencia de los Datos» (UC3M), ODS 11. En 2.º el producto final es una PRESENTACIÓN
   en clase (sin vídeo). Todo se hace en clase; lo que no se termine, en casa.
   Del manual: las etapas de la ciencia de datos, Marta González, los tipos de datos, limpiar los datos y las bases de datos. */
(function(){
const F = EST.F;
const min = [5,7,8,10,10,12,12,12,15,15,18,20,20,22,25,25,28,30,32,34];
const flujo = `<div class="sa-flujo">${[
  ["1","Pregunta y datos","encuesta, medir, contar o descargar"],
  ["2","Ordenar y limpiar","quitar los datos imposibles"],
  ["3","Calcular","tabla, media, mediana, moda y rango"],
  ["4","Representar","el gráfico que toca"],
  ["5","Concluir y proponer","con números y una mejora para el pueblo"]].map(([n,t,d])=>`<div><b>${n}</b><span>${t}</span><i>${d}</i></div>`).join("<em>→</em>")}</div>`;
const grupos = EST.tabla(["Grupo","Pregunta","Qué recogéis","ODS 11"],[
  ["1","¿Se puede venir andando al instituto?","Minutos que tardáis y cómo venís","11.2 transporte"],
  ["2","¿Cuánto calienta el sol en el patio?","Temperatura al sol y a la sombra, a la misma hora","11.7 zonas verdes"],
  ["3","¿Cuánta basura tiramos en clase?","Gramos de cada tipo de basura al día","11.6 residuos"],
  ["4","¿Cómo es nuestra calle?","Papeleras, árboles, bancos y farolas de 15 calles","11.3 y 11.7 barrio"]], null, "tw");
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
  ["Los datos: cuántos, cómo y cuándo; limpiados","20 %"],["La tabla y el gráfico, bien hechos","25 %"],
  ["Las medidas, bien calculadas y explicadas en el contexto","25 %"],["Conclusiones con números y una propuesta","15 %"],
  ["La presentación: clara, 5 minutos y habla todo el grupo","15 %"]], null, "tw");
const sesiones = EST.tabla(["Sesión","En clase"],[
  ["1","La pregunta y la encuesta (o cómo vais a medir). Recogéis los datos: mínimo 30 por variable."],
  ["2","Ordenar y limpiar los datos. La tabla y las medidas, con la calculadora de la web o con la hoja de cálculo."],
  ["3","Los gráficos y las conclusiones."],
  ["4","Montar la presentación: 8 diapositivas."],
  ["5","Presentamos: 5 minutos por grupo."]], null, "tw");

TEMA.registrar({
  num: "SA", pref: "SA", seccion: "Situación de aprendizaje",
  titulo: "Datos de nuestro pueblo (ODS 11)",
  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"El concurso", cuerpo:[
      {p:"Participamos en la <b>VII Gymkana «La Ciencia de los Datos»</b> de la Universidad Carlos III. El tema es el <b>ODS 11: ciudades y comunidades sostenibles</b>: que en el pueblo se pueda vivir bien, moverse sin contaminar, tener zonas verdes y menos basura."},
      {p:"Este año está dedicada a <b>Marta González</b>, investigadora de la Universidad de Berkeley. Estudia con datos cómo nos movemos por las ciudades, para decidir dónde poner una parada de autobús o un carril bici."},
      {def:["En grupos, recogéis <b>datos reales del pueblo</b>, los estudiáis y los contáis en una <b>presentación de 5 minutos</b> en clase."], etq:"Nuestro trabajo"},
      {html:`<p><a class="btn" href="https://www.uc3m.es/ss/Satellite/Secundaria/es/TextoDosColumnas/1371489591262/" target="_blank" rel="noopener">Bases del concurso (UC3M)</a></p>`}
    ]},
    { titulo:"Cómo trabaja un científico de datos", cuerpo:[
      {p:"Siempre los mismos pasos. Son los que vais a seguir vosotros."},
      {html:flujo},
      {p:"Ordenar y limpiar parece fácil, pero es lo que más tiempo lleva: un dato mal escrito estropea la media."}
    ]},
    { titulo:"Los grupos", cuerpo:[ {html:grupos} ]},
    { titulo:"Mi trabajo: la pregunta y los datos", cuerpo:[
      {p:"Os enseño el mío entero. Pregunté a <b>20 compañeros de 2.º</b>: ¿cuántos minutos tardas en llegar al instituto? ¿Cómo vienes?"},
      {html:EST.tabla(["Variable","Tipo","Respuestas"],[
        ["Minutos hasta el instituto","cuantitativa continua",min.join(", ")],
        ["Cómo vienes","cualitativa nominal","a pie 9, autobús 5, coche 4, bici 2"]], null, "tw")}
    ]},
    { titulo:"Ordeno y limpio los datos", cuerpo:[
      {ej:{etq:"Antes de calcular", enun:"En las hojas de la encuesta había 22 respuestas. Dos estaban mal.",
        pasos:["Una ponía <s>150</s> minutos: imposible, nadie tarda dos horas y media. Le pregunté: eran 15.",
               "Otra no tenía los minutos: la quito.",
               "Me quedan 20 respuestas: $N = 20$. Las ordeno de menor a mayor."],
        res:"Datos limpios: $N = 20$."}}
    ]},
    { titulo:"El transporte: tabla y sectores", cuerpo:[
      {ej:{etq:"Mis cálculos", enun:"Cómo vienen 20 compañeros: a pie 9, autobús 5, coche 4, bici 2.",
        pasos:[EST.tabla(["Transporte","$n_i$","$f_i$","%","ángulo"],[["A pie",9,"0,45","45 %","162°"],["Autobús",5,"0,25","25 %","90°"],["Coche",4,"0,20","20 %","72°"],["Bici",2,"0,10","10 %","36°"]],["Total",20,"1","100 %","360°"]),
               "$f_i = \\dfrac{9}{20} = 0,45$ → 45 %",
               "Cada compañero: $360° : 20 = 18°$. A pie: $9 \\cdot 18° = 162°$",
               EST.sectores(["A pie","Autobús","Coche","Bici"],[9,5,4,2]),
               "Moda: a pie. No hay media: es cualitativa."],
        res:"Casi la mitad viene andando (45 %)."}}
    ]},
    { titulo:"Los minutos: las medidas", cuerpo:[
      {ej:{etq:"Mis cálculos", enun:"Minutos ordenados: "+min.join(", ")+".",
        pasos:["Media: sumo todos, 360. $\\bar{x} = \\dfrac{360}{20} = 18$ min",
               "Mediana: $N = 20$ es par → lugares 10.º y 11.º: 15 y 18 → $Me = \\dfrac{15 + 18}{2} = 16,5$ min",
               "Moda: el 12 sale 3 veces → $Mo = 12$ min",
               "Rango: $34 - 5 = 29$ min",
               "Tardan menos de 20 minutos 11 de 20: $\\dfrac{11}{20} = 0,55$ → 55 %"],
        res:"De media 18 min; la mitad tarda 16,5 min o menos."}}
    ]},
    { titulo:"Los minutos: el histograma", cuerpo:[
      {ej:{etq:"Mis cálculos", enun:"Hay muchos valores distintos: los agrupo de 10 en 10.",
        pasos:[EST.tabla(["Minutos","$n_i$","%"],[["[0, 10)",3,"15 %"],["[10, 20)",8,"40 %"],["[20, 30)",6,"30 %"],["[30, 40)",3,"15 %"]],["Total",20,"100 %"]),
               EST.histo(["0","10","20","30","40"],[3,8,6,3],{titulo:"minutos hasta el instituto"}),
               "Cuento: menos de 10 → 5, 7, 8 → 3 compañeros. Las barras van pegadas."],
        res:"El intervalo con más compañeros es [10, 20)."}}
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
    { titulo:"Las herramientas", cuerpo:[
      {cols:[
        [{p:"<b>La calculadora de la web</b>: escribís los datos y salen la tabla, las medidas y los gráficos."}, {html:`<p><a class="btn main" href="situacion.html">Abrir la calculadora</a></p>`}],
        [{p:"<b>La hoja de cálculo</b> (Google o Excel), como en el apartado 6. Los gráficos se copian en la presentación."}, {html:`<p><a class="btn" href="apuntes.html?ap=6">Apartado 6</a></p>`}]
      ]},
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
    { titulo:"Descargar datos oficiales: un ejemplo", cuerpo:[
      {cols:[
        [{def:[`<ol class="lista"><li>Entra en el <a href="https://ec.europa.eu/eurostat/databrowser/view/sdg_11_60/default/table" target="_blank" rel="noopener">indicador de reciclaje de Eurostat</a>.</li><li><b>Customise your dataset</b>: elige países (España, Francia, Italia…) y años (2015 a 2023).</li><li><b>Save and go to data view</b>.</li><li><b>Download</b> → Spreadsheet (.xlsx).</li><li>Ábrelo en Excel y trabaja como con tus datos.</li></ol>`], etq:"Eurostat: % de reciclaje"}],
        [{def:[`<ol class="lista"><li>Entra en los <a href="https://www.ine.es/dyngs/ODS/es/objetivo.htm?id=4907" target="_blank" rel="noopener">indicadores del ODS 11 del INE</a>.</li><li>Meta 11.1 → indicador 11.1.1 (vivienda en malas condiciones).</li><li>Pestaña <b>CCAA</b> → icono de tabla.</li><li>Icono de descarga → Excel.</li></ol>`], etq:"INE: vivienda por comunidades"}]
      ]},
      {p:"Con estos datos: comparar países o comunidades, ver cómo cambian con los años y hacer un gráfico de barras o de líneas."}
    ]},
    { titulo:"Mapas con vuestros datos", cuerpo:[
      {def:["<b><a href=\"http://mapinseconds.com/\" target=\"_blank\" rel=\"noopener\">MapInSeconds</a></b>: pegas una tabla de Excel (provincias o países y un número) y sale el mapa coloreado. Sin registrarse.",
            "<b><a href=\"https://www.instamaps.cat/\" target=\"_blank\" rel=\"noopener\">Instamaps</a></b>: mapas con puntos (parques, contenedores, paradas) a partir de un Excel. Está en catalán: arriba, Idioma → Español."], etq:"Dos programas"},
      {p:"Vídeo del manual: <a href=\"https://www.youtube.com/watch?v=K8aEUtG36Vw\" target=\"_blank\" rel=\"noopener\">Instamaps: un mapa a partir de un archivo Excel</a> (con subtítulos en español)."}
    ]},
    { titulo:"Programas del concurso", cuerpo:[
      {p:"El manual del concurso explica estos programas. Podéis usar el que queráis para los gráficos."},
      {html:EST.tabla(["Programa","Para qué"],[
  [`<a href="https://www.geogebra.org" target="_blank" rel="noopener">GeoGebra</a>`,"hoja de cálculo, medidas y gráficos estadísticos"],
  ["Hojas de cálculo de Google","tablas, fórmulas y gráficos, en grupo y en la nube"],
  [`<a href="https://www.chartgo.com/index_es.jsp" target="_blank" rel="noopener">Chartgo</a>`,"gráficos rápidos pegando los datos"],
  [`<a href="https://www.datawrapper.de/" target="_blank" rel="noopener">Datawrapper</a>`,"gráficos y mapas muy limpios para presentar"],
  [`<a href="https://www.chartblocks.com/en/" target="_blank" rel="noopener">Chartblocks</a>`,"gráficos a partir de una tabla"],
  [`<a href="https://www.tableau.com/es-es/products/trial" target="_blank" rel="noopener">Tableau</a>`,"gráficos interactivos (pide registrarse con el correo del centro)"],
  [`<a href="https://www.instamaps.cat/" target="_blank" rel="noopener">Instamaps</a>`,"mapas con vuestros datos (parques, contenedores…)"],
  [`<a href="http://mapinseconds.com/" target="_blank" rel="noopener">MapInSeconds</a>`,"mapas coloreados pegando una tabla"],
  ["R Commander","estadística con R, para quien quiera ir más allá"]], null, "tw")}
    ]},
    { titulo:"Bases de datos oficiales", cuerpo:[
      {p:"Si un grupo no puede recoger sus datos, o quiere compararlos con los de España o Europa. Todas se descargan en Excel."},
      {html:EST.tabla(["Base de datos","Qué tiene"],[
  [`<a href="https://www.ine.es/dyngs/ODS/es/objetivo.htm?id=4907" target="_blank" rel="noopener">INE</a>`,"indicadores del ODS 11 en España por comunidades (vivienda, población)"],
  [`<a href="https://ec.europa.eu/eurostat/databrowser/view/sdg_11_60/default/table" target="_blank" rel="noopener">Eurostat</a>`,"reciclaje de residuos urbanos en los países europeos"],
  [`<a href="https://datos.madrid.es/" target="_blank" rel="noopener">Datos abiertos de Madrid</a>`,"viajeros de la EMT, recogida de residuos por distritos"],
  [`<a href="https://ourworldindata.org/grapher/average-exposure-pm25-pollution" target="_blank" rel="noopener">Banco Mundial (en Our World in Data)</a>`,"contaminación del aire por partículas PM2,5 por países"],
  [`<a href="https://unstats.un.org/sdgs/dataportal" target="_blank" rel="noopener">Naciones Unidas (SDG Data Portal)</a>`,"espacio público abierto en ciudades de todo el mundo (meta 11.7)"]], null, "tw")}
    ]},
    { titulo:"Cómo se evalúa", cuerpo:[ {html:rubrica} ]},
    { titulo:"Para el profesor", cuerpo:[
      {prop:[{lista:["Saberes: población y muestra, tipos de variables, tablas, gráficos, media, mediana, moda, rango, hoja de cálculo y porcentajes.",
        "El grupo 2 necesita un termómetro y el 3 una báscula de cocina y permiso para pesar la basura de clase.",
        "Conexiones: Geografía (la ciudad sostenible), Biología (residuos), Tecnología (hoja de cálculo y presentación) y tutoría."]}], etq:"Notas"}
    ]}
  ]
});
})();
