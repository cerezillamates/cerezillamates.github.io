/* 3.º ESO · Estadística · Apartado 8: Con la calculadora y con Excel
   De la página anterior de la profesora: CASIO fx-991 SP CW (la nueva) y fx-570/991 SP X II (la antigua),
   qué significa cada letra, el ejemplo entero, y las fórmulas de Excel (la plantilla del concurso ya las lleva). */
(function(){
const K = t => `<span class="est-kbd">${t}</span>`, X = t => `<span class="est-xl">${t.replace(/\$/g,"&#36;")}</span>`;
const SIM = (f, o) => EST[f] ? EST[f](o) : "";
const pasos = filas => `<div class="est-cal">${filas.map((f,i)=>`<b>${i+1}</b><div><b>${f[0]}</b><br>${f[1]}</div>`).join("")}</div>`;
const nueva = pasos([
  ["Entrar en Estadística", `Tecla ${K(" HOME")} → el icono Estadística → ${K("OK")}.`],
  ["Elegir 1-Variable", `Elige [1-Variable] y ${K("OK")}: aparece la tabla con la columna x.`],
  ["Si los datos vienen con frecuencias", `${K("TOOLS")} → [Frecuencia] → On. Ahora hay dos columnas: x y Frec. Al cambiarlo se borran los datos: decídelo antes de escribir.`],
  ["Escribir los datos", `Cada valor y ${K("=")} (u ${K("OK")}). Con las flechas te mueves y corriges.`],
  ["Ver los resultados", `Cuando hayas escrito todos los datos, pulsa ${K("OK")} y elige [Parámetros 1-Var]. Baja con la flecha para verlos todos.`]]);
const antigua = pasos([
  ["Entrar en Estadística", `${K("MENU")} → icono Estadística (el 6) → ${K("=")}.`],
  ["Elegir 1-Variable", `En «Selección tipo», pulsa ${K("1")}.`],
  ["La columna de frecuencias", `${K("SHIFT")} ${K("MENU")} (SET UP) → Estadística → Frecuencia: Activar o Desactivar. Al cambiarlo se borran los datos: decídelo antes.`],
  ["Escribir los datos", `Cada valor y ${K("=")}. Si está la columna Frec, al lado cuántas veces se repite.`],
  ["Ver los resultados", `${K("OPTN")} → Cálc 1-variable: n, x̄, σx, sx, min, Q₁, Med, Q₃, max. Para volver a los datos: ${K("OPTN")} → Datos.`]]);
const letras = EST.tabla(["En la pantalla","Significa"],[
  ["$n$","cuántos datos hay"],["$\\bar{x}$","la media"],["$\\sigma_x$","la desviación típica (la nuestra)"],["$s_x$"," otra desviación (la de una muestra): no la usamos"],
  ["min, max","el dato más pequeño y el más grande"],["$Q_1$, Med, $Q_3$","los cuartiles y la mediana (Med es nuestra $Me$)"]], null, "tw");
const excel = EST.tabla(["Para calcular…","Se escribe"],[
  ["Cuántos datos ($n$)", X("=CONTAR(A2:A31)")],["Media", X("=PROMEDIO(A2:A31)")],["Mediana", X("=MEDIANA(A2:A31)")],["Moda", X("=MODA(A2:A31)")],
  ["Rango", X("=MAX(A2:A31)-MIN(A2:A31)")],["Desviación típica $\\sigma$", X("=DESVESTP(A2:A31)")],["Coeficiente de variación", X("=DESVESTP(A2:A31)/PROMEDIO(A2:A31)")],
  ["Cuántos valen «bus»", X('=CONTAR.SI(B2:B31;"bus")')],["Cuántos son 15 o más", X('=CONTAR.SI(A2:A31;">=15")')],
  ["Cuántos caen en [10, 15)", X('=CONTAR.SI.CONJUNTO(A2:A31;">=10";A2:A31;"<15")')],["El dato del lugar 8", X("=K.ESIMO.MENOR(A2:A31;8)")]]);

TEMA.registrar({
  num: 8,
  titulo: "Con la calculadora y con Excel",
  videos: [],

  clase: [
    { min:6, nivel:"Aplicación", enun:"Con la calculadora: kilos de basura que tiran 8 casas en una semana: 3, 5, 5, 6, 7, 7, 8, 9. Escribe $\\bar{x}$, $\\sigma_x$ y la mediana.",
      pasos:["$n = 8$", "$\\bar{x} = \\dfrac{50}{8} = 6,25$", "$\\sigma_x \\approx 1,79$", "Med $= \\dfrac{6 + 7}{2} = 6,5$"],
      res:"$\\bar{x} = 6,25$, $\\sigma_x \\approx 1,79$ y $Me = 6,5$." },
    { nivel:"Práctica", min:5,
      enun:"Con la calculadora, usando la columna de frecuencias, comprueba la media y la desviación típica de los coches por familia del apartado 7."+EST.datos([["Coches $x_i$",0,1,2,3,4],["Familias $n_i$",3,9,5,2,1]]),
      pasos:["Activo la columna Frec. En x: 0, 1, 2, 3, 4. En Frec: 3, 9, 5, 2, 1.", "$n = 20$ (si no sale 20, falta algún dato)", "$\\bar{x} = 1,45$ y $\\sigma_x \\approx 1,02$"],
      res:"$\\bar{x} = 1,45$ y $\\sigma \\approx 1,02$, igual que a mano." },
    { nivel:"Práctica", min:4,
      enun:"Los minutos que tardan 25 alumnos en llegar están en la columna A de Excel, de A2 a A26. Escribe las fórmulas para calcular: <b>a)</b> la media <b>b)</b> la desviación típica <b>c)</b> cuántos datos son mayores o iguales que 30 <b>d)</b> el CV.",
      pasos:["<b>a)</b> "+X("=PROMEDIO(A2:A26)"), "<b>b)</b> "+X("=DESVESTP(A2:A26)")+" (la P: la de la población)", "<b>c)</b> "+X('=CONTAR.SI(A2:A26;">=30")'), "<b>d)</b> "+X("=DESVESTP(A2:A26)/PROMEDIO(A2:A26)")],
      res:"Fórmulas escritas con = al principio y el rango A2:A26." },
    { nivel:"Práctica", min:6,
      enun:"Con la calculadora, usando la columna de frecuencias: días de lluvia al mes en un año. Escribe $n$, $\\bar{x}$ y $\\sigma_x$."+EST.datos([["Días de lluvia $x_i$",2,4,5,7,10],["Meses $n_i$",3,4,2,2,1]]),
      pasos:["Meto los valores en la columna x y las frecuencias en Frec.",
             "$n = 12$. $\\bar{x} = \\dfrac{56}{12} \\approx 4,67$ días",
             "$\\sigma_x \\approx 2,29$ días"],
      res:"$n = 12$, $\\bar{x} \\approx 4,67$ y $\\sigma_x \\approx 2,29$." },
    { min:6, nivel:"Problema", enun:"Con los 10 minutos del ejemplo en A2:A11, un compañero escribe en Excel «=DESVEST(A2:A11)» y le sale 6,39, pero a ti, con «=DESVESTP(A2:A11)», te sale 6,07. ¿Quién tiene razón?",
      pasos:["DESVEST es la desviación de una muestra (como $s_x$): sale un poco mayor.", "La nuestra es DESVESTP (como $\\sigma_x$)."],
      res:"Tú: hay que usar <b>DESVESTP</b>." },
    { min:6, nivel:"Reto", enun:"Con la calculadora, $Q_1$ de 1, 2, 3, 4, 5, 6, 7, 8 puede salir 2,5 y con CUARTIL.INC de Excel sale 2,75. ¿Cuál ponemos en el trabajo?",
      pasos:["Hay varios criterios para los cuartiles.", "El nuestro: $8 \\cdot 0,25 = 2$ → entero → media del 2.º y el 3.º → 2,5."],
      res:"En clase y en el trabajo, el método de clase: <b>2,5</b>." },
    { nivel:"Práctica", min:6,
      enun:"En Excel, en A2:A41 están los minutos que tardan 40 alumnos. Escribe las fórmulas para: <b>a)</b> cuántos tardan menos de 10 minutos <b>b)</b> el % que tarda más de 20 <b>c)</b> el coeficiente de variación.",
      pasos:["<b>a)</b> <code>=CONTAR.SI(A2:A41;\"<10\")</code>",
             "<b>b)</b> <code>=CONTAR.SI(A2:A41;\">20\")/40</code> con formato %",
             "<b>c)</b> <code>=DESVESTP(A2:A41)/PROMEDIO(A2:A41)</code>: la $\\sigma$ de toda la tabla entre la media"],
      res:"CONTAR.SI con la condición entre comillas; el CV, DESVESTP entre PROMEDIO." },
    { nivel:"Problema", min:7,
      enun:"GeoGebra da este resumen de 40 datos de ruido (dB): mín 5, $Q_1 = 10$, $Me = 12$, $Q_3 = 14$, máx 21. ¿Hay algún dato atípico?",
      pasos:["$RI = 14 - 10 = 4$ y $1,5 \\cdot 4 = 6$",
             "Límites: por abajo $10 - 6 = 4$; por arriba $14 + 6 = 20$",
             "El mínimo, 5, está dentro. El máximo, 21, pasa de 20: es atípico."],
      res:"El <b>21</b> es un dato atípico (pasa de $Q_3 + 1,5 \\cdot RI = 20$)." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"CASIO: la nueva (fx-991 SP CW)", cuerpo:[ {html:nueva}, {p:"¿Cuál tengo? La nueva tiene la tecla HOME y una pantalla con iconos. Si la tuya tiene la tecla MENU con los modos numerados, es la antigua: pasa a la lámina siguiente."} ]},
    { titulo:"CASIO: la antigua (fx-570 / 991 SP X II)", cuerpo:[ {html:antigua} ]},
    { titulo:"La nueva, paso a paso", cuerpo:[ {html:SIM("simCasio",{modelo:"nueva", datos:"sueltos", curso:3})} ]},
    { titulo:"La nueva, con frecuencias", cuerpo:[ {html:SIM("simCasio",{modelo:"nueva", datos:"frec", curso:3})} ]},
    { titulo:"La antigua, paso a paso", cuerpo:[ {html:SIM("simCasio",{modelo:"antigua", datos:"sueltos", curso:3})} ]},
    { titulo:"La antigua, con frecuencias", cuerpo:[ {html:SIM("simCasio",{modelo:"antigua", datos:"frec", curso:3})} ]},
    { titulo:"Qué significa cada letra", cuerpo:[
      {html:letras},
      {aviso:["El <b>CV no aparece</b>: se calcula a mano, $CV = \\dfrac{\\sigma}{\\bar{x}}$."], etq:"Cuidado"},
      {aviso:["$Q_1$ y $Q_3$ de la calculadora (y CUARTIL.INC de Excel) usan otro método y a veces dan otro número. En clase y en el trabajo, el nuestro."], etq:"Cuidado"}
    ]},
    { titulo:"Un ejemplo entero", cuerpo:[
      {ej:{enun:"Minutos de 10 alumnos: 5, 5, 8, 10, 10, 10, 12, 15, 20, 25. Con la calculadora, escribe la media, la desviación típica, la mediana y los cuartiles, y calcula el CV.",
        pasos:["$n = 10$, $\\bar{x} = 12$, $\\sigma_x \\approx 6,07$", "mín 5, $Q_1 = 8$, Med 10, $Q_3 = 15$, máx 25", "$CV = \\dfrac{6,07}{12} \\approx 0,51$", EST.caja(5,8,10,15,25,{titulo:"minutos"})],
        res:"La mitad tarda 10 minutos o menos; el 25 % que peor lo tiene, más de 15."}}
    ]},
    { titulo:"Excel paso a paso: las medidas", cuerpo:[ {html:SIM("simExcel",{parte:"medidas", curso:3})} ]},
    { titulo:"Excel paso a paso: la tabla y el gráfico", cuerpo:[ {html:SIM("simExcel",{parte:"tabla", curso:3})} ]},
    { titulo:"Excel: las fórmulas", cuerpo:[
      {html:excel},
      {p:"Siempre empiezan por =. A2:A31 es «desde A2 hasta A31». Decimales con coma."},
      {aviso:["Piensa si el resultado tiene sentido: una media de 400 minutos para ir al instituto es un dato mal escrito o un rango que se ha dejado datos fuera."], etq:"Error típico"}
    ]},
    { titulo:"Excel: la tabla y el gráfico", cuerpo:[
      {html:pasos([["La columna de los valores","Los datos, en A2:A31. En la columna C escribe los valores distintos y en D2 "+X("=CONTAR.SI(&#36;A&#36;2:&#36;A&#36;31;C2)")+" y arrastrar: esa es la $n_i$."],
        ["Las demás columnas","$f_i$ en E2: "+X("=D2/CONTAR(&#36;A&#36;2:&#36;A&#36;31)")+". El % en F2: "+X("=E2")+" con formato de porcentaje. $N_i$: en G2 "+X("=D2")+"; en G3 "+X("=G2+D3")+" y arrastrar desde G3."],
        ["El gráfico","Selecciona las columnas C y D (los valores y las $n_i$) → Insertar → Columnas (cuantitativa) o Sectores (cualitativa). Si salen dos series de barras, deja vacía la celda C1 y vuelve a insertarlo."],
        ["Dejarlo bien","Título y nombre de los dos ejes."]])}
    ]},
    { titulo:"Con GeoGebra", cuerpo:[
      {def:[`<ol class="lista"><li><a href="https://www.geogebra.org" target="_blank" rel="noopener">geogebra.org</a> → GeoGebra Clásico. Menú → Vista → marca solo <b>Hoja de cálculo</b>.</li><li>Datos en la columna A (y frecuencias en la B, si las hay).</li><li>Selecciona la columna → <b>Análisis de una variable</b>: histograma, barras o caja, y el botón Σx da todas las medidas.</li><li>Varias columnas → <b>Análisis multivariable</b>: cajas una al lado de otra para comparar.</li></ol>`], etq:"Método"},
      {html:EST.tabla(["Quiero…","Escribo…"],[["la media","<code>media(A2:A21)</code>"],["la media con frecuencias","<code>media(A2:A6, B2:B6)</code>"],["la mediana","<code>mediana(A2:A21)</code>"],["nuestra σ (de la población)","<code>de(A2:A21)</code>"]], null, "tw")},
      {aviso:["<code>demuestral</code> es la $s$ (divide entre $N - 1$) y <code>q1</code>, <code>q3</code> usan otro método: en clase, $\\sigma$ con <code>de</code> y los cuartiles con nuestro método."], etq:"Cuidado"}
    ]},
    { titulo:"Resumen", soloEstudio:true, cuerpo:[
      {resumen:[{lista:["Calculadora: Estadística → 1-Variable (con Frec si hay tabla).", "Nuestra desviación: $\\sigma_x$ en la calculadora y DESVESTP en Excel.", "El CV, a mano. Los cuartiles, con el método de clase."]}]},
      {estudio:[
        {comp:{q:"En la calculadora, nuestra desviación típica es…", opciones:["σx","sx"], ok:0, explic:"$\\sigma_x$ es la de la población, la de 3.º.", pista:"La de la letra griega."}},
        {comp:{q:"La fórmula de Excel para la desviación típica es…", opciones:["=DESVEST(A2:A31)","=DESVESTP(A2:A31)"], ok:1, explic:"La P es la de la población.", pista:"La que termina en P."}}
      ]}
    ]}
  ]
});
})();
