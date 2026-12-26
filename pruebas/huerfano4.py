"""huerfano4.py ancho alto tema… : lo mismo que huerfano.py en ESO, 4.º y 1.º Bach"""
import sys
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2])
JS="""()=>{var f=document.querySelector('.m-flujo')||document.body,o=[],T=0;f.querySelectorAll('.katex').forEach(k=>{if(k.closest('.katex-display,details:not([open])'))return;var r=k.getBoundingClientRect();if(!r.width)return;var e=k;while(!e.nextSibling&&e.parentNode!==f&&/^(SPAN)$/.test(e.parentNode.tagName))e=e.parentNode;var s=e.nextSibling;if(!s||s.nodeType!==3)return;var m=/^[)\\].,;:!?»”…%]/.exec(s.data);if(!m)return;T++;var g=document.createRange();g.setStart(s,0);g.setEnd(s,1);var c=g.getBoundingClientRect(),B=k.querySelectorAll('.base'),b=(B[B.length-1]||k).getBoundingClientRect();if(c.left<b.left&&c.top>b.top+4)o.push((k.querySelector('annotation')||k).textContent.slice(-18)+' '+s.data.slice(0,6))});return [T,o]}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); N=[0,0]; hojas=0
    for t in sys.argv[3:]:
        pg=b.new_page(viewport={"width":W,"height":H}); pg.goto("http://localhost:8812/"+t+"/index.html"); pg.wait_for_timeout(700); n=[0,0]; ej=[]
        if pg.evaluate("!!window.TEMA&&!!TEMA.apartados"):
            L=pg.evaluate("""()=>TEMA.apartados.flatMap((A,a)=>{var r=[],S=(window.SESION||[])[a]||{};if(S.e)r.push((a+1)+'-empezar-1');A.fichas.forEach((f,i)=>{r.push((a+1)+'-ficha-'+(i+1));if(!A.detras||(A.detras[i]||[]).length)r.push((a+1)+'-detras-'+(i+1))});if(S.m)r.push((a+1)+'-error-1');for(var i=0;i*4<(A.clase||[]).length;i++)r.push((a+1)+'-clase-'+(i+1));return r})""")
        else: L=pg.evaluate("[...document.querySelectorAll('#teoria>.tarjeta-tipo[id]')].map(x=>x.id)")
        for h in L:
            pg.evaluate("h=>{location.hash=h}",h); pg.wait_for_timeout(130 if '-' in h else 330); hojas+=1
            r=pg.evaluate(JS)or[0,[]]; n[0]+=r[0]if r else 0; n[1]+=len(r[1])if r else 0; ej+=[(h,(1,x,'')) for x in (r[1] if r else [])]
        pg.close(); N[0]+=n[0]; N[1]+=n[1]
        if n[1]: print(t,'solos',n[1],'de',n[0],[(h,e[1],e[2]) for h,e in ej if e[0]][:3],flush=True)
    print('hojas',hojas,'solos',N[1],'de',N[0])
