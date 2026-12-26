"""tema2.py curso/tema… : apartados, fichas y, detrás de cada una, los enunciados enteros"""
import sys,re
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for t in sys.argv[1:]:
        pg=b.new_page(); pg.goto("http://localhost:8812/%s/index.html"%t); pg.wait_for_timeout(900)
        if t==sys.argv[1]: print(pg.evaluate("()=>{var A=TEMA.apartados[0];return JSON.stringify({k:Object.keys(A),d:A.detras&&A.detras[0],e:(A.ej||A.ejercicios||A.ejs||[]).slice&&(A.ej||A.ejercicios||A.ejs||[]).slice(0,1)}).slice(0,900)}"))
        L=pg.evaluate("""()=>TEMA.apartados.map(A=>{var E=A.ej||A.ejercicios||A.ejs||[];return {n:A.nombre||A.t||A.tit||A.n||'',f:(A.fichas||[]).map((f,i)=>({t:f.t||f.tit||'',d:(A.detras&&A.detras[i]||[]).map(k=>{var x=typeof k==='number'?E[k-1]:k;return x&&(x.e||x.q||x.en||x[0]||JSON.stringify(x).slice(0,200))||k})})),c:(A.clase||[]).map(x=>x.e||x.q||x[0]||'')}})""")
        lim=lambda x: re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(x)))[:260]
        print('=====',t)
        for i,A in enumerate(L):
            print('##',i+1,A['n'])
            for f in A['f']:
                print('  *',lim(f['t']))
                for d in f['d']: print('      -',lim(d))
            if len(sys.argv)<9:
                for c in A['c']: print('      ·',lim(c))
        pg.close()
