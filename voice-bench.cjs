const {chromium}=require('playwright-core')
;(async()=>{
let b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',e=>console.log(e.message))
await p.goto(require('url').pathToFileURL(process.cwd()+'/Paluku.html').href)
console.log(await p.evaluate(async()=>{
 let n=0,miss=[],passed=0,blind=0
 for(let i of classOrder){
  for(let j=0;j<2;j++){
   const l=hl(i,j),a=await hearLocal(await pcm16(Uint8Array.from(atob(clips[l[3]]),c=>c.charCodeAt(0)).buffer));n++
   if(voiceMatch(a.raw||'',l))passed++;else miss.push([l[0],a.roman])
   if(scoreOral(i,a.raw||''))blind++
  }
 }
 return {n,passed,blind,miss}
}))
}finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1})
