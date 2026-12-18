/* 3.º ESO · Estadística · SITUACIÓN DE APRENDIZAJE «Nuestro vídeo para el concurso (ODS 11)»
   1-dic-2026: todo en clase (lo que no se termine, en casa), sin emojis, con lo útil del manual de la VII Gymkana
   (etapas de la ciencia de datos, Marta González, limpiar los datos, bases de datos oficiales).
   De la página anterior de la profesora: concurso de vídeos de estadística (bases de la UC3M), ODS 11 (ciudades y
   comunidades sostenibles). El trabajo de la profe resuelto entero como modelo, los cuatro grupos, las sesiones,
   la rúbrica, la calculadora de los grupos (situacion.html) y la plantilla de Excel.
   Corregido: la propuesta del vídeo decía «los 4 del coche que viven cerca», pero cerca viven 2 de los 4 → 45 % a 55 %. */
(function(){
const F = EST.F;
const min = [5,7,8,10,10,12,12,12,15,15,18,20,20,22,25,25,28,30,32,34], MIN = min;
const grupos = EST.tabla(["Grupo","Pregunta","Qué medís","Meta del ODS 11"],[
  ["1","¿Se puede ir al instituto andando?","Minutos de trayecto, días andando y medio de transporte","11.2: transporte accesible"],
  ["2","¿Cuánto tráfico pasa por la puerta del instituto?","Coches que pasan en 5 minutos, 4 veces al día durante una semana (20 recuentos); cuántas personas van en cada coche y qué tipo de vehículo es","11.2 y 11.6: transporte y aire"],
  ["3","¿Cuánta basura genera una clase en una semana?","Gramos al día de envases, papel, orgánico y resto","11.6: residuos"],
  ["4","¿Tenemos lo necesario a 10 minutos?","Bancos, papeleras, árboles, farolas fundidas y rampas en 15 calles o más","11.3 y 11.7: barrio accesible"]], null, "tw");
const rubrica = EST.tabla(["Se evalúa","Cuenta"],[
  ["Datos bien recogidos y explicados (cuántos, cómo y cuándo)","20 %"],["Tabla y gráficos, con la cuenta escrita (por ejemplo, el ángulo de cada sector)","30 %"],
  ["Medidas bien calculadas <b>y</b> explicadas en el contexto","30 %"],["Conclusiones con números, propuesta y ODS 11","10 %"],["Vídeo: menos de 5 minutos y habla todo el grupo","10 %"]], null, "tw");
const flujo = `<div class="sa-flujo">${[
  ["1","Pregunta y datos","encuesta, medir, contar o descargar"],
  ["2","Ordenar y limpiar","quitar los datos imposibles y los vacíos"],
  ["3","La tabla","nᵢ, Nᵢ, fᵢ y %"],
  ["4","El gráfico","el que toca, con título y ejes"],
  ["5","Las medidas","centralización, cuartiles (y la caja) y dispersión"],
  ["6","Concluir y proponer","con números y una mejora para el pueblo"]].map(([n,t,d])=>`<div><b>${n}</b><span>${t}</span><i>${d}</i></div>`).join("<em>→</em>")}</div>`;
const sesiones = EST.tabla(["Sesión","En clase"],[
  ["1","La pregunta y cómo vais a recoger los datos. Los recogéis: mínimo 20 por variable. El grupo 2 hace 20 recuentos de 5 minutos; el grupo 4, con todas las calles que podáis (mínimo 15)."],
  ["2","Ordenar y limpiar, la tabla y el gráfico (pasos 2 a 4), con la plantilla de Excel."],
  ["3","Las medidas y las conclusiones (pasos 5 y 6). Comprobad las cuentas con la calculadora del trabajo (web)."],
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
      {p:"Os enseño mi trabajo entero. Pregunté a <b>22 compañeros de 3.º</b> tres cosas. Aquí están las 20 respuestas que valen (en la lámina siguiente, por qué):"},
      {html:EST.tabla(["Pregunta","Tipo","Respuestas (ordenadas)"],[
        ["Minutos hasta el instituto","continua",min.join(", ")],
        ["Días a la semana andando o en bici","discreta","0, 0, 0, 1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4, 5, 5, 5, 5, 5, 5"],
        ["Medio de transporte","cualitativa nominal","a pie 9, bus 5, coche 4, bici 2"]], null, "tw")},
      {p:"Los 4 que vienen en coche tardan 8, 12, 20 y 28 minutos."}
    ]},
    { titulo:"Ordeno y limpio los datos", cuerpo:[
      {ej:{etq:"Antes de calcular", enun:"En las hojas había 22 respuestas. Dos no se pueden usar.",
        pasos:["Una ponía <s>150</s> minutos: imposible, nadie tarda dos horas y media. La encuesta es anónima y no puedo preguntar, así que no me invento el dato: la quito.", "Otra no tenía los días: la quito entera.", "Me quedan $22 - 2 = 20$ respuestas: $N = 20$. Las ordeno."],
        res:"Datos limpios: $N = 20$."}}
    ]},
    { titulo:"Los minutos: tabla e histograma", cuerpo:[
      {p:"Son muchos valores distintos: los agrupo de 10 en 10."},
      {html:EST.tablaFrec({datos:MIN, intervalos:[[0,10],[10,20],[20,30],[30,40]], cols:["n","N","%"], xi:"Minutos", X:"minutos hasta el instituto (continua)", nombre:"compañeros",
        lado:EST.histo(["0","10","20","30","40"],[3,8,6,3],{poligono:true, titulo:"minutos hasta el instituto"}),
        fin:"Intervalo modal: [10, 20). Intervalo mediano: también [10, 20), porque $N_i$ pasa de 10 en esa fila. Las barras van pegadas; el polígono une las marcas de clase."})}
    ]},
    { titulo:"Los minutos: la tabla para la media y la desviación", cuerpo:[
      {html:EST.tablaFrec({intervalos:[[0,10],[10,20],[20,30],[30,40]], ns:[3,8,6,3], cols:["n","m","xn","x2n"], xi:"Minutos", X:"minutos hasta el instituto", nombre:"compañeros",
        fin:"Con los totales, 390 y 9300, calculo las medidas en la pantalla siguiente."})}
    ]},
    { titulo:"Los minutos: las medidas", cuerpo:[
      {html:EST.desliza({cab:["Medida","Cuenta","Resultado"],
        filas:[[["Media",1],["$\\bar{x} = \\dfrac{390}{20}$",1],["19,5 min",1]],
               [["Varianza",2],["$\\sigma^2 = \\dfrac{9300}{20} - 19,5^2 = 465 - 380,25$",2],["84,75",2]],
               [["Desviación típica",3],["$\\sigma = \\sqrt{84,75}$",3],["9,21 min",3]],
               [["CV",4],["$\\dfrac{9,21}{19,5}$",4],["0,47",4]],
               [["Menos de 20 min",5],["$\\dfrac{3 + 8}{20} = 0,55$",5],["55 %",5]]],
        pasos:["Los totales de la tabla: $N = 20$, $\\sum x_i n_i = 390$ y $\\sum x_i^2 n_i = 9300$.",
               "Media: la suma de $x_i \\cdot n_i$ entre $N$.",
               "Varianza: la suma de $x_i^2 \\cdot n_i$ entre $N$, menos la media al cuadrado.",
               "Desviación típica: la raíz de la varianza.",
               "Coeficiente de variación: $\\sigma$ entre la media.",
               "Tardan menos de 20 minutos los de [0, 10) y [10, 20)."]})},
      {p:"Sin agrupar, la media sale $\\dfrac{360}{20} = 18$ min: al agrupar hacemos como si todos valieran la marca de clase."},
      {aviso:["Si metes estos datos en la calculadora del trabajo, sale media 18 y $\\sigma \\approx 8,55$: calcula con los datos sueltos. Las dos cuentas están bien. En vuestro trabajo, si tenéis los datos sueltos, usad los de la calculadora; la tabla agrupada es para el histograma."], etq:"Cuidado"}
    ]},
    { titulo:"Los días andando: la tabla", cuerpo:[
      {html:EST.tablaFrec({valores:[0,1,2,3,4,5], ns:[3,2,4,3,2,6], cols:["n","N","xn","x2n"], X:"días a la semana andando o en bici (discreta)", nombre:"compañeros",
        fin:"Totales: $N = 20$, $\\sum x_i n_i = 57$ y $\\sum x_i^2 n_i = 227$."})}
    ]},
    { titulo:"Los días andando: las medidas", cuerpo:[
      {html:EST.desliza({cab:["Medida","Cuenta","Resultado"],
        filas:[[["Media",1],["$\\bar{x} = \\dfrac{57}{20}$",1],["2,85 días",1]],
               [["Moda",2],["el 5 tiene la $n_i$ más alta (6)",2],["$Mo = 5$",2]],
               [["Mediana",3],["lugares 10.º y 11.º: los dos son 3",3],["$Me = 3$",3]],
               [["Cuartiles",4],["$Q_1$: lugares 5.º y 6.º, $\\dfrac{1 + 2}{2}$. $Q_3$: lugares 15.º y 16.º",4],["$Q_1 = 1,5$; $Q_3 = 5$",4]],
               [["Desviación típica",5],["$\\sigma^2 = \\dfrac{227}{20} - 2,85^2 = 3,2275$",5],["$\\sigma \\approx 1,80$",5]],
               [["CV",6],["$\\dfrac{1,80}{2,85}$",6],["0,63",6]]],
        pasos:["Las medidas salen de la tabla anterior.",
               "Media: la suma de $x_i \\cdot n_i$ entre $N$.",
               "Moda: el valor que más se repite.",
               "Mediana: $N = 20$; busco los lugares 10.º y 11.º en la columna $N_i$: el 3 llega hasta el 12.º.",
               "Cuartiles: $\\frac{20}{4} = 5$; $Q_1$ entre los lugares 5.º (1) y 6.º (2). $Q_3$ entre el 15.º y el 16.º, los dos 5.",
               "Varianza y su raíz.",
               "CV 0,63: dispersión grande. Hay mucha diferencia entre unos y otros: 6 vienen andando los 5 días y 3 ninguno."]})}
    ]},
    { titulo:"Los días andando: barras y caja", cuerpo:[
      {cols:[[{html:EST.barras(["0","1","2","3","4","5"],[3,2,4,3,2,6],{titulo:"días andando"})}],[{html:EST.caja(0,1.5,3,5,5,{titulo:"días andando"})}]]},
      {p:"La caja llega hasta el máximo: la cuarta parte de arriba viene andando los 5 días."}
    ]},
    { titulo:"El transporte: tabla y sectores", cuerpo:[
      {html:EST.tablaFrec({valores:["A pie","Bus","Coche","Bici"], ns:[9,5,4,2], cols:["n","f","%","ang"], xi:"Transporte", X:"medio de transporte (cualitativa nominal)", nombre:"compañeros",
        lado:EST.sectores(["A pie","Bus","Coche","Bici"],[9,5,4,2]),
        fin:"Moda: a pie, casi la mitad (45 %). No hay media ni mediana: es cualitativa."})}
    ]},
    { titulo:"Mis conclusiones y mi propuesta", cuerpo:[
      {def:[{lista:["Más de la mitad (<b>55 %</b>) tarda menos de 20 minutos: el instituto está bien colocado.", "El <b>20 %</b> viene en coche, y la mitad de esos (2) vive a menos de 15 minutos.", "El CV de los días es <b>0,63</b>, dispersión grande: hay mucha diferencia entre unos y otros. 6 vienen andando los 5 días y 3 no vienen ninguno."]}], etq:"Conclusiones"},
      {prop:["Un paso de peatones en la calle del polideportivo y aparcabicis en la puerta.", "Si esos 2 que vienen en coche y viven cerca vinieran andando, «a pie» pasaría del <b>45 %</b> al <b>55 %</b>."], etq:"Propuesta"}
    ]},
    { titulo:"Mi vídeo: el guion", cuerpo:[ {html:guion} ]},
    { titulo:"Las sesiones", cuerpo:[
      {html:sesiones},
      {aviso:["Todo se hace en clase. Lo que vuestro grupo no termine, lo termina en casa para la sesión siguiente."], etq:"En clase"}
    ]},
    { titulo:"Cómo se evalúa", cuerpo:[ {html:rubrica} ]},
    { titulo:"Las herramientas", cuerpo:[
      {cols:[
        [{p:"<b>La calculadora del trabajo (web)</b>: escribís los datos y salen la tabla, las medidas, los cuartiles y los gráficos."}, {html:`<p><a class="btn main" href="situacion.html">Abrir la calculadora del trabajo</a></p>`}],
        [{p:"<b>La plantilla de Excel</b>: una hoja por grupo con las fórmulas puestas. Se escribe solo en las casillas amarillas."}, {html:`<p><a class="btn" href="Plantilla_datos_ODS11.xlsx" download>Descargar la plantilla</a></p>`}]
      ]},
      {p:"La calculadora del trabajo sirve para comprobar las cuentas y ver los gráficos. Los gráficos que van en el vídeo se hacen con la plantilla de Excel."},
      {p:"Los programas y las bases de datos oficiales del concurso están al final, para consultar en casa."}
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
      {prop:[{lista:["<b>Saberes:</b> población y muestra, tipos de variable, tablas (datos sueltos y agrupados), gráficos, centralización, cuartiles y caja, dispersión (rango, σ y CV) y porcentajes.",
        "<b>Idea:</b> el ejemplo está resuelto entero como modelo; cada grupo repite los pasos con sus datos. El grupo 2 cuenta desde un sitio seguro de la puerta, con un cronómetro (vale el del móvil) y permiso para salir; el grupo 3 necesita una báscula de cocina y permiso para pesar la basura.",
        "<b>Cuartiles:</b> método de clase, el de esta web, la calculadora del trabajo y la plantilla. El manual del concurso usa otro método (lugar $\\frac{k}{4}(n + 1)$); los valores salen parecidos.",
        "<b>Conexiones:</b> Geografía (ciudad sostenible), Biología (residuos y calidad del aire), Tecnología (edición de vídeo) y tutoría."]}], etq:"Notas"}
    ]}
  ]
});
})();
