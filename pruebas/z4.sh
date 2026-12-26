#!/bin/bash
# z4.sh salida.jpg "tema#hoja" x4 : cuatro hojas a tamaño de pizarra en una imagen
o=$1; shift; i=0; for h in "$@"; do python3 /tmp/zoom.py "${h%%#*}/index.html#${h#*#}" /tmp/z4_$i.png; i=$((i+1)); done
python3 - $o $i <<'P'
import sys
from PIL import Image
n=int(sys.argv[2]); c=Image.new('RGB',(2732,768*((n+1)//2)),'white')
for i in range(n): c.paste(Image.open('/tmp/z4_%d.png'%i).convert('RGB').resize((1366,768)),(i%2*1366,i//2*768))
c.save(sys.argv[1])
P
