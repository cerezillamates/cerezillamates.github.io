# añade fichas y ejercicios a los tipos.js de 1.º de Bachillerato (cada ficha es una línea que empieza por ["Título", )
import re
RAIZ='/home/claude/cerezillamates.github.io/'
class T:
    def __init__(s, tema): s.p=RAIZ+tema+'/tipos.js'; s.L=open(s.p,encoding='utf8').read().split('\n'); s.tema=tema
    def i(s, titulo):
        k=[n for n,l in enumerate(s.L) if l.startswith('["'+titulo+'",')]; assert len(k)==1,(s.tema,titulo,k); return k[0]
    def ultima(s,k): return s.L[k+1].startswith('{ojo') or s.L[k+1].startswith('{truco')
    def ejercicio(s, titulo, ejs):
        """añade ejercicios detrás de una ficha. ejs: texto JS de uno o varios [título, enunciado, pasos, gráfica] separados por comas"""
        k=s.i(titulo); l=s.L[k]; fin=']],' if s.ultima(k) else '],'; assert l.endswith(fin),l[-20:]; c=l[:-len(fin)]
        if re.search(r', "[ec0-9 ]*"$',c): c=c+', ['+ejs+']'
        else: assert c.endswith(']]'),c[-30:]; c=c[:-1]+', '+ejs+']'
        s.L[k]=c+fin
    def ficha(s, tras, fila):
        """fila: texto JS de la ficha entera, sin la coma final"""
        k=s.i(tras); fila=fila.strip().replace('\n',' ')
        if s.ultima(k): assert s.L[k].endswith(']],'); s.L[k]=s.L[k][:-2]+','; s.L.insert(k+1,fila+'],')
        else: s.L.insert(k+1,fila+',')
    def cambia(s,a,b):
        t='\n'.join(s.L); assert t.count(a)==1,(s.tema,a[:60],t.count(a)); s.L=t.replace(a,b).split('\n')
    def guarda(s): open(s.p,'w',encoding='utf8').write('\n'.join(s.L)); print('hecho',s.tema)
def cambia(f,a,b):
    p=RAIZ+f; t=open(p,encoding='utf8').read(); assert t.count(a)==1,(f,a[:70],t.count(a)); open(p,'w',encoding='utf8').write(t.replace(a,b))
