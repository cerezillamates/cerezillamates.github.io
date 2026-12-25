/* Datos generales del tema: curso, título y lista de apartados.
   Estadística de 2.º ESO (1-dic-2026), hecho a partir del tema de 3.º y del manual de la VII Gymkana «La Ciencia de los Datos»
   (UC3M, ODS 11). En 2.º: variables, tablas (nᵢ, fᵢ, %, Nᵢ), gráficos (barras, polígono, sectores, pictograma e histograma),
   media, mediana y moda, rango, varianza y desviación típica (fácil, sin tabla de frecuencias; 17-dic-2026) y la hoja de cálculo. Sin cuartiles. */
window.TEMA = window.TEMA || {};
TEMA.info = {
  curso: "2.º ESO", cursoUrl: "2eso.html",
  num: 12, tema: "Estadística", sinCasa: true, porPantalla: 4,
  notaClase: "Los ejercicios que no termines en clase, en casa: aquí tienes la solución paso a paso de todos.",
  apartados: [
    {num:1, corto:"Variables", titulo:"Población, muestra y variables", desc:"Población, muestra e individuo. Variables cualitativas (nominales y ordinales) y cuantitativas (discretas y continuas).", listo:true},
    {num:2, corto:"Tablas", titulo:"Tablas de frecuencias", desc:"Frecuencia absoluta nᵢ, relativa fᵢ, porcentaje y frecuencia acumulada Nᵢ. Tablas con huecos.", listo:true},
    {num:3, corto:"Gráficos", titulo:"Gráficos estadísticos", desc:"Barras, polígono de frecuencias, sectores, pictogramas e histogramas. Cuál elegir y cómo leerlos.", listo:true},
    {num:4, corto:"Centralización", titulo:"Media, mediana y moda", desc:"Datos sueltos y en tabla. Mediana con N par e impar. El dato que falta para una media.", listo:true},
    {num:5, corto:"Dispersión", titulo:"Rango, desviación típica y qué medida elegir", desc:"Rango. Varianza y desviación típica. Datos raros (atípicos): por qué mueven la media y no la mediana. Comparar dos grupos.", listo:true},
    {num:6, corto:"Calculadora y hoja", titulo:"Con la calculadora y la hoja de cálculo", desc:"La CASIO (la nueva y la antigua) y la hoja de cálculo paso a paso, desde cero. PROMEDIO, MEDIANA, MODA, MAX, MIN y CONTAR.SI. Hacer la tabla y el gráfico en Hojas de cálculo de Google o en Excel.", listo:true}
  ],
  /* Sesiones de clase: fichas | en clase. F = ficha (fichas.js) y detrás de ella, los ejercicios que le siguen:
     L = los ejemplos de esa pantalla de la explicación, E = ejercicio de clase */
  sesiones: [
    {ap:1, titulo:"Variables", orden:"F1 E1 E2 E3 | E4 E7"},
    {ap:1, titulo:"Población y muestra", orden:"F2 E5 | E6 E8"},
    {ap:2, titulo:"La tabla y los porcentajes", orden:"F1 E1 E4 | E6 E7"},
    {ap:2, titulo:"Acumular y completar tablas", orden:"F1 E2 E3 | E5 E8"},
    {ap:3, titulo:"Leer y elegir el gráfico", orden:"F1 E1 E2 | E3 E5 E6"},
    {ap:3, titulo:"El diagrama de sectores", orden:"F2 E7 | E4 E8"},
    {ap:4, titulo:"Media, mediana y moda", orden:"F1 L1 L3 E1 | E2 E3 E4"},
    {ap:4, titulo:"En una tabla, y el dato que falta", orden:"F1 L5 E5 | E6 E7 E8"},
    {ap:5, titulo:"Rango y desviación típica", orden:"F2 L1 L4 | E4 E5 E6 E7 E9"},
    {ap:5, titulo:"Qué medida elegir", orden:"F1 L6 E1 E2 | E3 E8 E10 E11"},
    {ap:6, titulo:"Las medidas con la hoja", orden:"F1 E1 E2 | E4 E6"},
    {ap:6, titulo:"Contar con la hoja", orden:"F2 E3 E5 | E7 E8"}
  ]
};
document.documentElement.classList.add("compacto");
