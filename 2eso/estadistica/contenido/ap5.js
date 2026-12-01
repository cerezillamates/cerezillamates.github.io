/* 2.º ESO · Estadística · Apartado 5: El rango y qué medida elegir
   Rango; misma media y distinto reparto; datos atípicos (mueven la media, no la mediana); comparar dos grupos.
   Ejemplos del manual de la Gymkana: días con mala calidad del aire, espera en la parada, alquileres (ODS 11). */
(function(){
TEMA.registrar({
  num: 5,
  titulo: "El rango y qué medida elegir",
  videos: [
    {t:"Medidas de tendencia central", url:"https://www.youtube.com/watch?v=dfxCsCZ1c3A"}
  ],

  clase: [
    { nivel:"Aplicación", min:3,
      enun:"Temperatura máxima en el pueblo durante una semana (°C): 18, 21, 20, 23, 21, 19, 25. Calcula el rango.",
      pasos:["El mayor es 25 y el menor es 18.", "Rango: $25 - 18 = 7$ °C"],
      res:"El rango es <b>7 °C</b>." },
    { nivel:"Aplicación", min:5,
      enun:"Temperatura a mediodía durante 5 días. Pueblo A: 20, 21, 22, 21, 21. Pueblo B: 12, 30, 21, 25, 17. Calcula la media y el rango de cada uno. ¿En cuál cambia más la temperatura?",
      pasos:["A: $\\bar{x} = \\dfrac{105}{5} = 21$ °C. Rango: $22 - 20 = 2$ °C",
             "B: $\\bar{x} = \\dfrac{105}{5} = 21$ °C. Rango: $30 - 12 = 18$ °C",
             "La media es la misma, pero en B los datos están mucho más separados."],
      res:"Los dos tienen media 21 °C, pero la temperatura cambia mucho más en <b>B</b> (rango 18 °C frente a 2 °C)." },
    { nivel:"Aplicación", min:5,
      enun:"Minutos que tardan 7 alumnos en llegar al instituto: 8, 10, 9, 12, 11, 10, 45. Calcula la media y la mediana. ¿Cuál representa mejor lo que tarda la mayoría?",
      pasos:["$\\bar{x} = \\dfrac{8 + 10 + 9 + 12 + 11 + 10 + 45}{7} = \\dfrac{105}{7} = 15$ min",
             "Ordeno: 8, 9, 10, 10, 11, 12, 45 → lugar 4 → $Me = 10$ min",
             "El 45 es un <b>dato atípico</b> (vive lejos): sube la media, pero no la mediana. Seis de siete tardan 12 minutos o menos."],
      res:"Representa mejor la <b>mediana</b> (10 min)." },
    { nivel:"Práctica", min:4,
      enun:"Quita el 45 del ejercicio anterior (8, 10, 9, 12, 11, 10). Calcula otra vez la media y la mediana. ¿Cuál ha cambiado más?",
      pasos:["$\\bar{x} = \\dfrac{60}{6} = 10$ min (antes 15)",
             "Ordeno: 8, 9, 10, 10, 11, 12 → $Me = \\dfrac{10 + 10}{2} = 10$ min (antes 10)"],
      res:"La media baja de 15 a 10 min; la mediana sigue en 10. Un dato atípico mueve la media, no la mediana." },
    { nivel:"Práctica", min:4,
      enun:"¿Qué medida usarías para resumir los datos: media, mediana o moda? <b>a)</b> El medio de transporte de la clase <b>b)</b> El sueldo de los trabajadores de una empresa donde el jefe cobra diez veces más <b>c)</b> Las notas de un examen, sin notas raras",
      pasos:["<b>a)</b> Es cualitativa: solo hay <b>moda</b>.",
             "<b>b)</b> Hay un dato atípico (el jefe): mejor la <b>mediana</b>.",
             "<b>c)</b> No hay datos raros: la <b>media</b>, que usa todos los datos."],
      res:"a) moda, b) mediana y c) media." },
    { nivel:"Práctica", min:5,
      enun:"Minutos de retraso de dos líneas de autobús en 5 días. Línea 1: 3, 4, 5, 4, 4. Línea 2: 0, 9, 1, 8, 2. ¿Cuál elegirías para llegar a tu hora?",
      pasos:["Línea 1: $\\bar{x} = \\dfrac{20}{5} = 4$ min. Rango: $5 - 3 = 2$ min",
             "Línea 2: $\\bar{x} = \\dfrac{20}{5} = 4$ min. Rango: $9 - 0 = 9$ min",
             "Las dos se retrasan 4 minutos de media, pero la línea 1 es más <b>regular</b>: sé lo que voy a esperar."],
      res:"La <b>línea 1</b>: misma media y menos rango." },
    { nivel:"Problema", min:6,
      enun:"Alquiler mensual de 6 pisos de una calle: 500, 550, 520, 480, 510 y 2100 €. Una inmobiliaria anuncia: «Alquiler medio en la calle: 777 €». ¿Es verdad? ¿Es justo decirlo así?",
      pasos:["$\\bar{x} = \\dfrac{4660}{6} \\approx 776,67$ € → la cuenta está bien hecha.",
             "Ordeno: 480, 500, 510, 520, 550, 2100 → $Me = \\dfrac{510 + 520}{2} = 515$ €",
             "Cinco de los seis pisos cuestan menos de 560 €. El de 2100 € es un ático muy grande: es un dato atípico."],
      res:"La media es 777 €, pero <b>engaña</b>: lo normal en la calle es unos <b>515 €</b> (la mediana)." },
    { nivel:"Problema", min:4,
      enun:"De unos datos sabemos que el menor es 6 y el rango es 15. ¿Cuál es el mayor? Si añadimos un dato que vale 25, ¿cuál es el nuevo rango?",
      pasos:["Rango = mayor − menor → mayor $= 6 + 15 = 21$",
             "Con el 25, el mayor pasa a ser 25: nuevo rango $25 - 6 = 19$"],
      res:"El mayor es 21. El nuevo rango es 19." },
    { nivel:"Problema", min:6,
      enun:"Días con mala calidad del aire en un año en 16 ciudades: 10, 20, 12, 8, 9, 11, 14, 9, 1, 18, 10, 16, 15, 9, 13, 9. Calcula la media, la mediana, la moda y el rango.",
      pasos:["Suma: 184. $\\bar{x} = \\dfrac{184}{16} = 11,5$ días",
             "Ordeno: 1, 8, 9, 9, 9, 9, 10, 10, 11, 12, 13, 14, 15, 16, 18, 20",
             "$N = 16$ es par: lugares 8.º y 9.º → $Me = \\dfrac{10 + 11}{2} = 10,5$ días",
             "$Mo = 9$ (4 veces). Rango: $20 - 1 = 19$ días"],
      res:"Media 11,5, mediana 10,5, moda 9 y rango 19 días." },
    { nivel:"Reto", min:5,
      enun:"Cinco datos tienen media 10 y el mayor es 14. Si por error se escribe 40 en lugar de 14, ¿cuánto vale la media? ¿Cambia la mediana?",
      pasos:["La suma era $10 \\cdot 5 = 50$. Con el error sube $40 - 14 = 26$: suma 76.",
             "Media con el error: $\\dfrac{76}{5} = 15,2$",
             "La mediana es el dato del centro: el mayor sigue siendo el último, el del centro no cambia."],
      res:"La media pasa a <b>15,2</b>. La mediana <b>no cambia</b>." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"El rango", cuerpo:[
      {p:"La media dice dónde está el centro. El rango dice cuánto se separan los datos."},
      {formula:"\\text{Rango} = \\text{dato mayor} - \\text{dato menor}"},
      {ej:{enun:"Días con mala calidad del aire en 16 ciudades. El menor es 1 y el mayor es 20.",
        pasos:["$20 - 1 = 19$"], res:"Rango: 19 días."}}
    ]},
    { titulo:"Misma media, distinto reparto", cuerpo:[
      {cols:[
        [{html:EST.barras(["L","M","X","J","V"],[20,21,22,21,21],{eje:"°C", titulo:"Pueblo A", color:"#15803d"})}, {p:"Media 21 °C. Rango 2 °C."}],
        [{html:EST.barras(["L","M","X","J","V"],[12,30,21,25,17],{eje:"°C", titulo:"Pueblo B", color:"#be123c"})}, {p:"Media 21 °C. Rango 18 °C."}]
      ]},
      {p:"Con la media sola no basta: en B la temperatura cambia mucho de un día a otro."}
    ]},
    { titulo:"Datos atípicos", cuerpo:[
      {def:["Un <b>dato atípico</b> es un dato muy alejado de los demás."], etq:"Definición"},
      {ej:{enun:"Minutos esperando el autobús de 8 personas: 0,5; 0,7; 1; 1,2; 1,5; 2; 5; 10.",
        pasos:["Media: $\\dfrac{21,9}{8} \\approx 2,74$ min",
               "Mediana: $N = 8$ → $\\dfrac{1,2 + 1,5}{2} = 1,35$ min",
               "Seis de las ocho personas esperan 2 minutos o menos: la media sale alta por el 5 y el 10."],
        res:"La mediana (1,35 min) representa mejor lo normal."}}
    ]},
    { titulo:"¿Qué medida elijo?", cuerpo:[
      {html:EST.tabla(["Si…","uso…"],[["la variable es cualitativa (palabras)","la moda"],["hay datos atípicos","la mediana"],["no hay datos raros","la media, que usa todos los datos"],["quiero saber si los datos están juntos o separados","el rango"]], null, "tw")},
      {aviso:["La media se va hacia los datos atípicos. La mediana casi no se mueve."], etq:"Cuidado"}
    ]},
    { titulo:"Comparar dos grupos", cuerpo:[
      {ej:{enun:"Retraso de dos líneas de autobús en 5 días. Línea 1: 3, 4, 5, 4, 4. Línea 2: 0, 9, 1, 8, 2.",
        pasos:["Línea 1: media 4 min, rango 2 min.", "Línea 2: media 4 min, rango 9 min."],
        res:"Misma media; la línea 1 es más regular."}},
      {def:["Primero comparo las medias. Si se parecen, el que tiene <b>menos rango</b> es el más regular."], etq:"Método"}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Dar el rango como «de 1 a 20»</b>: el rango es un número, $20 - 1 = 19$."], etq:"Error 1"},
      {aviso:["<b>Usar la media con datos atípicos</b>: un alquiler de 2100 € sube la media de toda la calle."], etq:"Error 2"},
      {aviso:["<b>Comparar solo las medias</b>: dos grupos con la misma media pueden ser muy distintos."], etq:"Error 3"}
    ]},
    { titulo:"Resumen", cuerpo:[
      {resumen:[{lista:["Rango = mayor − menor: cuánto se separan los datos.",
        "Un dato atípico mueve la media, pero casi no mueve la mediana.",
        "Cualitativa → moda. Con atípicos → mediana. Sin datos raros → media.",
        "Misma media: es más regular el de menos rango."]}]},
      {estudio:[
        {comp:{q:"Datos: 12, 5, 20, 8. Rango =", sol:15, explic:"$20 - 5 = 15$", pista:"Mayor menos menor."}},
        {comp:{q:"Datos: 2, 3, 3, 4, 38. ¿Qué representa mejor a la mayoría?", opciones:["la media","la mediana"], ok:1, explic:"La media es 10 por el 38; la mediana es 3.", pista:"¿Hay algún dato muy lejos de los demás?"}},
        {comp:{q:"Dos grupos con media 6: rango 2 y rango 7. ¿Cuál es más regular?", opciones:["el de rango 2","el de rango 7"], ok:0, explic:"Menos rango: datos más juntos.", pista:"¿Cuál tiene los datos más juntos?"}}
      ]}
    ]}
  ]
});
})();
