const {chromium}=require('playwright-core')
;(async()=>{
const b=await chromium.launch({channel:'msedge'})
try{
let p=await b.newPage({offline:true}),errors=[],external=[]
p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url())})
await p.goto(require('url').pathToFileURL(require('path').resolve(process.argv[2],'Paluku.html')).href)
console.log(await p.evaluate(async()=>{
 await openEngine()
 let k='బాగా ఉన్నాను',r=await hearLocal(await pcm16(Uint8Array.from(atob(clips[k]),c=>c.charCodeAt(0)).buffer))
 if(!voiceMatch(r.raw,hl(14,0)))throw Error('bad decode')
 return [r.roman,route.length,missions.length,Object.keys(clips).length]
}))
if(errors.length||external.length)throw Error([...errors,...external].join(','))
console.log('OFFLINE PASS')
}finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1})
