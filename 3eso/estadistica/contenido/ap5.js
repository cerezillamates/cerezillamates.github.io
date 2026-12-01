/* 3.º ESO · Estadística · Apartado 5: Datos agrupados en intervalos
   Intervalos [a, b), marca de clase, tabla con Nᵢ, media con las marcas, intervalo modal y mediano, hacer los intervalos.
   Contexto ODS 11. Rehecho el 1-dic-2026. */
(function(){
const F = EST.F;
// tabla agrupada: e = extremos, ns = frecuencias
function tg(e, ns, o={}){ let acc = 0, S = 0; const N = ns.reduce((a,b)=>a+b,0);
  return EST.tabla(["Intervalo","$x_i$","$n_i$","$N_i$"].concat(o.media===false?[]:["$x_i \\cdot n_i$"]), ns.map((n,i)=>{ const m = (e[i]+e[i+1])/2; acc += n; S += m*n;
    return [`[${F(e[i])}, ${F(e[i+1])})`, F(m), n, acc].concat(o.media===false?[]:[F(m*n)]); }), ["Total","",N,""].concat(o.media===false?[]:[F(S)])); }

TEMA.registrar({
  num: 5,
  titulo: "Datos agrupados en intervalos",
  videos: [
    {t:"Tabla de frecuencias con datos agrupados", url:"https://www.youtube.com/watch?v=Xf79KM86qoQ"}
  ],

  clase: [
    { nivel:"Aplicación", min:6,
      enun:"Minutos de espera en la parada de 25 personas: [0, 5) 6, [5, 10) 10, [10, 15) 5, [15, 20) 3 y [20, 25) 1. Calcula la media, el intervalo modal y el intervalo mediano.",
      pasos:[tg([0,5,10,15,20,25],[6,10,5,3,1]), "$\\bar{x} = \\dfrac{227,5}{25} = 9,1$ min",
             "Modal: la $n_i$ más grande (10) → [5, 10)", "Mediano: $\\dfrac{N}{2} = 12,5$. La $N_i$ va 6, 16…: el 16 es el primero que pasa de 12,5 → [5, 10)"],
      res:"Media 9,1 min; intervalo modal y mediano [5, 10)." },
    { nivel:"Aplicación", min:6,
      enun:"Kilos de basura que tiran 30 familias a la semana:"+EST.histo(["0","4","8","12","16"],[3,9,12,6],{titulo:"kg a la semana"})+"Haz la tabla y calcula la media, el intervalo modal y el mediano.",
      pasos:["Leo cada barra: [0, 4) 3, [4, 8) 9, [8, 12) 12, [12, 16) 6.", tg([0,4,8,12,16],[3,9,12,6]), "$\\bar{x} = \\dfrac{264}{30} = 8,8$ kg",
             "Modal: [8, 12). Mediano: $\\dfrac{30}{2} = 15$; la $N_i$ va 3, 12, 24… → [8, 12)"],
      res:"Media 8,8 kg; modal y mediano [8, 12)." },
    { nivel:"Práctica", min:8,
      enun:"Decibelios medidos en 24 calles: 52, 55, 57, 58, 60, 61, 61, 63, 64, 65, 65, 66, 67, 68, 68, 69, 70, 71, 72, 73, 75, 76, 78, 82. Agrúpalos de 5 en 5 desde 50 y haz la tabla. ¿Qué porcentaje de calles tiene 70 dB o más?",
      pasos:["[50, 55) 1 · [55, 60) 3 · [60, 65) 5 · [65, 70) 7 · [70, 75) 4 · [75, 80) 3 · [80, 85) 1. El 55 va en [55, 60); el 70, en [70, 75).",
             tg([50,55,60,65,70,75,80,85],[1,3,5,7,4,3,1],{media:false}),
             "70 dB o más: $24 - 16 = 8$ calles → $\\dfrac{8}{24} \\cdot 100 \\approx 33,33\\,\\%$"],
      res:"Una de cada tres calles (33,33 %) tiene 70 dB o más." },
    { nivel:"Práctica", min:4,
      enun:"De una tabla de los minutos de viaje en metro solo sabemos que las marcas de clase son 15, 25, 35 y 45, y que todos los intervalos tienen la misma amplitud. ¿Cuáles son los intervalos?",
      pasos:["Entre dos marcas hay 10: la amplitud es 10.", "Cada intervalo va 5 a cada lado de su marca: 15 → [10, 20)."],
      res:"[10, 20), [20, 30), [30, 40) y [40, 50)." },
    { nivel:"Problema", min:7,
      enun:"m² de zona verde por habitante en 16 barrios: 2, 3, 5, 6, 8, 9, 9, 11, 12, 14, 15, 17, 18, 21, 23, 24. Agrupa de 5 en 5 desde 0 y calcula la media. Compárala con la media de los datos sueltos. ¿Por qué no coinciden?",
      pasos:[tg([0,5,10,15,20,25],[2,5,3,3,3]), "Media agrupada: $\\dfrac{200}{16} = 12,5$ m²",
             "Media de los datos sueltos: $\\dfrac{197}{16} \\approx 12,31$ m²",
             "Al agrupar hacemos como si todos los datos de un intervalo valieran su marca de clase: es una aproximación."],
      res:"12,5 m² con intervalos y 12,31 m² con los datos: casi iguales, pero no exactas." },
    { nivel:"Reto", min:4,
      enun:"Pablo agrupa los kilos de basura en los intervalos [0, 10], [10, 20], [20, 30]. ¿Qué problema tiene? ¿Cómo se arregla?",
      pasos:["Con corchetes cerrados en los dos lados, un dato de 10 kg entra en [0, 10] y en [10, 20]: se contaría dos veces.", "Se arregla con intervalos cerrados por la izquierda y abiertos por la derecha: [0, 10), [10, 20), [20, 30)."],
      res:"Cada dato tiene que ir en un solo intervalo: [0, 10), [10, 20), [20, 30)." }
  ],

  laminas: [
    { portada:true, cuerpo:[] },
    { titulo:"Agrupar en intervalos", cuerpo:[
      {p:"Si hay muchos valores distintos (minutos, metros, kilos), una tabla con un valor por fila sería enorme. Los agrupamos en intervalos de la misma amplitud."},
      {def:["El intervalo $[a, b)$ tiene los datos desde $a$ hasta $b$, sin llegar a $b$: <b>$a$ entra y $b$ no</b>.", "La <b>marca de clase</b> $x_i$ es el centro del intervalo: representa a todos sus datos."], etq:"Definición"},
      {formula:"x_i = \\dfrac{a + b}{2}"},
      {p:"Ejemplo: en [10, 15) entran el 10 y el 14,9, pero no el 15. Su marca de clase es $\\dfrac{10 + 15}{2} = 12,5$."}
    ]},
    { titulo:"La tabla y la media", cuerpo:[
      {p:"La media se calcula como con una tabla, pero cada intervalo cuenta como su marca de clase:"},
      {formula:"\\bar{x} = \\dfrac{\\sum x_i \\cdot n_i}{N}"},
      {ej:{enun:"m² de zona verde por habitante en 30 barrios: [0, 5) 3, [5, 10) 8, [10, 15) 11, [15, 20) 6, [20, 25) 2.",
        pasos:[tg([0,5,10,15,20,25],[3,8,11,6,2]), "$\\bar{x} = \\dfrac{355}{30} \\approx 11,83$ m²"],
        res:"De media, 11,83 m² de zona verde por habitante."}}
    ]},
    { titulo:"Intervalo modal e intervalo mediano", cuerpo:[
      {def:["<b>Intervalo modal</b>: el de la $n_i$ más grande (la barra más alta).", "<b>Intervalo mediano</b>: el que tiene el dato del centro. Calculo $\\dfrac{N}{2}$ y busco la primera $N_i$ que llega a ese número."], etq:"Definición"},
      {cols:[
        [{ej:{enun:"Zona verde de 30 barrios (la tabla anterior).", pasos:["Modal: la $n_i$ más grande es 11 → [10, 15).", "Mediano: $\\dfrac{30}{2} = 15$. La $N_i$ va 3, 11, 22…: 11 no llega a 15 y 22 sí → [10, 15)."], res:"Modal y mediano: [10, 15).", lineal:true}}],
        [{html:EST.histo(["0","5","10","15","20","25"],[3,8,11,6,2],{titulo:"m² de zona verde por habitante"})}]
      ]}
    ]},
    { titulo:"Hacer los intervalos", cuerpo:[
      {def:[`<ol class="lista"><li>Miro el dato menor y el mayor.</li><li>Elijo una amplitud cómoda (5, 10…) y empiezo en un número redondo por debajo del menor.</li><li>Cuento los datos de cada intervalo. El extremo derecho va en el intervalo siguiente.</li></ol>`], etq:"Método"},
      {ej:{enun:"Kilos de basura de 20 familias en una semana: 3, 4, 5, 6, 6, 7, 8, 8, 9, 10, 10, 11, 12, 12, 13, 14, 15, 16, 18, 19.",
        pasos:["Del 3 al 19: intervalos de 5 desde 0.", "[0, 5) 2 · [5, 10) 7 · [10, 15) 7 · [15, 20) 4. El 10 va en [10, 15) y el 15, en [15, 20).",
               "Media con las marcas: $\\dfrac{2,5 \\cdot 2 + 7,5 \\cdot 7 + 12,5 \\cdot 7 + 17,5 \\cdot 4}{20} = \\dfrac{215}{20} = 10,75$ kg"],
        res:"Con los datos sueltos la media es 10,3 kg: al agrupar perdemos un poco de precisión.", lineal:true}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>Meter el extremo derecho</b>: el 15 no va en [10, 15), va en [15, 20)."], etq:"Error 1"},
      {aviso:["<b>Multiplicar por un extremo</b> en vez de por la marca de clase."], etq:"Error 2"},
      {aviso:["<b>Dar como intervalo mediano el del centro de la tabla</b>: hay que buscarlo con la $N_i$."], etq:"Error 3"}
    ]},
    { titulo:"Resumen", cuerpo:[
      {resumen:[{lista:["$[a, b)$: entra $a$, no entra $b$. Marca de clase: $x_i = \\dfrac{a + b}{2}$.",
        "Media: $\\dfrac{\\sum x_i \\cdot n_i}{N}$ con las marcas. Es una aproximación.",
        "Modal: la $n_i$ más grande. Mediano: la primera $N_i$ que llega a $\\dfrac{N}{2}$.",
        "Se dibuja con un histograma."]}]},
      {estudio:[
        {comp:{q:"Intervalo [20, 30). Marca de clase =", sol:25, explic:"$\\dfrac{20 + 30}{2} = 25$", pista:"El centro."}},
        {comp:{q:"Marcas 5 y 15, con frecuencias 2 y 2. Media =", sol:10, explic:"$\\dfrac{10 + 30}{4} = 10$", pista:"$\\sum x_i \\cdot n_i$ entre $N$."}},
        {comp:{q:"$N = 40$ y las $N_i$ son 8, 18, 30, 40. ¿Qué intervalo es el mediano?", opciones:["el 2.º","el 3.º"], ok:1, explic:"$\\dfrac{40}{2} = 20$: 18 no llega y 30 sí → el 3.º.", pista:"Busca la primera $N_i$ que llega a 20."}}
      ]}
    ]}
  ]
});
})();
