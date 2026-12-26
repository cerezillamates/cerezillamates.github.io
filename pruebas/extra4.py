"""extra4.py salida ancho alto col curso/tema "título|título…" : esos ejercicios (los de detrás de las fichas) en la pizarra, con todos los pasos"""
import sys,re,json
from playwright.sync_api import sync_playwright
from PIL import Image
out,W,H,C,t,ts=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5],sys.argv[6].split('|'); L=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":W,"height":H}); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:120]))
    pg.goto("http://localhost:8812/%s/index.html"%t); pg.wait_for_timeout(900)
    Q=pg.evaluate("()=>TEMA.apartados.flatMap((A,a)=>(A.ejercicios||[]).map((e,i)=>[a+1,i+1,e.t]))")
    for x in ts:
        q=[y for y in Q if y[2]==x]
        if not q: print('no está',x); continue
        for y in q:
            pg.goto("about:blank"); pg.goto("http://localhost:8812/%s/index.html#%d-ejercicio-%d"%(t,y[0],y[1])); pg.wait_for_timeout(1300)
            for _ in range(14):
                if not pg.evaluate("()=>{var a=[...document.querySelectorAll('.pzc-bot button,button')].filter(x=>/^Siguiente paso/i.test(x.textContent.trim())&&x.getBoundingClientRect().width&&!x.disabled);if(!a.length)return 0;a[0].click();return 1}"): break
                pg.wait_for_timeout(120)
            pg.wait_for_timeout(3000); f="/tmp/xq%d.png"%len(L); pg.screenshot(path=f); L.append(f)
            d=pg.evaluate("()=>{var c=document.querySelector('.pzc-pasos');return c?[c.scrollHeight,c.clientHeight,c.scrollWidth,c.clientWidth]:0}"); print(y,d)
    print('errores',er)
I=[Image.open(f).convert("RGB") for f in L]; w,h=I[0].size; R=(len(I)+C-1)//C; c=Image.new("RGB",(w*C,h*R),"white")
for i,m in enumerate(I): c.paste(m,((i%C)*w,(i//C)*h))
if c.width>2700: c=c.resize((2700,round(c.height*2700/c.width)),Image.LANCZOS)
c.save(out,quality=88)
