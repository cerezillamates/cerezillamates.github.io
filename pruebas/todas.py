"""todas.py salida.jpg ancho alto columnas página#hoja… : todas las hojas de cada tarjeta, con los desplegables abiertos"""
import sys
from playwright.sync_api import sync_playwright
from PIL import Image
out,W,H,C=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); L=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for n,u in enumerate(sys.argv[5:]):
        d=u.endswith('+'); u=u.rstrip('+')
        pg=b.new_page(viewport={"width":W,"height":H},device_scale_factor=1 if W>800 else 1.5); pg.goto("http://localhost:8812/"+u); pg.wait_for_timeout(1500)
        if d: pg.evaluate("document.querySelectorAll('.m-flujo details').forEach(x=>{if(x.getBoundingClientRect().width)x.open=true})"); pg.wait_for_timeout(2200)
        k=pg.evaluate("()=>{var f=document.querySelector('.m-flujo');return [Math.round(f.scrollHeight/f.clientHeight),Math.round(f.scrollTop/f.clientHeight)]}")
        for _ in range(k[1]): pg.keyboard.press("ArrowLeft"); pg.wait_for_timeout(900)
        for j in range(k[0]):
            f="/tmp/td%d_%d.png"%(n,j); pg.screenshot(path=f); L.append(f)
            if j<k[0]-1: pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(1000)
        print(u,k[0]); pg.close()
I=[Image.open(f).convert("RGB") for f in L]; w=I[0].width; hh=I[0].height; R=(len(I)+C-1)//C; c=Image.new("RGB",(w*C,hh*R),"white")
for i,m in enumerate(I): c.paste(m,((i%C)*w,(i//C)*hh))
if c.width>2700: c=c.resize((2700,round(c.height*2700/c.width)),Image.LANCZOS)
c.save(out,quality=86)
