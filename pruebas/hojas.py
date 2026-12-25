# hojas.py salida.jpg tema... : todas las hojas «para empezar» y «error» ya corregidas, en miniatura; avisa si siguen en otra hoja o desbordan
import sys,subprocess,glob,os
from playwright.sync_api import sync_playwright
o=sys.argv[1]; U=sys.argv[2:]; m=0
if U[0]=="movil": m=1; U=U[1:]
for f in glob.glob("/tmp/hj_*"): os.remove(f)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":390,"height":800} if m else {"width":1366,"height":768}); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:200])); n=0
    for t in U:
        pg.goto(f"http://localhost:8812/{t}/index.html"); pg.wait_for_timeout(500); L=pg.evaluate("window.SESION?SESION.length:0")
        for a in range(1,L+1):
            for k in ("empezar","error"):
                pg.evaluate("h=>location.hash=h",f"{a}-{k}-1"); pg.wait_for_timeout(260); pg.click('[data-h="todas"]'); pg.wait_for_timeout(60)
                q=pg.evaluate("()=>{var R=document.querySelector('.tc-rollo'),f=R.querySelector('.m-flujo'),r=f.getBoundingClientRect();return [R.classList.contains('m-sigue'),[...f.querySelectorAll('.katex-html,p,.tc-resp')].filter(x=>x.getBoundingClientRect().right>r.right+2).length,parseFloat(getComputedStyle(f.querySelector('article')).fontSize)]}")
                if q[1] or (q[0] and not m) or q[2]<15: print(t,a,k,"SIGUE" if q[0] else "","desborda" if q[1] else "",q[2])
                pg.screenshot(path=f"/tmp/hj_{n:03}.jpg",type="jpeg",quality=70); n+=1
    print("hojas",n,er)
subprocess.run(["montage",*sorted(glob.glob("/tmp/hj_*")),"-tile","4x" if not m else "10x","-geometry","700x+3+3" if not m else "260x+3+3","-quality","75",o])
