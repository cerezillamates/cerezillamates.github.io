"""partidas.py ancho alto tema… : fórmulas de línea partidas en dos renglones; «entera» = cabría en un renglón"""
import sys
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2])
JS="""()=>{var f=document.querySelector('.tc-rollo .m-flujo')||document.querySelector('.m-flujo');if(!f)return [];var o=[];f.querySelectorAll('.katex').forEach(k=>{if(k.closest('.katex-display,details:not([open]),.tc-solo'))return;var B=k.querySelectorAll('.katex-html>.base');if(B.length<2)return;var r=[].map.call(B,b=>b.getBoundingClientRect());if(!r[0].width||!r.some((x,i)=>i&&x.left<r[i-1].right-2))return;var w=0;B.forEach(b=>w+=b.getBoundingClientRect().width);var p=k.parentNode;while(getComputedStyle(p).display.startsWith('inline'))p=p.parentNode;var c=getComputedStyle(p),d=p.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);o.push([w<=d?1:0,(k.querySelector('annotation')||k).textContent.slice(0,60),k.closest('table')?'T':k.closest('.ramas')?'R':''])});return o}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); N=[0,0]; hojas=0
    for t in sys.argv[3:]:
        pg=b.new_page(viewport={"width":W,"height":H}); pg.goto("http://localhost:8812/"+t+"/index.html"); pg.wait_for_timeout(700); n=[0,0]; ej=[]
        if pg.evaluate("!!window.TEMA&&!!TEMA.apartados"):
            L=pg.evaluate("""()=>TEMA.apartados.flatMap((A,a)=>{var r=[],S=(window.SESION||[])[a]||{};if(S.e)r.push((a+1)+'-empezar-1');A.fichas.forEach((f,i)=>{r.push((a+1)+'-ficha-'+(i+1));if(!A.detras||(A.detras[i]||[]).length)r.push((a+1)+'-detras-'+(i+1))});if(S.m)r.push((a+1)+'-error-1');for(var i=0;i*4<(A.clase||[]).length;i++)r.push((a+1)+'-clase-'+(i+1));return r})""")
        else: L=pg.evaluate("[...document.querySelectorAll('#teoria>.tarjeta-tipo[id]')].map(x=>x.id)")
        for h in L:
            pg.evaluate("h=>{location.hash=h}",h); pg.wait_for_timeout(130 if '-' in h else 330); hojas+=1
            for e in pg.evaluate(JS): n[e[0]]+=1; ej.append((h,e))
        pg.close(); N[0]+=n[0]; N[1]+=n[1]
        if n[1]: print(t,'enteras',n[1],'largas',n[0],[(h,e[1],e[2]) for h,e in ej if e[0]][:3],flush=True)
    print('hojas',hojas,'cabrían enteras',N[1],'más anchas que el renglón',N[0])
