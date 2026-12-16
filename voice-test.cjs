const {chromium}=require('playwright-core')
;(async()=>{
const b=await chromium.launch({channel:'msedge'})
try{
for(let f of ['index.html','Paluku.html']){
 const p=await b.newPage({viewport:{width:360,height:770}}),errors=[]
 p.setDefaultTimeout(3000)
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(require('url').pathToFileURL(process.cwd()+'/'+f).href)
 console.log(f,await p.evaluate(async()=>{
 const assert=(x,m)=>{if(!x)throw Error(m)}
 let original=window.SpeechRecognition
 window.SpeechRecognition=class{start(){this.onresult({results:[[{transcript:window.hyp}]]})}abort(){}}
 let checked=0
 for(let t of hindiTopics){
  for(let n=0;n<5;n++){
   let l=t.lines[n];launchHI(-1,[{i:t.i,n,type:'say'}])
   $('#hbox').insertAdjacentHTML('beforeend',voiceControl());window.hyp=l[3];listenHI()
   assert(matchesHI($('.sayForm input').value,l),'mic '+l)
   assert($('#micStatus').textContent.includes('mil gaye'),'feedback')
   checked++
  }
 }
 launchHI(-1,[{i:0,n:1,type:'say'}])
 $('#hbox').insertAdjacentHTML('beforeend',voiceControl());window.hyp='పని చేస్తున్నారు';listenHI()
 assert($('#micStatus mark'),'ending highlight')
 window.SpeechRecognition=class{start(){this.onerror()}abort(){}}
 listenHI()
 assert($('#micStatus').textContent.includes('Mic se'),'unavailable')
 window.SpeechRecognition=original
 beginChat(0);chatReply('Mee peru enti?');assert(main.innerText.includes('Naa peru Maya'),'ask')
 changeTopic(4);chatReply('Naa peru Vishal');askChat();assert(main.innerText.includes('Vishal'),'name')
 startHindi(0,true);nextHI();let originalXP=P.xp
 let raw=JSON.stringify(P);P.stats={};await restore(new Blob([raw]))
 startHindi(0);assert(study.pos===1&&originalXP===P.xp,'backup')
 go();progress();assert(main.innerText.includes('Bolne ki taiyaari'),'progress')
 for(let i=0;i<12;i++){startStory(i);for(let k=0;k<6;k++){assert(player&&player.src.startsWith('data:audio/mpeg'),'story '+i);move(1)}}
 go();soundLab();await new Promise(r=>setTimeout(r,20))
 return checked
 }))
 if(errors.length)throw Error(errors)
 await p.close()
}
}finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,550));process.exitCode=1})
