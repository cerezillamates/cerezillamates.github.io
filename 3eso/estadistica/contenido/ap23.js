/* 3.º ESO · Estadística · SITUACIÓN DE APRENDIZAJE «Nuestro vídeo para el concurso (ODS 11)»
   1-dic-2026: todo en clase (lo que no se termine, en casa), sin emojis, con lo útil del manual de la VII Gymkana
   (etapas de la ciencia de datos, Marta González, limpiar los datos, bases de datos oficiales).
   De la página anterior de la profesora: concurso de vídeos de estadística (bases de la UC3M), ODS 11 (ciudades y
   comunidades sostenibles). El trabajo de la profe resuelto entero como modelo, los cuatro grupos, las sesiones,
   la rúbrica, la calculadora de los grupos (situacion.html) y la plantilla de Excel.
   Corregido: la propuesta del vídeo decía «los 4 del coche que viven cerca», pero cerca viven 2 de los 4 → 45 % a 55 %. */
(function(){
const F = EST.F;
const min = [5,7,8,10,10,12,12,12,15,15,18,20,20,22,25,25,28,30,32,34];
const tgr = EST.tabla(["Intervalo","$x_i$","$n_i$","$N_i$","$f_i$","%","$x_i \\cdot n_i$","$x_i^2 \\cdot n_i$"],
  [["[0, 10)",5,3,3,"0,15","15 %",15,75],["[10, 20)",15,8,11,"0,40","40 %",120,1800],["[20, 30)",25,6,17,"0,30","30 %",150,3750],["[30, 40)",35,3,20,"0,15","15 %",105,3675]],
  ["Total","",20,"","1","100 %",390,9300]);
const tdi = EST.tabla(["$x_i$","$n_i$","$N_i$","$f_i$","%","$x_i \\cdot n_i$","$x_i^2 \\cdot n_i$"],
  [[0,3,3,"0,15","15 %",0,0],[1,2,5,"0,10","10 %",2,2],[2,4,9,"0,20","20 %",8,16],[3,3,12,"0,15","15 %",9,27],[4,2,14,"0,10","10 %",8,32],[5,6,20,"0,30","30 %",30,150]],
  ["Total",20,"","1","100 %",57,227]);
const ttr = EST.tabla(["Transporte","$n_i$","$f_i$","%","ángulo"],
  [["A pie",9,"0,45","45 %","162°"],["Bus",5,"0,25","25 %","90°"],["Coche",4,"0,20","20 %","72°"],["Bici",2,"0,10","10 %","36°"]],
  ["Total",20,"1","100 %","360°"]);
const grupos = EST.tabla(["Grupo","Pregunta","Qué medís","Meta del ODS 11"],[
  ["1","¿Se puede ir al instituto andando?","Minutos de trayecto, días andando y medio de transporte","11.2: transporte accesible"],
  ["2","¿Cuánto más calienta el asfalto que la sombra?","Temperatura a la misma hora en 8–10 puntos, varios días","11.6 y 11.7: aire y zonas verdes"],
  ["3","¿Cuánta basura genera una clase en una semana?","Gramos al día de envases, papel, orgánico y resto","11.6: residuos"],
  ["4","¿Tenemos lo necesario a 10 minutos?","Bancos, papeleras, árboles, farolas fundidas y rampas en 10–15 calles","11.3 y 11.7: barrio accesible"]], null, "tw");
const rubrica = EST.tabla(["Se evalúa","Cuenta"],[
  ["Datos bien recogidos y explicados (cuántos, cómo y cuándo)","20 %"],["Tabla y gráficos, con la operación escrita","30 %"],
  ["Medidas bien calculadas <b>y</b> explicadas en el contexto","30 %"],["Conclusiones con números, propuesta y ODS 11","10 %"],["Vídeo: menos de 5 minutos y habla todo el grupo","10 %"]], null, "tw");
const flujo = `<div class="sa-flujo">${[
  ["1","Pregunta y datos","encuesta, medir, contar o descargar"],
  ["2","Ordenar y limpiar","quitar los datos imposibles"],
  ["3","Calcular","tabla, centralización, cuartiles y dispersión"],
  ["4","Representar","el gráfico que toca"],
  ["5","Concluir y proponer","con números y una mejora para el pueblo"]].map(([n,t,d])=>`<div><b>${n}</b><span>${t}</span><i>${d}</i></div>`).join("<em>→</em>")}</div>`;
const sesiones = EST.tabla(["Sesión","En clase"],[
  ["1","La pregunta y cómo vais a recoger los datos. Los recogéis: mínimo 30 por variable."],
  ["2","Ordenar y limpiar. La tabla y las medidas, con la calculadora de la web o con la plantilla de Excel."],
  ["3","Los gráficos y las conclusiones."],
  ["4","El guion del vídeo: qué se ve y qué se dice en cada minuto."],
  ["5","Grabamos y montamos."]], null, "tw");
const guion = EST.tabla(["Minuto","Qué se ve y se dice"],[
  ["0:00 – 0:30","La pregunta y una imagen del pueblo"],["0:30 – 1:30","Cómo recogí los datos (que se vea)"],["1:30 – 3:00","Tabla y gráficos, uno a uno"],
  ["3:00 – 4:00","Las medidas y qué significan aquí"],["4:00 – 4:40","Las tres conclusiones con números"],["4:40 – 5:00","La propuesta + centro, localidad y equipo"]], null, "tw");

TEMA.registrar({
  num: "SA", pref: "SA", seccion: "Situación de aprendizaje",
  titulo: "Nuestro vídeo para el concurso (ODS 11)",
  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"El concurso", cuerpo:[
      {p:"Participamos en la <b>VII Gymkana «La Ciencia de los Datos»</b> de la Universidad Carlos III. El tema es el <b>ODS 11: ciudades y comunidades sostenibles</b>."},
      {p:"Este año está dedicada a <b>Marta González</b>, investigadora de la Universidad de Berkeley: estudia con datos cómo nos movemos por las ciudades para mejorar el transporte y reducir el tráfico y la contaminación."},
      {def:["En <b>cuatro grupos</b>, recogéis <b>datos reales del pueblo</b> y contáis lo que habéis descubierto en un <b>vídeo de menos de 5 minutos</b>, en español. Habla todo el grupo."], etq:"Nuestro trabajo"},
      {html:`<p><a class="btn" href="https://www.uc3m.es/ss/Satellite/Secundaria/es/TextoDosColumnas/1371489591262/" target="_blank" rel="noopener">Bases del concurso (UC3M)</a></p>`}
    ]},
    { titulo:"Cómo trabaja un científico de datos", cuerpo:[
      {p:"Siempre los mismos pasos. Son los que vais a seguir vosotros."},
      {html:flujo},
      {p:"Ordenar y limpiar parece fácil, pero es lo que más tiempo lleva: un dato mal escrito estropea la media y la desviación típica."}
    ]},
    { titulo:"Los grupos", cuerpo:[ {html:grupos} ]},
    { titulo:"Mis datos", cuerpo:[
      {p:"Os enseño mi trabajo entero. Pregunté a <b>20 compañeros de 3.º</b> tres cosas:"},
      {html:EST.tabla(["Pregunta","Tipo","Respuestas (ordenadas)"],[
        ["Minutos hasta el instituto","continua",min.join(", ")],
        ["Días a la semana andando o en bici","discreta","0, 0, 0, 1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4, 5, 5, 5, 5, 5, 5"],
        ["Medio de transporte","cualitativa nominal","a pie 9, bus 5, coche 4, bici 2"]], null, "tw")}
    ]},
    { titulo:"Ordeno y limpio los datos", cuerpo:[
      {ej:{etq:"Antes de calcular", enun:"En las hojas había 22 respuestas. Dos estaban mal.",
        pasos:["Una ponía <s>150</s> minutos: imposible. Le pregunté: eran 15.", "Otra no tenía los días: la quito entera.", "Me quedan 20 respuestas: $N = 20$. Las ordeno."],
        res:"Datos limpios: $N = 20$."}}
    ]},
    { titulo:"Los minutos: datos agrupados", cuerpo:[
      {ej:{etq:"Mis cálculos", enun:"Son muchos valores distintos: los agrupo de 10 en 10.",
        pasos:[tgr, "Media: $\\bar{x} = \\dfrac{390}{20} = 19,5$ min", "Varianza: $\\sigma^2 = \\dfrac{9300}{20} - 19,5^2 = 465 - 380,25 = 84,75$", "$\\sigma = \\sqrt{84,75} \\approx 9,21$ min y $CV = \\dfrac{9,21}{19,5} \\approx 0,47$",
               "Intervalo modal y mediano: [10, 20).", "Tardan menos de 20 minutos $3 + 8 = 11$ de 20: $\\dfrac{11}{20} \\cdot 100 = 55\\,\\%$"],
        res:"De media, 19,5 minutos; el 55 % tarda menos de 20."}},
      {p:"Sin agrupar, la media sale $\\dfrac{360}{20} = 18$ min: al agrupar hacemos como si todos valieran la marca de clase."}
    ]},
    { titulo:"Los minutos: el histograma", cuerpo:[
      {html:EST.histo(["0","10","20","30","40"],[3,8,6,3],{poligono:true, titulo:"minutos hasta el instituto"})},
      {p:"Las barras van pegadas. El polígono une las marcas de clase. El pico está en [10, 20)."}
    ]},
    { titulo:"Los días andando: datos sin agrupar", cuerpo:[
      {ej:{etq:"Mis cálculos", enun:"Días a la semana que vienen andando o en bici.",
        pasos:[tdi, "$\\bar{x} = \\dfrac{57}{20} = 2,85$ días. $Mo = 5$.", "$Me$: lugares 10.º y 11.º → 3. $Q_1 = \\dfrac{1 + 2}{2} = 1,5$ y $Q_3 = 5$", "$\\sigma^2 = \\dfrac{227}{20} - 2,85^2 = 3,2275$ → $\\sigma \\approx 1,80$", "$CV = \\dfrac{1,80}{2,85} \\approx 0,63$: o vienen andando siempre o nunca."],
        res:"Media 2,85 días, mediana 3 y mucha dispersión."}}
    ]},
    { titulo:"Los días andando: barras y caja", cuerpo:[
      {cols:[[{html:EST.barras(["0","1","2","3","4","5"],[3,2,4,3,2,6],{titulo:"días andando"})}],[{html:EST.caja(0,1.5,3,5,5,{titulo:"días andando"})}]]},
      {p:"La caja llega hasta el máximo: la cuarta parte de arriba viene andando los 5 días."}
    ]},
    { titulo:"El transporte: cualitativa", cuerpo:[
      {ej:{etq:"Mis cálculos", enun:"Medio de transporte de los 20 compañeros.",
        pasos:[ttr, "Ángulo: $f_i \\cdot 360°$ → $0,45 \\cdot 360° = 162°$", EST.sectores(["A pie","Bus","Coche","Bici"],[9,5,4,2]), "Moda: a pie. No hay media ni mediana."],
        res:"Casi la mitad viene andando (45 %)."}}
    ]},
    { titulo:"Mis conclusiones y mi propuesta", cuerpo:[
      {def:[{lista:["Más de la mitad (<b>55 %</b>) tarda menos de 20 minutos: el instituto está bien colocado.", "El <b>20 %</b> viene en coche, y la mitad de esos (2) vive a menos de 15 minutos.", "El CV de los días es <b>0,63</b>: o se viene andando siempre o nunca."]}], etq:"Conclusiones"},
      {prop:["Un paso de peatones en la calle del polideportivo y aparcabicis en la puerta.", "Si esos 2 que vienen en coche y viven cerca vinieran andando, «a pie» pasaría del <b>45 %</b> al <b>55 %</b>."], etq:"Propuesta"}
    ]},
    { titulo:"Mi vídeo: el guion", cuerpo:[ {html:guion} ]},
    { titulo:"Las sesiones", cuerpo:[
      {html:sesiones},
      {aviso:["Todo se hace en clase. Lo que vuestro grupo no termine, lo termina en casa para la sesión siguiente."], etq:"En clase"}
    ]},
    { titulo:"Las herramientas", cuerpo:[
      {cols:[
        [{p:"<b>La calculadora de los grupos</b>: escribís los datos y salen la tabla, las medidas, los cuartiles y los gráficos."}, {html:`<p><a class="btn main" href="situacion.html">Abrir la calculadora</a></p>`}],
        [{p:"<b>La plantilla de Excel</b>: una hoja por grupo con las fórmulas puestas. Se escribe solo en las casillas amarillas."}, {html:`<p><a class="btn" href="Plantilla_datos_ODS11.xlsx" download>Descargar la plantilla</a></p>`}]
      ]},
      {p:"En las dos pantallas siguientes tenéis los programas y las bases de datos oficiales del concurso."}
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
      {prop:[{lista:["<b>Saberes:</b> población y muestra, tipos de variable, tablas (datos sueltos y agrupados), gráficos, centralización, cuartiles y caja, dispersión (rango, σ y CV) y porcentajes.",
        "<b>Idea:</b> el ejemplo está resuelto entero como modelo; cada grupo repite los pasos con sus datos. Los grupos 2 y 3 necesitan termómetro y báscula de cocina, y permiso para salir o pesar en el centro.",
        "<b>Cuartiles:</b> método de clase, el de esta web, la calculadora de los grupos y la plantilla. El manual del concurso usa otro método (lugar $\\frac{k}{4}(n + 1)$); los valores salen parecidos.",
        "<b>Conexiones:</b> Geografía (ciudad sostenible), Biología (residuos e islas de calor), Tecnología (edición de vídeo) y tutoría."]}], etq:"Notas"}
    ]}
  ]
});
})();
