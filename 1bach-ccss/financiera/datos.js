/* 1.º Bach CCSS · Matemática financiera */
(function(){
var R = String.raw, I = K.it, n = L.n;
function eu(v){ return G.n(v, 2, v % 1 !== 0); }
function f(v){ return Math.round(v * 100) / 100; }
/* frase final con la cantidad en negrita */
function fra(a, v, b){ return a + " <b>$" + eu(f(v)) + "$ €</b>" + (b || ".") ; }
function vcap(a, i, t){ return a * (1 + i) * (Math.pow(1 + i, t) - 1) / i; }
function vamo(D, i, t){ var q = Math.pow(1 + i, t); return D * i * q / (q - 1); }
/* capital final con interés compuesto */
function comp(C, i, t){ return "$$" + n(C) + R` \cdot ` + n(1 + i, 6) + "^{" + t + "}" + R` \approx ` + eu(f(C * Math.pow(1 + i, t))) + R` \text{ €}$$`; }
/* capitalización (al principio de cada periodo) y amortización */
function cap(a, i, t){ return R`$$C = \dfrac{` + n(a) + R` \cdot ` + n(1 + i, 6) + R` \cdot \left(` + n(1 + i, 6) + "^{" + t + R`} - 1\right)}{` + n(i, 6) + R`} \approx ` + eu(f(a * (1 + i) * (Math.pow(1 + i, t) - 1) / i)) + R` \text{ €}$$`; }
function amo(D, i, t){ var q = Math.pow(1 + i, t); return R`$$a = \dfrac{` + n(D) + R` \cdot ` + n(i, 6) + R` \cdot ` + n(1 + i, 6) + "^{" + t + "}}{" + n(1 + i, 6) + "^{" + t + R`} - 1} \approx ` + eu(f(D * i * q / (q - 1))) + R` \text{ €}$$`; }
K.tema("1.º Bachillerato", "1bach-ccss.html", "Matemática financiera", "Índices de variación, interés simple y compuesto, TAE, ahorro y préstamos.", [
{t:"Porcentajes e índices de variación", d:"Subir y bajar un tanto por ciento multiplicando.",
 f:[
 ["El índice de variación", R`<div class='tc-reg'>$$C_F = C_I \cdot I_V$$</div><ul><li><b>Sube</b> un $r\,\%$: $I_V = 1 + \dfrac{r}{100}$</li><li><b>Baja</b> un $r\,\%$: $I_V = 1 - \dfrac{r}{100}$</li></ul><p><b>Encadenados</b>: se multiplican los índices.</p><div class='tc-ej'><p>Sube un 20 % y baja un 10 %:</p>$$1,2 \cdot 0,9 = 1,08$$<p>En total, sube un 8 %.</p></div><p class='tc-ojo'>Los porcentajes no se suman ni se restan: no es un 10 %.</p>`],
 ["Hacia atrás y números índice", R`<p><b>Cantidad inicial</b>: divido.</p><div class='tc-ej'><p>Pago 60,50 € con el IVA del 21 %. Sin IVA:</p>$$\dfrac{60,5}{1,21} = 50 \text{ €}$$</div><p><b>¿Qué % ha cambiado?</b> Divido la final entre la inicial.</p><div class='tc-ej'><p>De 80 € a 68 €:</p>$$\dfrac{68}{80} = 0,85$$<p>Ha bajado un 15 %.</p></div><p><b>Número índice</b>: el valor de cada año si el año base vale 100. Como el <b>IPC</b>, que mide cuánto suben los precios.</p>`]],
 e:[
 ["Gasolina", "El precio de la gasolina sube un 3 %, baja un 12 %, sube un 7 % y sube un 2 %. ¿Cuánto ha cambiado en total? Si ahora está a 1,85 €/L, ¿a cuánto estaba?", [R`Multiplico los índices.$$1,03 \cdot 0,88 \cdot 1,07 \cdot 1,02 \approx 0,9892$$Ha bajado un <b>1,08 %</b>.`, R`Hacia atrás:$$\dfrac{1,85}{0,9892} \approx 1,87$$Estaba a <b>1,87 €/L</b>.`]],
 ["Sueldo e IPC", "A una trabajadora le suben el sueldo un 2,5 % y los precios suben un 4 %. ¿Gana o pierde poder de compra? ¿Cuánto?", [R`Divido el índice del sueldo entre el de los precios.$$\dfrac{1,025}{1,04} \approx 0,9856$$`, "Pierde un <b>1,44 %</b> de poder de compra."]],
 ["Hallar un porcentaje", "Una tienda sube los precios un 25 %. ¿Qué tanto por ciento tiene que rebajarlos para volver al precio de antes?", [R`El producto de los índices tiene que ser 1.$$1,25 \cdot I_V = 1$$$$I_V = 0,8$$Tiene que rebajarlos un <b>20 %</b>.`]]],
 o:[[1],[2,3]],
 c:[
 I("Escribe el índice de variación:", [["Sube un 7 %","$1,07$"],["Baja un 35 %","$0,65$"],["Sube un 0,4 %","$1,004$"]]),
 ["Un abrigo de 140 € se rebaja un 30 %. ¿Cuánto cuesta?", [R`$$140 \cdot 0,7 = 98$$Cuesta <b>98 €</b>.`]],
 ["Después de una subida del 8 %, un alquiler es de 810 €. ¿Cuánto era antes?", [R`$$\dfrac{810}{1,08} = 750$$Era de <b>750 €</b>.`]],
 ["Una acción sube un 10 % y al día siguiente baja un 10 %. ¿Se queda igual?", [R`$$1,1 \cdot 0,9 = 0,99$$No: baja un <b>1 %</b>.`]],
 ["Un pueblo pasa de 12 500 a 11 750 habitantes. ¿Qué tanto por ciento ha perdido?", [R`$$\dfrac{11\,750}{12\,500} = 0,94$$Ha perdido un <b>6 %</b>.`]],
 ["En una tienda hacen el 20 % de descuento y después cobran el 21 % de IVA. ¿Cuánto se paga por algo de 50 €? ¿Da igual el orden?", [R`$$50 \cdot 0,8 \cdot 1,21 = 48,4$$Se pagan <b>48,40 €</b>. <b>Da igual</b> el orden: es un producto.`]],
 ["El precio de un piso, en miles de euros:" + TABLA([["Año",2020,2022,2024],["Precio",160,184,200]]) + "Con base 2020, halla los números índice.", [R`2020: 100.$$\dfrac{184}{160} \cdot 100 = 115$$$$\dfrac{200}{160} \cdot 100 = 125$$En 2024 cuesta un 25 % más que en 2020.`]],
 ["Las ventas subieron un 5 % el primer año y, en los dos años, un 15,5 %. ¿Cuánto subieron el segundo?", [R`$$1,05 \cdot I_V = 1,155$$$$I_V = 1,1$$Subieron un <b>10 %</b>.`]]]},
{t:"Interés simple y compuesto", d:"Lo que produce un dinero con el tiempo.",
 f:[
 ["Simple y compuesto", R`<p>$C$ es el capital, $i$ el interés de cada periodo en decimal y $t$, los periodos.</p><p><b>Interés simple</b>: los intereses se retiran.</p><div class='tc-reg'>$$I = C \cdot i \cdot t$$</div><p><b>Interés compuesto</b>: los intereses se quedan y producen más.</p><div class='tc-reg'>$$C_F = C \cdot (1 + i)^t$$</div><div class='tc-ej'><p>1000 € al 5 % anual, 10 años:</p>$$\text{Simple: } 1000 + 1000 \cdot 0,05 \cdot 10 = 1500 \text{ €}$$$$\text{Compuesto: } 1000 \cdot 1,05^{10} \approx 1628,89 \text{ €}$$</div>`, {x:[0,30,5],y:[0,5000,1000],xl:"Años",yl:"Euros",e:[["f",x=>1000+50*x,0,30,{c:"rojo"}],["f",x=>1000*Math.pow(1.05,x),0,30],["t",27,1750,"simple",{c:"rojo"}],["t",21,3900,"compuesto"]]}],
 ["Pagos por meses y TAE", R`<p>Si se paga cada mes o cada trimestre, divido el interés anual y cuento los periodos.</p><div class='tc-ej'><p>6 % anual, 2 años:</p>$$\text{Mensual: } i = \dfrac{0,06}{12} = 0,005 \qquad t = 24$$$$\text{Trimestral: } i = \dfrac{0,06}{4} = 0,015 \qquad t = 8$$</div><p><b>TAE</b>: el interés anual que se gana de verdad.</p><div class='tc-ej'><p>6 % anual con pagos mensuales:</p>$$1,005^{12} \approx 1,0617$$<p>TAE del 6,17 %.</p></div>`]],
 e:[
 ["Simple", "¿Qué intereses producen 4500 € al 3 % anual de interés simple en 8 meses?", [R`8 meses son $\dfrac{8}{12}$ de año.$$I = 4500 \cdot 0,03 \cdot \dfrac{8}{12} = 90$$Producen <b>90 €</b>.`]],
 ["Compuesto", "Se depositan 8000 € al 4 % anual de interés compuesto durante 5 años. ¿Cuánto hay al final si los intereses se pagan cada año? ¿Y si se pagan cada mes?", ["Cada año:" + comp(8000,.04,5), R`Cada mes: $i = \dfrac{0,04}{12}$ y $t = 60$.$$8000 \cdot \left(1 + \dfrac{0,04}{12}\right)^{60} \approx ` + eu(f(8000 * Math.pow(1 + .04/12, 60))) + R` \text{ €}$$` + fra("Hay", 8000 * Math.pow(1.04, 5), " con pagos anuales y") + fra("", 8000 * Math.pow(1 + .04/12, 60), " con pagos mensuales.")]],
 ["Hallar el tiempo", "¿Cuántos años tarda en duplicarse un capital al 4 % anual compuesto?", [R`$$C \cdot 1,04^t = 2C$$$$1,04^t = 2$$`, R`Tomo logaritmos.$$t = \dfrac{\log 2}{\log 1,04} \approx 17,67$$Los intereses se pagan al final de cada año: hacen falta <b>18 años</b>.`]],
 ["Hallar el interés", "Unos ahorros de 2500 € son 2812,16 € a los 3 años. ¿A qué interés compuesto anual estaban?", [R`$$2500 \cdot (1 + i)^3 = 2812,16$$$$(1 + i)^3 = 1,124864$$`, R`$$1 + i = \sqrt[3]{1,124864} = 1,04$$Estaban al <b>4 %</b>.`]]],
 o:[[1,3,4],[2]],
 c:[
 ["¿Qué intereses dan 6000 € al 2 % anual de interés simple en 3 años?", [R`$$6000 \cdot 0,02 \cdot 3 = 360$$Dan <b>360 €</b>.`]],
 ["¿Cuánto son 3000 € al 3 % anual compuesto a los 6 años?", [comp(3000,.03,6) + fra("Son", 3000 * Math.pow(1.03, 6))]],
 ["Unos ahorros al 2,5 % anual compuesto son 5000 € a los 4 años. ¿Cuánto se depositó?", [R`$$C = \dfrac{5000}{1,025^4} \approx ` + eu(f(5000 / Math.pow(1.025, 4))) + R` \text{ €}$$` + fra("Se depositaron", 5000 / Math.pow(1.025, 4))]],
 ["Un coche se devalúa un 18 % cada año. Si costó 22 000 €, ¿cuánto vale a los 3 años?", [R`Baja: el índice es $0,82$.$$22\,000 \cdot 0,82^3 \approx 12\,130,1$$Vale <b>12 130,10 €</b>.`]],
 ["Se depositan 10 000 € al 6 % anual, con pago trimestral. ¿Cuánto hay al cabo de un año?", [R`$$i = \dfrac{0,06}{4} = 0,015 \qquad t = 4$$` + comp(10000,.015,4) + fra("Hay", 10000 * Math.pow(1.015, 4))]],
 ["Halla la TAE de un 12 % anual con pagos mensuales.", [R`$$i = \dfrac{0,12}{12} = 0,01$$$$1,01^{12} \approx 1,1268$$La TAE es del <b>12,68 %</b>.`]],
 ["¿Qué es mejor, un 5 % anual con pagos semestrales o un 5,1 % con pago anual?", [R`Semestral:$$1,025^2 = 1,050625$$TAE del 5,06 %.`, "Es mejor el <b>5,1 % anual</b>."]],
 ["¿Cuánto tardan 1000 € en ser 1300 € al 4 % anual compuesto?", [R`$$1,04^t = 1,3$$$$t = \dfrac{\log 1,3}{\log 1,04} \approx 6,69$$Hacen falta <b>7 años</b> enteros.`]]]},
{t:"Anualidades: ahorrar y devolver un préstamo", d:"Pagos iguales y seguidos.",
 f:[
 ["Capitalización: ahorrar", R`<p>Al <b>principio</b> de cada periodo se ingresa la misma cantidad, $a$. Cada ingreso produce intereses hasta el final.</p><p>Es la suma de una progresión geométrica de razón $1 + i$:</p>$$S_n = \dfrac{a_1 \cdot (r^n - 1)}{r - 1}$$<p>Queda:</p><div class='tc-reg'>$$C = \dfrac{a \cdot (1 + i) \cdot \left((1 + i)^t - 1\right)}{i}$$</div><div class='tc-ej'><p>1200 € cada año, 10 años, al 3 %:</p>` + cap(1200,.03,10) + R`</div><p class='tc-ojo'>Si los ingresos son mensuales, $i$ es el interés mensual y $t$, los meses.</p>`],
 ["Amortización: devolver un préstamo", R`<p>Se pide una cantidad $D$ y se devuelve con pagos iguales al <b>final</b> de cada periodo.</p><div class='tc-reg'>$$a = \dfrac{D \cdot i \cdot (1 + i)^t}{(1 + i)^t - 1}$$</div><div class='tc-ej'><p>6000 € al 6 % anual, en 3 años, con pagos mensuales: $i = 0,005$ y $t = 36$.</p>` + amo(6000,.005,36) + R`</div><p>Cada cuota paga primero los <b>intereses</b> de lo que se debe, y el resto quita deuda.</p>`]],
 e:[
 ["Plan de ahorro", "Una pareja ingresa 100 € al principio de cada mes en una cuenta al 3 % anual. ¿Cuánto tendrán a los 5 años?", [R`$$i = \dfrac{0,03}{12} = 0,0025 \qquad t = 60$$`, cap(100,.0025,60), R`Han puesto $100 \cdot 60 = 6000$ €. Lo demás son intereses.<br>` + fra("A los 5 años tendrán", vcap(100, .0025, 60))]],
 ["Hipoteca", "Se pide una hipoteca de 120 000 € al 3 % anual para devolver en 20 años con pagos mensuales. ¿Cuánto se paga cada mes? ¿Cuánto se paga de intereses en total?", [R`$$i = 0,0025 \qquad t = 240$$`, amo(120000,.0025,240), (function(){ var q = Math.pow(1.0025, 240), a = f(120000 * .0025 * q / (q - 1)), T = f(a * 240); return "En total:$$" + eu(a) + R` \cdot 240 = ` + eu(T) + "$$De intereses:$$" + eu(T) + " - " + n(120000) + " = " + eu(f(T - 120000)) + R` \text{ €}$$` + fra("Se pagan", a, " al mes y") + fra("", T - 120000, " de intereses."); })()]],
 ["Cuadro de amortización", "Un préstamo de 3000 € al 10 % anual se devuelve en 3 pagos anuales. Halla la cuota y haz el cuadro de amortización.", [amo(3000,.1,3), (function(){ var q = Math.pow(1.1, 3), a = f(3000 * .1 * q / (q - 1)), D = 3000, r = [["Año","Cuota","Intereses","Amortiza","Queda"]], k; for(k = 1; k < 4; k++){ var it = f(D * .1), am = f(a - it), cu = a; if(k === 3){ am = D; cu = f(am + it); } D = f(D - am); r.push(["" + k, "$" + eu(cu) + "$", "$" + eu(it) + "$", "$" + eu(am) + "$", "$" + eu(D) + "$"]); } return "Los intereses son el 10 % de lo que se debe. Lo que queda de la cuota quita deuda." + TABLA(r) + "La última cuota se ajusta unos céntimos por los redondeos.<br>Cada año se pagan <b>1206,34 €</b>."; })()]]],
 o:[[1],[2,3]],
 c:[
 ["Se ingresan 2000 € al principio de cada año al 4 % anual. ¿Cuánto hay a los 8 años?", [cap(2000,.04,8) + fra("Hay", vcap(2000, .04, 8))]],
 ["Se ingresan 50 € al principio de cada mes al 6 % anual durante 3 años. ¿Cuánto hay?", [R`$$i = 0,005 \qquad t = 36$$`, cap(50,.005,36) + fra("Hay", vcap(50, .005, 36))]],
 ["Se piden 9000 € al 5 % anual para devolver en 4 pagos anuales. ¿Cuánto es cada pago?", [amo(9000,.05,4) + fra("Cada pago es de", vamo(9000, .05, 4))]],
 ["Un coche de 15 000 € se paga en 5 años con cuotas mensuales al 6 % anual. ¿Cuánto es cada cuota?", [R`$$i = 0,005 \qquad t = 60$$`, amo(15000,.005,60) + fra("Cada cuota es de", vamo(15000, .005, 60))]],
 ["Con los datos del ejercicio anterior, ¿cuánto se paga de más por comprarlo a plazos?", [(function(){ var q = Math.pow(1.005, 60), a = f(75 * q / (q - 1)); return "$$" + eu(a) + R` \cdot 60 = ` + eu(f(a * 60)) + "$$$$" + eu(f(a * 60)) + " - " + n(15000) + " = " + eu(f(a * 60 - 15000)) + R` \text{ €}$$` + fra("Se pagan", a * 60 - 15000, " de más."); })()]],
 ["¿Cuánto hay que ingresar al principio de cada año, al 3 %, para tener 10 000 € a los 6 años?", [R`Despejo $a$.$$a = \dfrac{10\,000 \cdot 0,03}{1,03 \cdot (1,03^6 - 1)} \approx ` + eu(f(300 / (1.03 * (Math.pow(1.03, 6) - 1)))) + R` \text{ €}$$` + fra("Hay que ingresar", 300 / (1.03 * (Math.pow(1.03, 6) - 1)), " cada año.")]],
 ["Con cuotas de 300 € al mes durante 10 años, al 3 % anual, ¿cuánto dinero se puede pedir?", [R`Despejo $D$. $i = 0,0025$ y $t = 120$.$$D = \dfrac{300 \cdot (1,0025^{120} - 1)}{0,0025 \cdot 1,0025^{120}} \approx ` + eu(f(300 * (Math.pow(1.0025, 120) - 1) / (.0025 * Math.pow(1.0025, 120)))) + R` \text{ €}$$` + fra("Se pueden pedir", 300 * (Math.pow(1.0025, 120) - 1) / (.0025 * Math.pow(1.0025, 120)))]],
 ["En una hipoteca se deben 80 000 € al 3 % anual y la cuota de este mes es de 500 €. ¿Cuánto va a intereses y cuánto quita deuda?", [R`Interés mensual: 0,25 %.$$80\,000 \cdot 0,0025 = 200$$`, R`$$500 - 200 = 300$$Van <b>200 €</b> a intereses y <b>300 €</b> quitan deuda.`]]]}
]);
})();
window.TEMA.num = 2;
