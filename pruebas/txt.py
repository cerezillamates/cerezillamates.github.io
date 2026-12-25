import sys,re,html
f,pat=sys.argv[1],sys.argv[2]; n=int(sys.argv[3]) if len(sys.argv)>3 else 500
s=open(f).read(); s=re.sub(r'<span class="katex"><span class="katex-mathml">[\s\S]*?<annotation encoding="application/x-tex">([\s\S]*?)</annotation></semantics></math></span><span class="katex-html"[\s\S]*?</span></span></span>(?=(?:</span>)*(?:[^<]|<(?!span)))',lambda m:"$"+m[1]+"$",s); s=re.sub(r"<annotation[^>]*>([\s\S]*?)</annotation>",r"⟨\1⟩",s); s=re.sub(r"<script[\s\S]*?</script>","",s); s=html.unescape(re.sub(r"<[^>]+>"," ",s)); s=re.sub(r"\s+"," ",s)
for m in list(re.finditer(pat,s))[:3]: print("…"+s[max(0,m.start()-n):m.end()+n//2]+"…\n")
