"""tildes.py : en las fórmulas ya compuestas de las páginas, la letra con tilde de \\text{…} pasa a ser una sola letra"""
import re,glob,os,unicodedata
os.chdir("/home/claude/cerezillamates.github.io")
P=re.compile(r'<span class="mord accent"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:[\d.]+em;"><span style="top:-[\d.]+em;"><span class="pstrut" style="height:[\d.]+em;"></span><span class="mord(?: latin_fallback)?">([A-Za-zı])</span></span><span style="top:-[\d.]+em;"><span class="pstrut" style="height:[\d.]+em;"></span><span class="accent-body" style="left:-0\.25em;"><span class="mord">([ˊ˜¨])</span></span></span></span></span></span></span>')
T={"ˊ":"\u0301","˜":"\u0303","¨":"\u0308"}; N=0
for f in glob.glob("**/*.html",recursive=True):
    s=open(f,encoding="utf-8").read(); t,n=P.subn(lambda m:'<span class="mord">'+unicodedata.normalize("NFC",("i" if m[1]=="ı" else m[1])+T[m[2]])+"</span>",s)
    if n: open(f,"w",encoding="utf-8").write(t); N+=n; print(f,n)
print(N)
