"""verh4.py salida ancho alto col curso/tema hoja… : hojas de un tema de ESO tal como se ven"""
import sys
from playwright.sync_api import sync_playwright
from PIL import Image
out,W,H,C,t=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]; L=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":W,"height":H}); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:120]))
    for h in sys.argv[6:]:
        pg.goto("about:blank"); pg.goto("http://localhost:8812/%s/%s"%(t,h if ".html" in h else "index.html#"+h)); pg.wait_for_timeout(1300)
        n=pg.evaluate("()=>{var f=document.querySelector('.tc-rollo .m-flujo');return f?Math.round(f.scrollHeight/f.clientHeight):1}")
        for j in range(n):
            f="/tmp/vh%d.png"%len(L); pg.screenshot(path=f); L.append(f)
            if j<n-1: pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(900)
    print(len(L),er,pg.evaluate("()=>window.ERRORES||[]"))
I=[Image.open(f).convert("RGB") for f in L]; w,h=I[0].size; R=(len(I)+C-1)//C; c=Image.new("RGB",(w*C,h*R),"white")
for i,m in enumerate(I): c.paste(m,((i%C)*w,(i//C)*h))
if c.width>2700: c=c.resize((2700,round(c.height*2700/c.width)),Image.LANCZOS)
c.save(out,quality=88)
