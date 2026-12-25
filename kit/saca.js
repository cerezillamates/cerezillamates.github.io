/* saca.js curso/tema : resumen de fichas y ejercicios */
const fs=require("fs"),vm=require("vm");const d=process.argv[2];
const w={};const c={window:w,document:{documentElement:{classList:{contains(){return false}}}},console,Math};vm.createContext(c);w.window=w;
vm.runInContext("var window=globalThis;window.TABLA=function(f){return '[TABLA '+f.map(r=>r.join('|')).join(' / ')+']'};",c);
for(const f of ["assets/v2/calculos.js","assets/v2/figuras.js","assets/v2/algebra.js","assets/v2/bachi.js",d+"/datos.js"]) vm.runInContext(fs.readFileSync(f,"utf8"),c);
const T=vm.runInContext("TEMA",c);const s=x=>String(x).replace(/<svg[\s\S]*?<\/svg>/g,"[svg]").replace(/\\dfrac/g,"\\f").replace(/<\/?(p|ul|div)[^>]*>/g,"").replace(/\s+/g," ");
T.apartados.forEach((A,a)=>{console.log("\n## "+(a+1)+" "+A.t);A.fichas.forEach((f,i)=>console.log(" F"+(i+1)+" ["+f.t+"]"+(f.g?"{g}":"")+" → "+JSON.stringify(A.detras&&A.detras[i])+(process.argv[3]?" "+s(f.h):"")));
A.ejercicios.forEach((e,i)=>console.log(" e"+(i+1)+" ("+e.t+") "+s(e.en).slice(0,150)));A.clase.forEach((e,i)=>console.log(" c"+(i+1)+" "+s(e[0]).slice(0,130)))});
