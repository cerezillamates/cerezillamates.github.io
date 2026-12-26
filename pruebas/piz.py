"""piz.py salida.jpg [movil] tema "título de ejercicio" … : la pizarra de esos ejercicios con todos los pasos"""
import sys
from PIL import Image
from playwright.sync_api import sync_playwright
a=sys.argv[1:]; out=a.pop(0); mov=a[0]=="movil"; a=a[1:] if mov else a; t=a.pop(0); P=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":390,"height":844} if mov else {"width":1366,"height":768}); er=[]
    pg.on("pageerror",lambda e:er.append(str(e))); pg.goto("http://localhost:8812/"+t+"/index.html"); pg.wait_for_timeout(700)
    for q in a:
        h=pg.evaluate("""q=>{var r=null;TEMA.apartados.forEach((A,i)=>{A.ejercicios.forEach((e,j)=>{if(e.t===q)r=(i+1)+'-ejercicio-'+(j+1)});});if(!r&&/^\\d-c\\d$/.test(q))r=q[0]+'-corregir-'+q[3];return r}""",q)
        if not h: print("NO ESTÁ",q); continue
        pg.evaluate("h=>{location.hash=h}",h); pg.wait_for_timeout(350)
        z=pg.evaluate("()=>{var l=[...document.querySelectorAll('.pzc-pasos .paso')];return [l.length,[...document.querySelectorAll('.pzc-pasos .katex-html')].filter(x=>!x.closest('.tc-tabla')&&x.getBoundingClientRect().right>innerWidth).length]}")
        for _ in range(9):
            n=pg.evaluate("()=>{var b=[...document.querySelectorAll('button')].find(x=>/[Pp]aso|[Vv]er la sol|Empezar/.test(x.textContent)&&x.offsetParent&&!x.disabled);if(b){b.click();return 1}return 0}")
            if not n: break
            pg.wait_for_timeout(60)
        f="/tmp/pz_%d.png"%len(P); pg.screenshot(path=f); P.append(f); print(h,q,z)
    print("errores",er[:3])
I=[Image.open(f).convert("RGB") for f in P]; k=4 if mov else 2; W,H=I[0].size; c=Image.new("RGB",(W*k,H*((len(I)+k-1)//k)),"white")
for i,m in enumerate(I): c.paste(m,(i%k*W,i//k*H))
c.save(out,quality=86)
