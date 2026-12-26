"""cmpnhe.py ancho 1bach-ccss|1eso : hojas y desbordes, publicada (8813) frente a la de trabajo (8812)"""
import json,sys
W,c=sys.argv[1],sys.argv[2]; a=json.load(open(f'/tmp/nhe_8813_{W}_{c}.json')); b=json.load(open(f'/tmp/nhe_8812_{W}_{c}.json'))
S=lambda d:sum((v or [0])[0] for v in d.values()); F=lambda v:bool(v and v[1])
print(W,c,'hojas antes',S(a),'ahora',S(b),'| se salen antes',sum(map(F,a.values())),'ahora',sum(map(F,b.values())))
print('  más hojas',[(k,a[k][0],b[k][0]) for k in a if a[k] and b.get(k) and b[k][0]>a[k][0]])
print('  menos hojas',[(k,a[k][0],b[k][0]) for k in a if a[k] and b.get(k) and b[k][0]<a[k][0]])
print('  se salen de nuevo',[k for k in b if F(b[k]) and not F(a.get(k))],'\n  siguen',[k for k in b if F(b[k]) and F(a.get(k))],'\n  faltan',[k for k in a if k not in b],'sin hoja',[k for k in b if not b[k]])
