/* 3.º ESO · Estadística · Apartado 6: Cuartiles y diagrama de caja
   Método de clase (el de la web, la plantilla de Excel y los exámenes): lugar N · 0,25 (Q₁), N · 0,5 (Me) y N · 0,75 (Q₃);
   si sale entero, media de ese dato y el siguiente; si no, se sube al lugar siguiente. */
(function(){
const lugares = `<div class="est-fr">
  <div><b>$Q_1$</b><span>deja por debajo el 25 %</span><i>lugar $N \\cdot 0,25$</i></div>
  <div><b>$Q_2 = Me$</b><span>deja por debajo el 50 %</span><i>lugar $N \\cdot 0,5$</i></div>
  <div><b>$Q_3$</b><span>deja por debajo el 75 %</span><i>lugar $N \\cdot 0,75$</i></div>
  <div><b>¿Sale entero?</b><span>SÍ → media de ese lugar y el siguiente</span><i>NO → subo al lugar siguiente</i></div></div>`;

TEMA.registrar({
  num: 6,
  titulo: "Cuartiles y diagrama de caja",
  videos: [],

  clase: [
    { min:6, nivel:"Aplicación", enun:"Minutos que pasan al aire libre cada día 12 niños del barrio: 0, 15, 20, 30, 30, 45, 60, 60, 60, 75, 90, 120. Calcula los cuartiles, el rango intercuartílico y dibuja la caja.",
      pasos:["$Q_1$: $12 \\cdot 0,25 = 3$ → lugares 3.º y 4.º: $\\dfrac{20 + 30}{2} = 25$", "$Me$: lugares 6.º y 7.º: $\\dfrac{45 + 60}{2} = 52,5$", "$Q_3$: $12 \\cdot 0,75 = 9$ → lugares 9.º y 10.º: $\\dfrac{60 + 75}{2} = 67,5$", "Rango intercuartílico: $67,5 - 25 = 42,5$", EST.caja(0,25,52.5,67.5,120)],
      res:"$Q_1 = 25$, $Me = 52,5$, $Q_3 = 67,5$ y rango intercuartílico 42,5." },
    { min:6, nivel:"Aplicación", enun:"Edad de 10 usuarios del autobús nocturno: 15, 16, 16, 17, 17, 18, 18, 19, 21, 23. Calcula los cuartiles y el rango intercuartílico.",
      pasos:["$Q_1$: $10 \\cdot 0,25 = 2,5$ → subo al lugar 3 → $Q_1 = 16$", "$Me$: $10 \\cdot 0,5 = 5$ → lugares 5.º y 6.º: $\\dfrac{17 + 18}{2} = 17,5$", "$Q_3$: $10 \\cdot 0,75 = 7,5$ → subo al lugar 8 → $Q_3 = 19$", "Rango intercuartílico: $19 - 16 = 3$", EST.caja(15,16,17.5,19,23)],
      res:"$Q_1 = 16$, $Me = 17,5$, $Q_3 = 19$ y rango intercuartílico 3." },
    { nivel:"Práctica", min:6,
      enun:"Días a la semana que vienen andando 20 compañeros. Calcula los cuartiles y el percentil 40 con la columna del % acumulado, comprueba $Q_1$ con los lugares y dibuja la caja."+EST.datos([["Días $x_i$",0,1,2,3,4,5],["Alumnos $n_i$",3,2,4,3,2,6]]),
      pasos:[EST.tablaFrec({valores:[0,1,2,3,4,5], ns:[3,2,4,3,2,6], cols:["n","N","%","F%"], X:"días a la semana que viene andando", nombre:"alumnos",
        menos:["no vienen nunca","vienen 1 día o menos","vienen 2 días o menos","vienen 3 o menos","vienen 4 o menos","en total"],
        fin:["$Q_1$: el 25 % es <b>justo</b> el del 1 → media del 1 y el 2: $Q_1 = 1,5$. Con lugares: $20 \\cdot 0,25 = 5$; los datos 5.º y 6.º son 1 y 2 ✓",
             "$Me$: el primero que llega al 50 % es el 60 % → $Me = 3$. $Q_3$: el primero que llega al 75 % es el 100 % → $Q_3 = 5$",
             "$P_{40}$: el primero que llega al 40 % es el 45 % → $P_{40} = 2$"], lado:EST.caja(0,1.5,3,5,5,{titulo:"días andando"})})],
      res:"$Q_1 = 1,5$, $Me = 3$, $Q_3 = 5$ y $P_{40} = 2$. La caja es: 0, 1,5, 3, 5, 5." },
    { nivel:"Práctica", min:6,
      enun:"Bicis prestadas en una estación durante 9 días: 14, 20, 11, 25, 18, 16, 30, 12, 22. Calcula los cuartiles y el rango intercuartílico.",
      pasos:["Ordeno: 11, 12, 14, 16, 18, 20, 22, 25, 30",
             "$Q_1$: $9 \\cdot 0,25 = 2,25$, no es entero → subo al 3.º: 14",
             "$Me$: $9 \\cdot 0,5 = 4,5$ → 5.º: 18. $Q_3$: $9 \\cdot 0,75 = 6,75$ → 7.º: 22",
             "$RI = 22 - 14 = 8$"],
      res:"$Q_1 = 14$, $Me = 18$, $Q_3 = 22$ y $RI = 8$ bicis." },
    { min:7, nivel:"Práctica",
      enun:"Kilos de basura que tiran 14 casas en una semana: 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 5, 5, 6, 14. Calcula los cuartiles y el rango intercuartílico. ¿Hay algún dato atípico?",
      pasos:["$Q_1$: $14 \\cdot 0,25 = 3,5$ → subo al lugar 4.º → $Q_1 = 2$",
             "$Me$: $14 \\cdot 0,5 = 7$ → media del 7.º y el 8.º → $Me = \\dfrac{3 + 3}{2} = 3$",
             "$Q_3$: $14 \\cdot 0,75 = 10,5$ → subo al lugar 11.º → $Q_3 = 5$",
             "$RI = 5 - 2 = 3$ y $1,5 \\cdot 3 = 4,5$",
             "Límites: $2 - 4,5 = -2,5$ y $5 + 4,5 = 9,5$. El 14 pasa de 9,5."],
      res:"$Q_1 = 2$, $Me = 3$, $Q_3 = 5$ y $RI = 3$. El <b>14</b> es atípico." },
    { nivel:"Problema", min:5,
      enun:"Este diagrama de caja resume los minutos que tardan en llegar los alumnos de un instituto."+EST.caja(5,15,22,35,60,{titulo:"minutos hasta el instituto"})+" <b>a)</b> ¿Qué porcentaje tarda menos de 15 minutos? <b>b)</b> ¿Entre qué valores está el 50 % central? <b>c)</b> ¿Tarda la mitad más de 20 minutos?",
      pasos:["<b>a)</b> Por debajo de $Q_1 = 15$ está el 25 %.", "<b>b)</b> Entre $Q_1 = 15$ y $Q_3 = 35$ (la caja).", "<b>c)</b> La mediana es 22: la mitad tarda más de 22 minutos, así que sí."],
      res:"a) El 25 %. b) Entre 15 y 35 minutos. c) Sí." },
    { min:6, nivel:"Problema", enun:"Minutos de retraso de dos líneas de autobús durante un mes. Dibuja las dos cajas. ¿Con qué línea sabes mejor lo que vas a esperar?"+EST.datos([["Línea","mín","$Q_1$","$Me$","$Q_3$","máx"],["A",2,5,6,7,9],["B",1,3,6,8,10]]),
      pasos:[EST.caja(2,5,6,7,9,{titulo:"línea A"}), EST.caja(1,3,6,8,10,{titulo:"línea B"}),
             "Rango intercuartílico: A $7 - 5 = 2$ y B $8 - 3 = 5$.", "Las dos tienen la misma mediana, pero la caja de A es mucho más estrecha."],
      res:"La <b>línea A</b>: su 50 % central está más junto." },
    { nivel:"Problema", min:8,
      enun:"Horas de móvil al día de 200 alumnos. Calcula $P_{20}$, $Me$ y $P_{80}$ con el % acumulado. Pedro usa el móvil 4 horas: ¿entre qué percentiles está?"+EST.datos([["Horas $x_i$",1,2,3,4,5],["Alumnos $n_i$",30,50,60,40,20]]),
      pasos:[EST.tablaFrec({valores:[1,2,3,4,5], ns:[30,50,60,40,20], cols:["n","%","F%"], X:"horas de móvil al día", nombre:"alumnos",
        menos:["usan el móvil 1 h","usan 2 h o menos","usan 3 h o menos","usan 4 h o menos","en total"],
        fin:["$P_{20}$: el primero que llega al 20 % es el 40 % → 2 h. $Me$: el primero que llega al 50 % es el 70 % → 3 h. $P_{80}$: el 90 % → 4 h",
             "Con 3 h o menos está el 70 %; con 4 h o menos, el 90 %: Pedro está entre el percentil 70 y el 90."]})],
      res:"$P_{20} = 2$ h, $Me = 3$ h y $P_{80} = 4$ h. Pedro, entre los percentiles 70 y 90." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Los cuartiles", cuerpo:[
      {p:"Los cuartiles parten los datos ordenados en cuatro partes iguales: $Q_1$ deja por debajo el 25 %; $Me$, el 50 %; $Q_3$, el 75 %."},
      {html:EST.desliza({cab:null, filas:[["1.º","2.º","3.º","4.º","5.º","6.º","7.º","8.º","9.º","10.º","11.º"],["3","4",["5",0,"",[1]],"5","6",["6",0,"",[2]],"7","7",["8",0,"",[3]],"9","10"],["","",["$Q_1$",1,"dz-c"],"","",["$Me$",2,"dz-c"],"","",["$Q_3$",3,"dz-c"],"",""]],
        pasos:["Minutos de retraso de 11 autobuses, ya ordenados.",
               "$Q_1$: lugar $11 \\cdot 0,25 = 2,75$. <b>No es entero</b>: subo al 3.º. $Q_1 = 5$.",
               "$Me$: lugar $11 \\cdot 0,5 = 5,5$ → subo al 6.º. $Me = 6$.",
               "$Q_3$: lugar $11 \\cdot 0,75 = 8,25$ → subo al 9.º. $Q_3 = 8$."]})},
      {def:["Ordeno. Lugar: $N \\cdot 0,25$, $N \\cdot 0,5$ o $N \\cdot 0,75$. Si <b>no es entero</b>, subo al lugar siguiente. Si <b>es entero</b>, media de ese dato y el siguiente."], etq:"Método de clase"},
      {aviso:["El cuartil es el <b>dato</b> que está en ese lugar, no el lugar: $Q_1 = 5$, no 3."], etq:"Error típico"}
    ]},
    { titulo:"Cuando el lugar es entero", cuerpo:[
      {html:EST.desliza({cab:null, filas:[["1.º","2.º","3.º","4.º","5.º","6.º","7.º","8.º","9.º","10.º","11.º","12.º","13.º","14.º","15.º","16.º"],["0","1","1",["2",0,"",[1]],["2",0,"",[1]],"2","3",["3",0,"",[2]],["4",0,"",[2]],"4","5",["5",0,"",[3]],["6",0,"",[3]],"7","8","10"],["","","",["$Q_1$",1,"dz-c"],["$Q_1$",1,"dz-c"],"","",["$Me$",2,"dz-c"],["$Me$",2,"dz-c"],"","",["$Q_3$",3,"dz-c"],["$Q_3$",3,"dz-c"],"","",""]],
        pasos:["Contenedores de 16 calles, ya ordenados.",
               "$Q_1$: lugar $16 \\cdot 0,25 = 4$. <b>Es entero</b>: media del 4.º y el 5.º, $\\frac{2 + 2}{2} = 2$.",
               "$Me$: lugar 8 → media del 8.º y el 9.º, $\\frac{3 + 4}{2} = 3,5$.",
               "$Q_3$: lugar 12 → media del 12.º y el 13.º, $\\frac{5 + 6}{2} = 5,5$."]})}
    ]},
    { titulo:"Con una tabla: la columna del % acumulado", cuerpo:[
      {p:"Contenedores en 20 calles. Para los cuartiles basta la columna del % acumulado."},
      {html:EST.desliza({cab:["$x_i$","$n_i$","$N_i$","% acum."],
        filas:[["0","2",["2",1],["10 %",2]],
               ["1","5",["7",1],["35 %",2,"",[3]]],
               ["2","8",["15",1],["75 %",2,"",[4,5]]],
               ["3","3",["18",1],["90 %",2,"",[5,6]]],
               ["4","2",["20",1],["100 %",2,"",[6]]]],
        total:["Total","$N = 20$","",""],
        zz:[[1,[[0,1,"d"],[0,2,"i"],[1,1,"d"],[1,2,"i"],[2,1,"d"],[2,2,"i"],[3,1,"d"],[3,2,"i"],[4,1,"d"],[4,2,"i"]]]],
        pasos:["Busco $Q_1$, $Me$, $Q_3$ y el percentil 90.",
               "Voy sumando las $n_i$.",
               "Cada $N_i$ entre 20, por 100.",
               "$Q_1$: el primero que <b>llega al 25 %</b> es el 35 %, el del 1: $Q_1 = 1$.",
               "$Me$: el primero que llega al 50 % es el 75 %, el del 2: $Me = 2$.",
               "$Q_3$: el 75 % es <b>justo</b> el del 2: media del 2 y el siguiente, $Q_3 = \\frac{2 + 3}{2} = 2,5$.",
               "$P_{90}$: justo 90 % en el 3: $P_{90} = \\frac{3 + 4}{2} = 3,5$."]})},
      {def:["$Q_1$: el primer valor que <b>llega al 25 %</b>; $Me$, al 50 %; $Q_3$, al 75 %; $P_k$, al $k$ %. Si es <b>justo</b> ese %, la media de ese valor y el siguiente."], etq:"Método"}
    ]},
    { titulo:"El diagrama de caja y bigotes", cuerpo:[
      {def:["Se dibuja con cinco números: <b>mínimo</b>, $Q_1$, $Me$, $Q_3$ y <b>máximo</b>. La caja va de $Q_1$ a $Q_3$ y tiene el 50 % central de los datos. Los bigotes llegan al mínimo y al máximo.", "Si hay datos atípicos, el bigote llega solo hasta el último dato que no es atípico, y los atípicos se dibujan como puntos sueltos."], etq:"Definición"},
      {html:EST.caja(0,2,3.5,5.5,10,{titulo:"contenedores por calle"})},
      {formula:"\\text{rango intercuartílico: } RI = Q_3 - Q_1 = 5,5 - 2 = 3,5"}
    ]},
    { titulo:"Leer una caja", cuerpo:[
      {cols:[
        [{html:EST.caja(0,2,3.5,5.5,10,{titulo:"contenedores por calle"})}],
        [{lista:["Cada trozo (bigote, media caja, media caja, bigote) tiene el <b>25 %</b> de los datos.", "Un trozo <b>largo</b> no tiene más datos: tiene los datos más <b>separados</b>.", "Aquí el bigote de la derecha es largo: unas pocas calles tienen muchos contenedores (de 5,5 a 10)."]}]
      ]}
    ]},
    { titulo:"Datos atípicos", cuerpo:[
      {def:["Un dato es <b>atípico</b> si está muy lejos de la caja: más de $1,5 \\cdot RI$ por debajo de $Q_1$ o por encima de $Q_3$."], etq:"Definición"},
      {formula:"Q_1 - 1,5 \\cdot RI \\qquad Q_3 + 1,5 \\cdot RI"},
      {ej:{enun:"Minutos esperando el autobús de 8 personas: 0,5; 0,7; 1; 1,2; 1,5; 2; 5; 10. ¿Hay algún dato atípico?",
        pasos:["$Q_1$: $8 \\cdot 0,25 = 2$ → $\\dfrac{0,7 + 1}{2} = 0,85$. $Q_3$: $8 \\cdot 0,75 = 6$ → $\\dfrac{2 + 5}{2} = 3,5$",
               "$RI = 3,5 - 0,85 = 2,65$ y $1,5 \\cdot 2,65 = 3,975$", "Límite de arriba: $3,5 + 3,975 = 7,475$. El 10 lo pasa; el 5, no."],
        res:"El 10 es atípico: en la caja se dibuja como un punto suelto.", lineal:true}},

    ]},
    { titulo:"Resumen", soloEstudio:true, cuerpo:[
      {resumen:[{lista:["Lugar: $N \\cdot 0,25$, $N \\cdot 0,5$ y $N \\cdot 0,75$, con los datos ordenados.",
        "No entero: subo al lugar siguiente. Entero: media de ese dato y el siguiente.",
        "Con tabla: el primer valor cuyo % acumulado llega al 25 %, 50 %, 75 % (o al $k$ % para $P_k$). Si es justo, media con el siguiente.",
        "Caja: mín, $Q_1$, $Me$, $Q_3$, máx. $RI = Q_3 - Q_1$.",
        "Atípico: fuera de $Q_1 - 1,5 \\cdot RI$ y $Q_3 + 1,5 \\cdot RI$."]}]},
      {estudio:[
        {comp:{q:"Datos ordenados: 1, 2, 3, 4, 5, 6, 7, 8. $Q_1 =$", sol:2.5, explic:"$8 \\cdot 0,25 = 2$ → media del 2.º y el 3.º.", pista:"¿Sale entero el lugar?"}},
        {comp:{q:"$Q_1 = 4$ y $Q_3 = 11$. Rango intercuartílico =", sol:7, explic:"$11 - 4 = 7$", pista:"$Q_3 - Q_1$"}},
        {comp:{q:"Con 15 datos ordenados, ¿en qué lugar está $Q_3$?", sol:12, explic:"$15 \\cdot 0,75 = 11,25$ → subo al 12.", pista:"No sale entero: subo."}}
      ]}
    ]}
  ]
});
})();
