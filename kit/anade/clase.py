from lib import cambia
import re
R='/home/claude/cerezillamates.github.io/'
def linea(f, empieza, nueva):
    """cambia el ejercicio de clase cuya línea contiene el texto dado (líneas de c:[ … ])"""
    p=R+f; L=open(p,encoding='utf8').read().split('\n'); k=[i for i,l in enumerate(L) if empieza in l]; assert len(k)==1,(f,empieza,k); l=L[k[0]]; fin=re.search(r'(\]*,?|\]\]\},?)$',l)
    i=k[0]; print('ANTES',l[:220]); return p,L,i
p,L,i=linea('1bach-ccss/ecuaciones/datos.js', r'\dfrac{3}{x} + \dfrac{x}{3} = \dfrac{5}{2}', None)
p,L,i=linea('1bach-ccss/limites/datos.js', r'\dfrac{x^2 + 1}{x^2 - x}', None)
p,L,i=linea('1bach-ccss/limites/datos.js', 'Un virus infecta', None)
p,L,i=linea('1bach-ccss/distribuciones/datos.js', 'Halla $k$ si $Z', None)
