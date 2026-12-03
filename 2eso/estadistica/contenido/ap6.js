/* 2.º ESO · Estadística · Apartado 6: Con la hoja de cálculo
   Hojas de cálculo de Google o Excel (en español, con «;»): PROMEDIO, MEDIANA, MODA, MAX, MIN, CONTAR y CONTAR.SI;
   la tabla de frecuencias, el gráfico y dónde descargar datos reales (manual de la Gymkana, apartado 4). */
(function(){
const hoja = (filas) => `<table class="t est-hoja"><tr><th></th>${["A","B","C","D"].slice(0, filas[0].length).map(c=>`<th>${c}</th>`).join("")}</tr>${filas.map((f,k)=>`<tr><th>${k+1}</th>${f.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
const formulas = EST.tabla(["Quiero…","Escribo…"],[
  ["el número de datos $N$","<code>=CONTAR(A2:A21)</code>"],
  ["la media","<code>=PROMEDIO(A2:A21)</code>"],
  ["la mediana","<code>=MEDIANA(A2:A21)</code>"],
  ["la moda","<code>=MODA(A2:A21)</code>"],
  ["el rango","<code>=MAX(A2:A21)-MIN(A2:A21)</code>"],
  ["cuántas veces sale lo que hay en C2","<code>=CONTAR.SI($A$2:$A$21;C2)</code>"]], null, "tw");

TEMA.registrar({
  num: 6,
  titulo: "Con la hoja de cálculo",
  videos: [],

  clase: [
    { nivel:"Aplicación", min:3,
      enun:"Los minutos que tardan 25 alumnos están en las celdas B2 a B26. ¿Qué escribes para calcular la media? ¿Y la mediana?",
      pasos:["Toda fórmula empieza por <b>=</b>. El rango de celdas se escribe primera:última.",
             "Media: <code>=PROMEDIO(B2:B26)</code>", "Mediana: <code>=MEDIANA(B2:B26)</code>"],
      res:"<code>=PROMEDIO(B2:B26)</code> y <code>=MEDIANA(B2:B26)</code>." },
    { nivel:"Aplicación", min:4,
      enun:"En las celdas A2 a A9 están los datos 5, 7, 7, 8, 9, 10, 12, 14. ¿Qué número sale con <code>=PROMEDIO(A2:A9)</code>? ¿Y con <code>=MEDIANA(A2:A9)</code> y <code>=MODA(A2:A9)</code>?",
      pasos:["PROMEDIO: $\\dfrac{72}{8} = 9$",
             "MEDIANA: $N = 8$, los del centro son 8 y 9 → $\\dfrac{8 + 9}{2} = 8,5$",
             "MODA: el 7 sale 2 veces → 7"],
      res:"9; 8,5 y 7. La hoja hace lo mismo que tú a mano." },
    { nivel:"Práctica", min:4,
      enun:"En A2:A31 está el medio de transporte de 30 alumnos (andando, bus, coche, bici). ¿Qué fórmula cuenta los que vienen en bici? ¿Y el porcentaje?",
      pasos:["CONTAR.SI cuenta las celdas que cumplen algo: <code>=CONTAR.SI(A2:A31;\"bici\")</code>",
             "Porcentaje: lo divido entre 30 y le doy formato %: <code>=CONTAR.SI(A2:A31;\"bici\")/30</code>"],
      res:"<code>=CONTAR.SI(A2:A31;\"bici\")</code> y, para el %, lo mismo dividido entre 30." },
    { nivel:"Práctica", min:5,
      enun:"En A2:A11 están los minutos de espera de 10 días: 6, 9, 11, 9, 14, 7, 9, 12, 10, 13. ¿Qué sale con <code>=PROMEDIO(A2:A11)</code>, <code>=MAX(A2:A11)-MIN(A2:A11)</code> y <code>=CONTAR.SI(A2:A11;9)</code>?",
      pasos:["PROMEDIO: $\\dfrac{100}{10} = 10$",
             "MAX − MIN: $14 - 6 = 8$, el rango",
             "CONTAR.SI cuenta cuántas veces sale el 9: 3"],
      res:"10, 8 y 3." },
    { nivel:"Práctica", min:5,
      enun:"Pablo escribe en D2 <code>=CONTAR.SI(A2:A21;C2)</code> y la arrastra hacia abajo. En D3 sale <code>=CONTAR.SI(A3:A22;C3)</code> y las cuentas salen mal. ¿Qué ha pasado? ¿Cómo se arregla?",
      pasos:["Al arrastrar, la hoja mueve <b>todas</b> las celdas una fila: los datos pasan a ser A3:A22 y se pierde A2.",
             "Los datos tienen que quedarse quietos: se fijan con el signo $.",
             "<code>=CONTAR.SI($A$2:$A$21;C2)</code>: al arrastrar, solo cambia C2 → C3 → C4…"],
      res:"Hay que fijar los datos: <code>=CONTAR.SI($A$2:$A$21;C2)</code>." },
    { nivel:"Problema", min:4,
      enun:"Marta escribe los minutos 12.5 y 7.5 con punto. La media que le sale no tiene sentido. ¿Por qué?",
      pasos:["En una hoja en español los decimales van con <b>coma</b>: 12,5.",
             "12.5 lo lee como texto (o como una fecha) y no entra en la media.",
             "Compruebo siempre con <code>=CONTAR(…)</code> que salen todos los datos."],
      res:"Hay que escribir <b>12,5</b> y <b>7,5</b> con coma." },
    { nivel:"Reto", min:15,
      enun:"En el ordenador: escribe los minutos que tardáis en llegar los de tu clase. Calcula $N$, la media, la mediana, la moda y el rango con fórmulas. Haz la tabla de frecuencias con CONTAR.SI y un diagrama de barras.",
      pasos:["Columna A: un dato en cada fila. Arriba, en A1, el nombre de la variable.",
             "Las cinco fórmulas de la tabla de la teoría.",
             "Columna C: los valores sin repetir. Columna D: <code>=CONTAR.SI($A$2:$A$31;C2)</code> y arrastrar.",
             "Selecciono C y D → Insertar → Gráfico → Gráfico de columnas.",
             "Compruebo a mano la media y la mediana."],
      res:"Es la primera parte del trabajo final: así vais a tratar vuestros datos." },
    { nivel:"Problema", min:6,
      enun:"Lucía tiene en B2:B21 los minutos que tardan en llegar 20 compañeros. Quiere saber qué porcentaje tarda <b>más de 15 minutos</b>. ¿Qué fórmula escribe? Si la cuenta da 6, ¿qué % sale?",
      pasos:["CONTAR.SI con la condición entre comillas: <code>=CONTAR.SI(B2:B21;\">15\")</code>",
             "Para el %, la divido entre el total: <code>=CONTAR.SI(B2:B21;\">15\")/20</code> con formato %",
             "$\\dfrac{6}{20} = 0,3$ → 30 %"],
      res:"<code>=CONTAR.SI(B2:B21;\">15\")/20</code>: el <b>30 %</b>." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Los datos en una columna", cuerpo:[
      {cols:[
        [{p:"Cada dato va en una fila. Arriba, el nombre de la variable."},
         {p:"Las fórmulas empiezan por <b>=</b>. <b>A2:A21</b> quiere decir «de A2 a A21»."},
         {aviso:["Decimales con <b>coma</b>: 12,5. Con punto, la hoja no lo entiende como número."], etq:"Cuidado"}],
        [{html:hoja([["minutos","",""],["12","","media"],["8","","=PROMEDIO(A2:A21)"],["15","",""],["…","",""]])}]
      ], cols2:true}
    ]},
    { titulo:"Las fórmulas", cuerpo:[
      {html:formulas},
      {p:"Valen igual en Hojas de cálculo de Google y en Excel en español. Los argumentos se separan con punto y coma."}
    ]},
    { titulo:"La tabla de frecuencias", cuerpo:[
      {cols:[
        [{p:"En la columna C escribo los valores sin repetir. En D2:"},
         {html:`<p style="text-align:center"><code>=CONTAR.SI($A$2:$A$21;C2)</code></p>`},
         {p:"y la arrastro hacia abajo. Los <b>$</b> dejan quietos los datos."},
         {p:"Porcentaje en E2: <code>=D2/20</code> con formato %."}],
        [{html:hoja([["árboles","","valor","nᵢ"],["1","","0","3"],["2","","1","6"],["0","","2","7"],["2","","3","3"],["…","","4","1"]])}]
      ], cols2:true}
    ]},
    { titulo:"El gráfico", cuerpo:[
      {lista:["Selecciono la columna de los valores y la de las $n_i$.",
        "<b>Insertar → Gráfico</b> (en Excel, Insertar → Gráficos recomendados).",
        "Elijo columnas (barras) o circular (sectores).",
        "Pongo título y nombre a los ejes."]},
      {aviso:["Mira dónde empieza el eje vertical: tiene que empezar en 0."], etq:"Cuidado"}
    ]},
    { titulo:"Otros programas para los gráficos", cuerpo:[
      {def:["<b>GeoGebra</b> (<a href=\"https://www.geogebra.org\" target=\"_blank\" rel=\"noopener\">geogebra.org</a>): Vista → Hoja de cálculo; seleccionas la columna → <b>Análisis de una variable</b> y salen las barras, el histograma y todas las medidas.",
            "<b>Chartgo</b> (<a href=\"https://www.chartgo.com/index_es.jsp\" target=\"_blank\" rel=\"noopener\">chartgo.com</a>): pegas los valores y las frecuencias y eliges barras, líneas o sectores.",
            "<b>Datawrapper</b> (<a href=\"https://www.datawrapper.de/\" target=\"_blank\" rel=\"noopener\">datawrapper.de</a>): gráficos muy limpios para la presentación."], etq:"Tres programas del concurso"},
      {p:"Con cualquiera, el gráfico se copia en la presentación del trabajo final."}
    ]},
    { titulo:"Datos reales para descargar", cuerpo:[
      {p:"Para el trabajo podéis usar datos vuestros o datos oficiales. Se descargan en Excel y se trabajan igual."},
      {html:EST.tabla(["Dónde","Qué datos"],[
        [`<a href="https://www.ine.es/dyngs/ODS/es/objetivo.htm?id=4907" target="_blank" rel="noopener">INE</a>`,"España por comunidades: vivienda, población (indicadores del ODS 11)"],
        [`<a href="https://ec.europa.eu/eurostat/databrowser/view/sdg_11_60/default/table" target="_blank" rel="noopener">Eurostat</a>`,"Reciclaje de basura en los países europeos"],
        [`<a href="https://datos.madrid.es/" target="_blank" rel="noopener">Datos abiertos de Madrid</a>`,"Viajeros de los autobuses de la EMT, basura por distritos"],
        [`<a href="https://ourworldindata.org/grapher/average-exposure-pm25-pollution" target="_blank" rel="noopener">Banco Mundial (en Our World in Data)</a>`,"Contaminación del aire (partículas PM2,5) por países"],
        [`<a href="https://unstats.un.org/sdgs/dataportal" target="_blank" rel="noopener">Naciones Unidas</a>`,"Espacio público abierto en ciudades de todo el mundo"]], null, "tw")}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Olvidar el =</b>: sin él, la hoja escribe el texto y no calcula."], etq:"Error 1"},
      {aviso:["<b>Arrastrar sin $</b>: los datos se mueven y las cuentas salen mal."], etq:"Error 2"},
      {aviso:["<b>Decimales con punto</b>: 12.5 no es un número para la hoja en español."], etq:"Error 3"}
    ]},
    { titulo:"Resumen", cuerpo:[
      {resumen:[{lista:["Un dato en cada fila. Fórmulas con =.",
        "PROMEDIO, MEDIANA, MODA, MAX − MIN y CONTAR.",
        "CONTAR.SI con $ para la tabla de frecuencias.",
        "Insertar → Gráfico, con títulos y el eje desde 0."]}]},
      {estudio:[
        {comp:{q:"¿Qué función calcula la media?", opciones:["MEDIA","PROMEDIO","MEDIANA"], ok:1, explic:"En la hoja en español es PROMEDIO.", pista:"No es MEDIANA."}},
        {comp:{q:"Datos 2, 4, 4, 10 en A1:A4. ¿Qué da =MAX(A1:A4)-MIN(A1:A4)?", sol:8, explic:"$10 - 2 = 8$: el rango.", pista:"Mayor menos menor."}}
      ]}
    ]}
  ]
});
})();
