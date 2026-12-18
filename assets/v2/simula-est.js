/* Simuladores paso a paso para la pizarra (Estadística 2.º y 3.º ESO).
   EST.simCasio({modelo:"nueva"|"antigua", datos:"sueltos"|"frec", curso:2|3})
     la CASIO dibujada: en cada paso se ilumina la tecla que hay que pulsar y la pantalla cambia.
     nueva = fx-991 SP CW (pantalla con iconos, tecla HOME); antigua = fx-570 / 991 SP X II (tecla MENU).
   EST.simExcel({parte:"medidas"|"tabla", curso:2|3})
     la hoja de cálculo desde cero: celdas, fórmulas, arrastrar, la tabla de frecuencias y el gráfico.
   Botones ◀ ▶ y «Desde el principio» debajo. En proyectar, la barra espaciadora también avanza.
   El dibujo de la calculadora es simplificado: solo las teclas que se usan, en su zona. */
(function(){
if(!window.EST) window.EST = {};
const REG = {}; let N = 0;
const F = x => typeof x === "number" ? String(+x.toPrecision(10)).replace(".", ",") : x;
const esc = t => String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");

/* ---------- La calculadora ---------- */
const TECLAS = {
  nueva:  { arriba:["SHIFT","HOME","SETTINGS","CATALOG","TOOLS","BACK"], centro:"OK",
            num:[["7","8","9","DEL","AC"],["4","5","6","×","÷"],["1","2","3","+","−"],["0",",","×10ˣ","Ans","EXE"]],
            nombre:"CASIO fx-991 SP CW (la nueva)" },
  antigua:{ arriba:["SHIFT","ALPHA","OPTN","MENU"], centro:"",
            num:[["7","8","9","DEL","AC"],["4","5","6","×","÷"],["1","2","3","+","−"],["0",",","×10ˣ","Ans","="]],
            nombre:"CASIO fx-570 / 991 SP X II (la antigua)" }
};
function tecla(t, luces){
  const k = luces.indexOf(t), on = k >= 0;
  const n = on && luces.length > 1 ? `<i>${k+1}</i>` : "";
  const cls = ["tk", on ? "on" : "", /^[0-9,]$/.test(t) ? "dig" : "", (t==="EXE"||t==="=") ? "exe" : "", t==="AC"||t==="DEL" ? "ac" : ""].filter(Boolean).join(" ");
  return `<span class="${cls}">${t}${n}</span>`;
}
function pantalla(p){
  if(!p) return "";
  if(p.t === "texto") return p.l.map(x=>`<div>${esc(x)}</div>`).join("");
  if(p.t === "iconos") return `<div class="sc-ic">${p.items.map((x,i)=>`<span${i===p.sel?' class="sel"':""}>${esc(x)}</span>`).join("")}</div>`;
  if(p.t === "menu") return (p.titulo?`<div class="sc-tit">${esc(p.titulo)}</div>`:"") + p.items.map((x,i)=>`<div class="sc-it${i===p.sel?" sel":""}">${esc(x)}</div>`).join("");
  if(p.t === "tabla"){
    const ini = Math.max(0, Math.min(p.filas.length, (p.cur ? p.cur[0] : p.filas.length)) - 3);
    let h = `<table class="sc-t"><tr><th></th>${p.cols.map(c=>`<th>${c}</th>`).join("")}</tr>`;
    for(let r = ini; r < ini + 4; r++){
      const f = p.filas[r] || [];
      h += `<tr><th>${r+1}</th>${p.cols.map((c,j)=>`<td${p.cur && p.cur[0]===r && p.cur[1]===j ? ' class="cur"' : ""}>${f[j]!==undefined ? F(f[j]) : ""}</td>`).join("")}</tr>`;
    }
    return h + "</table>";
  }
  if(p.t === "lista") return (p.titulo?`<div class="sc-tit">${esc(p.titulo)}</div>`:"") + p.items.map(([a,b],i)=>`<div class="sc-li${p.luz && p.luz.includes(i)?" luz":""}"><span>${a}</span><b>${F(b)}</b></div>`).join("");
  return "";
}
function casio(m, luces, p){
  const T = TECLAS[m];
  const pad = `<div class="tk-pad">${["▲","◀","▶","▼"].map(f=>`<span class="tk-f f${"▲◀▶▼".indexOf(f)}${luces.includes(f)?" on":""}">${f}${luces.includes(f)&&luces.length>1?`<i>${luces.indexOf(f)+1}</i>`:""}</span>`).join("")}${T.centro?tecla(T.centro, luces).replace('class="tk','class="tk tk-ok'):'<span class="tk-c"></span>'}</div>`;
  return `<div class="casio ${m}"><div class="cs-marca">CASIO <small>${m==="nueva"?"ClassWiz CW":"ClassWiz X"}</small></div>
    <div class="cs-pant">${pantalla(p)}</div>
    <div class="cs-fun"><div class="cs-arr">${T.arriba.map(t=>tecla(t, luces)).join("")}</div>${pad}</div>
    <div class="cs-num">${T.num.map(f=>f.map(t=>tecla(t, luces)).join("")).join("")}</div>
    <div class="cs-nota">Dibujo simplificado: solo las teclas que usamos.</div></div>`;
}

const SUELTOS = [4,5,5,6,7,7,7,9], VAL = [0,1,2,3,4], FREC = [3,9,5,2,1];
const RES = {
  sueltos:{ p1:[["x̄",6.25],["Σx",50],["Σx²",330],["σ²x",2.1875]], p2:[["σx",1.479019946],["s²x",2.5],["sx",1.58113883],["n",8]], p3:[["min(x)",4],["Q₁",5],["Med",6.5],["Q₃",7],["max(x)",9]] },
  frec:   { p1:[["x̄",1.45],["Σx",29],["Σx²",63],["σ²x",1.0475]], p2:[["σx",1.023474475],["s²x",1.102631579],["sx",1.050062655],["n",20]], p3:[["min(x)",0],["Q₁",1],["Med",1],["Q₃",2],["max(x)",4]] }
};

function pasosCasio(o){
  const nueva = o.modelo === "nueva", frec = o.datos === "frec", c2 = o.curso === 2;
  const OK = nueva ? "OK" : "=", ENT = nueva ? "EXE" : "=";
  const cols = frec ? ["x","Frec"] : ["x"];
  const P = [];
  const add = (teclas, p, txt) => P.push({teclas, p, txt});
  const enun = frec
    ? {t:"texto", l:["Coches por familia","x:  0  1  2  3  4","nᵢ: 3  9  5  2  1"]}
    : {t:"texto", l:["Kilos de basura","de 8 casas:","4 5 5 6 7 7 7 9"]};
  add([], enun, frec
    ? "Vamos a calcular la media y la desviación típica de una <b>tabla con frecuencias</b>: coches por familia en 20 familias. 3 familias tienen 0 coches, 9 tienen 1… Pulsa ▶ para el primer paso."
    : "Vamos a calcular la media, la mediana y la desviación típica de 8 datos: <b>4, 5, 5, 6, 7, 7, 7, 9</b> (kilos de basura de 8 casas). Pulsa ▶ para el primer paso.");

  if(!nueva && frec){ /* en la antigua, la columna Frec se activa ANTES de escribir */
    add(["SHIFT","MENU"], {t:"menu", titulo:"CONFIGURACIÓN", items:["1:Entrada/Salida","2:Unidad angular","3:Formato número","4:…"], sel:-1},
      "<b>Antes de nada</b>, hay que poner la columna de las frecuencias. Pulsa <b>SHIFT</b> y después <b>MENU</b> (encima pone SET UP): sale la configuración.");
    add(["▼"], {t:"menu", titulo:"CONFIGURACIÓN", items:["1:Resultado fracción","2:Complejos","3:Estadística","4:Hoja de cálculo"], sel:2},
      "Baja con <b>▼</b> hasta que veas <b>Estadística</b>.");
    add(["3"], {t:"menu", titulo:"¿Frecuencia?", items:["1:Activar","2:Desactivar"], sel:0},
      "Pulsa el número que tiene Estadística (aquí, el 3). Pregunta: ¿Frecuencia?");
    add(["1"], {t:"texto", l:["Frecuencia: activada"]},
      "Pulsa <b>1</b> (Activar). Hazlo siempre antes de escribir los datos: si lo cambias después, se borran.");
  }
  if(nueva){
    add(["HOME"], {t:"iconos", items:["Calcular","Estadística","Distribución","Hoja de cálculo","Tabla","Ecuación"], sel:0},
      "Pulsa <b>HOME</b> (la casita). Salen los iconos de las aplicaciones.");
    add(["▶"], {t:"iconos", items:["Calcular","Estadística","Distribución","Hoja de cálculo","Tabla","Ecuación"], sel:1},
      "Con las <b>flechas</b>, mueve el recuadro hasta el icono <b>Estadística</b>.");
    add(["OK"], {t:"menu", items:["1-Variable","2-Variables"], sel:0},
      "Pulsa <b>OK</b>. Sale un menú: deja marcado <b>1-Variable</b> (estudiamos una sola variable).");
    add(["OK"], {t:"tabla", cols:["x"], filas:[], cur:[0,0]},
      "Pulsa <b>OK</b> otra vez. Aparece la <b>tabla vacía</b>: en la columna x van los datos.");
    if(frec){
      add(["TOOLS"], {t:"menu", titulo:"TOOLS", items:["Frecuencia","…"], sel:0},
        "Como los datos vienen con frecuencias, pulsa <b>TOOLS</b>. Marca <b>Frecuencia</b> y pulsa OK.");
      add(["▼","OK"], {t:"menu", titulo:"Frecuencia", items:["Off","On"], sel:1},
        "Baja a <b>On</b> y pulsa <b>OK</b>. Ojo: si lo cambias cuando ya hay datos, se borran.");
      add(["BACK"], {t:"tabla", cols:["x","Frec"], filas:[], cur:[0,0]},
        "Pulsa <b>BACK</b> para volver a la tabla: ahora tiene <b>dos columnas</b>, x y Frec.");
    }
  } else {
    add(["MENU"], {t:"iconos", items:["1:Calcular","2:Complejos","3:Base-N","4:Matrices","5:Vectores","6:Estadística","7:Distribución","8:Hoja de cálculo","9:Tabla"], sel:-1},
      "Pulsa <b>MENU</b>. Salen los modos, cada uno con su número.");
    add(["6"], {t:"menu", titulo:"Selección tipo", items:["1:1-Variable","2:y=a+bx","3:y=a+bx+cx²","4:…"], sel:0},
      "Pulsa <b>6</b> (Estadística). Sale «Selección tipo».");
    add(["1"], {t:"tabla", cols:cols, filas:[], cur:[0,0]},
      "Pulsa <b>1</b> (1-Variable). Aparece la <b>tabla vacía</b>"+(frec?": columna x y columna Frec.":": en la columna x van los datos."));
  }

  if(frec){
    const xs = VAL.map(v=>[v, 1]);
    add(["0",ENT], {t:"tabla", cols, filas:[[0,1]], cur:[1,0]},
      `En la columna x escribe el primer valor: <b>0</b> y pulsa <b>${ENT}</b>. El cursor baja solo. (En Frec sale un 1: lo cambiamos después.)`);
    add([], {t:"tabla", cols, filas:xs, cur:[5,0]},
      `Igual con los demás valores: <b>1</b> ${ENT}, <b>2</b> ${ENT}, <b>3</b> ${ENT}, <b>4</b> ${ENT}.`);
    add(["▶","▲"], {t:"tabla", cols, filas:xs, cur:[0,1]},
      "Ve con <b>▶</b> a la columna Frec y sube con <b>▲</b> hasta la fila 1.");
    add(["3",ENT], {t:"tabla", cols, filas:VAL.map((v,i)=>[v, i===0?3:1]), cur:[1,1]},
      `Escribe <b>3</b> y <b>${ENT}</b>: el 0 se repite 3 veces.`);
    add([], {t:"tabla", cols, filas:VAL.map((v,i)=>[v, FREC[i]]), cur:[4,1]},
      `Igual con las demás frecuencias: <b>9</b> ${ENT}, <b>5</b> ${ENT}, <b>2</b> ${ENT}, <b>1</b> ${ENT}. Comprueba que cada valor tiene al lado su frecuencia.`);
  } else {
    add(["4",ENT], {t:"tabla", cols, filas:[[4]], cur:[1,0]},
      `Escribe <b>4</b> y pulsa <b>${ENT}</b>. El dato entra en la fila 1 y el cursor baja solo.`);
    add(["5",ENT], {t:"tabla", cols, filas:[[4],[5]], cur:[2,0]},
      `Escribe <b>5</b> y <b>${ENT}</b>. Uno cada vez, aunque se repitan.`);
    add([], {t:"tabla", cols, filas:SUELTOS.map(v=>[v]), cur:[8,0]},
      `Igual con los demás: 5, 6, 7, 7, 7, 9, cada uno y <b>${ENT}</b>. Si te equivocas, ve con las flechas a esa casilla y escríbelo otra vez.`);
    add([], {t:"tabla", cols, filas:SUELTOS.map(v=>[v]), cur:[7,0]},
      "<b>Comprueba</b>: la última fila es la 8, porque hay 8 datos. Si sale otro número, falta o sobra un dato.");
  }

  const R = RES[o.datos];
  if(nueva){
    add(["OK"], {t:"menu", items:["Parámetros 1-Var","…"], sel:0},
      "Con todos los datos escritos, pulsa <b>OK</b>. Sale un menú: marca <b>Parámetros 1-Var</b>.");
    add(["OK"], {t:"lista", items:R.p1, luz:[0]}, "Pulsa <b>OK</b>. Salen los resultados. <b>x̄</b> es la media.");
  } else {
    add(["OPTN"], {t:"menu", items:["Seleccionar tipo","Editor","Cálc 1-variable","…"], sel:-1},
      "Con todos los datos escritos, pulsa <b>OPTN</b>. Sale un menú.");
    add(["▼","="], {t:"lista", items:R.p1, luz:[0]},
      "Baja con <b>▼</b> hasta <b>Cálc 1-variable</b> y pulsa <b>=</b>. Salen los resultados. <b>x̄</b> es la media.");
  }
  add(["▼"], {t:"lista", items:R.p2, luz:[0,3]},
    "Baja con <b>▼</b>. <b>σx</b> es nuestra desviación típica. <b>sx</b> no la usamos (es la de una muestra). <b>n</b> es cuántos datos hay"+(frec?": tiene que salir 20.":"."));
  add(["▼"], {t:"lista", items:R.p3, luz:[2]},
    "Sigue bajando: el dato menor (min), "+(c2?"los cuartiles (en 2.º no los usamos), ":"los cuartiles, ")+"la <b>mediana</b> (Med) y el dato mayor (max).");
  add([], {t:"lista", items:R.p3, luz:[0,2,4]}, frec
    ? "Se apunta: <b>x̄ = 1,45</b> coches y <b>σx ≈ 1,02</b>, igual que a mano. Si n no sale 20, falta alguna frecuencia."
    : "Se apunta: <b>x̄ = 6,25</b> kg, <b>Me = 6,5</b> kg y <b>σx ≈ 1,48</b> kg. El rango no sale: se resta, 9 − 4 = 5 kg. La moda tampoco: se mira en los datos (el 7 sale 3 veces).");
  return P;
}

/* ---------- La hoja de cálculo ---------- */
const COLS = ["A","B","C","D","E"];
function pasosExcel(o){
  const c3 = o.curso === 3, P = [];
  let cel = {}, form = {};
  const add = (cambia, x) => { cel = Object.assign({}, cel, cambia||{}); if(x.barra && x.sel) form = Object.assign({}, form, {[x.sel]:x.barra}); P.push(Object.assign({cel:Object.assign({}, cel), form}, x)); };
  const datos = {}; SUELTOS.forEach((v,i)=>datos["A"+(i+2)] = v);
  if(o.parte === "medidas"){
    add({}, {sel:"B3", txt:"Esto es una <b>hoja de cálculo</b> (Excel u Hojas de cálculo de Google). Las columnas tienen letras y las filas números. Cada casilla es una <b>celda</b> y se llama por su columna y su fila: la marcada es la <b>B3</b>."});
    add({}, {sel:"A1", txt:"Haz <b>clic</b> en la celda <b>A1</b>. Arriba, en la barra, se ve lo que hay dentro de la celda marcada."});
    add({A1:"kilos"}, {sel:"A2", txt:"Escribe el nombre de la variable, <b>kilos</b>, y pulsa <b>Intro</b>. La celda marcada baja sola a A2."});
    add({A2:4}, {sel:"A3", txt:"Escribe el primer dato, <b>4</b>, e <b>Intro</b>. Un dato en cada fila."});
    add(datos, {sel:"A10", txt:"Igual con todos: 5, 5, 6, 7, 7, 7, 9, cada uno e Intro. Los datos quedan de <b>A2 a A9</b>. Los decimales, con coma: 12,5."});
    add({C1:"media"}, {sel:"D1", txt:"Al lado escribimos qué calculamos. En <b>C1</b> escribe <b>media</b>, e Intro. Ahora haz clic en <b>D1</b>."});
    const f = (celda, texto, rango, valor, txt1, txt2, nombre, celdaNombre) => {
      add(nombre ? {[celdaNombre]:nombre} : {}, {sel:celda, escribe:texto, rango, rango2:celda==="D7"?"D1":"", txt:txt1});
      add({[celda]:valor}, {sel:celda, barra:texto, txt:txt2});
    };
    f("D1","=PROMEDIO(A2:A9)","A2:A9",6.25,
      "Escribe <b>=PROMEDIO(A2:A9)</b>. Toda fórmula empieza por <b>=</b>. <b>A2:A9</b> quiere decir «de A2 a A9»: la hoja los marca en color.",
      "Pulsa <b>Intro</b>: en la celda sale el resultado, <b>6,25</b>. La fórmula sigue dentro: se ve arriba al marcar la celda.");
    f("D2","=MEDIANA(A2:A9)","A2:A9",6.5,"En C2 escribe <b>mediana</b>. En D2: <b>=MEDIANA(A2:A9)</b>.","Intro: la mediana es <b>6,5</b>.","mediana","C2");
    f("D3","=MODA(A2:A9)","A2:A9",7,"En C3, <b>moda</b>. En D3: <b>=MODA(A2:A9)</b>.","Intro: la moda es <b>7</b>.","moda","C3");
    f("D4","=MAX(A2:A9)-MIN(A2:A9)","A2:A9",5,"En C4, <b>rango</b>. En D4: <b>=MAX(A2:A9)-MIN(A2:A9)</b>, el mayor menos el menor.","Intro: el rango es <b>5</b>.","rango","C4");
    f("D5","=CONTAR(A2:A9)","A2:A9",8,"En C5, <b>N</b>. En D5: <b>=CONTAR(A2:A9)</b>, cuántos datos hay.","Intro: <b>8</b>. Si no sale el número de datos que tienes, alguno está mal escrito (por ejemplo, con punto en vez de coma).","N","C5");
    if(c3){
      f("D6","=DESVESTP(A2:A9)","A2:A9",1.479019946,"En C6, <b>σ</b>. En D6: <b>=DESVESTP(A2:A9)</b>, con la <b>P</b> al final: la de la población, la nuestra.","Intro: <b>σ ≈ 1,48</b>, como la σx de la calculadora.","σ","C6");
      f("D7","=D6/D1","D6:D6",0.236643191,"En C7, <b>CV</b>. En D7: <b>=D6/D1</b>: se puede usar una celda que ya tiene un resultado (σ entre la media).","Intro: <b>CV ≈ 0,24</b>, menos de 0,30: dispersión pequeña.","CV","C7");
    }
    add({}, {sel:"D1", txt:"Hecho: las medidas, cada una con su nombre al lado. Si cambias un dato de la columna A, todos los resultados cambian solos."});
  } else {
    add(Object.assign({A1:"kilos"}, datos), {sel:"A1", txt:"Partimos de los datos en la columna A (de A2 a A9), como en la lámina anterior. Ahora la <b>tabla de frecuencias</b>."});
    add({C1:"valor", D1:"nᵢ"}, {sel:"C2", txt:"En <b>C1</b> escribe <b>valor</b> y en <b>D1</b>, <b>nᵢ</b>."});
    add({C2:4,C3:5,C4:6,C5:7,C6:9}, {sel:"D2", txt:"En la columna C escribe los valores <b>sin repetir</b>, de menor a mayor: 4, 5, 6, 7, 9."});
    add({}, {sel:"D2", escribe:"=CONTAR.SI($A$2:$A$9;C2)", rango:"A2:A9", rango2:"C2", txt:"En <b>D2</b> escribe <b>=CONTAR.SI($A$2:$A$9;C2)</b>: cuenta cuántas veces sale en A2:A9 lo que hay en C2. Las dos partes se separan con <b>punto y coma</b>."});
    add({D2:1}, {sel:"D2", barra:"=CONTAR.SI($A$2:$A$9;C2)", txt:"Intro: sale <b>1</b> (el 4 sale una vez)."});
    add({}, {sel:"D2", asa:true, txt:"Ahora <b>arrastrar</b>: marca D2, pon el ratón en el <b>cuadradito</b> de la esquina de abajo a la derecha (sale una cruz negra) y arrástralo hasta <b>D6</b>."});
    add({D3:2,D4:1,D5:3,D6:1}, {sel:"D5", barra:"=CONTAR.SI($A$2:$A$9;C5)", rango:"A2:A9", rango2:"C5", txt:"Ya están todas las nᵢ. Mira la fórmula de D5: ha cambiado <b>C2 por C5</b>, pero <b>$A$2:$A$9 no se mueve</b>. Para eso son los <b>$</b>: dejan quietos los datos."});
    add({E1:"%"}, {sel:"E2", escribe:"=D2/CONTAR($A$2:$A$9)", rango:"D2", txt:"En E1 escribe <b>%</b>. En E2: <b>=D2/CONTAR($A$2:$A$9)</b>, la nᵢ entre el total."});
    add({E2:"12,5 %",E3:"25 %",E4:"12,5 %",E5:"37,5 %",E6:"12,5 %"}, {sel:"E2", barra:"=D2/CONTAR($A$2:$A$9)", menu:"Inicio", txt:"Intro, arrastra hasta E6 y dale el formato de porcentaje: <b>Inicio → %</b>. Suman el 100 %."});
    add({}, {selRango:"C1:D6", txt:"Para el gráfico, marca las columnas de los <b>valores</b> y las <b>nᵢ</b>: haz clic en C1 y, sin soltar, arrastra hasta D6."});
    add({}, {selRango:"C1:D6", menu:"Insertar", grafico:true, txt:"<b>Insertar → Gráfico → Columnas</b> (en Excel, Insertar → Gráficos recomendados). Ponle <b>título</b> y nombre a los ejes. Si salen dos series de barras, deja vacía la celda C1 y vuelve a insertarlo."});
  }
  return P;
}
function celdas(rango){ /* "A2:A9" -> Set de celdas */
  const s = new Set(); if(!rango) return s;
  const [a, b] = rango.split(":"); const c1 = a.charCodeAt(0), r1 = +a.slice(1), c2 = (b||a).charCodeAt(0), r2 = +(b||a).slice(1);
  for(let c = c1; c <= c2; c++) for(let r = r1; r <= r2; r++) s.add(String.fromCharCode(c)+r);
  return s;
}
function hoja(p){
  const r1 = celdas(p.rango), r2 = celdas(p.rango2), selR = celdas(p.selRango);
  const barra = p.escribe || p.barra || (p.sel && p.form[p.sel]) || (p.sel && p.cel[p.sel] !== undefined ? F(p.cel[p.sel]) : "");
  const menu = ["Archivo","Inicio","Insertar","Fórmulas","Datos"].map(m=>`<span${p.menu===m?' class="on"':""}>${m}</span>`).join("");
  let h = `<div class="xl"><div class="xl-menu">${menu}</div><div class="xl-barra"><b>${p.sel||(p.selRango||"").split(":")[0]}</b><i>fx</i><span>${esc(barra)}</span></div><table class="xl-t"><tr><th></th>${COLS.map(c=>`<th>${c}</th>`).join("")}</tr>`;
  for(let r = 1; r <= 10; r++){
    h += `<tr><th>${r}</th>`;
    for(const c of COLS){
      const id = c + r, v = p.cel[id];
      let txt = v === undefined ? "" : F(v);
      if(p.escribe && id === p.sel) txt = esc(p.escribe);
      const cls = [id===p.sel?"sel":"", r1.has(id)?"r1":"", r2.has(id)?"r2":"", selR.has(id)?"sr":"", typeof v==="number"||/%$/.test(v||"")?"num":"", p.asa&&id===p.sel?"asa":""].filter(Boolean).join(" ");
      h += `<td${cls?` class="${cls}"`:""}>${txt}</td>`;
    }
    h += "</tr>";
  }
  h += "</table>";
  if(p.grafico){
    const v = [1,2,1,3,1], L = [4,5,6,7,9];
    h += `<svg class="xl-gr" viewBox="0 0 220 150" role="img" aria-label="Gráfico de columnas"><text x="110" y="14" text-anchor="middle" font-size="11" font-weight="700">Kilos de basura</text>${v.map((n,i)=>`<rect x="${32+i*36}" y="${128-n*30}" width="24" height="${n*30}" fill="#2f6fd6"/><text x="${44+i*36}" y="141" text-anchor="middle" font-size="10">${L[i]}</text>`).join("")}<line x1="26" y1="128" x2="210" y2="128" stroke="#555"/><line x1="26" y1="20" x2="26" y2="128" stroke="#555"/>${[0,1,2,3].map(n=>`<text x="20" y="${131-n*30}" text-anchor="end" font-size="9">${n}</text>`).join("")}</svg>`;
  }
  return h + "</div>";
}

/* ---------- El paso a paso ---------- */
function pintar(id, i){
  const o = REG[id], P = o.pasos, p = P[i], S = P.length - 1;
  const aparato = o.tipo === "casio" ? casio(o.modelo, p.teclas, p.p) : hoja(p);
  return `<div class="sim-cuerpo"><div class="sim-ap">${aparato}</div><div class="sim-txt"><div class="sim-num">${i===0?"Empezamos":"Paso "+i+" de "+S}</div><p>${p.txt}</p></div></div>
    <div class="dz-ctl sim-ctl"><button type="button" class="sim-ant" aria-label="Paso anterior"${i===0?" disabled":""}>◀</button><span class="dz-n">${i} / ${S}</span><button type="button" class="sim-sig" aria-label="Paso siguiente"${i===S?" disabled":""}>▶</button><button type="button" class="sim-ini">Desde el principio</button></div>`;
}
function nuevo(o){ const id = "sim" + (++N); REG[id] = o; return `<div class="sim" data-id="${id}" data-i="0" data-s="${o.pasos.length-1}">${pintar(id, 0)}</div>`; }
EST.simCasio = o => nuevo({tipo:"casio", modelo:o.modelo, pasos:pasosCasio(o)});
EST.simExcel = o => nuevo({tipo:"excel", pasos:pasosExcel(o)});

function ir(box, i){
  const id = box.dataset.id, S = REG[id].pasos.length - 1; i = Math.max(0, Math.min(S, i));
  box.dataset.i = i; box.innerHTML = pintar(id, i);
}
document.addEventListener("click", e=>{
  const b = e.target.closest(".sim"); if(!b || !REG[b.dataset.id]) return;
  const i = +b.dataset.i;
  if(e.target.closest(".sim-sig")) ir(b, i + 1);
  else if(e.target.closest(".sim-ant")) ir(b, i - 1);
  else if(e.target.closest(".sim-ini")) ir(b, 0);
  else return;
  e.stopPropagation();
});
const avPrev = EST.avanza;
EST.avanza = function(raiz){ /* barra espaciadora en proyectar */
  const box = [...(raiz||document).querySelectorAll(".sim")].find(b=>REG[b.dataset.id] && +b.dataset.i < +b.dataset.s && b.offsetParent !== null);
  if(box){ ir(box, +box.dataset.i + 1); return true; }
  return avPrev ? avPrev(raiz) : false;
};

const css = `
.sim{margin:.4em auto;max-width:100%}
.sim-cuerpo{display:flex;gap:1.2em;align-items:flex-start;justify-content:center;flex-wrap:wrap}
.sim-ap{flex:0 0 auto}
.sim-txt{flex:1 1 16em;max-width:30em;font-size:1.15em;line-height:1.45}
.sim-txt p{margin:.2em 0}
.sim-num{font:800 .8em var(--f-b,sans-serif);color:#1c3dc2;text-transform:uppercase;letter-spacing:.04em}
.sim-ctl .sim-sig{background:#1c3dc2;color:#fff}
.sim-ctl button{font:800 .85em var(--f-b,sans-serif);border:2px solid #1c3dc2;background:#fff;color:#1c3dc2;border-radius:8px;padding:.15em .55em;cursor:pointer}
.sim-ctl button:disabled{opacity:.3;cursor:default}
.casio{width:15.5em;background:linear-gradient(#3b4250,#262b35);border-radius:1.1em 1.1em 1.6em 1.6em;padding:.7em .7em .5em;color:#fff;font:700 .8em var(--f-b,sans-serif);box-shadow:0 .3em .8em rgba(0,0,0,.25)}
.casio.nueva{background:linear-gradient(#f4f5f7,#dfe2e7);color:#222}
.cs-marca{font:800 .95em var(--f-d,sans-serif);letter-spacing:.08em;margin:0 .2em .35em}
.cs-marca small{font-weight:600;letter-spacing:0;opacity:.7}
.cs-pant{background:#c9d7b8;color:#1b2414;border-radius:.4em;border:.25em solid #59606c;min-height:7.8em;padding:.35em .5em;font:600 1.05em "Courier New",monospace;line-height:1.35;overflow:hidden}
.nueva .cs-pant{background:#e9f0f4;border-color:#9aa3ad}
.sc-tit{font-weight:800;border-bottom:1px solid currentColor;margin-bottom:.15em}
.sc-it,.sc-ic span{padding:0 .25em;border-radius:.2em}
.sc-it.sel,.sc-ic span.sel{background:#1b2414;color:#e9f0f4}
.sc-ic{display:grid;grid-template-columns:1fr 1fr;gap:.1em .3em;font-size:.74em}
.sc-li{display:flex;justify-content:space-between;gap:.6em}
.sc-li.luz{background:#fde68a;border-radius:.2em}
.sc-t{border-collapse:collapse;width:100%}
.sc-t th,.sc-t td{border:1px solid rgba(0,0,0,.35);padding:0 .3em;text-align:right;font-weight:600}
.sc-t th{font-weight:800;text-align:center}
.sc-t td.cur{outline:2px solid #1b2414;background:#fff8}
.cs-fun{display:flex;align-items:center;justify-content:space-between;gap:.4em;margin:.6em 0 .45em}
.cs-arr{display:grid;grid-template-columns:repeat(2,auto);gap:.3em}
.tk-pad{position:relative;width:5.6em;height:5.6em;border-radius:50%;background:rgba(0,0,0,.18);flex:0 0 auto}
.tk-f{position:absolute;width:1.7em;height:1.7em;display:grid;place-items:center;border-radius:50%;font-size:.95em}
.tk-f.f0{top:.1em;left:1.95em}.tk-f.f3{bottom:.1em;left:1.95em}.tk-f.f1{left:.1em;top:1.95em}.tk-f.f2{right:.1em;top:1.95em}
.tk-pad .tk-ok{position:absolute;left:1.55em;top:1.55em;width:2.5em;height:2.5em;border-radius:50%;padding:0;display:grid;place-items:center}
.tk-c{position:absolute;left:1.9em;top:1.9em;width:1.8em;height:1.8em;border-radius:50%;background:rgba(0,0,0,.2)}
.cs-num{display:grid;grid-template-columns:repeat(5,1fr);gap:.35em}
.tk{position:relative;display:inline-grid;place-items:center;min-width:2.6em;height:1.75em;padding:0 .2em;border-radius:.45em;background:#4a5262;color:#fff;font-size:.82em;box-shadow:0 .15em 0 rgba(0,0,0,.35)}
.nueva .tk{background:#fff;color:#222;border:1px solid #b9bfc8}
.tk.dig{background:#eef0f3;color:#111;font-size:1em}
.nueva .tk.dig{background:#fff}
.tk.ac{background:#e07a2e;color:#fff}
.tk.exe{background:#2f6fd6;color:#fff}
.cs-num .tk{min-width:0;height:2em}
.cs-arr .tk{font-size:.7em;min-width:3.4em}
.tk.on,.tk-f.on{background:#fde047!important;color:#111!important;box-shadow:0 0 0 .2em #f59e0b,0 0 1em #fbbf24;animation:simLuz 1s ease-in-out infinite alternate;z-index:1}
.tk i,.tk-f i{position:absolute;top:-.8em;right:-.6em;background:#dc2626;color:#fff;font-style:normal;font-size:.75em;border-radius:50%;width:1.4em;height:1.4em;display:grid;place-items:center}
@keyframes simLuz{to{box-shadow:0 0 0 .3em #f59e0b,0 0 1.6em #fbbf24}}
.cs-nota{font-size:.7em;opacity:.7;margin-top:.5em;text-align:center}
.xl{font:600 .85em var(--f-b,sans-serif);border:1px solid #b7bcc4;border-radius:.4em;overflow:hidden;background:#fff;color:#222;max-width:100%;position:relative}
.xl-menu{display:flex;gap:.2em;background:#1f7244;color:#fff;padding:.25em .4em}
.xl-menu span{padding:.05em .5em;border-radius:.3em}
.xl-menu span.on{background:#fde047;color:#111;box-shadow:0 0 0 .15em #f59e0b}
.xl-barra{display:flex;gap:.5em;align-items:center;border-bottom:1px solid #ccc;padding:.2em .4em;min-height:1.6em}
.xl-barra b{min-width:3em;border-right:1px solid #ccc}
.xl-barra i{color:#777}
.xl-barra span{font-family:"Courier New",monospace;font-weight:700;color:#1c3dc2}
.xl-t{border-collapse:collapse}
.xl-t th{background:#f0f1f3;color:#555;font-weight:700;border:1px solid #d5d8dc;padding:.1em .4em}
.xl-t td{border:1px solid #e1e3e6;min-width:5.2em;height:1.55em;padding:0 .35em;white-space:nowrap;position:relative}
.xl-t td.num{text-align:right}
.xl-t td.sel{outline:2.5px solid #1f7244;outline-offset:-2px;background:#eaf6ee}
.xl-t td.r1{background:#dbeafe;box-shadow:inset 0 0 0 1.5px #2563eb}
.xl-t td.r2{background:#fee2e2;box-shadow:inset 0 0 0 1.5px #dc2626}
.xl-t td.sr{background:#e5e7eb}
.xl-t td.asa::after{content:"";position:absolute;right:-4px;bottom:-4px;width:8px;height:8px;background:#1f7244;border:1px solid #fff;animation:simLuz 1s infinite alternate;box-shadow:0 0 0 .2em #f59e0b}
.xl-gr{position:absolute;right:.4em;bottom:.4em;width:15em;background:#fff;border:1px solid #bbb;border-radius:.3em;box-shadow:0 .2em .6em rgba(0,0,0,.2)}
@media (max-width:700px){.casio{font-size:.72em}.sim-txt{font-size:1em}}
`;
const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
})();
