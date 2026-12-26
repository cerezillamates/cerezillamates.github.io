"""tema.py curso/tema : apartados, fichas y enunciados (detrás y en clase) de un tema, en texto"""
import sys,re
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for t in sys.argv[1:]:
        pg=b.new_page(); pg.goto("http://localhost:8812/%s/index.html"%t); pg.wait_for_timeout(900)
        L=pg.evaluate("""()=>TEMA.apartados.map(A=>({n:A.nombre||A.t||A.tit||A.n||'',f:(A.fichas||[]).map((f,i)=>({t:f.t||f.tit||f.nombre||Object.keys(f).join(),d:(A.detras&&A.detras[i]||[]).map(x=>x.e||x.q||x.en||x[0]||JSON.stringify(x).slice(0,120))})),c:(A.clase||[]).map(x=>x.e||x.q||x.en||x[0]||JSON.stringify(x).slice(0,160))}))""")
        lim=lambda x: re.sub(r'<[^>]+>',' ',str(x)).replace('\n',' ')[:230]
        print('=====',t)
        for i,A in enumerate(L):
            print('##',i+1,A['n'])
            for f in A['f']:
                print('  *',lim(f['t']))
                for d in f['d']: print('      -',lim(d))
            print('  en clase:')
            for c in A['c']: print('      ·',lim(c))
        pg.close()
