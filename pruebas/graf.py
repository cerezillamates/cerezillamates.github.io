"""graf.py salida.png ancho alto página#ficha… : solo las gráficas de cada ficha, a su tamaño (doble resolución)"""
import sys
from playwright.sync_api import sync_playwright
from PIL import Image
out,W,H=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); L=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for n,u in enumerate(sys.argv[4:]):
        pg=b.new_page(viewport={"width":W,"height":H},device_scale_factor=1.5); pg.goto("http://localhost:8812/"+u); pg.wait_for_timeout(1400)
        R=pg.evaluate("()=>[...document.querySelectorAll('.m-flujo svg')].filter(x=>x.checkVisibility({visibilityProperty:true,opacityProperty:true})&&!x.closest('button,.katex')).map(x=>x.getBoundingClientRect()).filter(r=>r.width>80&&r.x>=0&&r.right<=innerWidth&&r.bottom<=innerHeight).map(r=>({x:r.x,y:r.y,width:r.width,height:r.height}))")
        for k,r in enumerate(R):
            f="/tmp/gr%d_%d.png"%(n,k); pg.screenshot(path=f,clip=r); L.append(f)
        pg.close()
I=[Image.open(f).convert("RGB") for f in L]; w=max(i.width for i in I); h=max(i.height for i in I); C=min(4,len(I)); R=(len(I)+C-1)//C; c=Image.new("RGB",(w*C,h*R),"#ddd")
for i,m in enumerate(I): c.paste(m,((i%C)*w,(i//C)*h))
if c.width>2600: c=c.resize((2600,round(c.height*2600/c.width)),Image.LANCZOS)
c.save(out); print(len(I),c.size)
