/* 3.º ESO · Estadística · Apartado 2: Tablas de frecuencias
   nᵢ, fᵢ, %, y las acumuladas: Nᵢ (absoluta acumulada), Fᵢ (relativa acumulada) y % acumulado. Contexto ODS 11.
   Rehecho el 1-dic-2026: explicación de las frecuencias acumuladas, una idea por pantalla. */
(function(){
const F = EST.F;
// tabla completa: o.acum → Nᵢ y Fᵢ; o.pacum → % acumulado; o.frac → fᵢ como fracción
function tf(xs, ns, o={}){
  if(o.acum) return EST.tablaAcum(xs, ns, {cols:o.cols||["n","N","f","%","F%"], xi:o.xi});
  const N = ns.reduce((a,b)=>a+b,0); let acc = 0;
  const cab = ["$x_i$","$n_i$"].concat(o.acum?["$N_i$"]:[], ["$f_i$"], o.acum?["$F_i$"]:[], ["%"], o.pacum?["% acum."]:[]);
  const filas = xs.map((x,i)=>{ acc += ns[i]; const f = ns[i]/N;
    return [x, ns[i]].concat(o.acum?[acc]:[], [o.frac?`$\\frac{${ns[i]}}{${N}} = ${F(f,4)}$`:F(f,4)], o.acum?[F(acc/N,4)]:[], [F(f*100,2)+" %"], o.pacum?[F(acc/N*100,2)+" %"]:[]); });
  return EST.tabla(cab, filas, ["Total", N].concat(o.acum?[""]:[], ["1"], o.acum?[""]:[], ["100 %"], o.pacum?[""]:[]));
}
const cont = "2, 1, 1, 1, 3, 3, 1, 2, 0, 0, 2, 2, 4, 2, 2, 2, 1, 3, 4, 2";

TEMA.registrar({
  num: 2,
  titulo: "Tablas de frecuencias",
  videos: [
    {t:"Tabla de frecuencias: ejercicios resueltos", url:"https://www.youtube.com/watch?v=iPEt789ewVM"}
  ],

  clase: [
    { nivel:"Aplicación", min:7,
      enun:"Personas que viven en 20 viviendas de una calle: 4, 3, 2, 2, 3, 5, 3, 4, 1, 1, 2, 2, 1, 3, 2, 2, 3, 4, 5, 4. Haz la tabla con $n_i$, $N_i$, $f_i$, % y $F_i$. ¿Cuántas viviendas tienen 3 personas o menos? ¿Qué porcentaje es?",
      pasos:[EST.tablaFrec({datos:[4,3,2,2,3,5,3,4,1,1,2,2,1,3,2,2,3,4,5,4], cols:["n","N","f","%","F%"], X:"personas que viven en cada vivienda", nombre:"viviendas",
        fin:"3 personas o menos: la $N_i$ del 3, <b>14 viviendas</b>; su $F_i$, el <b>70 %</b>."})],
      res:"<b>14 viviendas</b>, el <b>70 %</b>, tienen 3 personas o menos." },
    { nivel:"Aplicación", min:5,
      enun:"Residuo que más tira cada una de 25 familias. Haz la tabla con $n_i$, $f_i$ y %. ¿Tiene sentido la $N_i$?"+EST.datos([["Residuo","Orgánico","Envases","Papel","Vidrio"],["$n_i$",10,7,5,3]]),
      pasos:[EST.tablaFrec({valores:["Orgánico","Envases","Papel","Vidrio"], ns:[10,7,5,3], cols:["n","f","%"], frac:true, xi:"Residuo", X:"residuo que más tira (cualitativa nominal)", nombre:"familias",
        fin:"No hay orden entre los residuos: «hasta papel» no significa nada. <b>No se acumula.</b>"})],
      res:"Orgánico 40 %, envases 28 %, papel 20 % y vidrio 12 %. Sin $N_i$." },
    { nivel:"Práctica", min:6,
      enun:"Valoración del transporte público por 40 vecinos. Haz la tabla con $n_i$, $N_i$, $f_i$, % y $F_i$. ¿Qué porcentaje la valora «regular» o peor?"+EST.datos([["Valoración","Muy mala","Mala","Regular","Buena","Muy buena"],["$n_i$",4,8,14,10,4]]),
      pasos:[EST.tablaFrec({valores:["Muy mala","Mala","Regular","Buena","Muy buena"], ns:[4,8,14,10,4], cols:["n","N","f","%","F%"], xi:"Valoración", X:"valoración del transporte (cualitativa ordinal: de peor a mejor)", nombre:"vecinos",
        menos:["la valoran «muy mala»","la valoran «mala» o peor","la valoran «regular» o peor","la valoran «buena» o peor","en total"],
        fin:"«Regular» o peor: la $F_i$ de «regular», el <b>65 %</b>."})],
      res:"El <b>65 %</b> la valora regular o peor." },
    { nivel:"Práctica", min:6,
      enun:"Calidad del aire en 30 días. Haz la tabla con $n_i$, $N_i$, $f_i$, % y $F_i$. ¿Qué % de días fue regular o peor? ¿Y buena o mejor?"+EST.datos([["Calidad","Muy mala","Mala","Regular","Buena","Muy buena"],["Días $n_i$",1,3,5,9,12]]),
      pasos:[EST.tablaFrec({valores:["Muy mala","Mala","Regular","Buena","Muy buena"], ns:[1,3,5,9,12], cols:["n","N","f","%","F%"], xi:"Calidad", X:"calidad del aire (ordinal: la ordeno de peor a mejor)", nombre:"días",
        menos:["tienen calidad muy mala","tienen calidad mala o peor","tienen calidad regular o peor","tienen calidad buena o peor","en total"],
        fin:["«Regular o peor»: la $F_i$ de regular, el <b>30 %</b>.", "«Buena o mejor» es el resto: $100 - 30 = 70$ %"]})],
      res:"Regular o peor, el <b>30 %</b>; buena o mejor, el <b>70 %</b>." },
    { nivel:"Práctica", min:6,
      enun:"Días con mala calidad del aire en un mes en 50 ciudades. Completa la tabla."+EST.datos([["Días $x_i$",0,1,2,3,4],["$n_i$",5,"?","?",10,"?"],["%","10 %","?","30 %","20 %","10 %"]]),
      pasos:[EST.desliza({cab:["$x_i$","$n_i$","%"],
        filas:[[["0",1],["5",1],["10 %",1]],
               [["1",1],["$0,30 \\cdot 50 = 15$",3,"dz-hueco"],["$100 - 70 = 30$ %",2,"dz-hueco"]],
               [["2",1],["$0,30 \\cdot 50 = 15$",4,"dz-hueco"],["30 %",1]],
               [["3",1],["10",1],["20 %",1]],
               [["4",1],["$0,10 \\cdot 50 = 5$",5,"dz-hueco"],["10 %",1]]],
        total:[["Total",1],["$N = 50$",1,"",[6]],["100 %",1]],
        fl:[[2,[5,2],[1,2]],[3,[1,2],[1,1]],[4,[2,2],[2,1]],[5,[4,2],[4,1]]],
        pasos:["Primero escribo los datos en una tabla.",
               "$X$ = días con mala calidad del aire en un mes. Los huecos, con «?». Son 50 ciudades y los % suman 100.",
               "El % que falta: los que tengo suman $10 + 30 + 20 + 10 = 70$, así que faltan $100 - 70 = 30$ %.",
               "Cada $n_i$ es su % de 50. Para el 1: $0,30 \\cdot 50 = 15$",
               "Para el 2: $0,30 \\cdot 50 = 15$",
               "Para el 4: $0,10 \\cdot 50 = 5$",
               "Compruebo: $5 + 15 + 15 + 10 + 5 = 50$ ✓"]})],
      res:"Faltan $n_i$ 15, 15 y 5, y el 30 %." },
    { nivel:"Problema", min:6,
      enun:"De una tabla de 40 calles solo queda la columna $F_i$. Calcula las $n_i$."+EST.datos([["Líneas de autobús $x_i$",1,2,3,4,5],["$F_i$","0,15","0,40","0,75","0,90","1"]]),
      pasos:[EST.desliza({cab:["$x_i$","$F_i$","$N_i$","$n_i$"],
        filas:[[["1",1],["0,15",1],["$0,15 \\cdot 40 = 6$",2],["6",4,"dz-hueco"]],
               [["2",1],["0,40",1],["16",3],["$16 - 6 = 10$",5,"dz-hueco"]],
               [["3",1],["0,75",1],["30",3],["$30 - 16 = 14$",5,"dz-hueco"]],
               [["4",1],["0,90",1],["36",3],["$36 - 30 = 6$",5,"dz-hueco"]],
               [["5",1],["1",1],["40",3],["$40 - 36 = 4$",5,"dz-hueco"]]],
        total:[["Total",1],"","",["40",6]],
        fl:[[2,[0,1],[0,2]]],
        zz:[[4,[[0,2,"d"],[0,3,"i"]]],[5,[[0,2,"d"],[1,2,"d"],[1,3,"i"]]],[5,[[1,2,"d"],[2,2,"d"],[2,3,"i"]]],[5,[[2,2,"d"],[3,2,"d"],[3,3,"i"]]],[5,[[3,2,"d"],[4,2,"d"],[4,3,"i"]]]],
        pasos:["Primero escribo los datos en una tabla.",
               "$X$ = líneas de autobús que pasan por cada calle. Son 40 calles.",
               "De $F_i$ a $N_i$: multiplico por 40. $0,15 \\cdot 40 = 6$",
               "Igual en el resto: 16, 30, 36 y 40.",
               "Ahora las $n_i$. La primera es igual que la $N_i$: 6.",
               "Cada $n_i$ es lo que sube la $N_i$ desde la fila de arriba: $16 - 6 = 10$, $30 - 16 = 14$…",
               "Compruebo: $6 + 10 + 14 + 6 + 4 = 40$ ✓"]})],
      res:"Las $n_i$ son 6, 10, 14, 6 y 4." },
    { nivel:"Reto", min:5,
      enun:"En una tabla, un valor tiene $n_i = 9$ y $f_i = 0,15$. Los valores anteriores suman 21 datos. ¿Cuántos datos hay? ¿Cuánto vale su porcentaje acumulado?",
      pasos:[EST.desliza({cab:["","$n_i$","$f_i$","$N_i$","$F_i$ (%)"],
        filas:[[["Valores anteriores",1],"","",["21",1],""],
               [["Este valor",1],["9",1],["0,15",1],["$21 + 9 = 30$",3,"dz-hueco"],["$\\frac{30}{60} \\cdot 100 = 50$ %",4,"dz-hueco"]]],
        total:[["Total",1],["$\\frac{9}{0,15} = 60$",2,"dz-hueco"],["1",1],"",""],
        fl:[[3,[0,3],[1,3]]],
        pasos:["Primero escribo los datos en una tabla.",
               "Sé su $n_i$ y su $f_i$, y que antes hay 21 datos.",
               "$f_i = \\frac{n_i}{N}$, así que $N = \\frac{n_i}{f_i} = \\frac{9}{0,15} = 60$",
               "Su $N_i$: los 21 de antes más sus 9: 30.",
               "Su $F_i$: $\\frac{30}{60} = 0,5$ → 50 %"]})],
      res:"Hay <b>60</b> datos y su % acumulado es el <b>50 %</b>." },
    { nivel:"Problema", min:8,
      enun:"Días a la semana que usan la bici 200 personas. Completa la tabla con $n_i$, $N_i$, $f_i$, % y $F_i$. ¿Qué % usa la bici 3 días o más?"+EST.datos([["Días $x_i$","Menos de 1","1 a 2","3 a 4","5 o más"],["$n_i$","?",45,"?","?"],["$f_i$","?","?","0,25","?"],["%","35 %","?","?","?"]]),
      pasos:[EST.desliza({cab:["Días","$n_i$","$N_i$","$f_i$","%","$F_i$ (%)"],
        filas:[[["Menos de 1",1],["$0,35 \\cdot 200 = 70$",2,"dz-hueco"],["70",6],["0,35",5,"dz-hueco"],["35 %",1],["35 %",7]],
               [["1 a 2",1],["45",1],["115",6],["$\\frac{45}{200} = 0,225$",5,"dz-hueco"],["22,5 %",5,"dz-hueco"],["57,5 %",7,"",[8]]],
               [["3 a 4",1],["$0,25 \\cdot 200 = 50$",3,"dz-hueco"],["165",6],["0,25",1],["25 %",5,"dz-hueco"],["82,5 %",7]],
               [["5 o más",1],["$200 - 165 = 35$",4,"dz-hueco"],["200",6],["$\\frac{35}{200} = 0,175$",5,"dz-hueco"],["17,5 %",5,"dz-hueco"],["100 %",7]]],
        total:[["Total",1],["200",1],"",["1",1],["100 %",1],""],
        fl:[[2,[0,4],[0,1]],[3,[2,3],[2,1]],[4,[4,1],[3,1]]],
        zz:[[6,[[0,1,"d"],[0,2,"i"],[1,1,"d"],[1,2,"i"],[2,1,"d"],[2,2,"i"],[3,1,"d"],[3,2,"i"]]],[7,[[0,4,"d"],[0,5,"i"],[1,4,"d"],[1,5,"i"],[2,4,"d"],[2,5,"i"],[3,4,"d"],[3,5,"i"]]]],
        pasos:["Primero escribo los datos en una tabla.",
               "$X$ = días a la semana que usa la bici. Son 200 personas.",
               "«Menos de 1» es el 35 % de 200: $0,35 \\cdot 200 = 70$",
               "«3 a 4» tiene $f_i = 0,25$: $0,25 \\cdot 200 = 50$",
               "«5 o más» es lo que falta: $70 + 45 + 50 = 165$ y $200 - 165 = 35$",
               "El resto de $f_i$ y %: cada $n_i$ entre 200.",
               "Zigzag de la $n_i$ a la $N_i$: 70, 115, 165, 200.",
               "Zigzag del % a la $F_i$: 35, 57,5, 82,5, 100.",
               "3 días o más es lo que queda después de «1 a 2»: $100 - 57,5 = 42,5$ %"]})],
      res:"El <b>42,5 %</b> usa la bici 3 días o más." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Contar los datos", cuerpo:[
      {p:"Contenedores de reciclaje en 20 calles del pueblo. Cuento cuántas veces sale cada valor."},
      {html:EST.tablaFrec({datos:cont.split(", ").map(Number), cols:["n"], nombre:"calles"})},
      {def:["<b>Frecuencia absoluta</b> $n_i$: cuántas veces sale el valor $x_i$. Todas juntas suman $N$, el número de datos."], etq:"Definición"}
    ]},
    { titulo:"Frecuencia relativa y porcentaje", cuerpo:[
      {p:"Las mismas 20 calles. La relativa dice qué parte del total es cada valor."},
      {html:EST.tablaFrec({valores:[0,1,2,3,4], ns:[2,5,8,3,2], cols:["n","f","%"], frac:true, nombre:"calles",
        fin:"Se lee así: el 40 % de las calles tiene 2 contenedores."})},
      {formula:"f_i = \\dfrac{n_i}{N} \\qquad \\% = f_i \\cdot 100"}
    ]},
    { titulo:"Frecuencias acumuladas", cuerpo:[
      {p:"¿Cuántas calles tienen 2 contenedores <b>o menos</b>? Voy sumando las $n_i$."},
      {html:EST.tablaFrec({valores:[0,1,2,3,4], ns:[2,5,8,3,2], cols:["n","N","f","%","F%"], nombre:"calles",
        fin:"Fila del 2: 15 calles, el 75 %, tienen 2 o menos. Las otras 5 tienen más de 2."})},
      {def:["<b>Absoluta acumulada</b> $N_i$: datos con valor menor o igual que $x_i$. <b>Relativa acumulada</b> $F_i = \\dfrac{N_i}{N}$; en %, voy sumando los %. Zigzag: de la $n_i$ saco la $N_i$ y del % saco la $F_i$."], etq:"Definición"},
      {aviso:["$N_i = 15$ en el 2 son las calles con 2 <b>o menos</b>, no las que tienen exactamente 2."], etq:"Error típico"}
    ]},
    { titulo:"Acumular con intervalos", cuerpo:[
      {p:"Kilómetros de carril bici en 100 ciudades europeas (ejemplo del manual del concurso). Los datos van en intervalos, de menos a más: se pueden acumular."},
      {html:EST.tablaFrec({valores:["$[0, 50)$","$[50, 100)$","$[100, +\\infty)$"], ns:[30,40,30], cols:["n","N","f","%","F%"], xi:"$I_i$ (km)", nombre:"ciudades",
        menos:["con menos de 50 km","con menos de 100 km","en total"],
        fin:"El 70 % de las ciudades tiene menos de 100 km de carril bici."})},
      {aviso:["Una variable <b>nominal</b> (tipo de residuo) no se acumula: «hasta papel» no significa nada."], etq:"Cuidado"}
    ]},
    { titulo:"Tablas con huecos: los %", cuerpo:[
      {p:"Hay $N = 60$ calles. Las flechas dicen de qué casillas sale cada hueco."},
      {html:EST.desliza({cab:["$x_i$","$n_i$","%"],
        filas:[["0","9","15 %"],["1",["$0,40 \\cdot 60 = 24$",1,"dz-hueco"],"40 %"],["2","21",["$\\frac{21}{60} = 0,35$ → 35 %",2,"dz-hueco"]],["3",["$60 - 54 = 6$",3,"dz-hueco"],["$100 - 90 = 10$ %",4,"dz-hueco"]]],
        total:["Total","60","100 %"],
        fl:[[1,[1,2],[1,1]],[2,[2,1],[2,2]],[3,[4,1],[3,1]],[4,[4,2],[3,2]]],
        pasos:["Faltan cuatro casillas.",
               "El 40 % de 60: $0,40 \\cdot 60 = 24$",
               "$\\frac{21}{60} = 0,35$ → 35 %",
               "Lo que falta para 60: $9 + 24 + 21 = 54$ y $60 - 54 = 6$",
               "Lo que falta para el 100 %: $15 + 40 + 35 = 90$ y $100 - 90 = 10$ %. Compruebo: $\\frac{6}{60} = 0,1$ ✓"]})}
    ]},
    { titulo:"Tablas con huecos: de $N_i$ a $n_i$", cuerpo:[
      {p:"Solo tengo la $N_i$. Cada $n_i$ es lo que sube la $N_i$ desde la fila de arriba."},
      {html:EST.desliza({cab:["$x_i$","$N_i$","$n_i$"],
        filas:[["1","4",["4",1,"dz-hueco"]],["2","11",["$11 - 4 = 7$",2,"dz-hueco"]],["3","19",["$19 - 11 = 8$",3,"dz-hueco"]],["4","25",["$25 - 19 = 6$",4,"dz-hueco"]]],
        zz:[[1,[[0,1,"d"],[0,2,"i"]]],[2,[[0,1,"d"],[1,1,"d"],[1,2,"i"]]],[3,[[1,1,"d"],[2,1,"d"],[2,2,"i"]]],[4,[[2,1,"d"],[3,1,"d"],[3,2,"i"]]]],
        pasos:["Faltan las $n_i$.",
               "La primera es igual: 4.",
               "De 4 a 11 sube 7: $n_i = 11 - 4 = 7$",
               "$19 - 11 = 8$",
               "$25 - 19 = 6$. Compruebo: $4 + 7 + 8 + 6 = 25$ ✓"]})}
    ]},
    { titulo:"Tablas con huecos: el total $N$", cuerpo:[
      {p:"No sé cuántos datos hay. Con una fila que tenga $n_i$ y $f_i$ lo saco: $f_i = \\dfrac{n_i}{N}$, así que $N = \\dfrac{n_i}{f_i}$."},
      {html:EST.desliza({cab:["$x_i$","$n_i$","$f_i$"],
        filas:[["1",["$0,25 \\cdot 40 = 10$",2,"dz-hueco"],"0,25"],["2",["12",0,"",[1]],["0,3",0,"",[1]]],["3",["$40 - 22 = 18$",3,"dz-hueco"],["$\\frac{18}{40} = 0,45$",4,"dz-hueco"]]],
        total:["Total",["$\\frac{12}{0,3} = 40$",1,"dz-hueco"],"1"],
        fl:[[2,[0,2],[0,1]],[3,[3,1],[2,1]],[4,[2,1],[2,2]]],
        pasos:["Faltan $N$, dos $n_i$ y una $f_i$.",
               "La fila del 2 tiene $n_i$ y $f_i$: $N = \\frac{12}{0,3} = 40$",
               "$n_i = f_i \\cdot N$: $0,25 \\cdot 40 = 10$",
               "Lo que falta para 40: $10 + 12 = 22$ y $40 - 22 = 18$",
               "$f_i = \\frac{18}{40} = 0,45$. Compruebo: $0,25 + 0,3 + 0,45 = 1$ ✓"]})}
    ]},
    { titulo:"Resumen", soloEstudio:true, cuerpo:[
      {resumen:[{lista:["$n_i$: cuántas veces sale. $f_i = \\dfrac{n_i}{N}$. % $= f_i \\cdot 100$.",
        "$N_i$: datos menores o iguales que $x_i$ (voy sumando). $F_i = \\dfrac{N_i}{N}$.",
        "Las $n_i$ suman $N$; las $f_i$, 1; los %, 100. La última $N_i$ es $N$ y la última $F_i$, 1.",
        "Solo se acumula si hay orden."]}]},
      {estudio:[
        {comp:{q:"Contenedores: 2, 3, 2, 1, 2, 3. ¿Cuál es la $n_i$ del 2?", sol:3, explic:"El 2 sale 3 veces.", pista:"Cuenta cuántas veces sale el 2."}},
        {comp:{q:"Un valor sale 6 veces de 24 datos. $f_i =$", sol:0.25, explic:"$f_i = \\dfrac{6}{24} = 0,25$", pista:"Divide $n_i$ entre $N$."}},
        {comp:{q:"Las $n_i$ son 3, 5 y 4 ($N = 12$). $F_i$ del segundo valor =", sol:0.6667, tol:0.005, explic:"$N_i = 8$ y $\\dfrac{8}{12} \\approx 0,67$", pista:"Suma hasta ese valor y divide entre $N$."}},
        {comp:{q:"$F_i = 0,35$. ¿Qué porcentaje de datos es menor o igual que ese valor?", sol:35, unidad:"%", explic:"$0,35 \\cdot 100 = 35$", pista:"Multiplica por 100."}}
      ]}
    ]}
  ]
});
})();
