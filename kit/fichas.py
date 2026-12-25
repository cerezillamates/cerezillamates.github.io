"""fichas.py curso/tema [ancho]: todas las fichas y los reversos en una hoja de contactos /tmp/t_<tema>.jpg; avisa de hojas dobles, errores y tipos sin asignar"""
import sys,subprocess,os,glob
from playwright.sync_api import sync_playwright
t=sys.argv[1]; w=int(sys.argv[2]) if len(sys.argv)>2 else 1366; n=t.replace("/","_")
for f in glob.glob(f"/tmp/t_{n}_*"): os.remove(f)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":w,"height":768 if w>800 else 800}); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:200]))
    pg.goto(f"http://localhost:8812/{t}/index.html"); pg.wait_for_timeout(500); pg.screenshot(path=f"/tmp/t_{n}_000.jpg",type="jpeg",quality=70)
    H=pg.evaluate("(function(){var r=[];TEMA.apartados.forEach(function(A,a){if(A.profe)return;A.fichas.forEach(function(f,i){r.push([(a+1)+'-ficha-'+(i+1)]);if(A.detras&&A.detras[i]&&A.detras[i].length)r.push([(a+1)+'-detras-'+(i+1)]);});for(var p=0;p*4<(A.clase||[]).length;p++)r.push([(a+1)+'-clase-'+(p+1)]);});return r})()")
    print("errores",er,"sin poner",pg.evaluate("window.FALTAN||[]"),"fórmulas",pg.evaluate("window.ERRORES||[]"))
    for i,(h,) in enumerate(H,1):
        pg.evaluate("h=>location.hash=h",h); pg.wait_for_timeout(950 if 'detras' in h else 250)
        o=pg.evaluate("()=>{var R=document.querySelector('.tc-rollo'),f=R.querySelector('.m-flujo'),r=f.getBoundingClientRect();var mal=[...f.querySelectorAll('.katex-html,table')].filter(x=>x.getBoundingClientRect().right>r.right+3).length;var peq=[...f.querySelectorAll('.katex')].filter(x=>x.getBoundingClientRect().width&&parseFloat(getComputedStyle(x).fontSize)<12.5).length;return [R.classList.contains('m-sigue'),mal,peq]}")
        if (o[0] and "ficha" in h) or o[1] or o[2]: print(h,"SIGUE" if o[0] else "","desborda" if o[1] else "","pequeñas %d"%o[2] if o[2] else "")
        pg.screenshot(path=f"/tmp/t_{n}_{i:03}.jpg",type="jpeg",quality=70)
    if er: print(er)
fs=sorted(glob.glob(f"/tmp/t_{n}_*.jpg")); subprocess.run(["montage",*fs,"-tile","5x" if w>800 else "8x","-geometry","600x+3+3" if w>800 else "300x+3+3","-quality","72",f"/tmp/T.jpg"])
