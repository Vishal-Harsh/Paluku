// NeMo log-mel frontend for 16 kHz mono PCM. Return 80 x frames.
function features(x){
 const frames=1+Math.floor(x.length/160),mel=new Float32Array(80*frames),p=new Float64Array(257)
 const re=new Float64Array(512),im=new Float64Array(512),rev=[],cos=[],sin=[],win=[],hz=[]
 for(let i=0;i<512;i++){
  rev.push(parseInt(i.toString(2).padStart(9,'0').split('').reverse().join(''),2))
  cos.push(Math.cos(i*Math.PI/256));sin.push(-Math.sin(i*Math.PI/256))
  win.push(i>=400?0:.5-.5*Math.cos(Math.PI*i/200))
 }
 for(let i=0;i<=81;i++){
  const z=(15+27*Math.log(8)/Math.log(6.4))*i/81
  hz.push(z<15?200*z/3:1000*Math.exp((z-15)*Math.log(6.4)/27))
 }
 for(let t=0;t<frames;t++){
  im.fill(0)
  for(let i=0;i<512;i++){
   const n=t*160-200+i
   re[rev[i]]=n<0||n>=x.length?0:(x[n]-.97*(x[n-1]||0))*win[i]
  }
  for(let h=1;h<512;h*=2)for(let i=0;i<512;i+=2*h)for(let j=0;j<h;j++){
   let a=i+j,b=a+h,k=j*256/h,u=cos[k]*re[b]-sin[k]*im[b],v=cos[k]*im[b]+sin[k]*re[b]
   re[b]=re[a]-u;im[b]=im[a]-v;re[a]+=u;im[a]+=v
  }
  for(let k=0;k<=256;k++)p[k]=re[k]*re[k]+im[k]*im[k]
  for(let m=0;m<80;m++){
   let a=hz[m],b=hz[m+1],c=hz[m+2],s=0
   for(let k=Math.ceil(a/31.25);k<=Math.min(256,Math.floor(c/31.25));k++){
    let f=k*31.25;s+=p[k]*Math.min((f-a)/(b-a),(c-f)/(c-b))
   }
   mel[m*frames+t]=Math.log(2*s/(c-a)+2**-24)
  }
 }
 for(let k=0;k<mel.length;k+=frames){
  let m=0,v=0
  for(let j=k;j<k+frames;j++)m+=mel[j]/frames
  for(let j=k;j<k+frames;j++)v+=(mel[j]-m)**2
  let sd=Math.sqrt(v/(frames-1))+1e-5
  for(let j=k;j<k+frames;j++)mel[j]=(mel[j]-m)/sd
 }
 return mel
}
let ortSession,backend,lex
async function infer(x){
 const data=features(x),n=data.length/80
 const values=await ortSession.run({audio_signal:new backend.Tensor('float32',data,[1,80,n]),length:new backend.Tensor('int64',BigInt64Array.of(BigInt(n)),[1])})
 const out=values[ortSession.outputNames[0]],v=out.dims.at(-1),a=out.data
 let prev=-1,units=[]
 for(let i=0;i<a.length;i+=v){
  let id=0
  for(let j=1;j<v;j++)if(a[i+j]>a[i+id])id=j
  if(id!==prev&&id<lex.length&&id>0)units.push({s:lex[id],at:i/v*.04})
  prev=id
 }
 return units.map(u=>u.s).join('').replaceAll('▁',' ').trim()
}
self.onmessage=async({data:d})=>{
 try{
 if(d.model){
  let url=URL.createObjectURL(new Blob([d.source],{type:'text/javascript'}))
  backend=await import(url);URL.revokeObjectURL(url);lex=d.lex
  backend.env.wasm.wasmPaths={wasm:URL.createObjectURL(new Blob([d.wasm],{type:"application/wasm"})),mjs:URL.createObjectURL(new Blob([d.mjs],{type:"text/javascript"}))};backend.env.wasm.numThreads=1
  backend.env.wasm.proxy=false;backend.env.logLevel='error'
  ortSession=await backend.InferenceSession.create(d.model,{executionProviders:['wasm'],graphOptimizationLevel:'all'})
  postMessage({ready:true})
 }else postMessage({id:d.id,text:await infer(d.samples)})
 }catch(e){postMessage({id:d.id,error:String(e.message||e).slice(0,500)})}
}
