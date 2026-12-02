/* 2.º ESO · Estadística · Apartado 2: Tablas de frecuencias
   nᵢ (absoluta), fᵢ = nᵢ/N (relativa), % = fᵢ · 100 y Nᵢ (acumulada, solo si los valores tienen orden).
   Ejemplos del manual de la Gymkana (ODS 11): transporte de 200 alumnos, parque a menos de 300 m, carril bici. */
(function(){
const F = EST.F;
function tf(xs, ns, o={}){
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
      pasos:["Los valores son números: se pueden ordenar y <b>sí</b> se acumula.", tf([0,1,2,3,4,5],[3,6,9,4,1,1],{acum:true})],
      res:"La última $N_i$ es 24 ✓. Lo más frecuente es ir 2 veces (37,5 %)." },
    { nivel:"Práctica", min:6,
      enun:"Opinión de 40 vecinos sobre la limpieza de las calles: mal 6, regular 14, bien 15 y muy bien 5. Haz la tabla con $N_i$. ¿Cuántos vecinos opinan «regular» o peor? ¿Qué porcentaje es?",
      pasos:["Es cualitativa <b>ordinal</b> (de peor a mejor): sí se acumula.",
             tf(["Mal","Regular","Bien","Muy bien"],[6,14,15,5],{acum:true}),
             "«Regular» o peor: miro la fila de «regular»: $N_i = 20$ vecinos y $F_i = 0,5$ → 50 %."],
      res:"<b>20 vecinos</b> opinan «regular» o peor: el <b>50 %</b>." },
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
      res:"Orgánico 40 %, papel 20 %, envases 15 %, vidrio 10 % y otros 15 %. El <b>85 %</b> se podría aprovechar." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Frecuencia absoluta y relativa", cuerpo:[
      {p:"Árboles en 20 calles del pueblo. La tabla resume los 20 datos; los bocadillos explican cada columna y cada suma."},
      {html:EST.tablaNota(["$x_i$","$n_i$","$f_i$","%"],
        [[0,3,"$\\frac{3}{20} = 0,15$","15 %"],[1,6,"$\\frac{6}{20} = 0,3$","30 %"],[2,7,"$\\frac{7}{20} = 0,35$","35 %"],[3,3,"$\\frac{3}{20} = 0,15$","15 %"],[4,1,"$\\frac{1}{20} = 0,05$","5 %"]],
        ["Total","$N = 20$","1","100 %"],
        ["los valores, ordenados","<b>frecuencia absoluta</b>: cuántas veces sale","<b>frecuencia relativa</b>: $n_i$ entre $N$","$f_i$ por 100"],
        ["","$3 + 6 + 7 + 3 + 1 = 20$: todos los datos","las $f_i$ suman 1","los % suman 100"])},
      {formula:"f_i = \\dfrac{n_i}{N} \\qquad \\% = f_i \\cdot 100"}
    ]},
    { titulo:"Hacemos la tabla", cuerpo:[
      {ej:{enun:"Árboles en 20 calles del pueblo: 1, 2, 0, 2, 1, 3, 2, 1, 0, 2, 4, 1, 2, 3, 1, 0, 2, 1, 3, 2.",
        pasos:["Escribo los valores ordenados y cuento cuántas veces sale cada uno.", tf([0,1,2,3,4],[3,6,7,3,1],{frac:true}), "Compruebo: las $n_i$ suman 20 y los % suman 100."],
        res:"El 35 % de las calles tiene 2 árboles."}}
    ]},
    { titulo:"Una variable cualitativa", cuerpo:[
      {p:"Con palabras se hace igual. Medio de transporte de 200 alumnos para ir al instituto:"},
      {html:tf(["A pie","Autobús","Metro","Coche","Bici o patinete"],[78,52,34,26,10])},
      {p:"Solo el 5 % va en bici o patinete. Con un carril bici seguro podrían ser más: es lo que busca el ODS 11."}
    ]},
    { titulo:"Frecuencias acumuladas", cuerpo:[
      {def:["<b>Frecuencia absoluta acumulada $N_i$</b>: cuántos datos hay con valor <b>menor o igual</b> que $x_i$. Se calcula sumando las $n_i$ hasta esa fila.",
            "<b>Frecuencia relativa acumulada $F_i$</b>: qué parte del total tiene valor menor o igual que $x_i$. Por 100, el <b>% acumulado</b>."], etq:"Definición"},
      {formula:"F_i = \\dfrac{N_i}{N}"},
      {p:"La última $N_i$ es $N$ y la última $F_i$ es 1. Solo se acumula si los valores tienen orden (números u ordinales)."}
    ]},
    { titulo:"Frecuencias acumuladas: ejemplo", cuerpo:[
      {ej:{enun:"Árboles en 20 calles: 0 (3 calles), 1 (6), 2 (7), 3 (3), 4 (1).",
        pasos:["$N_i$: voy sumando las $n_i$. $F_i$: cada $N_i$ entre 20.",
               EST.tablaNota(["$x_i$","$n_i$","$N_i$","$F_i$"],[[0,3,"3","$\\frac{3}{20} = 0,15$"],[1,6,"$3 + 6 = 9$","$\\frac{9}{20} = 0,45$"],[2,7,"$9 + 7 = 16$","$\\frac{16}{20} = 0,8$"],[3,3,"$16 + 3 = 19$","$\\frac{19}{20} = 0,95$"],[4,1,"$19 + 1 = 20$","$\\frac{20}{20} = 1$"]],null,
                 ["","","voy sumando las $n_i$: datos con valor ≤ $x_i$","$N_i$ entre $N$"],["","","la última es $N$","la última es 1"]),
               "Fila del 2: 16 calles, el 80 %, tienen 2 árboles o menos. Las otras $20 - 16 = 4$ tienen más de 2."],
        res:"El 80 % de las calles tiene 2 árboles o menos.", lineal:true}}
    ]},
    { titulo:"Frecuencias acumuladas: otro ejemplo", cuerpo:[
      {cols:[
        [{ej:{enun:"Kilómetros de carril bici construidos cada año: 2023: 12, 2024: 18, 2025: 9.",
          pasos:[EST.tabla(["Año","km nuevos","km acumulados"],[["2023","12","12"],["2024","18","$12 + 18 = 30$"],["2025","9","$30 + 9 = 39$"]])],
          res:"Al final de 2025 hay 39 km.", lineal:true}}],
        [{ej:{enun:"Opinión de 20 vecinos sobre el parque: mal 2, regular 6, bien 8, muy bien 4.",
          pasos:["Tiene orden: sí se acumula.", EST.tabla(["","$n_i$","$N_i$","$F_i$"],[["Mal",2,2,"0,1"],["Regular",6,8,"0,4"],["Bien",8,16,"0,8"],["Muy bien",4,20,"1"]])],
          res:"El 40 % opina «regular» o peor.", lineal:true}}]
      ]}
    ]},
    { titulo:"Tablas con huecos", cuerpo:[
      {ej:{enun:"Hay $N = 50$ datos y el valor 1 tiene el 30 %. ¿Cuál es su $n_i$?",
        pasos:["$n_i$ es el 30 % de 50: paso el % a decimal y multiplico.", "$0,30 \\cdot 50 = 15$"], res:"$n_i = 15$."}},
      {ej:{enun:"Las $N_i$ de los árboles por calle son 3, 9, 16, 20. ¿Cuáles son las $n_i$?",
        pasos:["Cada $n_i$ es lo que sube la $N_i$:", "3, $9 - 3 = 6$, $16 - 9 = 7$, $20 - 16 = 4$"], res:"$n_i$: 3, 6, 7 y 4."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Olvidar un dato al contar</b>: tacha cada dato y comprueba que las $n_i$ suman $N$."], etq:"Error 1"},
      {aviso:["<b>Acumular una variable sin orden</b>: «hasta autobús» no significa nada."], etq:"Error 2"},
      {aviso:["<b>Comparar grupos distintos con $n_i$</b>: 9 de 30 es menos que 8 de 25. Se comparan los %."], etq:"Error 3"}
    ]},
    { titulo:"Resumen", cuerpo:[
      {resumen:[{lista:["$n_i$: cuántas veces sale. $f_i = \\dfrac{n_i}{N}$. % $= f_i \\cdot 100$.",
        "$N_i$: datos menores o iguales que $x_i$ (voy sumando). $F_i = \\dfrac{N_i}{N}$. Solo si hay orden.",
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
