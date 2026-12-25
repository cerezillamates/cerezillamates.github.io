/* Datos generales del tema: curso, título y lista de apartados.
   Para activar un apartado nuevo: crear contenido/apN.js y poner listo:true
   Estadística de 3.º ESO (20-nov-2026), montado a partir de la página anterior de la profesora (Estadistica_3ESO.html):
   varianza escrita σ², intervalos [a, b), cuartiles con el método de clase (posición N : 4; si es entera, media de ese
   dato y el siguiente; si no, se sube al lugar siguiente) y σ de la población (σx en la calculadora, DESVESTP en Excel). */
window.TEMA = window.TEMA || {};
TEMA.info = {
  curso: "3.º ESO", cursoUrl: "3eso.html",
  num: 12, tema: "Estadística", sinCasa: true, porPantalla: 4,
  notaClase: "Los ejercicios que no termines en clase, en casa: aquí tienes la solución paso a paso de todos.",
  apartados: [
    {num:1, corto:"Variables", titulo:"Población, muestra y caracteres", desc:"Población, muestra e individuo. Caracteres cualitativos y cuantitativos (discretos y continuos). ¿Es representativa la muestra?", listo:true},
    {num:2, corto:"Tablas", titulo:"Tablas de frecuencias", desc:"Frecuencia absoluta nᵢ, acumulada Nᵢ, relativa fᵢ y porcentaje. Tablas con huecos.", listo:true},
    {num:3, corto:"Gráficos", titulo:"Gráficos estadísticos", desc:"Barras, polígono de frecuencias, sectores (el ángulo) e histograma. Cuál elegir y cómo leerlos.", listo:true},
    {num:4, corto:"Centralización", titulo:"Media, mediana y moda", desc:"Datos sueltos y en tabla. Mediana con N par e impar. Media ponderada y el dato que falta.", listo:true},
    {num:5, corto:"Intervalos", titulo:"Datos agrupados en intervalos", desc:"Intervalos [a, b), marca de clase, media, intervalo modal e intervalo mediano. Del histograma a la tabla.", listo:true},
    {num:6, corto:"Cuartiles", titulo:"Cuartiles y diagrama de caja", desc:"Q₁, Me y Q₃ con el método de clase, rango intercuartílico y diagrama de caja y bigotes.", listo:true},
    {num:7, corto:"Dispersión", titulo:"Medidas de dispersión", desc:"Rango, varianza σ², desviación típica σ y coeficiente de variación. ¿Quién es más regular?", listo:true},
    {num:8, corto:"Calculadora", titulo:"Con la calculadora y con Excel", desc:"El modo Estadística de la CASIO (la nueva y la antigua), qué significa cada letra y las fórmulas de Excel.", listo:true}
  ],
  /* Sesiones de clase: fichas | en clase. F = ficha (fichas.js) y detrás de ella, los ejercicios que le siguen:
     L = los ejemplos de esa pantalla de la explicación, E = ejercicio de clase */
  sesiones: [
    {ap:1, titulo:"Población y muestra", orden:"F2 L2 L6 | E3 E4 E5 E6 E7"},
    {ap:1, titulo:"Tipos de carácter", orden:"F1 E2 L3 | E1 E8"},
    {ap:2, titulo:"Hacer la tabla", orden:"F1 E1 E2 | E3 E4"},
    {ap:2, titulo:"Tablas con huecos", orden:"F1 E5 E6 | E7 E8"},
    {ap:3, titulo:"Leer y elegir el gráfico", orden:"F1 L5 E5 | E2 E3 E4 E7"},
    {ap:3, titulo:"El diagrama de sectores", orden:"F2 L3 E1 | E6 E8"},
    {ap:4, titulo:"Con datos sueltos", orden:"F1 L1 L3 L7 | E1 E2 E7"},
    {ap:4, titulo:"En una tabla, ponderada y el dato que falta", orden:"F1 L5 L6 E3 | E4 E5 E6 E8"},
    {ap:5, titulo:"Agrupar y calcular la media", orden:"F1 E5 E7 E1 | E2 E3"},
    {ap:5, titulo:"Comparar con intervalos", orden:"F1 E4 | E6 E8"},
    {ap:6, titulo:"Los cuartiles", orden:"F1 E2 E4 | E8"},
    {ap:6, titulo:"El diagrama de caja", orden:"F2 L6 E1 E6 | E3 E5 E7"},
    {ap:7, titulo:"Varianza y desviación típica", orden:"F1 E1 | E2 E3 E8"},
    {ap:7, titulo:"Comparar grupos y cambiar los datos", orden:"F1 L5 F2 E6 | E4 E5 E7"},
    {ap:8, titulo:"Con la calculadora", orden:"F1 E1 E2 | E4 E6 E8"},
    {ap:8, titulo:"Con Excel", orden:"F1 E3 | E5 E7"}
  ]
};
document.documentElement.classList.add("compacto");
