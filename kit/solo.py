"""solo.py curso salida tema…: hoja de contactos solo con las fichas (después de fichas.py)"""
import subprocess,sys
from playwright.sync_api import sync_playwright
cur,out,*temas=sys.argv[1:]; fs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page()
    for t in temas:
        pg.goto(f"http://localhost:8812/{cur}/{t}/index.html"); pg.wait_for_timeout(300)
        k=pg.evaluate("(()=>{let r=[],i=0;TEMA.apartados.forEach(A=>{if(A.profe)return;A.fichas.forEach((f,j)=>{i++;r.push(i);if(A.detras&&A.detras[j]&&A.detras[j].length)i++})});return r})()")
        fs+=[f"/tmp/t_{cur}_{t}_{i:03}.jpg" for i in k]
subprocess.run(["montage",*fs,"-tile","5x","-geometry","560x+3+3","-quality","74",out])
