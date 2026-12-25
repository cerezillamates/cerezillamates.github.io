"""eso.py: pone en la carpeta de 1.º, 2.º y 3.º ESO los temas de claude/temas-2, en su orden, con números y colores nuevos"""
import re,subprocess,os,json
os.chdir("/home/claude/cerezillamates.github.io"); V="20261225h3"
g=lambda p:subprocess.run(["git","show","origin/temas-2:"+p],capture_output=True,text=True,check=True).stdout
O={"1eso":[("Números",["divisibilidad","enteros","fracciones","decimales","potencias","proporcionalidad"]),("Álgebra",["algebra"]),("Geometría",["figuras","areas"]),("Funciones",["funciones"]),("Estadística y probabilidad",["estadistica"])],
"2eso":[("Números",["divisibilidad","enteros","fracciones","potencias","proporcionalidad"]),("Álgebra",["polinomios","ecuaciones","sistemas"]),("Geometría",["pitagoras","cuerpos"]),("Funciones",["funciones"]),("Estadística y probabilidad",["estadistica","probabilidad"])],
"3eso":[("Números",["fracciones","potencias","proporcionalidad"]),("Álgebra",["polinomios","ecuaciones","sistemas","sucesiones"]),("Geometría",["geometria","cuerpos","movimientos"]),("Funciones",["funciones"]),("Estadística y probabilidad",["estadistica","probabilidad"])]}
COL={"2eso/enteros":"#1f6f3a","2eso/pitagoras":"#7b2d8b","2eso/cuerpos":"#7a5200","2eso/probabilidad":"#0f5c6e"}
NUEVOS="1eso/enteros 1eso/decimales 1eso/proporcionalidad 1eso/algebra 1eso/figuras 1eso/areas 1eso/estadistica 2eso/enteros 2eso/pitagoras 2eso/cuerpos 2eso/probabilidad 3eso/geometria 3eso/cuerpos 3eso/movimientos 3eso/probabilidad".split()
sec=lambda s:{re.search(r'href="[123]eso/(\w+)/',m)[1]:m for m in re.findall(r'<section class="c-tema".*?</section>',s,re.S)}
arr={}; mapa=open("sitemap.xml").read(); port=open("index.html").read()
for t in NUEVOS:
    c,d=t.split("/"); os.makedirs(t,exist_ok=True); base="3eso/sucesiones"
    for f in("datos.js","preguntas.js"): open(f"{t}/{f}","w").write(g(f"{t}/{f}"))
    for f in("index.html","bateria.html"):
        v=g(f"{t}/{f}"); s=open(f"{base}/{f}").read()
        s=re.sub(r"<title>.*?</title>",lambda _:re.search(r"<title>.*?</title>",v)[0].replace("· Mercedes Cerezo","· Seño Mercedes Cerezo"),s)
        d0=re.search(r'<meta name="description" content="[^"]*"',v)
        if d0: s=re.sub(r'<meta name="description" content="[^"]*"',lambda _:d0[0],s)
        s=s.replace(base,t).replace("3eso.html",c+".html")
        s=re.sub(r'(<script src="datos\.js)',r'<script src="../../assets/v2/figuras.js?v='+V+r'"></script>\n\1',s,1)
        s=re.sub(r"((?:datos|preguntas)\.js\?v=)\w+",r"\g<1>"+V,s)
        if "eso-fichas.css" not in s: s=re.sub(r'(<link rel="stylesheet" href="\.\./\.\./assets/v2/(?:marco|bateria-tema)\.css[^>]*>)(?![\s\S]*(?:marco|bateria-tema)\.css)',r'\1\n<link rel="stylesheet" href="../../assets/v2/eso-fichas.css?v=20261225h3">',s,1)
        assert "figuras.js" in s and "eso-fichas.css" in s,(t,f); open(f"{t}/{f}","w").write(s)
    u=f"  <url><loc>https://cerezillamates.github.io/{t}/</loc></url>\n"
    if u not in mapa: mapa=mapa.replace("</urlset>",u+"</urlset>")
for c,B in O.items():
    s=open(c+".html").read(); S=sec(g(c+".html")); S.update(sec(s)); n=0; L=[]; cols=[]
    for b,T in B:
        L.append(f'<p class="c-bloque">{b}</p>')
        for d in T:
            n+=1; m=S[d]; col=COL.get(f"{c}/{d}") or re.search(r"--c:(#\w+)",m)[1]; cols.append(col)
            m=re.sub(r'id="tema-\d+" style="--c:#\w+"',f'id="tema-{n}" style="--c:{col}"',m); m=re.sub(r'href="#tema-\d+"><b>\d+</b>',f'href="#tema-{n}"><b>{n}</b>',m); m=m.replace(" c-aparte",""); L.append(m)
            for f in os.listdir(f"{c}/{d}"):
                if f.endswith((".js",".html")):
                    p=f"{c}/{d}/{f}"; x=open(p).read(); y=re.sub(r"(TEMA\.num\s*=\s*|(?<![\w.])num:\s*)\d+(?=\s*[,;}\n])",lambda k:k[1]+str(n),x,1) if "TEMA" in x and not f.startswith("preguntas") else x
                    if y!=x: open(p,"w").write(y)
    assert len(set(cols))==len(cols),cols; arr[c]=cols
    a=re.search(r'<div id="temas" class="carpeta[^"]*" style="--filas:\d+',s); z=s.rindex("</section>")+10; ini=s.index(">",a.end())+1
    cab=re.sub(r'class="carpeta[^"]*" style="--filas:\d+',f'class="carpeta{" c-larga" if n+len(B)>14 else ""}" style="--filas:{n+len(B)}',s[a.start():ini])
    open(c+".html","w").write(s[:a.start()]+cab+"\n"+"\n".join(L)+s[z:])
p="assets/v2/pasa-hoja.js"; s=open(p).read()
for c,l in arr.items(): s,k=re.subn(r'"%s": \[[^\]]*\]'%c,'"%s": %s'%(c,json.dumps(l)),s); assert k==1
open(p,"w").write(s); open("sitemap.xml","w").write(mapa); print({c:len(l) for c,l in arr.items()})
