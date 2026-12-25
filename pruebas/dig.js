/* resumen de un tema: apartados, fichas (texto), ejercicios (enunciados) */
const fs=require("fs"),vm=require("vm"),R="/home/claude/cerezillamates.github.io/";
for(const t of process.argv.slice(2)){ const d=R+t; const h=fs.readFileSync(d+"/index.html","utf8"); const w={location:{pathname:"/"+t+"/index.html"}}; w.window=w; w.console=console; w.document={createElement:()=>({}),head:{appendChild(){}}}; vm.createContext(w);
 for(const m of h.matchAll(/<script>([\s\S]*?)<\/script>|<script src="([^"?]+)[^"]*"/g)){ if(m[1]!==undefined){ try{ vm.runInContext(m[1],w);}catch(e){ console.log("ERR",e.message);} } else { const f=m[2]; if(/tema-clase|pasa-hoja|pizarra-clase|profe|atras|katex|desliza|sesion/.test(f)) continue; try{ vm.runInContext(fs.readFileSync(require("path").join(d,f),"utf8"),w,f);}catch(e){ console.log("ERR",f,e.message); } } }
 const L=s=>typeof s!=="string"?"":s.replace(/<svg[\s\S]*?<\/svg>/g,"[dibujo]").replace(/<\/(p|li|tr|div|h\d)>/g," / ").replace(/<\/t[dh]>/g," | ").replace(/<[^>]+>/g,"").replace(/\s+/g," ").replace(/( \/ )+/g," / ").trim();
 console.log("#### "+t+" · "+w.TEMA.tema); const corto=+process.env.N||420;
 w.TEMA.apartados.forEach((A,a)=>{ console.log("## "+(a+1)+". "+A.t); A.fichas.forEach(f=>console.log(" F "+f.t+": "+L(f.h).slice(0,corto))); if(process.env.E) console.log(" E "+A.ejercicios.map(e=>L(e.en).slice(0,70)).join(" ;; ")); }); }
