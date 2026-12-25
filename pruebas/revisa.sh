#!/bin/bash
# revisa.sh tema... : capturas en hojas de contactos /tmp/E_<tema>.jpg y avisos
cd /home/claude/cerezillamates.github.io
curl -s -o /dev/null localhost:8812/ || (nohup python3 -m http.server 8812 >/dev/null 2>&1 &)
for t in "$@"; do echo "$t $(python3 ../kit/fichas.py $t 2>&1 | tail -4 | cut -c1-300 | tr '\n' ' ')"; cp /tmp/T.jpg /tmp/E_${t//\//_}.jpg; done
