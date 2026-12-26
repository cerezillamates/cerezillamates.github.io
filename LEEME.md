# Herramientas de la web (no se publica: solo guarda los programas)

Se usan desde fuera de la web: copia `kit/` en `/home/claude/kit`, `pruebas/` en `/tmp` y la web en `/home/claude/cerezillamates.github.io`.

## Publicar
- `bash ../kit/pon.sh VERSIÓN` : sube el `?v=` de los archivos comunes que han cambiado, monta 4.º y 1.º Bach, pone las hojas de sesión y el repaso.
- `python3 ../kit/vt.py VERSIÓN` : lo mismo con los datos propios de cada tema (datos.js, preguntas.js…).
- `bash ../kit/pub.sh "mensaje"` : guarda, une con lo último y publica. Si dice REBASE, hay choque con otra conversación; si dice SIN PUBLICAR, no ha llegado.

## Contenido
- `kit/sesiones/<curso>-<tema>.txt` : «Para empezar» y «¿Dónde está el error?» de cada apartado. `sesion.py` los pasa a `sesion.js`.
- `kit/repaso.py` : páginas «Repaso mezclado» de cada curso.
- `kit/monta.py` y `kit/temas.py` : páginas de 4.º A, 4.º B y 1.º Bach. `kit/bateria.py` : página de una batería.
- `kit/anade/` : fichas y ejercicios añadidos a 1.º Bach, 4.º A y 4.º B en diciembre de 2026 (ya están en la web; si se vuelven a ejecutar, se duplican). `cuarto.py` : tipos de los exámenes 22/23 de 4.º B; `porcentajes4b.py` : apartado de Porcentajes; `letras4a.py` : simplificar fracciones y dos letras en 4.º A.
- `kit/anade/probab.py` e `infer.py` : la teoría de las fichas de Probabilidad e Inferencia de 2.º Bach, con sus dibujos (`dibprob.py`: conjuntos, barras, campanas, intervalos, muestreos). Estos sí se pueden ejecutar varias veces: vuelven a escribir la ficha entera.
- `kit/eso.py` : ya se usó una vez para montar ESO. No volver a ejecutarlo.

## 2.º de Bachillerato (las páginas llevan las fórmulas ya compuestas)
- `kit/tarjeta.py` : para retocar una página. Se escribe ⟦tex⟧ y él compone la fórmula. `p = P("2bach-ccss/analisis/graficas.html"); p.cambia("antes","después"); p.guarda()`.
- `kit/intervalos.py [--hazlo] archivos` : (0{,}2) escrito como decimal cuando es un intervalo o un punto pasa a (0, 2).
- `kit/tildes.py` : las letras con tilde dentro de \text{…}, en las páginas ya compuestas. En las demás lo hace `assets/katex/katex.min.js` (al final del archivo).

## Comprobar (con `python3 -m http.server 8812` en la web)
- `kit/comprueba.js` y `kit/comses.js` : fórmulas y cuentas de los datos y de las hojas de sesión.
- `pruebas/revisa.sh curso/tema` : todas las hojas de un tema en una imagen y avisos.
- `pruebas/zoom.py "curso/tema/index.html#1-clase-1" salida.png` : una hoja a tamaño de pizarra. `pruebas/mov.py` : en el móvil.
- `pruebas/hojas.py` : hojas de sesión. `pruebas/rep.py curso` : hace el repaso entero. `pruebas/bat3.py` : hace una batería entera. `pruebas/cu.py` : que carguen las preguntas de todos los temas.
- `pruebas/muestra.py prefijo 1366 768 3 4 páginas…` : láminas con todas las hojas de las tarjetas de 2.º Bach. `pruebas/labs.py` : lo mismo abriendo cada laboratorio.
- `pruebas/todas.py salida.jpg ancho alto columnas "página#tarjeta" (+ al final para abrir los desplegables)` : todas las hojas de unas tarjetas.
- `pruebas/chica.py 1920 1080 21 páginas…` y `pruebas/letrasvg.py 1366 9.5 páginas…` : letra demasiado pequeña para la pizarra, en el texto y en las gráficas.
- `pruebas/nhojas.py puerto ancho alto páginas…` y `pruebas/nhe.py puerto ancho alto temas…` : cuántas hojas ocupa cada ficha (2.º Bach; ESO y 1.º Bach). Con dos servidores, uno con la versión publicada, `nhc.py ancho` dice qué cambia.
- `pruebas/cmpnhe.py ancho 1bach-ccss|1eso` : lo mismo para ESO, 4.º y 1.º Bach, con lo que guarda `nhe.py`.
- `pruebas/partidas.py ancho alto temas…` : fórmulas partidas en dos renglones. `huerfano.py` (2.º Bach) y `huerfano4.py` (los demás) : signos que se quedan solos detrás de una fórmula. `fuera.py` y `sale.py` : lo que se sale por la derecha.
- `pruebas/mapa.py salida.jpg ancho alto columnas temas…` : la primera hoja de cada tema. `pruebas/verh4.py` : hojas de un tema. `pruebas/extra4.py … "título|título"` : ejercicios de detrás en la pizarra, con todos los pasos. `pruebas/graf.py` : solo las gráficas.
- `pruebas/bat6.py temas…` : contesta baterías enteras. `pruebas/tema.py` y `tema2.py` : los enunciados de un tema, en texto.
- `pruebas/cortes.py` y `cortes2.py` : renglones partidos entre dos hojas en el móvil. `pruebas/kerr.py páginas…` : fórmulas sin componer. `pruebas/humo.py` : errores de una página.
- `pruebas/recorta.py ancho alto páginas…` : fórmulas a las que su caja les come el final. `pruebas/pizarb.py salida.jpg ancho alto columnas página n…` : ejercicios de la PAU en la pizarra con la solución a la vista (`fr 6` o `dec 6` en lugar de los números: los seis primeros con árbol de fracciones o de decimales).
- `pruebas/piz.py` y `pruebas/z4.sh` : la pizarra con los pasos y varias hojas a tamaño real. `pruebas/lista.js` : todos los enunciados de un tema.

## Cómo se escriben las fórmulas dentro del texto
`linea()` (en `tema-clase.js`) corta por sumandos las que van sueltas (`$\;…$`) o son largas; `junta()` (en `pasa-hoja.js`) hace que una fórmula no se parta: pasa entera al renglón siguiente y, si falta poco, la escribe algo más pequeña. Si ni así cabe, se parte delante de un signo.
