/* 2.º ESO · Sistemas de ecuaciones: las fichas y los ejercicios que llevan detrás (ver assets/v2/tema-contenido.js) */
(function(){
const R = String.raw, A = window.ALG, S = A.sis;
window.CARPETA = {
1: [
 {t:"Sustitución e igualación", d:"L1 L2 L3 T2 T3 T5",
  h:R`<p>Un <b>sistema</b> son dos ecuaciones con dos incógnitas. La <b>solución</b> son dos números, x e y, que cumplen las dos a la vez.</p><div class="tc-par"><div><b>Sustitución</b><p>Si una letra lleva 1 o −1: la despejo y la sustituyo en la otra ecuación.</p><div class="tc-ej"><p>${S("x + y = 5","2x - y = 1")}</p>$$y = 5 - x$$$$2x - (5 - x) = 1$$$$3x = 6 \Rightarrow x = 2$$$$y = 5 - 2 = 3$$</div></div><div><b>Igualación</b><p>Si la misma letra es fácil de despejar en las dos: la despejo e igualo.</p><div class="tc-ej"><p>${S("x + y = 5","2x - y = 1")}</p>$$y = 5 - x \qquad y = 2x - 1$$$$5 - x = 2x - 1$$$$6 = 3x \Rightarrow x = 2$$$$y = 5 - 2 = 3$$</div></div></div><p class="tc-ojo">Al sustituir, paréntesis: $2x - (5 - x) = 2x - 5 + x$</p>`},
 {t:"Reducción y gráfica", d:"L4 C4 L5 T1 T4 T6",
  h:R`<div class="tc-par"><div><b>Reducción</b><p>Si una letra tiene coeficientes opuestos, sumo las ecuaciones y se va. Si no los tiene, multiplico antes una ecuación o las dos.</p><div class="tc-ej"><p>${S("x + y = 5","2x - y = 1")}</p>$$3x = 6 \Rightarrow x = 2$$$$2 + y = 5 \Rightarrow y = 3$$</div></div><div><b>Con la gráfica</b><p>Despejo la y, doy valores y dibujo las dos rectas. La solución es el punto donde se cortan.</p>${A.rectas([{m:-1,n:5,eq:"x + y = 5"},{m:2,n:-1,eq:"2x - y = 1"}],{corte:[2,3]})}</div></div><p>Paralelas: no hay solución. La misma recta: infinitas.</p><p class="tc-ojo">Se multiplica la ecuación entera, también el número de después del igual.</p>`}],
2: [
 {t:"Cantidades y precios", d:"L1 T1 C3 T2 L3 T3 T5",
  h:R`<div class="tc-par"><div><ol><li>Escribo qué es la <b>x</b> y qué es la <b>y</b>.</li><li>Una <b>ecuación</b> con cada dato.</li><li><b>Resuelvo</b> el sistema.</li><li><b>Compruebo</b> y contesto con una frase.</li></ol><p>Animales, monedas, vehículos: una de cuántos hay y otra de patas, euros o ruedas.</p><p>Compras: cada compra es una ecuación.</p></div><div class="tc-ej"><p>En un garaje hay 12 vehículos, coches y motos, con 38 ruedas.</p><p>Coches: $x$. Motos: $y$</p><p>${S("x + y = 12","4x + 2y = 38")}</p>$$x = 7 \qquad y = 5$$<p>Hay 7 coches y 5 motos.</p></div></div><p class="tc-ojo">En la misma ecuación no se mezclan unidades: ruedas con ruedas y vehículos con vehículos.</p>`},
 {t:"Edades y mezclas", d:"L4 T4 E6 T6",
  g:TABLA([["","Ahora","Dentro de 10 años"],["Madre","$x$","$x + 10$"],["Hija","$y$","$y + 10$"]]),
  h:R`<ul><li><b>Edades</b>: hago la tabla. Cada columna es una ecuación.</li><li><b>Mezclas</b>: una ecuación de litros o kilos y otra de dinero.</li></ul><div class="tc-ej"><p>Una madre tiene el triple que su hija. Dentro de 10 años tendrá el doble.</p><p>${S("x = 3y","x + 10 = 2(y + 10)")}</p>$$3y + 10 = 2y + 20$$$$y = 10 \qquad x = 30$$<p>La madre tiene 30 años y la hija, 10.</p></div><p class="tc-ojo">Hay dos incógnitas: la frase final responde a las dos.</p>`}]
};
})();
