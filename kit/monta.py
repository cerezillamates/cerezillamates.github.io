"""monta.py: crea index/bateria de cada tema, la página del curso, la portada y el sitemap"""
import json,re,os,sys
R="/home/claude/cerezillamates.github.io/"; os.chdir(R)
V="20261226a4"
from temas import CURSOS
T1=open("3eso/polinomios/index.html").read(); T2=open("3eso/sucesiones/bateria.html").read()
def tema(c,C,i,t):
    d=f"{c}/{t['dir']}"; 
    if not os.path.exists(d+"/preguntas.js"): return False
    s=open("3eso/sucesiones/index.html").read()
    s=re.sub(r"<title>.*?</title>",f"<title>{t['t']} · {C['n']} · Seño Mercedes Cerezo</title>",s)
    s=re.sub(r'(<meta name="description" content=")[^"]*',lambda m:m[1]+f"{t['t']} de {C['n']}: fichas para estudiar y ejercicios paso a paso ("+", ".join(a.lower() if a[:4]!="TIC " else a for a in t['a'])+").",s)
    s=s.replace("3eso/sucesiones",d)
    s=re.sub(r'(calculos\.js\?v=\w+"></script>\n)(<script src="datos\.js)',lambda m:m[1]+"".join(f'<script src="../../assets/v2/{x}.js?v={V}"></script>\n' for x in ("figuras","algebra","bachi"))+m[2],s)
    s=re.sub(r'(marco\.css\?v=\w+">)',lambda m:m[1]+"".join(f'\n<link rel="stylesheet" href="../../assets/v2/{x}.css?v={V}">' for x in ("eso-fichas","bachi")),s,count=1)
    s=re.sub(r'(datos|preguntas|pasa-hoja|tema-clase)\.js\?v=\w+',lambda m:m[1]+".js?v="+t.get('v',V),s); assert "bachi.js" in s and "bachi.css" in s
    s=re.sub(r'<script src="sesion\.js[^\n]*\n',"",s)
    if os.path.exists(d+"/sesion.js"): s=s.replace('<script src="../../assets/v2/pizarra-clase.js','<script src="sesion.js?v='+V+'"></script>\n<script src="../../assets/v2/pizarra-clase.js',1)
    if os.path.exists(d+"/tipos.js"): s=re.sub(r'(<script src="datos\.js[^\n]*\n)',lambda m:m[1]+'<script src="tipos.js?v='+V+'"></script>\n',s)
    open(d+"/index.html","w").write(s)
    s=T2.replace("3eso/sucesiones",d); s=re.sub(r"<title>.*?</title>",f"<title>Batería para el examen · {t['t']} · {C['n']}</title>",s)
    s=re.sub(r'(calculos\.js\?v=\w+"></script>\n)(<script src="datos\.js)',lambda m:m[1]+"".join(f'<script src="../../assets/v2/{x}.js?v={V}"></script>\n' for x in ("figuras","algebra","bachi"))+m[2],s)
    s=re.sub(r'(bateria-tema\.css\?v=\w+">)',lambda m:m[1]+"".join(f'\n<link rel="stylesheet" href="../../assets/v2/{x}.css?v={V}">' for x in ("eso-fichas","bachi")),s,count=1)
    s=re.sub(r'(datos|preguntas|pasa-hoja|tema-clase|bateria)\.js\?v=\w+',lambda m:m[1]+".js?v="+t.get('v',V),s); assert "bachi.js" in s and "bachi.css" in s
    open(d+"/bateria.html","w").write(s); return True
def curso(c,C):
    col=json.loads(re.search(r'"%s": (\[.*?\])'%c,open("assets/v2/pasa-hoja.js").read())[1]); L=[]; hechos=[]
    ult=None
    for i,t in enumerate(C["temas"],1):
        if not tema(c,C,i,t): continue
        hechos.append((i,col[i-1],t))
        if t["b"]!=ult: L.append(f'<p class="c-bloque">{t["b"]}</p>'); ult=t["b"]
        h=t["h"]; d=f"{c}/{t['dir']}"
        L.append(f'''<section class="c-tema" id="tema-{i}" style="--c:{col[i-1]}">
  <h2 class="c-pest"><a href="#tema-{i}"><b>{i}</b>{t.get("corto",t["t"])}</a></h2>
  <div class="c-hoja">
    <div class="c-hist"><svg viewBox="0 0 200 140" role="img" aria-label="{h[0]}">{h[1]}</svg><div>
      <p class="c-quien">{h[2]}</p>
      <p>{h[3]}</p>
      <p class="c-prob">{h[4]}</p>
      <details><summary>Solución</summary><p>{h[5]}</p></details>
    </div></div>
    <ol class="c-fichas">
'''+"\n".join(f'<li><a href="{d}/index.html#{k}-ficha-1"><i>{k}</i><b>{a}</b></a></li>' for k,a in enumerate(t["a"],1))+f'''
<li><a class="c-todo" href="{d}/bateria.html"><b>Batería para el examen</b></a></li>
    </ol>
  </div>
</section>''')
    s=open("3eso.html").read(); a=s.index('<div id="temas"'); b=s.index('<details class="c-mas" id="documentales">')
    cab=s[:a].replace("3eso",c).replace("3.º ESO",C["n"]).replace("3.º de ESO",C["largo"]).replace("#5c2433",C["tapa"])
    if C.get("sub"): cab=cab.replace(f'<h1>{C["n"]}</h1>',f'<h1>{C["n"]} <small style="font-size:.6em;font-weight:500">{C["sub"]}</small></h1>')
    n=len(L)
    open(c+".html","w").write(cab+f'<div id="temas" class="carpeta" style="--filas:{n};--tapa:{C["tapa"]};view-transition-name:carpeta-{c}">\n'+"\n".join(L)+"\n</div>\n"+s[b:])
    return hechos
s=open("index.html").read(); m=open("sitemap.xml").read()
for c,C in CURSOS.items():
    if not any(os.path.exists(f"{c}/{t['dir']}/preguntas.js") for t in C["temas"]): continue
    H=curso(c,C); lom="".join(f'<i style="--c:{k}">{i}</i>' for i,k,t in H)
    li=f'<li><a class="cerrada" href="{c}.html" style="--tapa:{C["tapa"]};view-transition-name:carpeta-{c}"><span class="rotulo"><b>{C["n"]}</b>'+(f'<small>{C["sub"].replace("Matemáticas Aplicadas","Aplicadas")}</small>' if C.get("sub") else "")+'</span></a></li>'
    s,k=re.subn(r'<li>(?:<div class="cerrada vacia"[^>]*>|<a class="cerrada" href="%s\.html"[^>]*>)<span class="rotulo"><b>%s</b>.*?</li>'%(c,re.escape(C["n"])),lambda _:li,s); assert k==1,(c,k)
    for u in [c+".html"]+[f"{c}/{t['dir']}/" for _,_,t in H]:
        l=f"  <url><loc>https://cerezillamates.github.io/{u}</loc></url>\n"
        if l not in m: m=m.replace("</urlset>",l+"</urlset>")
open("index.html","w").write(s); open("sitemap.xml","w").write(m)
