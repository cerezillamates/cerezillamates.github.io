"""letrasvg.py ancho página… : texto demasiado pequeño dentro de las figuras (y fuera) en las tarjetas de 2.º Bach"""
import sys,json
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]); MIN=float(sys.argv[2])
JS="""(MIN)=>{var f=document.querySelector('.m-flujo'); if(!f) return null; var o={};
 f.querySelectorAll('svg').forEach(function(s){ var r=s.getBoundingClientRect(); if(r.width<30||r.height<20) return; if(s.closest('details:not([open])')) return;
   var m=99,tx=''; s.querySelectorAll('text').forEach(function(t){ if(!t.textContent.trim()) return; var q=t.getBoundingClientRect(); if(!q.width) return; var c=t.getScreenCTM(); var fs=parseFloat(getComputedStyle(t).fontSize)*Math.hypot(c.a,c.b); if(fs<m){m=fs;tx=t.textContent.trim().slice(0,18)} });
   if(m<MIN) o[Math.round(r.width)+'x'+Math.round(r.height)+' '+m.toFixed(1)+' '+tx]=1; });
 return Object.keys(o)}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); N=0
    for t in sys.argv[3:]:
        pg=b.new_page(viewport={"width":W,"height":844 if W<800 else 768}); pg.goto("http://localhost:8812/"+t); pg.wait_for_timeout(900)
        ids=pg.evaluate("[...document.querySelectorAll('#teoria>.tarjeta-tipo[id]')].map(x=>x.id)")
        for i in ids:
            pg.evaluate("h=>{location.hash=h}",i); pg.wait_for_timeout(260); N+=1
            r=pg.evaluate(JS,MIN)
            if r: print(t.replace('2bach-ccss/','')+"#"+i,"|",r[:4],flush=True)
            if pg.evaluate("()=>{var b=document.querySelector('.m-voltea');if(b){b.click();return 1}return 0}"):
                pg.wait_for_timeout(480); N+=1; r=pg.evaluate(JS,MIN)
                if r: print(t.replace('2bach-ccss/','')+"#"+i+"/d","|",r[:4],flush=True)
                pg.evaluate("document.querySelector('.m-voltea')&&document.querySelector('.m-voltea').click()"); pg.wait_for_timeout(160)
        pg.close()
    print("hojas",N)
