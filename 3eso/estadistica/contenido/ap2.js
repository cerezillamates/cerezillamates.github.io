/* 3.º ESO · Estadística · Apartado 2: Tablas de frecuencias
   nᵢ, fᵢ, %, y las acumuladas: Nᵢ (absoluta acumulada), Fᵢ (relativa acumulada) y % acumulado. Contexto ODS 11.
   Rehecho el 1-dic-2026: explicación de las frecuencias acumuladas, una idea por pantalla. */
(function(){
const F = EST.F;
// tabla completa: o.acum → Nᵢ y Fᵢ; o.pacum → % acumulado; o.frac → fᵢ como fracción
function tf(xs, ns, o={}){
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
      enun:"Personas que viven en 20 viviendas de una calle: 4, 3, 2, 2, 3, 5, 3, 4, 1, 1, 2, 2, 1, 3, 2, 2, 3, 4, 5, 4. Haz la tabla con $n_i$, $N_i$, $f_i$, $F_i$ y %. ¿Cuántas viviendas tienen 3 personas o menos? ¿Qué porcentaje es?",
      pasos:["Cuento cada valor y voy sumando para la $N_i$.", tf([1,2,3,4,5],[3,6,5,4,2],{acum:true}),
             "3 personas o menos: la $N_i$ del 3 → 14 viviendas.", "La $F_i$ del 3 es 0,7 → 70 %."],
      res:"<b>14 viviendas</b>, el <b>70 %</b>, tienen 3 personas o menos." },
    { nivel:"Aplicación", min:5,
      enun:"Residuo que más tira cada una de 25 familias: orgánico 10, envases 7, papel 5 y vidrio 3. Haz la tabla con $n_i$, $f_i$ y %. ¿Tiene sentido la $N_i$?",
      pasos:[tf(["Orgánico","Envases","Papel","Vidrio"],[10,7,5,3],{frac:true}),
             "Es cualitativo <b>nominal</b>: no hay orden, así que «hasta papel» no significa nada. No se acumula."],
      res:"Orgánico 40 %, envases 28 %, papel 20 % y vidrio 12 %. Sin $N_i$." },
    { nivel:"Práctica", min:6,
      enun:"Valoración del transporte público por 40 vecinos: muy mala 4, mala 8, regular 14, buena 10 y muy buena 4. Haz la tabla con $N_i$ y $F_i$. ¿Qué porcentaje la valora «regular» o peor?",
      pasos:["Es <b>ordinal</b> (de peor a mejor): sí se acumula.", tf(["Muy mala","Mala","Regular","Buena","Muy buena"],[4,8,14,10,4],{acum:true}),
             "«Regular» o peor: la $F_i$ de «regular» es 0,65."],
      res:"El <b>65 %</b> la valora regular o peor." },
    { nivel:"Práctica", min:6,
      enun:"Días con mala calidad del aire en un mes en 50 ciudades. Completa: $x_i$: 0, 1, 2, 3, 4. $n_i$: 5, ?, ?, 10, ?. %: 10 %, ?, 30 %, 20 %, 10 %.",
      pasos:["El % que falta: $100 - 10 - 30 - 20 - 10 = 30\\,\\%$", "Cada $n_i$ es su % de 50: $x = 1$: $0,30 \\cdot 50 = 15$ · $x = 2$: $0,30 \\cdot 50 = 15$ · $x = 4$: $0,10 \\cdot 50 = 5$",
             "Compruebo: $5 + 15 + 15 + 10 + 5 = 50$ ✓"],
      res:"Faltan $n_i$ 15, 15 y 5, y el 30 %." },
    { nivel:"Problema", min:6,
      enun:"De una tabla de 40 calles solo queda la columna $F_i$ de las líneas de autobús que pasan: 1 línea: 0,15; 2: 0,40; 3: 0,75; 4: 0,90; 5: 1. Calcula las $n_i$.",
      pasos:["Paso a $N_i$ multiplicando por 40: $0,15 \\cdot 40 = 6$, 16, 30, 36 y 40.", "Cada $n_i$ es lo que sube la $N_i$: 6, $16 - 6 = 10$, $30 - 16 = 14$, $36 - 30 = 6$, $40 - 36 = 4$",
             tf([1,2,3,4,5],[6,10,14,6,4],{acum:true})],
      res:"Las $n_i$ son 6, 10, 14, 6 y 4." },
    { nivel:"Reto", min:5,
      enun:"En una tabla, un valor tiene $n_i = 9$ y $f_i = 0,15$. ¿Cuántos datos hay? Si los valores anteriores suman 21 datos, ¿cuánto vale su porcentaje acumulado?",
      pasos:["$f_i = \\dfrac{n_i}{N}$ → $N = \\dfrac{n_i}{f_i} = \\dfrac{9}{0,15} = 60$",
             "Su $N_i$: $21 + 9 = 30$. $F_i = \\dfrac{30}{60} = 0,5$ → 50 %"],
      res:"Hay <b>60</b> datos y su % acumulado es el <b>50 %</b>." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Frecuencia absoluta y relativa", cuerpo:[
      {p:"Contenedores de reciclaje en 20 calles. La tabla resume los 20 datos; los bocadillos explican cada columna y cada suma."},
      {html:EST.tablaNota(["$x_i$","$n_i$","$f_i$","%"],
        [[0,2,"$\\frac{2}{20} = 0,1$","10 %"],[1,5,"$\\frac{5}{20} = 0,25$","25 %"],[2,8,"$\\frac{8}{20} = 0,4$","40 %"],[3,3,"$\\frac{3}{20} = 0,15$","15 %"],[4,2,"$\\frac{2}{20} = 0,1$","10 %"]],
        ["Total","$N = 20$","1","100 %"],
        ["los valores, ordenados","<b>frecuencia absoluta</b>: cuántas veces sale","<b>frecuencia relativa</b>: $n_i$ entre $N$","$f_i$ por 100"],
        ["","$2 + 5 + 8 + 3 + 2 = 20$: todos los datos","las $f_i$ suman 1","los % suman 100"])},
      {formula:"f_i = \\dfrac{n_i}{N} \\qquad \\% = f_i \\cdot 100"}
    ]},
    { titulo:"Hacemos la tabla", cuerpo:[
      {ej:{enun:"Contenedores de reciclaje en 20 calles del pueblo: "+cont+".",
        pasos:["Escribo los valores ordenados y cuento cuántas veces sale cada uno. Tacho cada dato al contarlo.",
               tf([0,1,2,3,4],[2,5,8,3,2],{frac:true}), "Compruebo: $2 + 5 + 8 + 3 + 2 = 20$ ✓"],
        res:"El 40 % de las calles tiene 2 contenedores.", lineal:true}}
    ]},
    { titulo:"Frecuencias acumuladas", cuerpo:[
      {def:["<b>Frecuencia absoluta acumulada $N_i$</b>: cuántos datos hay con valor <b>menor o igual</b> que $x_i$. Se calcula sumando las $n_i$ hasta esa fila.",
            "<b>Frecuencia relativa acumulada $F_i$</b>: qué parte del total tiene valor menor o igual que $x_i$. Por 100, el <b>% acumulado</b>."], etq:"Definición"},
      {formula:"F_i = \\dfrac{N_i}{N}"},
      {p:"La última $N_i$ es $N$ y la última $F_i$ es 1. Solo se acumula si los valores tienen orden: números u ordinales."}
    ]},
    { titulo:"Frecuencias acumuladas: ejemplo", cuerpo:[
      {ej:{enun:"Contenedores en 20 calles: 0 (2 calles), 1 (5), 2 (8), 3 (3), 4 (2).",
        pasos:["$N_i$: voy sumando las $n_i$. $F_i$: cada $N_i$ entre 20.",
               EST.tablaNota(["$x_i$","$n_i$","$N_i$","$F_i$"],[[0,2,"2","$\\frac{2}{20} = 0,1$"],[1,5,"$2 + 5 = 7$","$\\frac{7}{20} = 0,35$"],[2,8,"$7 + 8 = 15$","$\\frac{15}{20} = 0,75$"],[3,3,"$15 + 3 = 18$","$\\frac{18}{20} = 0,9$"],[4,2,"$18 + 2 = 20$","$\\frac{20}{20} = 1$"]],null,
                 ["","","voy sumando las $n_i$: datos con valor ≤ $x_i$","$N_i$ entre $N$"],["","","la última es $N$","la última es 1"]),
               "Fila del 2: 15 calles, el 75 %, tienen 2 o menos. Las otras $20 - 15 = 5$ tienen más de 2."],
        res:"El 75 % de las calles tiene 2 contenedores o menos.", lineal:true}}
    ]},
    { titulo:"Con una variable cualitativa", cuerpo:[
      {cols:[
        [{def:["<b>Nominal</b> (tipo de residuo): $n_i$, $f_i$ y %. <b>No se acumula</b>: «hasta papel» no significa nada."], etq:"Sin orden"}],
        [{def:["<b>Ordinal</b> (calidad del aire: buena, regular, mala): <b>sí se acumula</b>: «regular o mejor»."], etq:"Con orden"}]
      ]},
      {html:tf(["Baja (menos de 50 km)","Media (de 50 a 100 km)","Alta (más de 100 km)"],[30,40,30],{acum:true})},
      {p:"Kilómetros de carril bici en 100 ciudades europeas (ejemplo del manual del concurso): el 70 % tiene una red baja o media."}
    ]},
    { titulo:"Tablas con huecos", cuerpo:[
      {def:[`<ol class="lista"><li>Si sé el % y $N$: $n_i$ = el % de $N$ (paso el % a decimal y multiplico).</li><li>Si sé las $N_i$: $n_i$ es lo que sube la $N_i$ respecto a la fila de arriba.</li><li>Si sé $n_i$ y $f_i$: $N = \\dfrac{n_i}{f_i}$.</li></ol>`], etq:"Método"},
      {cols:[
        [{ej:{enun:"Hay $N = 40$ calles y el 30 % tiene 1 contenedor. ¿Cuántas calles son?", pasos:["$0,30 \\cdot 40 = 12$"], res:"$n_i = 12$ calles.", lineal:true}}],
        [{ej:{enun:"Las $N_i$ de los contenedores son 3, 9, 16 y 20. ¿Cuáles son las $n_i$?", pasos:["Lo que sube cada $N_i$: 3, $9 - 3 = 6$, $16 - 9 = 7$, $20 - 16 = 4$"], res:"$n_i$: 3, 6, 7 y 4.", lineal:true}}]
      ]}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Olvidar un dato al contar</b>: tacha cada dato y comprueba que las $n_i$ suman $N$."], etq:"Error 1"},
      {aviso:["<b>Acumular un cualitativo nominal</b>: «hasta envases» no significa nada."], etq:"Error 2"},
      {aviso:["<b>Leer la $N_i$ como «exactamente»</b>: $N_i = 15$ en el 2 son las calles con 2 <b>o menos</b>, no las que tienen 2."], etq:"Error 3"}
    ]},
    { titulo:"Resumen", cuerpo:[
      {resumen:[{lista:["$n_i$: cuántas veces sale. $f_i = \\dfrac{n_i}{N}$. % $= f_i \\cdot 100$.",
        "$N_i$: datos menores o iguales que $x_i$ (voy sumando). $F_i = \\dfrac{N_i}{N}$.",
        "Las $n_i$ suman $N$; las $f_i$, 1; los %, 100. La última $N_i$ es $N$ y la última $F_i$, 1.",
        "Solo se acumula si hay orden."]}]},
      {estudio:[
        {comp:{q:"Contenedores: 2, 3, 2, 1, 2, 3. ¿Cuál es la $n_i$ del 2?", sol:3, explic:"El 2 sale 3 veces.", pista:"Cuenta cuántas veces sale el 2."}},
        {comp:{q:"Un valor sale 6 veces de 24 datos. $f_i =$", sol:0.25, explic:"$f_i = \\dfrac{6}{24} = 0,25$", pista:"Divide $n_i$ entre $N$."}},
        {comp:{q:"Las $n_i$ son 3, 5 y 4 ($N = 12$). $F_i$ del segundo valor =", sol:0.6667, tol:0.005, explic:"$N_i = 8$ y $\\dfrac{8}{12} \\approx 0,67$", pista:"Suma hasta ese valor y divide entre $N$."}},
        {comp:{q:"$F_i = 0,35$. ¿Qué porcentaje de datos es menor o igual que ese valor?", sol:35, unidad:"%", explic:"$0,35 \\cdot 100 = 35\\,\\%$", pista:"Multiplica por 100."}}
      ]}
    ]}
  ]
});
})();
