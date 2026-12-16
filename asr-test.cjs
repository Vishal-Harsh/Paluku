const {chromium}=require('playwright-core')
;(async()=>{
const b=await chromium.launch({channel:'msedge'})
try{
let p=await b.newPage();p.on('pageerror',e=>console.log(e.message));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))})
await p.goto(require('url').pathToFileURL(process.cwd()+'/Paluku.html').href)
if(!await p.evaluate(()=>typeof openEngine==='function'))await p.addScriptTag({path:'local-voice.js'})
console.log(await p.evaluate(async()=>{
 let start=performance.now();await openEngine()
 let out=[Math.floor(performance.now()-start)]
 for(let t of ['ఎలా ఉన్నారు','బాగా ఉన్నాను','నాకు నీళ్లు కావాలి','నేను చదువుతున్నాను','పని చేస్తున్నాను','ఎక్కడ ఉన్నావు']){
 let x=await pcm16(Uint8Array.from(atob(clips[t]),c=>c.charCodeAt(0)).buffer)
 start=performance.now()
 let r=await hearLocal(x)
 out.push([t,r,Math.floor(performance.now()-start)])
 }
 return out
}))
}finally{await b.close()}
})().catch(e=>{console.log(e.message.slice(0,600));process.exitCode=1})
