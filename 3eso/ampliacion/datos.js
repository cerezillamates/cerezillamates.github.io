/* 3.º ESO · Ampliación: lo que no entra en los temas */
(function(){
var I = K.it, R = String.raw, F = function(v){ return String(v).replace(".", ","); };
// polígono de frecuencias acumuladas con los dos triángulos semejantes del intervalo donde cae «obj»
function ojiva(e, Ni, obj, etq){
  const W = 330, H = 236, x0 = 44, y0 = 195, sx = (W-60)/(e[e.length-1]-e[0]), sy = 175/Ni[Ni.length-1];
  const X = v => x0 + (v-e[0])*sx, Y = v => y0 - v*sy;
  const pts = [[e[0],0]].concat(Ni.map((n,i)=>[e[i+1],n]));
  const k = Ni.findIndex(n=>n>=obj), a = e[k], b = e[k+1], N0 = k ? Ni[k-1] : 0, N1 = Ni[k], x = a + (obj-N0)/(N1-N0)*(b-a);
  let s = `<line x1="${x0}" y1="${y0}" x2="${W-10}" y2="${y0}" stroke="#1b2130" stroke-width="1.5"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="10" stroke="#1b2130" stroke-width="1.5"/>`;
  e.forEach(v=>{ s += `<text x="${X(v)}" y="${y0+15}" font-size="14" text-anchor="middle" fill="#525b6c">${F(v)}</text>`; });
  Ni.forEach(n=>{ s += `<text x="${x0-5}" y="${Y(n)+4}" font-size="13" text-anchor="end" fill="#525b6c">${n}</text><line x1="${x0}" x2="${W-10}" y1="${Y(n)}" y2="${Y(n)}" stroke="#e5e7eb"/>`; });
  s += `<polygon points="${X(a)},${Y(N0)} ${X(b)},${Y(N0)} ${X(b)},${Y(N1)}" fill="#1c3dc2" opacity=".15" stroke="#1c3dc2" stroke-width="1.5"/>`;
  s += `<polygon points="${X(a)},${Y(N0)} ${X(x)},${Y(N0)} ${X(x)},${Y(obj)}" fill="#d2232a" opacity=".3" stroke="#d2232a" stroke-width="2"/>`;
  s += `<polyline points="${pts.map(([u,v])=>X(u)+","+Y(v)).join(" ")}" fill="none" stroke="#1b2130" stroke-width="2.5"/>` + pts.map(([u,v])=>`<circle cx="${X(u)}" cy="${Y(v)}" r="3.5" fill="#1b2130"/>`).join("");
  s += `<line x1="${x0}" y1="${Y(obj)}" x2="${X(x)}" y2="${Y(obj)}" stroke="#d2232a" stroke-dasharray="5 4" stroke-width="1.5"/><line x1="${X(x)}" y1="${Y(obj)}" x2="${X(x)}" y2="${y0}" stroke="#d2232a" stroke-dasharray="5 4" stroke-width="1.5"/>`;
  s += `<text x="${x0-5}" y="${Y(obj)+4}" font-size="14" font-weight="700" text-anchor="end" fill="#d2232a">${F(obj)}</text><text x="${X(x)}" y="${y0+34}" font-size="15" font-weight="800" text-anchor="middle" fill="#d2232a">${etq} ≈ ${F(x)}</text>`;
  return `<svg viewBox="0 0 ${W} ${H+12}" style="width:100%;max-width:22em;display:block;margin:.2em auto" role="img" aria-label="Polígono de frecuencias acumuladas">${s}</svg>`;
}

K.tema("3.º ESO", "3eso.html", "Ampliación", "La suma de una progresión geométrica y más estadística.", [
{t:"Suma de una progresión geométrica", d:"Sumar muchos términos sin escribirlos todos.",
 f:[
 ["La suma", "<p>Suma de los $n$ primeros términos, si $r$ no es 1:</p>$$S_n = \\dfrac{a_1 \\cdot (r^n - 1)}{r - 1}$$<p>Los 6 primeros de 3, 6, 12…:</p>$$S_6 = \\dfrac{3 \\cdot (2^6 - 1)}{2 - 1} = 3 \\cdot 63 = 189$$<p>Compruebo sumando:</p>$$3 + 6 + 12 + 24 + 48 + 96 = 189$$"]],
 e:[
 ["Sumar", "Suma los 6 primeros términos de $5, 10, 20, 40\\ldots$", ["Es geométrica.$$r = 10 : 5 = 2$$","$$S_6 = \\dfrac{5 \\cdot (2^6 - 1)}{2 - 1} = 5 \\cdot 63 = 315$$"]],
 ["Con una fracción", "Suma los 5 primeros términos de $16, 8, 4\\ldots$", ["$$r = 8 : 16 = \\dfrac{1}{2} \\qquad r^5 = \\dfrac{1}{32}$$", R`$$S_5 = \dfrac{16 \cdot \left(\frac{1}{32} - 1\right)}{\frac{1}{2} - 1} = \dfrac{16 \cdot \left(-\frac{31}{32}\right)}{-\frac{1}{2}}$$`, R`$$= \dfrac{-15,5}{-0,5} = 31$$`, "Compruebo:$$16 + 8 + 4 + 2 + 1 = 31$$"]],
 ["Problema: la noticia", "Ana cuenta una noticia a 3 personas el primer día. Al día siguiente, cada una de ellas se la cuenta a otras 3, y así cada día. ¿Cuántas personas se han enterado por Ana en 5 días?", ["Cada día: 3, 9, 27…$$a_1 = 3 \\qquad r = 3$$", R`$$S_5 = \dfrac{3 \cdot (3^5 - 1)}{3 - 1} = \dfrac{3 \cdot 242}{2} = 363$$`, "En 5 días se han enterado <b>363 personas</b>."]]],
 o:[[1,2,3]],
 c:[
 ["Suma los 8 primeros términos de $4, 8, 16, 32\\ldots$", ["$$S_8 = \\dfrac{4 \\cdot (2^8 - 1)}{2 - 1} = 4 \\cdot 255 = 1020$$"]],
 ["Suma los 5 primeros términos de $2, 6, 18\\ldots$", ["$$r = 6 : 2 = 3$$","$$S_5 = \\dfrac{2 \\cdot (3^5 - 1)}{3 - 1} = 243 - 1 = 242$$"]],
 ["En una progresión geométrica, $a_1 = 10$ y $r = 2$. Calcula $S_7$.", ["$$S_7 = \\dfrac{10 \\cdot (2^7 - 1)}{2 - 1} = 10 \\cdot 127 = 1270$$"]],
 ["Suma los 6 primeros términos de $3, -6, 12, -24\\ldots$", ["$$r = -6 : 3 = -2 \\qquad (-2)^6 = 64$$","$$S_6 = \\dfrac{3 \\cdot (64 - 1)}{-2 - 1} = \\dfrac{189}{-3} = -63$$"]],
 ["Calcula $1 + 3 + 9 + 27 + \\ldots + 729$.", ["¿Cuántos son? $729 = 3^6$, y el primero es $3^0$: son 7.","$$S_7 = \\dfrac{1 \\cdot (3^7 - 1)}{3 - 1} = \\dfrac{2186}{2} = 1093$$"]],
 ["Ahorro 1 € en enero, 2 € en febrero, 4 € en marzo… ¿Cuánto he ahorrado en total al acabar octubre?", ["Son 8 meses, con $a_1 = 1$ y $r = 2$.$$S_8 = \\dfrac{1 \\cdot (2^8 - 1)}{2 - 1} = 255$$","He ahorrado <b>255 €</b>."]],
 ["Una corredora hace 10 km la primera semana y cada semana un 10 % más. ¿Cuántos kilómetros hace en las 4 primeras semanas?", ["Un 10 % más es multiplicar por 1,1: $r = 1,1$.","$$S_4 = \\dfrac{10 \\cdot (1,1^4 - 1)}{1,1 - 1} = \\dfrac{10 \\cdot 0,4641}{0,1} = 46,41$$","En 4 semanas hace <b>46,41 km</b>."]],
 ["En una progresión geométrica, $r = 2$ y $S_5 = 155$. Halla $a_1$.", ["$$a_1 \\cdot \\dfrac{2^5 - 1}{2 - 1} = 155$$","$$31 \\cdot a_1 = 155$$$$a_1 = 5$$"]]]},
{t:"Mediana exacta y forma de los datos", d:"La mediana con intervalos y la asimetría.",
 f:[
 ["La mediana exacta", R`<p>Dentro del intervalo mediano reparto los datos <b>por igual</b>.</p><p>De 10 a 20 minutos la $N_i$ pasa de 12 a 28. Hay 40 datos y busco el 20.</p><p>Para llegar a 20 faltan 8 de los 16 que hay:</p>$$\dfrac{x}{10} = \dfrac{20 - 12}{28 - 12} = \dfrac{8}{16}$$$$x = 5$$$$Me \approx 10 + 5 = 15 \text{ minutos}$$`],
 ["La forma de los datos", R`<p><b>Simétricos</b>: igual a los dos lados del centro. Media y mediana, casi iguales.</p><p><b>Asimetría positiva</b>: unos pocos datos muy grandes.</p>$$\bar{x} > Me$$<p><b>Asimetría negativa</b>: unos pocos datos muy pequeños.</p>$$\bar{x} < Me$$<p>La <b>curtosis</b> dice si los datos están apiñados en el centro o repartidos.</p>`]],
 e:[
 ["Kilos de basura", "Kilos de basura de 20 familias. Halla la mediana." + TABLA([["kg","[0, 5)","[5, 10)","[10, 15)","[15, 20)"],["$n_i$",2,6,8,4]]), ["Acumulo: 2, 8, 16, 20. La mitad de 20 es 10: está en [10, 15)." + ojiva([0,5,10,15,20], [2,8,16,20], 10, "Me"), R`De 8 a 16 hay 8 familias y faltan 2.$$\dfrac{x}{5} = \dfrac{10 - 8}{16 - 8} = \dfrac{2}{8}$$$$x = 1,25$$`, R`$$Me \approx 10 + 1,25 = 11,25 \text{ kg}$$La mitad de las familias tira menos de <b>11,25 kg</b>.`]],
 ["Minutos de deberes", "Minutos de deberes de 40 alumnos. Halla la mediana." + TABLA([["Minutos","[0, 10)","[10, 20)","[20, 30)","[30, 40)"],["$n_i$",6,10,16,8]]), ["Acumulo: 6, 16, 32, 40. La mitad de 40 es 20: está en [20, 30).", R`$$\dfrac{x}{10} = \dfrac{20 - 16}{32 - 16} = \dfrac{4}{16}$$$$x = 2,5$$`, R`$$Me \approx 20 + 2,5 = 22,5$$La mitad de los alumnos tarda menos de <b>22,5 minutos</b>.`]],
 ["Esperando el autobús", "Minutos esperando el autobús: 0,5; 0,7; 1; 1,2; 1,5; 2; 5; 10. ¿Qué forma tienen los datos?", [R`$$\bar{x} = \dfrac{21,9}{8} \approx 2,74$$$$Me = \dfrac{1,2 + 1,5}{2} = 1,35$$`, "La media es mayor que la mediana, por el 5 y el 10: <b>asimetría positiva</b>."]],
 ["¿Apiñados o repartidos?", "Notas de dos grupos. ¿En cuál están más apiñadas en el centro?" + TABLA([["Grupo A",5,6,6,6,6,7],["Grupo B",2,4,6,6,8,10]]), [R`Los dos tienen la misma media.$$\bar{x}_A = \bar{x}_B = \dfrac{36}{6} = 6$$`, "En el A casi todas son un 6. Están más apiñadas en el <b>grupo A</b>."]]],
 o:[[1,2],[3,4]],
 c:[
 ["Edad de 50 socios de un gimnasio. Halla la mediana." + TABLA([["Años","[10, 20)","[20, 30)","[30, 40)","[40, 50)"],["$n_i$",8,14,20,8]]), ["Acumulo: 8, 22, 42, 50. La mitad de 50 es 25: está en [30, 40).", R`$$\dfrac{x}{10} = \dfrac{25 - 22}{42 - 22} = \dfrac{3}{20}$$$$x = 1,5$$`, "La mitad de los socios tiene menos de <b>31,5 años</b>."]],
 ["Minutos que usan el móvil 24 alumnos por la tarde. Halla la mediana." + TABLA([["Minutos","[0, 30)","[30, 60)","[60, 90)","[90, 120)"],["$n_i$",4,6,8,6]]), ["Acumulo: 4, 10, 18, 24. La mitad de 24 es 12: está en [60, 90).", R`$$\dfrac{x}{30} = \dfrac{12 - 10}{18 - 10} = \dfrac{2}{8}$$$$x = 7,5$$`, "La mitad lo usa menos de <b>67,5 minutos</b>."]],
 [R`Hay 30 datos y el intervalo mediano es [50, 60). Antes de él, $N_i = 12$, y con él, $N_i = 18$. Halla la mediana.`, [R`Busco el 15.$$\dfrac{x}{10} = \dfrac{15 - 12}{18 - 12} = \dfrac{3}{6}$$$$x = 5$$`, R`$$Me \approx 50 + 5 = 55$$`]],
 ["Halla la mediana sin hacer la proporción." + TABLA([["kg","[0, 5)","[5, 10)","[10, 15)","[15, 20)"],["$N_i$",5,15,26,30]]), ["La mitad de 30 es 15, y a 15 se llega justo al acabar [5, 10).", R`$$Me \approx 10 \text{ kg}$$`]],
 I("¿Qué forma tienen los datos?", [[R`$\bar{x} = 7,2 \quad Me = 5$`,"$7,2 > 5$: asimetría <b>positiva</b>"],[R`$\bar{x} = 5,1 \quad Me = 5,1$`,"Iguales: <b>simétricos</b>"],[R`$\bar{x} = 6 \quad Me = 7,5$`,"$6 < 7,5$: asimetría <b>negativa</b>"]]),
 ["Hermanos y primos de 9 alumnos: 2, 3, 3, 4, 4, 4, 5, 5, 6. ¿Qué forma tienen los datos?", [R`$$\bar{x} = \dfrac{36}{9} = 4 \qquad Me = 4$$`, "La media y la mediana son iguales: son <b>simétricos</b>."]],
 ["Notas de 9 alumnos: 1, 3, 7, 8, 8, 9, 9, 9, 9. ¿Qué forma tienen los datos?", [R`$$\bar{x} = \dfrac{63}{9} = 7 \qquad Me = 8$$`, "La media es menor, por el 1 y el 3: <b>asimetría negativa</b>."]],
 ["En una empresa, 9 personas ganan 1400 € y la directora, 6400 €. ¿Qué forma tienen los sueldos? ¿Qué explica mejor lo que se gana allí, la media o la mediana?", [R`$$\bar{x} = \dfrac{9 \cdot 1400 + 6400}{10} = \dfrac{19\,000}{10} = 1900$$$$Me = 1400$$`, "La media es mayor: <b>asimetría positiva</b>. Lo explica mejor <b>la mediana</b>, 1400 €: nadie gana 1900 €."]]]}
]);
TEMA.control = null; TEMA.num = 14;
})();
