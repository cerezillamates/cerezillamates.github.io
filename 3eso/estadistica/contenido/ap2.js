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
      enun:"Calidad del aire en 30 días: buena 12, moderada 9, regular 5, mala 3 y muy mala 1. Haz la tabla con $f_i$, %, $N_i$ y $F_i$. ¿Qué % de días fue moderada o mejor? ¿Y regular o peor?",
      pasos:[EST.tabla(["Calidad","$n_i$","$f_i$","%","$N_i$","$F_i$"],[["Buena",12,"0,4","40 %",12,"0,4"],["Moderada",9,"0,3","30 %",21,"0,7"],["Regular",5,"0,1667","16,67 %",26,"0,8667"],["Mala",3,"0,1","10 %",29,"0,9667"],["Muy mala",1,"0,0333","3,33 %",30,"1"]],["Total",30,"1","100 %","",""]),
             "Va de mejor a peor. «Moderada o mejor»: la $F_i$ de moderada, 0,7 → 70 %",
             "«Regular o peor» es el resto: $100 - 70 = 30\\,\\%$"],
      res:"Moderada o mejor, el <b>70 %</b>; regular o peor, el <b>30 %</b>." },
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
      res:"Hay <b>60</b> datos y su % acumulado es el <b>50 %</b>." },
    { nivel:"Problema", min:8,
      enun:"Días a la semana que usan la bici 200 personas. Menos de 1 día: el 35 %. De 1 a 2 días: 45 personas. De 3 a 4 días: $f_i = 0,25$. El resto, 5 o más. Completa la tabla con $n_i$, $f_i$, $N_i$ y $F_i$. ¿Qué % usa la bici 3 días o más?",
      pasos:["Menos de 1: $0,35 \\cdot 200 = 70$. De 3 a 4: $0,25 \\cdot 200 = 50$. 5 o más: $200 - 70 - 45 - 50 = 35$",
             EST.tabla(["Días","$n_i$","$f_i$","$N_i$","$F_i$"],[["Menos de 1",70,"0,35",70,"0,35"],["1 a 2",45,"0,225",115,"0,575"],["3 a 4",50,"0,25",165,"0,825"],["5 o más",35,"0,175",200,"1"]],["Total",200,"1","",""]),
             "3 o más es lo que no llega a 2: $1 - 0,575 = 0,425$"],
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
      {html:EST.tablaFrec({valores:[0,1,2,3,4], ns:[2,5,8,3,2], cols:["n","N","F","%a"], frac:true, nombre:"calles",
        fin:"Fila del 2: 15 calles, el 75 %, tienen 2 o menos. Las otras 5 tienen más de 2."})},
      {def:["<b>Absoluta acumulada</b> $N_i$: datos con valor menor o igual que $x_i$. <b>Relativa acumulada</b>: $F_i = \\dfrac{N_i}{N}$; por 100, el % acumulado."], etq:"Definición"}
    ]},
    { titulo:"Con una variable cualitativa", cuerpo:[
      {p:"Red de carril bici en 100 ciudades europeas (ejemplo del manual del concurso). Va de menos a más: se puede acumular."},
      {html:EST.tablaFrec({valores:["Baja (&lt; 50 km)","Media (50 a 100 km)","Alta (&gt; 100 km)"], ns:[30,40,30], cols:["n","N","F"], xi:"Red", nombre:"ciudades",
        fin:"El 70 % de las ciudades tiene una red baja o media."})},
      {aviso:["Una variable <b>nominal</b> (tipo de residuo) no se acumula: «hasta papel» no significa nada."], etq:"Cuidado"}
    ]},
    { titulo:"Tablas con huecos", cuerpo:[
      {cols:[
        [{ej:{etq:"Sé el % y $N$", enun:"$N = 40$ calles; el 30 % tiene 1 contenedor.", pasos:["$0,30 \\cdot 40 = 12$"], res:"$n_i = 12$", lineal:true}}],
        [{ej:{etq:"Sé las $N_i$", enun:"$N_i$: 3, 9, 16 y 20.", pasos:["Lo que sube cada $N_i$: 3, $9 - 3 = 6$, $16 - 9 = 7$, $20 - 16 = 4$"], res:"$n_i$: 3, 6, 7 y 4", lineal:true}}],
        [{ej:{etq:"Sé $n_i$ y $f_i$", enun:"$n_i = 12$ y $f_i = 0,3$.", pasos:["$f_i = \\dfrac{n_i}{N}$, así que $N = \\dfrac{12}{0,3} = 40$"], res:"$N = 40$", lineal:true}}]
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
