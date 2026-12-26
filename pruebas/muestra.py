"""muestra.py prefijo ancho alto columnas filas página… : hojas de contacto con todas las hojas (anverso) de todas las tarjetas"""
import sys
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
pre,W,H,C,F=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]); L=[]
AN=2700//C
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for t in sys.argv[6:]:
        pg=b.new_page(viewport={"width":W,"height":H}); pg.goto("http://localhost:8812/"+t); pg.wait_for_timeout(900)
        for i in pg.evaluate("[...document.querySelectorAll('#teoria>.tarjeta-tipo[id]')].map(x=>x.id)"):
            pg.evaluate("h=>{location.hash=h}",i); pg.wait_for_timeout(600)
            k=pg.evaluate("()=>{var f=document.querySelector('.m-flujo');return Math.round(f.scrollHeight/f.clientHeight)}")
            for j in range(k):
                f="/tmp/mu_%s_%d.png"%(pre,len(L)); pg.screenshot(path=f); L.append((f,t.split('/')[-1][:-5]+"#"+i+(" %d/%d"%(j+1,k) if k>1 else "")))
                if j<k-1: pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(950)
        pg.close()
AL=round(H*AN/W)
for n in range(0,len(L),C*F):
    q=L[n:n+C*F]; c=Image.new("RGB",(AN*C,(AL+26)*((len(q)+C-1)//C)),"white"); d=ImageDraw.Draw(c)
    for i,(f,t) in enumerate(q):
        m=Image.open(f).convert("RGB").resize((AN,AL),Image.LANCZOS); x,y=(i%C)*AN,(i//C)*(AL+26); c.paste(m,(x,y+26)); d.text((x+8,y+6),t,fill="black")
    c.save("/tmp/%s_%d.jpg"%(pre,n//(C*F)),quality=88)
print(len(L),"hojas",(len(L)+C*F-1)//(C*F),"láminas"); print([t for _,t in L])
