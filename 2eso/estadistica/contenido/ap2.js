/* 2.º ESO · Estadística · Apartado 2: Tablas de frecuencias
   nᵢ (absoluta), fᵢ = nᵢ/N (relativa), % = fᵢ · 100 y Nᵢ (acumulada, solo si los valores tienen orden).
   Ejemplos del manual de la Gymkana (ODS 11): transporte de 200 alumnos, parque a menos de 300 m, carril bici. */
(function(){
const F = EST.F;
function tf(xs, ns, o={}){
  if(o.acum) return EST.tablaAcum(xs, ns, {cols:o.cols||["n","N","f","%","F%"], xi:o.xi});
  const N = ns.reduce((a,b)=>a+b,0); let acc = 0;
  const cab = ["$x_i$","$n_i$"].concat(o.acum?["$N_i$"]:[], ["$f_i$"], o.acum?["$F_i$"]:[], ["%"]);
  const filas = xs.map((x,i)=>{ acc += ns[i]; const f = ns[i]/N;
    return [x, ns[i]].concat(o.acum?[acc]:[], [o.frac?`$\\frac{${ns[i]}}{${N}} = ${F(f,4)}$`:F(f,4)], o.acum?[F(acc/N,4)]:[], [F(f*100,2)+" %"]); });
  return EST.tabla(cab, filas, ["Total", N].concat(o.acum?[""]:[], ["1"], o.acum?[""]:[], ["100 %"]));
}

TEMA.registrar({
  num: 2,
  titulo: "Tablas de frecuencias",
  videos: [
    {t:"Tabla de frecuencias: ejercicios resueltos", url:"https://www.youtube.com/watch?v=iPEt789ewVM"}
  ],

  clase: [
    { nivel:"Aplicación", min:5,
      enun:"Medio de transporte de 25 alumnos de 2.º: andando 11, autobús 7, coche 5 y bici 2. Haz la tabla con $n_i$, $f_i$ y %.",
      pasos:["$N = 11 + 7 + 5 + 2 = 25$", tf(["Andando","Autobús","Coche","Bici"],[11,7,5,2],{frac:true})],
      res:"Andando 44 %, autobús 28 %, coche 20 % y bici 8 %." },
    { nivel:"Aplicación", min:6,
      enun:"Veces que 24 alumnos han ido al parque esta semana: 2, 3, 1, 0, 2, 2, 4, 1, 3, 2, 1, 2, 0, 3, 2, 1, 2, 5, 1, 2, 3, 2, 1, 0. Haz la tabla con $n_i$, $N_i$, $f_i$ y %.",
      pasos:["Los valores son números: se pueden ordenar y <b>sí</b> se acumula.", tf([0,1,2,3,4,5],[3,6,9,4,1,1],{acum:true, cols:["n","N","f","%"]})],
      res:"La última $N_i$ es 24 ✓. Lo más frecuente es ir 2 veces (37,5 %)." },
    { nivel:"Práctica", min:6,
      enun:"Opinión de 40 vecinos sobre la limpieza de las calles: mal 6, regular 14, bien 15 y muy bien 5. Haz la tabla con $N_i$. ¿Cuántos vecinos opinan «regular» o peor? ¿Qué porcentaje es?",
      pasos:["Es cualitativa <b>ordinal</b> (de peor a mejor): sí se acumula.",
             tf(["Mal","Regular","Bien","Muy bien"],[6,14,15,5],{acum:true}),
             "«Regular» o peor: miro la fila de «regular»: $N_i = 20$ vecinos y $F_i$ = 50 %."],
      res:"<b>20 vecinos</b> opinan «regular» o peor: el <b>50 %</b>." },
    { nivel:"Práctica", min:6,
      enun:"Contenedores llenos que encuentra el camión de la basura en 16 calles: 1, 0, 2, 1, 3, 1, 0, 2, 1, 1, 2, 0, 1, 2, 4, 1. Haz la tabla con $n_i$, $f_i$ y %. ¿Qué % de calles tiene más de 1 contenedor lleno?",
      pasos:["Cuento: el 0 sale 3 veces, el 1 sale 7, el 2 sale 4, el 3 sale 1 y el 4 sale 1. Suman 16 ✓",
             EST.tabla(["$x_i$","$n_i$","$f_i$","%"],[[0,3,"$\\frac{3}{16} = 0,1875$","18,75 %"],[1,7,"$\\frac{7}{16} = 0,4375$","43,75 %"],[2,4,"$\\frac{4}{16} = 0,25$","25 %"],[3,1,"$\\frac{1}{16} = 0,0625$","6,25 %"],[4,1,"$\\frac{1}{16} = 0,0625$","6,25 %"]],["Total",16,"1","100 %"]),
             "Más de 1: el 2, el 3 y el 4: $25 + 6,25 + 6,25 = 37,5\\,\\%$"],
      res:"El <b>37,5 %</b> de las calles tiene más de 1 contenedor lleno." },
    { nivel:"Práctica", min:5,
      enun:"Completa la tabla. Hay $N = 50$ datos. $x_i$: 0, 1, 2, 3. $n_i$: 5, ?, ?, 10. %: 10 %, 30 %, ?, 20 %.",
      pasos:["El % que falta: $100 - 10 - 30 - 20 = 40\\,\\%$",
             "$n_i$ del 1: el 30 % de 50 $= 0,30 \\cdot 50 = 15$",
             "$n_i$ del 2: el 40 % de 50 $= 0,40 \\cdot 50 = 20$",
             "Compruebo: $5 + 15 + 20 + 10 = 50$ ✓"],
      res:"Faltan $n_i = 15$, $n_i = 20$ y el 40 %." },
    { nivel:"Problema", min:5,
      enun:"En 2.º A vienen en bici 8 de 25 alumnos. En 2.º B, 9 de 30. Pablo dice que en 2.º B vienen más en bici. ¿Tiene razón?",
      pasos:["Con números absolutos, sí: 9 es más que 8.",
             "Pero las clases son distintas: comparo con la frecuencia relativa.",
             "2.º A: $\\dfrac{8}{25} = 0,32$ → 32 %. 2.º B: $\\dfrac{9}{30} = 0,30$ → 30 %"],
      res:"En proporción vienen más en bici en <b>2.º A</b> (32 % frente a 30 %). Para comparar grupos distintos se usan los %." },
    { nivel:"Reto", min:5,
      enun:"Una semana se recogen 60 kg de basura en el instituto: 24 kg orgánico, 12 kg papel, 9 kg envases, 6 kg vidrio y el resto, otros. Haz la tabla con los %. ¿Qué parte se podría reciclar o hacer compost?",
      pasos:["Otros: $60 - 24 - 12 - 9 - 6 = 9$ kg",
             tf(["Orgánico","Papel","Envases","Vidrio","Otros"],[24,12,9,6,9]),
             "Se recicla o se hace compost todo menos «otros»: $100 - 15 = 85\\,\\%$"],
      res:"Orgánico 40 %, papel 20 %, envases 15 %, vidrio 10 % y otros 15 %. El <b>85 %</b> se podría aprovechar." },
    { nivel:"Problema", min:8,
      enun:"Encuesta a 80 vecinos sobre el ruido de su calle: poco, normal, mucho o muchísimo. «Poco» es el 15 %; «normal» lo dicen 28 vecinos; «mucho» tiene $f_i = 0,3$ y el resto dice «muchísimo». Haz la tabla con $n_i$, $f_i$, % y $N_i$. ¿Cuántos vecinos notan un ruido normal o menos?",
      pasos:["Poco: el 15 % de 80 $= 0,15 \\cdot 80 = 12$ vecinos",
             "Mucho: $0,3 \\cdot 80 = 24$ vecinos. Muchísimo: $80 - 12 - 28 - 24 = 16$",
             tf(["Poco","Normal","Mucho","Muchísimo"],[12,28,24,16],{acum:true, xi:"Ruido", cols:["n","N","f","%"]}),
             "Tiene orden: se acumula. «Normal o menos»: la $N_i$ de «normal», 40."],
      res:"<b>40 vecinos</b>, la mitad, notan un ruido normal o menos." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Contar los datos", cuerpo:[
      {p:"Árboles en 20 calles del pueblo. Cuento cuántas veces sale cada valor."},
      {html:EST.tablaFrec({datos:[1,2,0,2,1,3,2,1,0,2,4,1,2,3,1,0,2,1,3,2], cols:["n"], nombre:"calles"})},
      {def:["<b>Frecuencia absoluta</b> $n_i$: cuántas veces sale el valor $x_i$. Todas juntas suman $N$, el número de datos."], etq:"Definición"}
    ]},
    { titulo:"Frecuencia relativa y porcentaje", cuerpo:[
      {p:"Con las mismas 20 calles. La relativa dice qué parte del total es cada valor."},
      {html:EST.tablaFrec({valores:[0,1,2,3,4], ns:[3,6,7,3,1], cols:["n","f","%"], frac:true, nombre:"calles",
        fin:"Se lee así: el 35 % de las calles tiene 2 árboles."})},
      {formula:"f_i = \\dfrac{n_i}{N} \\qquad \\% = f_i \\cdot 100"}
    ]},
    { titulo:"¿Para qué sirve la relativa?", cuerpo:[
      {p:"Usan el parque 12 de los 40 vecinos de la calle Sol y 15 de los 60 de la calle Luna. ¿Dónde se usa más?"},
      {html:EST.desliza({cab:["Calle","Lo usan","Vecinos","$f_i$","%"],
        filas:[["Sol","12","40",["$\\frac{12}{40} = 0,3$",2],["30 %",3,"dz-c"]],["Luna","15","60",["$\\frac{15}{60} = 0,25$",2],["25 %",3]]],
        pasos:["En la calle Luna lo usan más vecinos: 15 frente a 12. Pero la calle Luna tiene más vecinos.",
               "No comparo 12 con 15: cada calle tiene un total distinto.",
               "Divido entre el total de cada calle.",
               "En proporción se usa más en la calle <b>Sol</b>: el 30 % frente al 25 %."]})},
      {aviso:["Grupos de distinto tamaño se comparan con la $f_i$ o el %, nunca con la $n_i$."], etq:"Cuidado"}
    ]},
    { titulo:"Frecuencias acumuladas", cuerpo:[
      {p:"¿Cuántas calles tienen 2 árboles <b>o menos</b>? Para eso se acumula: voy sumando."},
      {html:EST.tablaFrec({valores:[0,1,2,3,4], ns:[3,6,7,3,1], cols:["n","N","f","%","F%"], nombre:"calles",
        fin:"Fila del 2: 16 calles, el 80 %, tienen 2 árboles o menos. Las otras 4 tienen más."})},
      {def:["<b>Frecuencia absoluta acumulada</b> $N_i$: datos con valor menor o igual que $x_i$. <b>Relativa acumulada</b> $F_i$: la parte de los datos con valor menor o igual que $x_i$; en %, voy sumando los %. Zigzag: de la $n_i$ saco la $N_i$ y del % saco la $F_i$."], etq:"Definición"}
    ]},
    { titulo:"Acumular con palabras", cuerpo:[
      {p:"Opinión de 20 vecinos sobre el parque. Las palabras tienen orden, de peor a mejor: se puede acumular."},
      {html:EST.tablaFrec({valores:["Mal","Regular","Bien","Muy bien"], ns:[2,6,8,4], cols:["n","N","f","%","F%"], xi:"Opinión", nombre:"vecinos",
        fin:"El 40 % opina «regular» o peor."})},
      {aviso:["Con el transporte no se acumula: «hasta autobús» no significa nada."], etq:"Cuidado"}
    ]},
    { titulo:"Tablas con huecos: los %", cuerpo:[
      {p:"Hay $N = 40$ datos. Las flechas dicen qué cuenta hago para rellenar cada hueco."},
      {html:EST.desliza({cab:["$x_i$","$n_i$","%"],
        filas:[["0","8","20 %"],["1",["$0,35 \\cdot 40 = 14$",1,"dz-hueco"],"35 %"],["2","12",["$\\frac{12}{40} = 0,3$ → 30 %",2,"dz-hueco"]],["3",["$40 - 34 = 6$",3,"dz-hueco"],["$100 - 85 = 15$ %",4,"dz-hueco"]]],
        total:["Total","40","100 %"],
        fl:[[1,[1,2],[1,1]],[2,[2,1],[2,2]],[3,[4,1],[3,1]],[4,[4,2],[3,2]]],
        pasos:["Faltan cuatro casillas.",
               "El 35 % de 40: $0,35 \\cdot 40 = 14$",
               "$\\frac{12}{40} = 0,3$ → 30 %",
               "Lo que falta para llegar a 40: $8 + 14 + 12 = 34$ y $40 - 34 = 6$",
               "Lo que falta para el 100 %: $20 + 35 + 30 = 85$ y $100 - 85 = 15$ %. Compruebo: $\\frac{6}{40} = 0,15$ ✓"]})}
    ]},
    { titulo:"Tablas con huecos: de $N_i$ a $n_i$", cuerpo:[
      {p:"Solo tengo la $N_i$. Cada $n_i$ es lo que sube la $N_i$ desde la fila de arriba."},
      {html:EST.desliza({cab:["$x_i$","$N_i$","$n_i$"],
        filas:[["0","3",["3",1,"dz-hueco"]],["1","9",["$9 - 3 = 6$",2,"dz-hueco"]],["2","16",["$16 - 9 = 7$",3,"dz-hueco"]],["3","20",["$20 - 16 = 4$",4,"dz-hueco"]]],
        zz:[[1,[[0,1,"d"],[0,2,"i"]]],[2,[[0,1,"d"],[1,1,"d"],[1,2,"i"]]],[3,[[1,1,"d"],[2,1,"d"],[2,2,"i"]]],[4,[[2,1,"d"],[3,1,"d"],[3,2,"i"]]]],
        pasos:["Faltan las $n_i$.",
               "La primera es igual: 3.",
               "De 3 a 9 sube 6: $n_i = 9 - 3 = 6$",
               "$16 - 9 = 7$",
               "$20 - 16 = 4$. Compruebo: $3 + 6 + 7 + 4 = 20$ ✓"]})}
    ]},
    { titulo:"Resumen", soloEstudio:true, cuerpo:[
      {resumen:[{lista:["$n_i$: cuántas veces sale. $f_i = \\dfrac{n_i}{N}$. % $= f_i \\cdot 100$.",
        "$N_i$: voy sumando las $n_i$. $F_i = \\dfrac{N_i}{N}$. Solo si hay orden.",
        "Las $n_i$ suman $N$, las $f_i$ suman 1 y los % suman 100."]}]},
      {estudio:[
        {comp:{q:"Datos: 2, 3, 2, 1, 2, 3. ¿Cuál es la $n_i$ del 2?", sol:3, explic:"El 2 sale 3 veces.", pista:"Cuenta cuántas veces sale el 2."}},
        {comp:{q:"Un valor sale 5 veces de 20 datos. $f_i =$", sol:0.25, explic:"$f_i = \\dfrac{5}{20} = 0,25$", pista:"Divide $n_i$ entre $N$."}},
        {comp:{q:"$f_i = 0,4$. ¿Qué porcentaje es?", sol:40, unidad:"%", explic:"$0,4 \\cdot 100 = 40\\,\\%$", pista:"Multiplica por 100."}},
        {comp:{q:"Las $n_i$ son 4, 6 y 5. ¿Cuánto vale la $N_i$ del tercer valor?", sol:15, explic:"$4 + 6 + 5 = 15$", pista:"Suma las $n_i$ hasta ese valor."}}
      ]}
    ]}
  ]

});
})();
