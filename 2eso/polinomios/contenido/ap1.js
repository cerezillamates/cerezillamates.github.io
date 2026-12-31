/* 2.º ESO · Polinomios · Apartado 1: Lenguaje algebraico */
(function(){
const R = String.raw, A = window.ALG || {tabla:()=>"", rect:()=>""}, D = window.DIB || {f:()=>"", d:()=>""};
const dos = (a, b) => `<div class="dib-2"><div>${a}</div><div>${b}</div></div>`;
TEMA.registrar({
  num: 1, titulo: "Lenguaje algebraico",
  clase: [
    { nivel:"Aplicación", min:5, enun:R`Escribe en lenguaje algebraico, llamando $x$ al número:<br><b>a)</b> El doble de un número. $\qquad$ <b>b)</b> El siguiente de un número.<br><b>c)</b> El triple de un número más 4. $\qquad$ <b>d)</b> La mitad de un número menos 3.`,
      pasos:[R`<b>a)</b> Doble es multiplicar por 2: $2x$`, R`<b>b)</b> El siguiente es uno más: $x + 1$`, R`<b>c)</b> Triplico y después sumo 4: $3x + 4$`, R`<b>d)</b> Divido entre 2 y después resto 3: $\dfrac{x}{2} - 3$`],
      res:R`a) $2x$ &nbsp; b) $x+1$ &nbsp; c) $3x+4$ &nbsp; d) $\dfrac{x}{2}-3$`,
      clave:"Traduce en el orden en que se hacen las operaciones: primero el triple, después el más 4." },
    { nivel:"Aplicación", min:4, enun:R`Escribe con palabras:<br><b>a)</b> $x - 5$ $\qquad$ <b>b)</b> $x^2 + 1$ $\qquad$ <b>c)</b> $2(x + 3)$ $\qquad$ <b>d)</b> $\dfrac{x}{3}$`,
      pasos:["<b>a)</b> Un número menos 5.", "<b>b)</b> El cuadrado de un número, más 1.", "<b>c)</b> El doble de la suma de un número y 3.", "<b>d)</b> La tercera parte de un número."],
      clave:R`$2(x+3)$ es el doble de todo. Sin paréntesis, $2x+3$, solo se duplica la $x$.` },
    { nivel:"Práctica", min:6, enun:R`Calcula el valor numérico:<br><b>a)</b> $7x - 5$ para $x = 2$ $\qquad$ <b>b)</b> $-x + 13$ para $x = -4$<br><b>c)</b> $-3z + 2$ para $z = 5$ $\qquad$ <b>d)</b> $x^2 - 3x$ para $x = -2$`,
      pasos:[R`<b>a)</b> $7 \cdot 2 - 5 = 14 - 5 = 9$`, R`<b>b)</b> $-(-4) + 13 = 4 + 13 = 17$`, R`<b>c)</b> $-3 \cdot 5 + 2 = -15 + 2 = -13$`, R`<b>d)</b> $(-2)^2 - 3 \cdot (-2) = 4 + 6 = 10$`],
      res:"a) 9 &nbsp; b) 17 &nbsp; c) −13 &nbsp; d) 10",
      clave:R`Si el número es negativo, ponlo siempre entre paréntesis al sustituir: $(-2)^2 = 4$, no $-4$.` },
    { nivel:"Problema", min:5, enun:R`Escribe la expresión de cada situación:<br><b>a)</b> Jorge tiene $x$ años. ¿Cuántos tendrá dentro de 5 años?<br><b>b)</b> Compro $x$ kg de melocotones a 2,5 € el kilo. ¿Cuánto pago?<br><b>c)</b> Verónica tiene $x$ € y Beatriz, la mitad. ¿Cuánto tienen entre las dos?`,
      pasos:[R`<b>a)</b> Pasan 5 años: $x + 5$`, R`<b>b)</b> Kilos por precio: $2{,}5 \cdot x$`, R`<b>c)</b> Beatriz tiene $\dfrac{x}{2}$. Las dos: $x + \dfrac{x}{2}$`],
      res:R`a) Tendrá $x+5$ años.<br>b) Pago $2{,}5x$ €.<br>c) Entre las dos tienen $x+\dfrac{x}{2}$ €.`,
      clave:String.raw`En b), si fueran 2 kg pagaría $2{,}5 \cdot 2$. Con $x$ kg pago $2{,}5 \cdot x$.` },
    { nivel:"Problema", min:5, enun:R`El lado de un cuadrado mide $x$ metros.<br><b>a)</b> Escribe la expresión de su perímetro y la de su área.<br><b>b)</b> Calcula las dos para $x = 6$.`,
      pasos:[R`<b>a)</b> Perímetro, sumo los cuatro lados: $P = 4x$`, R`Área, lado por lado: $A = x^2$`, R`<b>b)</b> Perímetro: $4 \cdot 6 = 24$ m`, R`Área: $6^2 = 36$ m²`],
      res:"El perímetro mide <b>24 m</b> y el área, <b>36 m²</b>.",
      clave:R`$4x$ es $x + x + x + x$; $x^2$ es $x \cdot x$. No son lo mismo.` },
    { nivel:"Reto", min:6, enun:"Piensa un número. Súmale 3. Multiplica el resultado por 2. Resta 6. ¿Qué relación hay entre lo que sale y el número que pensaste? Demuéstralo con álgebra.",
      pasos:[R`Pienso un número: $x$`, R`Le sumo 3: $x + 3$`, R`Multiplico por 2: $2(x + 3) = 2x + 6$`, R`Resto 6: $2x + 6 - 6 = 2x$`],
      res:"Siempre sale <b>el doble</b> del número que pensaste.",
      clave:"Con un ejemplo compruebas un caso. Con la x lo demuestras para todos los números a la vez." }
  ],
  /* ejercicios con dibujos: hoja de clase de Mercedes. No cuentan en la numeración de los ejercicios de clase */
  dibujos: [
    { t:"Completa los cuadros", enun:"Completa los cuadros con el número que corresponda:" + dos(D.f("a) lapiz + lapiz + lapiz = ? lapiz", "b) bici + 4 bici = ? bici", "c) 6 coche - 2 coche - coche = ? coche"), D.f("d) 5 lapiz + 3 lapiz + lapiz = ? lapiz", "e) 3 cafe + 5 cafe - cafe = ? cafe", "f) 3 hamburguesa + 4 hamburguesa + hamburguesa = ? hamburguesa")),
      pasos:[D.f("a) 1 + 1 + 1 = 3 lapiz"), D.f("b) 1 + 4 = 5 bici"), D.f("c) 6 - 2 - 1 = 3 coche"), D.f("d) 5 + 3 + 1 = 9 lapiz"), D.f("e) 3 + 5 - 1 = 7 cafe"), D.f("f) 3 + 4 + 1 = 8 hamburguesa")] },
    { t:"Manzanas y zanahorias", enun:"No se pueden unir manzanas con zanahorias. Agrupa las manzanas con las manzanas y las zanahorias con las zanahorias:" + D.f("5 manzana + 2 zanahoria + zanahoria + 2 manzana + manzana + zanahoria = ? manzana + ? zanahoria"),
      pasos:["Manzanas: " + D.f("5 + 2 + 1 = 8 manzana"), "Zanahorias: " + D.f("2 + 1 + 1 = 4 zanahoria")],
      res:"En total: " + D.f("8 manzana + 4 zanahoria") },
    { t:"Café, bus y tarta", enun:"Descubre el precio de un café, un billete de bus y una tarta de cumpleaños:" + dos(D.f("cafe + cafe + cafe = 3_€", "2 cafe + 3 bus = 8_€", "tarta + 4 cafe + 2 bus = 15_€"), D.f("cafe = ? €", "bus = ? €", "tarta = ? €")),
      pasos:[D.f("3 cafe = 3_€") + "<span class='dib-nb'>Un café: 3 : 3 = 1 €</span>", D.f("2 cafe = 2_€") + "<span class='dib-nb'>Tres billetes: 8 − 2 = 6 €</span>. <span class='dib-nb'>Un billete: 6 : 3 = 2 €</span>", D.f("4 cafe + 2 bus = 4 + 4 = 8_€") + "<span class='dib-nb'>La tarta: 15 − 8 = 7 €</span>"],
      res:"Un café cuesta <b>1 €</b>, un billete de bus, <b>2 €</b>, y la tarta, <b>7 €</b>." },
    { t:"Zumo, refresco y batido", enun:"Descubre el precio de un zumo, un refresco y un batido:" + dos(D.f("zumo + 2 zumo + 5 zumo = 32_€", "2 zumo + 3 refresco = 17_€", "5 batido + 2 zumo + 3 refresco = 42_€"), D.f("zumo = ? €", "refresco = ? €", "batido = ? €")),
      pasos:[D.f("8 zumo = 32_€") + "<span class='dib-nb'>Un zumo: 32 : 8 = 4 €</span>", D.f("2 zumo = 8_€") + "<span class='dib-nb'>Tres refrescos: 17 − 8 = 9 €</span>. <span class='dib-nb'>Un refresco: 9 : 3 = 3 €</span>", D.f("2 zumo + 3 refresco = 17_€") + "<span class='dib-nb'>Cinco batidos: 42 − 17 = 25 €</span>. <span class='dib-nb'>Un batido: 25 : 5 = 5 €</span>"],
      res:"Un zumo cuesta <b>4 €</b>, un refresco, <b>3 €</b>, y un batido, <b>5 €</b>." },
    { t:"Hamburguesa, refresco y coche", enun:"Descubre el precio de una hamburguesa, un refresco y un coche:" + dos(D.f("hamburguesa + hamburguesa + hamburguesa = 18_€", "2 hamburguesa + 2 refresco = 15_€", "coche = 2000 hamburguesa + 4000 refresco"), D.f("hamburguesa = ? €", "refresco = ? €", "coche = ? €")),
      pasos:[D.f("3 hamburguesa = 18_€") + "<span class='dib-nb'>Una hamburguesa: 18 : 3 = 6 €</span>", D.f("2 hamburguesa = 12_€") + "<span class='dib-nb'>Dos refrescos: 15 − 12 = 3 €</span>. <span class='dib-nb'>Un refresco: 3 : 2 = 1,50 €</span>", "El coche: 2000 · 6 + 4000 · 1,50 = 12 000 + 6000 = 18 000 €"],
      res:"Una hamburguesa cuesta <b>6 €</b>, un refresco, <b>1,50 €</b>, y el coche, <b>18 000 €</b>." },
    { t:"Hipopótamo, caballo y humano", enun:"Descubre el peso de un hipopótamo, un caballo y un humano. ¿Cuántos humanos pesan lo mismo que un caballo? ¿Y lo mismo que un hipopótamo?" + dos(D.f("2 hipopotamo + 3 caballo + persona = 5280_kg", "2 caballo + persona = 880_kg", "2 persona = 160_kg"), D.f("hipopotamo = ? kg = ? persona", "caballo = ? kg = ? persona", "persona = ? kg")),
      pasos:["Empiezo por la fila que solo tiene un dibujo: " + D.f("2 persona = 160_kg") + "<span class='dib-nb'>Un humano: 160 : 2 = 80 kg</span>", "Dos caballos: 880 − 80 = 800 kg. Un caballo: 800 : 2 = 400 kg", D.f("3 caballo + persona = 1200 + 80 = 1280_kg") + "<span class='dib-nb'>Dos hipopótamos: 5280 − 1280 = 4000 kg</span>. <span class='dib-nb'>Un hipopótamo: 4000 : 2 = 2000 kg</span>", "Un caballo: 400 : 80 = 5 humanos", "Un hipopótamo: 2000 : 80 = 25 humanos"],
      res:"Un humano pesa <b>80 kg</b>, un caballo, <b>400 kg</b>, y un hipopótamo, <b>2000 kg</b>. Un caballo pesa como <b>5 humanos</b> y un hipopótamo, como <b>25</b>." }
  ],
  casa: [
    { nivel:"Básico", enun:R`Escribe en lenguaje algebraico:<br><b>a)</b> El anterior de un número. $\quad$ <b>b)</b> El cuadrado de un número. $\quad$ <b>c)</b> El cuádruple de un número menos 7.`,
      pasos:[R`<b>a)</b> $x - 1$`, R`<b>b)</b> $x^2$`, R`<b>c)</b> $4x - 7$`], res:R`a) $x-1$ &nbsp; b) $x^2$ &nbsp; c) $4x-7$` },
    { nivel:"Básico", enun:R`Calcula el valor numérico:<br><b>a)</b> $5y$ para $y = 7$ $\quad$ <b>b)</b> $x^2 + 2$ para $x = -3$<br><b>c)</b> $-x^2 + 2$ para $x = -3$ $\quad$ <b>d)</b> $2a - 3b$ para $a = 4$ y $b = -2$`,
      pasos:[R`<b>a)</b> $5 \cdot 7 = 35$`, R`<b>b)</b> $(-3)^2 + 2 = 9 + 2 = 11$`, R`<b>c)</b> $-(-3)^2 + 2 = -9 + 2 = -7$`, R`<b>d)</b> $2 \cdot 4 - 3 \cdot (-2) = 8 + 6 = 14$`], res:"a) 35 &nbsp; b) 11 &nbsp; c) −7 &nbsp; d) 14" },
    { nivel:"Consolidación", enun:R`Une cada frase con su expresión: $\;2x + 5$, $\;2(x + 5)$, $\;x^2 + 5$, $\;(x + 5)^2$<br><b>a)</b> El doble de la suma de un número y 5. <b>b)</b> El doble de un número, más 5.<br><b>c)</b> El cuadrado de la suma de un número y 5. <b>d)</b> El cuadrado de un número, más 5.`,
      pasos:[R`<b>a)</b> El doble de toda la suma: $2(x + 5)$`, R`<b>b)</b> $2x + 5$`, R`<b>c)</b> El cuadrado de toda la suma: $(x + 5)^2$`, R`<b>d)</b> $x^2 + 5$`], res:R`a) $2(x+5)$ &nbsp; b) $2x+5$ &nbsp; c) $(x+5)^2$ &nbsp; d) $x^2+5$` },
    { nivel:"Consolidación", enun:R`Raúl tiene $x$ cromos. Marta tiene 5 menos que Raúl y Lucas, el doble que Marta.<br><b>a)</b> Escribe cuántos tienen Marta y Lucas. <b>b)</b> ¿Cuántos tiene cada uno si Raúl tiene 20?`,
      pasos:[R`<b>a)</b> Marta, 5 menos que Raúl: $x - 5$`, R`Lucas, el doble de todo lo de Marta: $2(x - 5)$`, R`<b>b)</b> Marta: $20 - 5 = 15$. Lucas: $2 \cdot 15 = 30$`], res:"Si Raúl tiene 20 cromos, Marta tiene <b>15</b> y Lucas, <b>30</b>." },
    { nivel:"Problema", enun:R`Un taxi cobra 3 € al subir y 1,20 € por cada kilómetro.<br><b>a)</b> Escribe cuánto cuesta un viaje de $x$ km. <b>b)</b> ¿Cuánto cuesta un viaje de 10 km?`,
      pasos:[R`<b>a)</b> Lo fijo más los kilómetros por su precio: $3 + 1{,}20x$`, R`<b>b)</b> $3 + 1{,}20 \cdot 10 = 3 + 12 = 15$`], res:"Un viaje de 10 km cuesta <b>15 €</b>." },
    { nivel:"Para pensar", enun:R`Con palillos se forma una fila de cuadrados pegados: 1 cuadrado, 4 palillos; 2 cuadrados, 7; 3 cuadrados, 10. ¿Cuántos palillos hacen falta para $n$ cuadrados? ¿Y para 20?`,
      pasos:["El primer cuadrado necesita 4 palillos y cada uno de los demás, 3 más.", R`Es 1 palillo del principio y 3 por cada cuadrado: $3n + 1$`, R`Para 20 cuadrados: $3 \cdot 20 + 1 = 61$`], res:R`Para $n$ cuadrados hacen falta $3n + 1$ palillos. Para 20, <b>61 palillos</b>.` }
  ],
  laminas: [
    { portada:true, cuerpo:[{html:`<p class="gancho">¿Cómo se escribe el doble de un número si no sabemos qué número es?</p>`}] },
    { titulo:"Una letra en lugar de un número", cuerpo:[
      {def:[R`Una <b>expresión algebraica</b> combina números y letras con operaciones. La letra representa un <b>número que no conocemos</b> o que puede cambiar.`], etq:"Expresión algebraica"},
      {ej:{enun:"Una entrada de cine cuesta 6 €. ¿Cuánto pagamos por 2 entradas, por 5 y por cualquier número de entradas?",
        pasos:[R`2 entradas: $6 \cdot 2 = 12$ €`, R`5 entradas: $6 \cdot 5 = 30$ €`, R`$x$ entradas: $6 \cdot x = 6x$ €`], res:R`Por $x$ entradas pagamos $6x$ €.`,
        clave:R`Entre un número y una letra no se escribe el punto: $6 \cdot x$ es $6x$.`}}
    ]},
    { titulo:"Del español al álgebra", cuerpo:[
      {html:A.tabla([["Con palabras","En álgebra"],["Un número más 5",R`$x + 5$`],["El doble de un número",R`$2x$`],["La mitad de un número",R`$\frac{x}{2}$`],["El cuadrado de un número",R`$x^2$`],["El siguiente y el anterior",R`$x + 1$ y $x - 1$`],["Un número y otro que es 3 veces mayor",R`$x$ y $3x$`]])}
    ], clave:"Escribe siempre qué es la x antes de empezar: el número, los años, los kilos…" },
    { titulo:"El orden importa: ¿con paréntesis o sin él?", cuerpo:[
      {cols:[
        [{ej:{etq:"El doble de un número, más 3", pasos:[R`Primero el doble: $2x$`, R`Después sumo 3: $2x + 3$`]}}],
        [{ej:{etq:"El doble de la suma de un número y 3", pasos:[R`Primero la suma: $x + 3$`, R`Después el doble de todo: $2(x + 3)$`]}}]
      ]}
    ], clave:R`Para $x = 5$: $2x + 3 = 13$ y $2(x+3) = 16$. No es lo mismo.` },
    { titulo:"Valor numérico", cuerpo:[
      {def:["Es el número que sale al <b>cambiar la letra por un número</b> y hacer las operaciones."], etq:"Valor numérico"},
      {ej:{enun:R`Calcula el valor numérico de $2x^2 - 3x + 1$ para $x = -2$.`,
        pasos:[R`Cambio cada $x$ por $(-2)$: $2 \cdot (-2)^2 - 3 \cdot (-2) + 1$`, R`Primero la potencia: $2 \cdot 4 - 3 \cdot (-2) + 1$`, R`Multiplico: $8 + 6 + 1$`, R`Sumo: $15$`], res:"El valor numérico es <b>15</b>.",
        clave:"El orden de siempre: potencias, después productos y al final sumas y restas. El número negativo, entre paréntesis."}},
      {comp:{q:R`Valor numérico de $3x - 4$ para $x = 5$`, sol:11, explic:R`$3 \cdot 5 - 4 = 11$`, pista:"Cambia la x por 5: 3 · 5 − 4."}}
    ]},
    { titulo:"En una figura", cuerpo:[
      {cols:[
        [{html:A.rect("x + 4","x")}],
        [{ej:{enun:R`La base mide 4 m más que la altura. Escribe el perímetro y el área.`, pasos:[R`Perímetro: $x + x + (x+4) + (x+4)$`, R`$P = 4x + 8$`, R`Área, base por altura: $A = x(x+4)$`],
          clave:R`Si un lado son dos términos, va entre paréntesis: $x(x+4)$, no $x \cdot x + 4$.`}}]
      ]}
    ]},
    { titulo:"Errores típicos", cuerpo:[
      {aviso:[R`<b>El cuadrado de un número negativo.</b> $(-3)^2 = 9$, no $-9$.`], etq:"Error 1"},
      {aviso:[R`<b>Olvidar el paréntesis.</b> El triple de $x + 2$ es $3(x + 2)$, no $3x + 2$.`], etq:"Error 2"},
      {aviso:[R`<b>Confundir $2x$ con $x^2$.</b> $2x = x + x$ y $x^2 = x \cdot x$.`], etq:"Error 3"}
    ]}
  ]
});
})();
