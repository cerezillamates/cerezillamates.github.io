"""ve.py curso/tema : pasa todas las pantallas, mira errores y desbordes, y saca capturas"""
import sys,glob,os
from playwright.sync_api import sync_playwright
U="http://localhost:8812/"; t=sys.argv[1]; out="/tmp/v"; os.makedirs(out,exist_ok=True); [os.remove(f) for f in glob.glob(out+"/*")]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); err=[]
    for nom,vw in (("",{"width":1366,"height":768}),("m",{"width":390,"height":800})):
        c=b.new_context(viewport=vw); pg=c.new_page(); pg.on("pageerror",lambda e:err.append(str(e))); pg.on("response",lambda r:r.status>=400 and err.append(f"{r.status} {r.url}"))
        pg.goto(U+t+"/index.html"); pg.wait_for_timeout(500)
        L=pg.evaluate("()=>[...document.querySelectorAll('.tc-indice section:not(.solo-profe)')].flatMap((s,a)=>{var A=TEMA.apartados[a],r=[];A.fichas.forEach((f,i)=>{r.push((a+1)+'-ficha-'+(i+1));if((A.detras[i]||[]).length)r.push((a+1)+'-detras-'+(i+1))});r.push((a+1)+'-clase-1',(a+1)+'-clase-2');return r})")
        for h in L:
            pg.evaluate("h=>{location.hash=h}",h); pg.wait_for_timeout(160)
            o=pg.evaluate("()=>{var f=document.querySelector('.tc-rollo .m-flujo'),r=f.getBoundingClientRect().right+3;var m=[...f.querySelectorAll('.katex-html,svg.tc-graf')].filter(x=>!x.closest('.tc-tabla')&&x.getBoundingClientRect().right>r).length;return [m,document.documentElement.scrollWidth>innerWidth+1,(window.ERRORES||[]).length]}")
            if o[0] or o[1] or o[2]: print("DESBORDE",nom,h,o)
            if not nom and "ficha" in h and pg.evaluate("document.querySelector('.m-sigue')?1:0"): print("DOS HOJAS",h)
            if not nom: pg.screenshot(path=f"{out}/{h}.jpg",type="jpeg",quality=60)
        if not nom:
            n=pg.evaluate("()=>TEMA.apartados.filter(a=>!a.profe).map(a=>a.ejercicios.length)")
            mal=0
            for a,k in enumerate(n,1):
                for tip,q in (("ejercicio",k),("corregir",8)):
                    for i in range(1,q+1):
                        pg.evaluate("h=>{location.hash=h}",f"{a}-{tip}-{i}"); pg.wait_for_timeout(60)
                        z=pg.evaluate("()=>{var l=[...document.querySelectorAll('.pzc-pasos .paso')];if(!l.length)return -1;l.forEach(x=>x.classList.remove('oculto'));return [...document.querySelectorAll('.pzc-pasos .katex-html')].filter(x=>!x.closest('.tc-tabla')&&x.getBoundingClientRect().right>innerWidth).length}")
                        if z: print("PIZARRA",a,tip,i,z)
            pg.goto(U+t+"/bateria.html"); pg.wait_for_timeout(500); pg.screenshot(path=out+"/zz-bateria.jpg",type="jpeg",quality=60)
        c.close()
    print("errores",err[:5],"pantallas",len(L))
