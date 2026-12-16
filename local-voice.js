// Load local assets only on voice practice. No server, fetch or API key.
let voiceEngine=null,voiceBoot=null,voiceStore=null,reqNumber=0,sessionAudio=null,take=null
const pendingAudio=new Map()
function localFile(name){
 return new Promise((ok,fail)=>{
 let tag=document.createElement('script')
 tag.onload=()=>{tag.remove();ok()}
 tag.onerror=()=>{tag.remove();fail(Error('MayaVoice folder nahin mila. Paluku.html aur MayaVoice ko ek hi folder mein rakho.'))}
 tag.src='MayaVoice/'+name;document.head.append(tag)
 })
}
function mayaChunk(k,i,str){let bytes=atob(str),out=voiceStore[k];for(let p=0;p<bytes.length;p++)out[i+p]=bytes.charCodeAt(p)}
async function openEngine(){
 if(voiceBoot)return voiceBoot
 voiceBoot=(async()=>{
 await localFile('load.js')
 let c=window.mayaConfig;voiceStore=c.sizes.map(x=>new Uint8Array(x))
 for(let i=0;i<c.parts.length;i++){
  voiceStatus('Pehli baar awaaz ki taiyaari… '+Math.floor(90*i/c.parts.length)+'%')
  await localFile(c.parts[i])
 }
 let url=URL.createObjectURL(new Blob([c.worker],{type:'text/javascript'}))
 let w=voiceEngine=new Worker(url);URL.revokeObjectURL(url)
 await new Promise((ok,fail)=>{
  const timeout=setTimeout(()=>fail(Error('Voice model timeout')),90000)
  w.onmessage=({data:d})=>{
   if(d.ready){clearTimeout(timeout);ok();return}
   if(d.id==null){clearTimeout(timeout);fail(Error(d.error));return}
   const cb=pendingAudio.get(d.id);if(!cb)return
   pendingAudio.delete(d.id);if(d.error)cb.fail(Error(d.error));else cb.ok(d.text)
  }
  w.onerror=e=>{clearTimeout(timeout);fail(Error(e.message));for(const cb of pendingAudio.values())cb.fail(Error(e.message));pendingAudio.clear()}
  let [wasm,model]=voiceStore
  w.postMessage({wasm,model,source:c.source,mjs:c.mjs,lex:c.lex},[wasm.buffer,model.buffer]);voiceStore=null
 })
 })().catch(e=>{voiceEngine?.terminate();voiceBoot=voiceEngine=voiceStore=null;throw e})
 return voiceBoot
}
async function decodeLocal(samples){
 await openEngine()
 return new Promise((ok,fail)=>{
  let id=++reqNumber
  let timer=setTimeout(()=>{pendingAudio.delete(id);fail(Error('Awaaz samajhne mein der ho gayi.'))},50000)
  pendingAudio.set(id,{ok:v=>{clearTimeout(timer);ok(v)},fail:e=>{clearTimeout(timer);fail(e)}})
  voiceEngine.postMessage({id,samples})
 })
}
async function pcm16(bytes){
 let context=new OfflineAudioContext(1,1,16000)
 let data=await context.decodeAudioData(bytes)
 return data.getChannelData(0)
}
function energyProfile(x){
 let frames=[]
 for(let i=0;i+320<=x.length;i+=160){
  let e=0;for(let j=i;j<i+320;j++)e+=x[j]*x[j]
  frames.push(Math.sqrt(e/320))
 }
 let peak=Math.max(...frames,0),cut=Math.max(.002,peak*.082),start=frames.findIndex(v=>v>cut),end=frames.findLastIndex(v=>v>cut)
 let active=0,pause=0,gap=0
 for(let i=Math.max(start,0);i<=end;i++){
 if(frames[i]>cut){active++;gap=0}else pause=Math.max(pause,++gap)
 }
 return {peak,active:active/100,span:Math.max(0,end-start+1)/100,pause:pause/100,start:Math.max(0,start-22)*160,end:(end+25)*160}
}
function voiceStatus(s){let h=$('#voiceStatus');if(h)h.textContent=s}
function stopTake(){
 let t=take;take=null
 if(t){clearInterval(t.timer);if(t.recorder?.state==='recording')t.recorder.stop();t.stream?.getTracks().forEach(tr=>tr.stop())}
 if(sessionAudio){URL.revokeObjectURL(sessionAudio);sessionAudio=null}
}
function speakButton(mode){return '<div class="speakNow">'+btn('● Bolkar jawaab do',"captureSpeech(this,'"+mode+"')")+'<small id="voiceStatus" role="status">Offline mic · Awaaz isi device par rahegi</small><div id="voiceResult"></div></div>'}
async function captureSpeech(b,mode){
 if(take?.recorder?.state==='recording'){take.recorder.stop();return}
 if(take)return
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){voiceStatus('Mic ke liye Chrome ya Edge mein kholo.');return}
 stopTake();silence();clearMic();window.speechSynthesis?.cancel();rec?.abort()
 let t=take={mode},output=$('#voiceResult');output.innerHTML='';b.disabled=true
 function end(){clearInterval(t.timer);t.stream?.getTracks().forEach(tr=>tr.stop());if(take===t){take=null;b.disabled=false;b.textContent='● Phir se bolo'}}
 try{
 await openEngine()
 if(take!==t||!b.isConnected)return
 voiceStatus('Mic ki anumati do, phir bolo.')
 let stream=t.stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,noiseSuppression:false,echoCancellation:false,autoGainControl:false}})
 if(take!==t||!b.isConnected){end();return}
 let data=[],r=t.recorder=new MediaRecorder(stream)
 r.ondataavailable=e=>{if(e.data.size)data.push(e.data)}
 r.onerror=()=>{end();voiceStatus('Mic ruk gaya. Phir koshish karo.')}
 r.onstop=async()=>{
 clearInterval(t.timer);stream.getTracks().forEach(tr=>tr.stop())
 if(take!==t||!b.isConnected)return
 b.disabled=true;voiceStatus('Sun rahi hoon…')
 try{
 let blob=new Blob(data,{type:r.mimeType});sessionAudio=URL.createObjectURL(blob)
 output.innerHTML='<audio controls src="'+sessionAudio+'"></audio><div id="analysisHI"></div>'
 let pcm=await pcm16(await blob.arrayBuffer())
 let result=await hearLocal(pcm,mode)
 if(take!==t||!b.isConnected)return
 end();voiceStatus('Apni recording suno');await onHeard(result,mode)
 }catch(e){if(take===t){end();voiceStatus('Saaf awaaz nahin mili. Phir se bolo.');console.warn(e)}}
 }
 b.disabled=false;b.textContent='■ Roko';r.start()
 let max=mode==='story'?35:15,secs=0
 voiceStatus('Ab bolo · '+max+' second tak')
 t.timer=setInterval(()=>{if(++secs>=max&&r.state==='recording')r.stop();else voiceStatus('Sun rahi hoon · '+secs+' s')},1000)
 }catch(e){if(take===t){end();voiceStatus(e.message.includes('MayaVoice')?e.message:t.recorder?'Mic nahin chala.':voiceEngine?'Mic nahin mila ya permission nahin hai. Browser mein mic allow karo.':'Voice pack nahin khula. Chrome ya Edge mein phir koshish karo.');console.warn(e)}}
}
async function hearLocal(x,mode){
 let meter=energyProfile(x)
 if(meter.active<.18||meter.peak<.004)return {empty:true,meter}
 let bits=[],offset=meter.start<9000?0:meter.start,last=x.length-meter.end<9000?x.length:Math.min(x.length,meter.end)
 while(offset<last){
 let end=Math.min(last,offset+16000*12)
 if(end<last){
  let low=Infinity,cut=end
  for(let j=end-32000;j<end;j+=400){
   let s=0;for(let i=j;i<j+400;i++)s+=x[i]*x[i]
   if(s<low){low=s;cut=j+200}
  }
  end=cut
 }
 if(end-offset>3200)bits.push(await decodeLocal(x.slice(offset,end)))
 offset=end
 }
 let raw=bits.join(' ').trim()
 if((mode==='class'||mode==='oral')&&x.length<160000){
 let q=mode==='oral'?oral?.list[oral.at]:null,target=q&&q.n<2?hl(q.i,q.line):mode==='class'&&study?nowHI().l:null
 if(target&&!voiceMatch(raw,target)&&!/(ru|vu|av)$/.test(shortKey(raw))){
 const trimmed=x.slice(Math.max(0,meter.start+1600),Math.min(x.length,meter.end-1600))
 let other=await decodeLocal(trimmed)
 if(voiceMatch(other,target))raw=other
 }
 }
 return {meter,raw,roman:spokenRoman(raw),empty:!raw}
}
function spokenRoman(s){return latinHI(s).replace(/\s+/g,' ').replace(/\s+([?.!])/g,'$1').trim()}
function shortKey(v){return hiKey(spokenRoman(v)).replace(/yela/g,'ela').replace(/vunn/g,'unn').replace(/chestun+anu/g,'chestunanu').replace(/chestun+av/g,'chestunav').replace(/yem/g,'em').replace(/nilu/g,'nillu').replace(/tunn/g,'tun').replace(/s+tun/g,'stun').replace(/vellu/g,'velu').replace(/ardam/g,'artam').replace(/tikk?et/g,'tiket').replace(/ticket/g,'tiket').replace(/aafisu|afisu|aafis|afis/g,'office').replace(/idli|idlee/g,'idli').replace(/istam/g,'ishtam')}
function voiceMatch(v,l){
 if(matchesHI(v,l)||matchesHI(spokenRoman(v),l))return true
 let a=shortKey(v)
 return [l[0],l[3]].some(x=>shortKey(x)===a)
}
function syllableTip(l,v){
 let a=shortKey(v),target=shortKey(l[0]),w=l[0].replace(/[?,]/g,'').split(' ')
 if(/nu$/.test(target)&&/(ru|vu|av)$/.test(a))return 'Mujhe aakhir mein “'+(a.endsWith('ru')?'ru':'vu')+'” jaisa suna. Apne liye “nu” bolo. Jeebh ki nok oopar lagaao, naak se n ki awaaz nikalo, phir honth gol karke u bolo.'
 if(/ru$/.test(target)&&/nu$/.test(a))return 'Aap ke liye “ru” chahiye. Jeebh ki nok ko oopar ek baar halka sa chhuaao. Unnaa … ru.'
 if(/av$/.test(target)&&/nu$/.test(a))return 'Tum ke liye aakhir mein “vu” bolo. Neeche ka honth oopar ke daanton ke paas laao. Apne liye “nu” hota hai.'
 if(target.includes('nillu')&&!a.includes('nillu'))return 'Neellu mein “nee” lamba hai. Jeebh ko peeche mod kar “llu” ko ek pal roko.'
 const miss=w.find(x=>!a.includes(shortKey(x)))||w.at(-1)
 return '“'+miss+'” par dhyaan do. Pehle “'+beatsHI(miss)+'” alag se bolo, phir poora vaakya. Mic bhi galat sun sakta hai.'
}
function rhythmTip(m,b){
 if(m.pause>.85&&m.pause>b.pause+.5)return 'Beech mein lamba viraam aaya. Ab do chhote tukde jod kar bolo.'
 if(m.span<b.span*.68)return 'Misaal se kaafi tez tha. Lambe aa aur ee ko poora waqt do.'
 if(m.span>b.span*1.65)return 'Dheere bolna theek hai. Ab thode kam viraam ke saath koshish karo.'
 return 'Misaal aur tumhaare bolne ka samay kareeb hai.'
}
async function rhythmCheck(x,l){
 const buf=Uint8Array.from(atob(clips[l[3]]),c=>c.charCodeAt(0)).buffer
 return rhythmTip(x.meter,energyProfile(await pcm16(buf)))
}
