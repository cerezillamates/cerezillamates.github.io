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
- `kit/eso.py` : ya se usó una vez para montar ESO. No volver a ejecutarlo.

## Comprobar (con `python3 -m http.server 8812` en la web)
- `kit/comprueba.js` y `kit/comses.js` : fórmulas y cuentas de los datos y de las hojas de sesión.
- `pruebas/revisa.sh curso/tema` : todas las hojas de un tema en una imagen y avisos.
- `pruebas/zoom.py "curso/tema/index.html#1-clase-1" salida.png` : una hoja a tamaño de pizarra. `pruebas/mov.py` : en el móvil.
- `pruebas/hojas.py` : hojas de sesión. `pruebas/rep.py curso` : hace el repaso entero. `pruebas/bat3.py` : hace una batería entera. `pruebas/cu.py` : que carguen las preguntas de todos los temas.
