"""verh.py archivo texto [antes] [después]: HTML alrededor de un texto con las fórmulas resumidas en su TeX"""
import sys,re
f,t=sys.argv[1],sys.argv[2]; A=int(sys.argv[3]) if len(sys.argv)>3 else 600; D=int(sys.argv[4]) if len(sys.argv)>4 else 900
s=open(f).read()
def res(s):
    out=[];i=0
    pat=re.compile(r'<span class="katex(-display)?">')
    while True:
        m=pat.search(s,i)
        if not m: out.append(s[i:]); break
        out.append(s[i:m.start()]); n=0; e=m.start()
        for x in re.finditer(r'<span\b|</span>',s[m.start():]):
            n+=1 if x.group()!='</span>' else -1
            if n==0: e=m.start()+x.end(); break
        k=s[m.start():e]; tx=re.search(r'<annotation encoding="application/x-tex">(.*?)</annotation>',k,re.S); out.append('⟦'+(tx.group(1) if tx else '?')+'⟧'); i=e
    return ''.join(out)
r=res(s); i=0; n=0
while True:
    i=r.find(t,i)
    if i<0: break
    print('-----',i); print(r[max(0,i-A):i+D]); i+=len(t); n+=1
    if n>=3: break
