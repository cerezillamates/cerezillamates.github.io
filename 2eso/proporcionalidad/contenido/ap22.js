/* 2.º ESO · Tema 3 · AUTOEVALUACIÓN
   Test, verdadero/falso y respuesta numérica con corrección automática, explicación de los errores,
   marcador con el resultado final y botón para repetir. */
(function(){
const VF = ["Verdadero","Falso"];
/* la frase con la solución: el punto va así porque corta() cambia el primer punto por una coma */
const frase = t => t + "&#46;";
TEMA.registrar({
  num: "A", pref: "A", seccion: "Autoevaluación", autoeval: true,
  titulo: "Autoevaluación",
  laminas: [
    { portada:true, cuerpo:[
      {nota:["Responde cada pregunta. Si fallas, lee la pista y vuelve a intentarlo: en el marcador cuenta lo que aciertas <b>a la primera</b>. Al final verás tu nota. Puedes repetir cuantas veces quieras."], etq:"✅ ¿Cómo funciona?"}
    ]},
    { titulo:"Razón, proporción y magnitudes", cuerpo:[
      {comp:{q:"En una clase hay 15 chicas y 25 alumnos en total. La razón entre chicas y alumnos es:", opciones:["$\\dfrac35$","$\\dfrac53$","$\\dfrac38$"], ok:0, explic:"$\\dfrac{15}{25} = \\dfrac35$: 3 de cada 5 alumnos son chicas.", pista:"Chicas arriba, total abajo, y simplifica."}},
      {comp:{q:"Halla $x$: $\\;\\dfrac69 = \\dfrac{x}{12}$", sol:8, explic:"$9 \\cdot x = 6 \\cdot 12 = 72 \\Rightarrow x = 8$", pista:"Multiplica en cruz."}},
      {comp:{q:"La velocidad de un coche y el tiempo que tarda en un viaje son directamente proporcionales.", opciones:VF, ok:1, explic:"Al doble de velocidad, la mitad de tiempo: son <b>inversamente</b> proporcionales.", pista:"¿Qué pasa con el tiempo si vas el doble de rápido?"}},
      {comp:{q:"La edad de una persona y su peso, ¿son directamente proporcionales?", opciones:["Sí","No"], ok:1, explic:"Al doble de edad no se pesa el doble.", pista:"Piensa en un niño de 5 años y otro de 10."}}
    ]},
    { titulo:"Regla de tres y compuesta", cuerpo:[
      {comp:{q:"Un coche gasta 6 litros de gasolina cada 100 km. ¿Cuánto gasta en 350 km?", sol:frase("Gasta 21 litros"), explic:"350 km son 3,5 veces 100 km: $3{,}5 \\cdot 6 = 21$", pista:"¿Cuántas veces cabe 100 en 350?"}},
      {comp:{q:"4 obreros tardan 15 días en una obra. ¿Cuántos días tardan 6 obreros?", sol:frase("Tardan 10 días"), explic:"Es inversa, le doy la vuelta: $\\dfrac{4}{6} = \\dfrac{x}{15}$. En cruz: $6x = 60$, así que $x = 10$", pista:"Más obreros, menos días."}},
      {comp:{q:"2 máquinas hacen 100 piezas en 5 h. ¿Cuántas piezas hacen 4 máquinas en 4 h?", sol:160, unidad:"piezas", explic:"1 máquina en 1 h: 100 : 10 = 10 piezas → 4 · 4 · 10 = 160", pista:"¿Cuántas piezas hace 1 máquina en 1 hora?"}},
      {comp:{q:"En un plano, una pared de 6 m mide 3 cm. ¿A qué escala está el plano?", sol:frase("Está a escala 1 : 200"), explic:"6 m = 600 cm. Cada centímetro del plano son $600 : 3 = 200$ cm.", pista:"Pasa los metros a centímetros. ¿Cuánto es de verdad 1 cm del plano?"}}
    ]},
    { titulo:"Repartos", cuerpo:[
      {comp:{q:"Eva y Luis se reparten un dinero de forma directamente proporcional a 3 y 5. Luis recibe 20 € más que Eva. ¿Cuánto dinero se reparten?", sol:frase("Se reparten 80 €"), explic:"Luis tiene $5 - 3 = 2$ partes más, que son 20 €. Cada parte: $20 : 2 = 10$ €. En total, $8 \\cdot 10 = 80$", pista:"¿Cuántas partes más tiene Luis?"}},
      {comp:{q:"Reparte 70 € de forma inversamente proporcional a 2 y 5. ¿Cuánto le toca al que tiene 2?", sol:50, unidad:"€", explic:"$\\tfrac12, \\tfrac15$ → $\\tfrac{5}{10}, \\tfrac{2}{10}$ → partes 5 y 2 → 70 : 7 = 10 → 50 €", pista:"Da la vuelta y pon el mismo denominador."}},
      {comp:{q:"En un reparto inverso, quien tiene el número más grande recibe más.", opciones:VF, ok:1, explic:"En el inverso, quien tiene más (faltas, tiempo…) recibe <b>menos</b>.", pista:"Piensa en un reparto según las faltas."}}
    ]},
    { titulo:"Porcentajes", cuerpo:[
      {comp:{q:"¿Cuánto es el 30 % de 250?", sol:75, explic:"C_F = 250 · 0,30 = 75", pista:"Escribe el 30 % en decimal y multiplica."}},
      {comp:{q:"¿Qué porcentaje es 18 de 72?", sol:25, unidad:"%", explic:"18 : 72 · 100 = 25", pista:"La parte entre el total, por 100."}},
      {comp:{q:"45 es el 15 % de una cantidad. ¿Cuál es?", sol:300, explic:"15 % → 45; 100 % → x = 100 · 45 : 15 = 300", pista:"El total es el 100 %: regla de tres."}},
      {comp:{q:"Si te descuentan un 8 %, ¿qué porcentaje pagas?", opciones:["92 %","108 %","8 %"], ok:0, explic:"100 % − 8 % = 92 % (el índice es 0,92)", pista:"Del 100 % te quitan 8."}},
      {comp:{q:"¿Cuánto cuesta con el 21 % de IVA algo de 200 €?", sol:242, unidad:"€", explic:"200 · 1,21 = 242 €", pista:"Multiplica por 1,21."}},
      {comp:{q:"Con un 25 % de rebaja he pagado 60 €. ¿Cuánto costaba?", sol:80, unidad:"€", explic:"Pago el 75 %: 75 → 60; 100 → x = 100 · 60 : 75 = 80 €", pista:"Con la rebaja pagas el 75 %."}},
      {comp:{q:"Subir un 10 % y después bajar un 10 % deja el precio igual.", opciones:VF, ok:1, explic:"Con 100 €: 10 % de 100 = 10 → 110 €; 10 % de 110 = 11 → 110 − 11 = 99 €. Queda un 1 % más barato.", pista:"Prueba con 100 €."}},
      {comp:{q:"Unas zapatillas de 60 € tienen una rebaja del 20 % y después otra del 10 %. ¿Cuál es el precio final?", sol:43.2, unidad:"€", explic:"20 % de 60 = 12 → 60 − 12 = 48 €; 10 % de 48 = 4,80 → 48 − 4,80 = 43,20 €", pista:"El 10 % se calcula sobre el precio que queda tras la primera rebaja."}},
      {comp:{q:"Una rebaja del 20 % y después otra del 30 % es, en total, una rebaja del:", opciones:["50 %","44 %","56 %"], ok:1, explic:"Con 100 €: 100 − 20 = 80 €; 30 % de 80 = 24 → 80 − 24 = 56 €. Baja 44 € de 100 € → 44 %. Los % no se suman.", pista:"Pruébalo con 100 €."}},
      {comp:{q:"Un precio de 100 € baja un 10 % y después le añaden el 21 % de IVA. ¿Qué porcentaje sube en total?", sol:8.9, unidad:"%", explic:"100 − 10 = 90 €; 21 % de 90 = 18,90 → 90 + 18,90 = 108,90 €. Sube 8,90 € de 100 € → 8,9 % (no un 11 %)", pista:"El IVA se calcula sobre 90 €."}}
    ]},
    { titulo:"Interés y grifos", cuerpo:[
      {comp:{q:"Pido prestados 1200 € y a los 2 años devuelvo 1344 €. ¿A qué rédito me los dejaron?", sol:frase("Me los dejaron al 6 %"), explic:"Interés: $1344 - 1200 = 144$ €. 1 año: $144 : 2 = 72$ €. $\\dfrac{72}{1200} \\cdot 100 = 6$", pista:"Lo que devuelvo es el dinero prestado más el interés."}},
      {comp:{q:"Dos grifos iguales tardan cada uno 2 h en llenar un depósito. ¿Cuántas horas tardan juntos?", sol:1, unidad:"h", explic:"½ + ½ = 1 → 1 hora", pista:"Suma lo que llena cada uno en 1 hora."}},
      {comp:{q:"Dos grifos llenan una piscina en 3 y en 6 horas, y el desagüe la vacía en 4 horas. Si está todo abierto, ¿cuánto tarda en llenarse?", sol:frase("Tarda 4 horas"), explic:"En 1 hora: $\\dfrac13 + \\dfrac16 - \\dfrac14 = \\dfrac{4}{12} + \\dfrac{2}{12} - \\dfrac{3}{12} = \\dfrac{3}{12} = \\dfrac14$. Le doy la vuelta.", pista:"Los grifos suman y el desagüe resta."}}
    ]}
  ]
});
})();
