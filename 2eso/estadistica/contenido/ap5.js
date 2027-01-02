/* 2.º ESO · Estadística · Apartado 5: Rango, desviación típica y qué medida elegir
   Rango; varianza y desviación típica como en la pizarra: suma de cuadrados entre N menos la media al cuadrado (17-dic-2026); misma media y distinto reparto; datos atípicos (mueven la media, no la mediana); comparar dos grupos.
   Ejemplos del manual de la Gymkana: días con mala calidad del aire, espera en la parada, alquileres (ODS 11). */
(function(){
TEMA.registrar({
  num: 5,
  titulo: "Rango, desviación típica y qué medida elegir",
  videos: [
    {t:"Medidas de tendencia central", url:"https://www.youtube.com/watch?v=dfxCsCZ1c3A"}
  ],

  clase: [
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
      enun:"¿Qué medida usarías para resumir los datos: media, mediana o moda? <b>a)</b> El medio de transporte de la clase <b>b)</b> El agua que gastan las casas de una calle donde hay un hotel que gasta diez veces más <b>c)</b> La temperatura de la plaza a mediodía durante un mes, sin días raros",
      pasos:["<b>a)</b> Es cualitativa: solo hay <b>moda</b>.",
             "<b>b)</b> Hay un dato atípico (el hotel): mejor la <b>mediana</b>.",
             "<b>c)</b> No hay datos raros: la <b>media</b>, que usa todos los datos."],
      res:"a) moda, b) mediana y c) media." },
    { nivel:"Práctica", min:6,
      enun:"Ruido (dB) en dos calles medido 5 horas. Calcula la media y el rango de cada una. ¿En cuál es el ruido más regular?"+EST.datos([["Hora","1.ª","2.ª","3.ª","4.ª","5.ª"],["Calle Mayor",62,65,70,68,65],["Calle Olmo",50,72,64,75,69]]),
      pasos:["Mayor: $\\dfrac{330}{5} = 66$ dB. Rango: $70 - 62 = 8$ dB",
             "Olmo: $\\dfrac{330}{5} = 66$ dB. Rango: $75 - 50 = 25$ dB",
             "La misma media: es más regular la de menos rango."],
      res:"Las dos tienen media 66 dB; la calle <b>Mayor</b> es más regular (rango 8 frente a 25)." },
    { nivel:"Aplicación", min:7,
      enun:"Goles de un equipo en 8 partidos: 2, 4, 4, 4, 5, 5, 7, 9. Calcula la media, la varianza y la desviación típica.",
      pasos:["$\\bar{x} = \\dfrac{2 + 4 + 4 + 4 + 5 + 5 + 7 + 9}{8} = \\dfrac{40}{8} = 5$ goles",
             "$\\sigma^2 = \\dfrac{2^2 + 4^2 + 4^2 + 4^2 + 5^2 + 5^2 + 7^2 + 9^2}{8} - 5^2 = \\dfrac{232}{8} - 25 = 29 - 25 = 4$",
             "$\\sigma = \\sqrt{4} = 2$ goles"],
      res:"Media 5, varianza 4 y desviación típica <b>2 goles</b>. $\\bar{x} \\pm \\sigma$: la mayoría de los partidos, 6 de los 8, entre 3 y 7 goles." },
    { nivel:"Práctica", min:8,
      enun:"Vuelve a las dos calles del ruido (media 66 dB en las dos). Calcula la desviación típica de cada una. ¿Confirma lo que decía el rango?"+EST.datos([["Hora","1.ª","2.ª","3.ª","4.ª","5.ª"],["Calle Mayor",62,65,70,68,65],["Calle Olmo",50,72,64,75,69]]),
      pasos:["Mayor: $\\sigma^2 = \\dfrac{62^2 + 65^2 + 70^2 + 68^2 + 65^2}{5} - 66^2 = \\dfrac{21818}{5} - 4356 = 4363,6 - 4356 = 7,6$",
             "$\\sigma = \\sqrt{7,6} \\approx 2,76$ dB",
             "Olmo: $\\sigma^2 = \\dfrac{50^2 + 72^2 + 64^2 + 75^2 + 69^2}{5} - 66^2 = \\dfrac{22166}{5} - 4356 = 4433,2 - 4356 = 77,2$",
             "$\\sigma = \\sqrt{77,2} \\approx 8,79$ dB"],
      res:"Mayor: $\\sigma \\approx 2,76$ dB. Olmo: $\\sigma \\approx 8,79$ dB. Sí: la calle <b>Mayor</b> es más regular." },
    { nivel:"Reto", min:5,
      enun:"Datos: 1, 3, 5. Después se suma 3 a cada dato: 4, 6, 8. ¿Cambia la media? ¿Y la desviación típica? Compruébalo.",
      pasos:["1, 3, 5: $\\bar{x} = 3$. $\\sigma^2 = \\dfrac{1^2 + 3^2 + 5^2}{3} - 3^2 = \\dfrac{35}{3} - 9 \\approx 2,67$ → $\\sigma \\approx 1,63$",
             "4, 6, 8: $\\bar{x} = 6$. $\\sigma^2 = \\dfrac{4^2 + 6^2 + 8^2}{3} - 6^2 = \\dfrac{116}{3} - 36 \\approx 2,67$ → $\\sigma \\approx 1,63$",
             "Todos los datos se mueven 3 a la vez: el centro se mueve, pero siguen igual de separados."],
      res:"La media sube 3 (de 3 a 6). La desviación típica <b>no cambia</b> (≈ 1,63)." },
    { nivel:"Problema", min:6,
      enun:"Alquiler mensual de 6 pisos de una calle: 500, 550, 520, 480, 510 y 2100 €. Una inmobiliaria anuncia: «Alquiler medio en la calle: 777 €». ¿Es verdad? ¿Es justo decirlo así?",
      pasos:["$\\bar{x} = \\dfrac{4660}{6} \\approx 776,67$ € → la cuenta está bien hecha.",
             "Ordeno: 480, 500, 510, 520, 550, 2100 → $Me = \\dfrac{510 + 520}{2} = 515$ €",
             "Cinco de los seis pisos cuestan menos de 560 €. El de 2100 € es un ático muy grande: es un dato atípico."],
      res:"La media es 777 €, pero <b>engaña</b>: lo normal en la calle es unos <b>515 €</b> (la mediana)." },
    { nivel:"Problema", min:4,
      enun:"De las temperaturas de una semana sabemos que la mínima es 6 °C y el rango es 15 °C. ¿Cuál es la máxima? Si al día siguiente se llega a 25 °C, ¿cuál es el nuevo rango?",
      pasos:["Rango = mayor − menor → mayor $= 6 + 15 = 21$",
             "Con el 25, el mayor pasa a ser 25: nuevo rango $25 - 6 = 19$"],
      res:"La máxima es 21 °C. El nuevo rango es 19 °C." },
    { nivel:"Reto", min:5,
      enun:"Cinco casas tiran de media 10 kg de basura a la semana y la que más tira, 14 kg. Si al apuntarlo se escribe 40 en lugar de 14, ¿cuánto sale la media? ¿Cambia la mediana?",
      pasos:["La suma era $10 \\cdot 5 = 50$. Con el error sube $40 - 14 = 26$: suma 76.",
             "Media con el error: $\\dfrac{76}{5} = 15,2$",
             "La mediana es el dato del centro: el mayor sigue siendo el último, el del centro no cambia."],
      res:"La media pasa a <b>15,2</b>. La mediana <b>no cambia</b>." },
    { nivel:"Problema", min:7,
      enun:"Partículas PM10 (µg/m³) medidas en 6 días: 18, 20, 22, 19, 21 y un día que no se lee bien. La media de los 6 días es 25. ¿Cuánto midió ese día? ¿Es un dato atípico? ¿Qué medida resume mejor los 6 días?",
      pasos:["Suma de los 6 días: $25 \\cdot 6 = 150$. Ya tengo $18 + 20 + 22 + 19 + 21 = 100$. Falta $150 - 100 = 50$",
             "50 está muy lejos de los demás (de 18 a 22): es atípico.",
             "Ordeno: 18, 19, 20, 21, 22, 50. $Me = \\dfrac{20 + 21}{2} = 20,5$"],
      res:"Ese día midió <b>50</b>, un dato atípico. La mediana (20,5) representa mejor los días normales que la media (25)." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"El rango", cuerpo:[
      {p:"La media dice dónde está el centro. El rango dice cuánto se separan los datos."},
      {formula:"\\text{Rango} = \\text{dato mayor} - \\text{dato menor}"},
      {ej:{enun:"Días con mala calidad del aire en 16 ciudades. El menor es 1 y el mayor es 20. Calcula el rango.",
        pasos:["$20 - 1 = 19$"], res:"Rango: 19 días."}},
      {aviso:["El rango es un número, 19. No se dice «de 1 a 20»."], etq:"Error típico"}
    ]},
    { titulo:"Misma media, distinto reparto", cuerpo:[
      {cols:[
        [{html:EST.barras(["L","M","X","J","V"],[20,21,22,21,21],{eje:"°C", titulo:"Pueblo A", color:"#15803d"})}, {p:"Media 21 °C. Rango 2 °C."}],
        [{html:EST.barras(["L","M","X","J","V"],[12,30,21,25,17],{eje:"°C", titulo:"Pueblo B", color:"#be123c"})}, {p:"Media 21 °C. Rango 18 °C."}]
      ]},
      {def:["Con la misma media, es más <b>regular</b> el grupo con <b>menos rango</b>: en A la temperatura casi no cambia; en B, mucho."], etq:"Para comparar"}
    ]},
    { titulo:"La desviación típica", cuerpo:[
      {p:"Dice cuánto se separan los datos de la media. Usa todos los datos, no solo el mayor y el menor."},
      {def:["<b>1.</b> Calcula la media $\\bar{x}$.","<b>2.</b> Varianza $\\sigma^2$: eleva cada dato al cuadrado, súmalos, divide entre $N$ y resta la media al cuadrado.","<b>3.</b> Desviación típica $\\sigma$: la raíz de la varianza."], etq:"Método"},
      {formula:"\\sigma^2 = \\dfrac{x_1^2 + x_2^2 + \\dots + x_N^2}{N} - \\bar{x}^2"},
      {formula:"\\sigma = \\sqrt{\\sigma^2}"}
    ]},
    { titulo:"Calculamos la desviación típica", cuerpo:[
      {ej:{enun:"Notas de 10 alumnos: 5, 6, 5, 4, 2, 3, 8, 9, 2, 5. Calcula la media, la varianza y la desviación típica.",
        pasos:["$\\bar{x} = \\dfrac{5 + 6 + 5 + 4 + 2 + 3 + 8 + 9 + 2 + 5}{10} = \\dfrac{49}{10} = 4,9$",
               "$\\sigma^2 = \\dfrac{5^2 + 6^2 + 5^2 + 4^2 + 2^2 + 3^2 + 8^2 + 9^2 + 2^2 + 5^2}{10} - 4,9^2$",
               "$\\sigma^2 = \\dfrac{289}{10} - 24,01 = 28,9 - 24,01 = 4,89$",
               "$\\sigma = \\sqrt{4,89} \\approx 2,21$"],
        res:"$\\bar{x} \\pm \\sigma = 4,9 \\pm 2,21$: la mayoría de las notas están entre 2,69 y 7,11 (6 de las 10)."}},
      {aviso:["Se eleva al cuadrado cada dato, no la suma.","No olvides restar la media al cuadrado.","$\\sigma$ es la raíz. Lo de dentro, $\\sigma^2$, es la varianza."], etq:"Error típico"}
    ]},
    { titulo:"Comparar con la desviación típica", cuerpo:[
      {p:"Los dos pueblos del principio tienen media 21 °C."},
      {html:EST.tabla(["","Pueblo A","Pueblo B"],[["Datos (°C)","20, 21, 22, 21, 21","12, 30, 21, 25, 17"],["Suma de cuadrados","2207","2399"],["$\\sigma^2$","$\\dfrac{2207}{5} - 21^2 = 0,4$","$\\dfrac{2399}{5} - 21^2 = 38,8$"],["$\\sigma$","$\\approx 0,63$ °C","$\\approx 6,23$ °C"]], null, "tw")},
      {def:["Menos desviación típica: datos más juntos, más <b>regulares</b>."], etq:"Para comparar"}
    ]},
    { titulo:"Datos atípicos", cuerpo:[
      {def:["Un <b>dato atípico</b> es un dato muy alejado de los demás."], etq:"Definición"},
      {ej:{enun:"Minutos esperando el autobús de 8 personas: 0,5; 0,7; 1; 1,2; 1,5; 2; 5; 10. ¿Qué representa mejor lo normal, la media o la mediana?",
        pasos:["Media: $\\dfrac{21,9}{8} \\approx 2,74$ min",
               "Mediana: $N = 8$ → $\\dfrac{1,2 + 1,5}{2} = 1,35$ min",
               "Seis de las ocho personas esperan 2 minutos o menos: la media sale alta por el 5 y el 10."],
        res:"La mediana (1,35 min) representa mejor lo normal."}}
    ]},
    { titulo:"¿Qué medida elijo?", cuerpo:[
      {html:EST.tabla(["Si…","uso…"],[["la variable es cualitativa (palabras)","la moda"],["hay datos atípicos","la mediana"],["no hay datos raros","la media, que usa todos los datos"],["quiero saber si los datos están juntos o separados","el rango o, mejor, la desviación típica"]], null, "tw")}
    ]},
    { titulo:"Resumen", soloEstudio:true, cuerpo:[
      {resumen:[{lista:["Rango = mayor − menor: cuánto se separan los datos.",
        "Un dato atípico mueve la media, pero casi no mueve la mediana.",
        "Cualitativa → moda. Con atípicos → mediana. Sin datos raros → media.",
        "Varianza: datos al cuadrado, sumo, divido entre $N$ y resto $\\bar{x}^2$. Desviación típica: la raíz.",
        "Misma media: es más regular el de menos rango y menos desviación típica."]}]},
      {estudio:[
        {comp:{q:"Datos: 12, 5, 20, 8. Rango =", sol:15, explic:"$20 - 5 = 15$", pista:"Mayor menos menor."}},
        {comp:{q:"Datos: 2, 3, 3, 4, 38. ¿Qué representa mejor a la mayoría?", opciones:["la media","la mediana"], ok:1, explic:"La media es 10 por el 38; la mediana es 3.", pista:"¿Hay algún dato muy lejos de los demás?"}},
        {comp:{q:"Datos: 3, 5, 7, 9 (media 6). Varianza =", sol:5, explic:"$\\dfrac{9 + 25 + 49 + 81}{4} - 6^2 = 41 - 36 = 5$", pista:"Cada dato al cuadrado, súmalos, divide entre 4 y resta $6^2$."}},
        {comp:{q:"Dos grupos con media 6: rango 2 y rango 7. ¿Cuál es más regular?", opciones:["el de rango 2","el de rango 7"], ok:0, explic:"Menos rango: datos más juntos.", pista:"¿Cuál tiene los datos más juntos?"}}
      ]}
    ]}
  ]
});
})();
