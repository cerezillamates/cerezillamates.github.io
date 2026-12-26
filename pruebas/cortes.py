"""cortes.py [ancho] tema… : renglones o fórmulas partidos entre dos hojas"""
import sys
from playwright.sync_api import sync_playwright
a=sys.argv[1:]; W=int(a.pop(0)) if a[0].isdigit() else 390
JS="""()=>{var f=document.querySelector('.tc-rollo .m-flujo'); if(!f) return [];if(!document.querySelector('.m-sigue')) return [];var H=f.clientHeight, y0=f.getBoundingClientRect().top-f.scrollTop, out=[];
 var tw=document.createTreeWalker(f,NodeFilter.SHOW_TEXT),n,r=document.createRange(); while(n=tw.nextNode()){ if(!n.data.trim()||n.parentNode.closest('.katex-mathml,svg,.m-salto')) continue; r.selectNodeContents(n); for(const q of r.getClientRects()){ if(q.height<4||q.width<2) continue; var t=q.top-y0,b=q.bottom-y0, m=q.height*.22; var k=Math.floor((t+m)/H); if(k!==Math.floor((b-m)/H)){ out.push(n.data.trim().slice(0,40)); break; } } }
 return out.slice(0,3)}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); T=0; N=0
    for t in a:
        pg=b.new_page(viewport={"width":W,"height":844 if W<800 else 768}); pg.goto("http://localhost:8812/"+t+"/index.html"); pg.wait_for_timeout(600)
        if not pg.evaluate("!!window.TEMA&&!!TEMA.apartados"): print("sin tema",t); pg.close(); continue
        L=pg.evaluate("""()=>TEMA.apartados.flatMap((A,a)=>{var r=[],S=(window.SESION||[])[a]||{};if(S.e)r.push((a+1)+'-empezar-1');A.fichas.forEach((f,i)=>{r.push((a+1)+'-ficha-'+(i+1));if(!A.detras||(A.detras[i]||[]).length)r.push((a+1)+'-detras-'+(i+1))});if(S.m)r.push((a+1)+'-error-1');for(var i=0;i*4<(A.clase||[]).length;i++)r.push((a+1)+'-clase-'+(i+1));return r})""")
        for h in L:
            pg.evaluate("h=>{location.hash=h}",h); pg.wait_for_timeout(110); N+=1
            c=pg.evaluate(JS)
            if c: pg.wait_for_timeout(900); c=pg.evaluate(JS)
            if c: T+=1; print("CORTE",t,h,c)
        pg.close()
    print("hojas",N,"con cortes",T)
