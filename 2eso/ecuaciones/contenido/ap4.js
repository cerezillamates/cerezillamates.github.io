/* 2.º ESO · Ecuaciones · Apartado 4: Problemas con ecuaciones */
(function(){
const R = String.raw, A = window.ALG || {tabla:()=>"",rect:()=>""};
TEMA.registrar({
  num: 4, titulo: "Problemas con ecuaciones",
  videos: [{t:"Vídeo. Problema: los lados de un rectángulo (Profesor10demates)", url:"https://www.youtube.com/watch?v=CsqovfqFjUg"}],
  clase: [
    { nivel:"Aplicación", min:5, enun:"El triple de la edad de Sofía más 7 años es la edad de su padre, que tiene 49. ¿Qué edad tiene Sofía?",
      pasos:[R`Edad de Sofía: $x$`, R`$3x + 7 = 49$`, R`$3x = 42 \;\Rightarrow\; x = 14$`, R`Compruebo: $3 \cdot 14 + 7 = 49$ ✓`],
      res:"Sofía tiene <b>14 años</b>.",
      clave:String.raw`La frase dice que ese resultado es la edad del padre: ahí va el igual.` },
    { nivel:"Aplicación", min:5, enun:"Dos números suman 42 y uno es el quíntuplo del otro. ¿Cuáles son?",
      pasos:[R`Número menor: $x$. Número mayor: $5x$`, R`$x + 5x = 42$`, R`$6x = 42 \;\Rightarrow\; x = 7$`, R`El mayor: $5 \cdot 7 = 35$`],
      res:"Los números son <b>7</b> y <b>35</b>.",
      clave:"Llama x al más pequeño: así el otro se escribe multiplicando y no salen fracciones." },
    { nivel:"Práctica", min:6, enun:"Sara tiene la mitad del dinero que Laura, y Javier el doble que Laura. Entre los tres tienen 315 €. ¿Cuánto tiene cada uno?",
      pasos:[R`Sara: $x$. Laura: $2x$. Javier: $4x$`, R`$x + 2x + 4x = 315$`, R`$7x = 315 \;\Rightarrow\; x = 45$`],
      res:"Sara tiene <b>45 €</b>, Laura <b>90 €</b> y Javier <b>180 €</b>.",
      clave:"Al hallar la x no has terminado: hay que contestar cuánto tiene cada uno." },
    { nivel:"Práctica", min:6, enun:"En un triángulo, un ángulo mide el doble que el menor y el otro mide 20° más que el menor. ¿Cuánto mide cada ángulo?",
      pasos:[R`Ángulo menor: $x$. Los otros: $2x$ y $x + 20$`, R`Los tres suman 180°: $x + 2x + x + 20 = 180$`, R`$4x = 160 \;\Rightarrow\; x = 40$`, R`$2 \cdot 40 = 80$ y $40 + 20 = 60$`],
      res:"Los ángulos miden <b>40°</b>, <b>60°</b> y <b>80°</b>.",
      clave:"El enunciado no dice que suman 180°: en un triángulo, siempre es así." },
    { nivel:"Problema", min:7, enun:"Hace 6 años, Andrés tenía la mitad de la edad que tendrá dentro de 4 años. ¿Cuántos años tiene ahora?",
      pasos:[R`Edad de ahora: $x$. Hace 6 años: $x - 6$. Dentro de 4: $x + 4$`, R`$x - 6 = \dfrac{x + 4}{2}$`, R`Multiplico todo por 2: $2x - 12 = x + 4 \;\Rightarrow\; x = 16$`, "Compruebo: tenía 10 y tendrá 20 ✓"],
      res:"Andrés tiene <b>16 años</b>.",
      clave:"Hace 6 años se resta 6. Dentro de 4 años se suma 4." },
    { nivel:"Reto", min:8, enun:"Un hortelano planta dos tercios de su huerta de tomates y un quinto de pimientos. Aún le quedan 400 m² sin cultivar. ¿Cuánto mide la huerta?",
      pasos:[R`Superficie de la huerta: $x$`, R`$\dfrac{2x}{3} + \dfrac{x}{5} + 400 = x$`, R`Multiplico todo por 15: $10x + 3x + 6000 = 15x$`, R`$-2x = -6000 \;\Rightarrow\; x = 3000$`],
      res:"La huerta mide <b>3000 m²</b>.",
      clave:String.raw`Lo plantado más los 400 m² es toda la huerta.` },
    { nivel:"Práctica", min:6, enun:R`Pago 11 € con 7 monedas, unas de 1 € y otras de 2 €. ¿Cuántas monedas hay de cada clase?`,
      pasos:[R`Monedas de 2 €: $x$. Monedas de 1 €: $7 - x$`, R`El dinero: $2x + 1 \cdot (7 - x) = 11$`, R`$2x + 7 - x = 11 \;\Rightarrow\; x = 4$`, R`De 1 €: $7 - 4 = 3$`],
      res:"Hay <b>4 monedas de 2 €</b> y <b>3 monedas de 1 €</b>.",
      clave:R`Si en total son 7 y de unas hay $x$, de las otras hay $7 - x$.` },
    { nivel:"Problema", min:7, enun:R`El largo de una pista rectangular mide 8 m más que el doble del ancho. El perímetro es de 76 m. ¿Cuánto mide cada lado?`,
      pasos:[R`Ancho: $x$. Largo: $2x + 8$`, R`Perímetro: $2x + 2(2x + 8) = 76$`, R`$2x + 4x + 16 = 76 \;\Rightarrow\; 6x = 60 \;\Rightarrow\; x = 10$`, R`Largo: $2 \cdot 10 + 8 = 28$`],
      res:"Mide <b>10 m</b> de ancho y <b>28 m</b> de largo.",
      clave:R`El perímetro son los cuatro lados. Compruébalo: $10 + 28 + 10 + 28 = 76$.` }
  ],
  casa: [
    { nivel:"Básico", enun:"El doble del número de manzanas de una bolsa menos 12 es igual al número de manzanas más 5. ¿Cuántas manzanas hay?",
      pasos:[R`Manzanas: $x$`, R`$2x - 12 = x + 5 \;\Rightarrow\; x = 17$`], res:"En la bolsa hay <b>17 manzanas</b>." },
    { nivel:"Básico", enun:"Encuentra dos números consecutivos que suman 37.",
      pasos:[R`Los números: $x$ y $x + 1$`, R`$x + x + 1 = 37 \;\Rightarrow\; 2x = 36 \;\Rightarrow\; x = 18$`], res:"Los números son <b>18</b> y <b>19</b>." },
    { nivel:"Consolidación", enun:"Tres números pares consecutivos suman 72. ¿Cuáles son?",
      pasos:[R`De par en par se suma 2: $x$, $x + 2$ y $x + 4$`, R`$x + x + 2 + x + 4 = 72 \;\Rightarrow\; 3x = 66 \;\Rightarrow\; x = 22$`], res:"Los números son <b>22</b>, <b>24</b> y <b>26</b>." },
    { nivel:"Consolidación", enun:"Una parcela rectangular tiene 210 m de perímetro y uno de sus lados mide el doble que el otro. ¿Cuánto mide cada lado?",
      pasos:[R`Lados: $x$ y $2x$`, R`$2x + 2 \cdot 2x = 210 \;\Rightarrow\; 6x = 210 \;\Rightarrow\; x = 35$`], res:"Los lados miden <b>35 m</b> y <b>70 m</b>." },
    { nivel:"Problema", enun:"La edad de doña Adela es seis veces la de su nieto Juan, pero dentro de 8 años solo será el cuádruple. ¿Qué edad tiene cada uno?",
      pasos:[R`Juan: $x$. Adela: $6x$. Dentro de 8 años: $x + 8$ y $6x + 8$`, R`$6x + 8 = 4(x + 8)$`, R`$6x + 8 = 4x + 32 \;\Rightarrow\; 2x = 24 \;\Rightarrow\; x = 12$`], res:"Juan tiene <b>12 años</b> y Adela, <b>72</b>." },
    { nivel:"Problema", enun:"Compro 5 bolígrafos y me sobran 2 €. Para comprar 9 me habría faltado 1 €. ¿Cuánto cuesta un bolígrafo? ¿Cuánto dinero llevo?",
      pasos:[R`Precio de un bolígrafo: $x$`, R`El dinero es el mismo en los dos casos: $5x + 2 = 9x - 1$`, R`$-4x = -3 \;\Rightarrow\; x = 0{,}75$`, R`Dinero: $5 \cdot 0{,}75 + 2 = 5{,}75$`], res:"Un bolígrafo cuesta <b>0,75 €</b> y llevo <b>5,75 €</b>." },
    { nivel:"Para pensar", enun:"Dos ciudades, A y B, distan 285 km. Un coche sale de A hacia B a 110 km/h y, a la vez, un camión sale de B hacia A a 80 km/h. ¿Cuánto tardan en encontrarse?",
      pasos:[R`Tiempo en horas: $x$`, R`Entre los dos recorren los 285 km: $110x + 80x = 285$`, R`$190x = 285 \;\Rightarrow\; x = 1{,}5$`], res:"Tardan <b>1 hora y media</b> en encontrarse." }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">Lo difícil no es resolver la ecuación: es escribirla.</p>`}] },
    { titulo:"De números y de dinero", cuerpo:[
      {ej:{enun:"Marta tiene cierto dinero y su hermano Julián, el doble. Entre los dos tienen 39 €. ¿Cuánto tiene cada uno?",
        pasos:[R`Marta: $x$. Julián: $2x$`, R`Entre los dos: $x + 2x = 39$`, R`$3x = 39 \;\Rightarrow\; x = 13$`, R`Compruebo: $13 + 26 = 39$ ✓`], res:"Marta tiene <b>13 €</b> y Julián, <b>26 €</b>.",
        clave:"<b>Entre los dos</b> se escribe sumando. <b>El doble</b>, multiplicando por 2."}}
    ]},
    { titulo:"Los cuatro pasos", cuerpo:[
      {html:`<ol class="lista"><li><b>Elijo la x</b> y escribo qué es.</li><li>Escribo <b>los demás datos con la x</b>.</li><li><b>Planteo</b> la ecuación y la resuelvo.</li><li>Compruebo y <b>contesto con una frase</b>.</li></ol>`}
    ], clave:"Todos los problemas terminan con una oración solución, con sus unidades." },
    { titulo:"De edades", cuerpo:[
      {ej:{enun:"Un padre tiene 38 años y su hija, 8. ¿Dentro de cuántos años tendrá el padre el triple de la edad de la hija?",
        pasos:[A.tabla([["","Ahora",R`Dentro de $x$ años`],["Padre","38",R`$38 + x$`],["Hija","8",R`$8 + x$`]]), R`$38 + x = 3(8 + x)$`, R`$38 + x = 24 + 3x \;\Rightarrow\; -2x = -14 \;\Rightarrow\; x = 7$`], res:"Será dentro de <b>7 años</b>.",
        clave:"Con edades, haz siempre la tabla: ahora y dentro de x años. La ecuación sale de la segunda columna."}}
    ]},
    { titulo:"De geometría", cuerpo:[
      {cols:[
        [{html:A.rect("x + 4","x")}],
        [{ej:{enun:"La base de un rectángulo mide 4 m más que la altura. El perímetro es de 20 m. ¿Cuánto mide cada lado?", pasos:[R`Altura: $x$. Base: $x + 4$`, R`$2x + 2(x + 4) = 20$`, R`$4x + 8 = 20 \;\Rightarrow\; x = 3$`], res:"La altura mide <b>3 m</b> y la base, <b>7 m</b>.",
          clave:"Perímetro es la suma de los cuatro lados. Si solo sumas dos, te sale la mitad."}}]
      ]}
    ]},
    { titulo:"Con fracciones", cuerpo:[
      {ej:{enun:"Halla un número cuya mitad, más su cuarta parte, más su sexta parte, suman 11.",
        pasos:[R`Número: $x$`, R`$\dfrac{x}{2} + \dfrac{x}{4} + \dfrac{x}{6} = 11$`, R`Multiplico todo por 12: $6x + 3x + 2x = 132$`, R`$11x = 132 \;\Rightarrow\; x = 12$`], res:"El número es <b>12</b>.",
        clave:R`Si la solución de un número de personas o de cosas sale con decimales, algo está mal planteado.`}},
      {comp:{q:"El doble de un número más su mitad es 25. ¿Cuál es el número?", sol:10, explic:R`$2x + \dfrac{x}{2} = 25 \Rightarrow 5x = 50 \Rightarrow x = 10$`, pista:"2x + x/2 = 25. Multiplica todo por 2."}}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:["<b>No escribir qué es la x.</b> Sin eso, al final no sabes qué has calculado."], etq:"Error 1"},
      {aviso:[R`<b>Poner el doble en el lado equivocado.</b> Si A es el doble de B, entonces $A = 2B$. Prueba con números.`], etq:"Error 2"},
      {aviso:["<b>Quedarse en la x.</b> Vuelve a leer la pregunta: quizá piden otra cosa."], etq:"Error 3"}
    ]}
  ]
});
})();
