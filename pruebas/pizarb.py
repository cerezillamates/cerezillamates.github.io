"""pizarb.py salida.jpg ancho alto col página n… : ejercicios de la PAU en la pizarra, con la solución a la vista"""
import sys
from playwright.sync_api import sync_playwright
from PIL import Image
out,W,H,C,u=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]; L=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    pg=b.new_page(viewport={"width":W,"height":H}); pg.goto("http://localhost:8812/"+u); pg.wait_for_timeout(1500)
    A=sys.argv[6:]
    if A[0]=="fr": A=pg.evaluate("()=>PROB.ex.filter(e=>e.sol&&/data-arbol='[^']*\\d\\/\\d/.test(e.sol)).map(e=>e.n)")[:int(A[1])]
    elif A[0]=="dec": A=pg.evaluate("()=>PROB.ex.filter(e=>e.sol&&/data-arbol=/.test(e.sol)&&!/data-arbol='[^']*\\d\\/\\d/.test(e.sol)).map(e=>e.n)")[:int(A[1])]
    print(A)
    for n in A:
        pg=b.new_page(viewport={"width":W,"height":H}); pg.goto("http://localhost:8812/"+u+"#ej-"+n); pg.wait_for_timeout(1500)
        for _ in range(6):
            if pg.evaluate("()=>{var a=[...document.querySelectorAll('button')].filter(x=>/^(Solución|Ver la solución|Siguiente paso|Paso)/i.test(x.textContent.trim())&&x.getBoundingClientRect().width&&!x.disabled);if(!a.length||!document.querySelector('.paso.oculto'))return 0;a[0].click();return 1}"): pg.wait_for_timeout(300)
            else: break
        pg.wait_for_timeout(700); f="/tmp/pz_%s.png"%n; pg.screenshot(path=f); L.append(f); pg.close()
I=[Image.open(f).convert("RGB") for f in L]; w,h=I[0].size; R=(len(I)+C-1)//C; c=Image.new("RGB",(w*C,h*R),"white")
for i,m in enumerate(I): c.paste(m,((i%C)*w,(i//C)*h))
if c.width>2700: c=c.resize((2700,round(c.height*2700/c.width)),Image.LANCZOS)
c.save(out,quality=86)
