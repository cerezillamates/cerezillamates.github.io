"""labs.py prefijo ancho alto columnas filas página… : abre cada desplegable de cada tarjeta de 2.º Bach y guarda la hoja que se ve"""
import sys
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
pre,W,H,C,F=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]); L=[]; AN=2700//C
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for t in sys.argv[6:]:
        pg=b.new_page(viewport={"width":W,"height":H}); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:100])); pg.goto("http://localhost:8812/"+t); pg.wait_for_timeout(900)
        for i in pg.evaluate("[...document.querySelectorAll('#teoria>.tarjeta-tipo[id]')].map(x=>x.id)"):
            pg.evaluate("h=>{location.hash=h}",i); pg.wait_for_timeout(400)
            n=pg.evaluate("()=>[...document.querySelectorAll('.m-flujo details>summary')].filter(x=>x.getBoundingClientRect().width).length")
            for k in range(n):
                pg.evaluate("k=>{var s=[...document.querySelectorAll('.m-flujo details>summary')].filter(x=>x.getBoundingClientRect().width);s.forEach((x,j)=>{if(x.parentNode.open&&j!==k)x.parentNode.open=false});}",k); pg.wait_for_timeout(200)
                pg.evaluate("k=>{var s=[...document.querySelectorAll('.m-flujo details>summary')].filter(x=>x.getBoundingClientRect().width);if(!s[k].parentNode.open)s[k].click()}",k); pg.wait_for_timeout(1500)
                q=pg.evaluate("""k=>{var f=document.querySelector('.m-flujo'),H=f.clientHeight,b=f.getBoundingClientRect(),s=[...f.querySelectorAll('details>summary')].filter(x=>x.getBoundingClientRect().width)[k],d=s.parentNode,r=d.getBoundingClientRect(),y=r.top-b.top+f.scrollTop; var m=0;d.querySelectorAll('svg,table,p,button,input').forEach(x=>{var q=x.getBoundingClientRect();if(q.width&&q.right>b.right+3&&!x.closest('.m-ancha'))m++});
                  return [s.textContent.trim().replace(/\\s+/g,' ').slice(0,40),Math.round(r.height),H,Math.floor((y+2)/H)===Math.round(f.scrollTop/H)&&r.height<=H-(y%H)+4?'ok':'PARTIDO',m]}""",k)
                f="/tmp/lb_%s_%d.png"%(pre,len(L)); pg.screenshot(path=f); L.append((f,t.split('/')[-1][:-5]+"#"+i+" | "+q[0])); print(t.split('/')[-1],i,q,er or '',flush=True)
        pg.close()
AL=round(H*AN/W)
for n in range(0,len(L),C*F):
    q=L[n:n+C*F]; c=Image.new("RGB",(AN*C,(AL+26)*((len(q)+C-1)//C)),"white"); d=ImageDraw.Draw(c)
    for i,(f,t) in enumerate(q):
        m=Image.open(f).convert("RGB").resize((AN,AL),Image.LANCZOS); x,y=(i%C)*AN,(i//C)*(AL+26); c.paste(m,(x,y+26)); d.text((x+8,y+6),t,fill="black")
    c.save("/tmp/%s_%d.jpg"%(pre,n//(C*F)),quality=88)
print(len(L))
