#!/bin/bash
# pon.sh VERSIÓN : sube la versión de los archivos comunes que hayan cambiado respecto a main, monta y pone las sesiones
cd /home/claude/cerezillamates.github.io; V=$1; git fetch -q origin main
F=$(git diff --name-only origin/main -- assets/v2 | xargs -r -n1 basename | sort -u); [ -n "$F" ] && python3 ../kit/version.py $V $F
sed -i "s/^\(.*\)V=\"[0-9a-z]*\"/\1V=\"$V\"/" ../kit/monta.py; python3 ../kit/monta.py; echo $V > ../kit/sesion.v; python3 ../kit/sesion.py | grep -v "apartados$"; python3 ../kit/repaso.py; echo "archivos: $F"
