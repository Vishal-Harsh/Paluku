const {chromium}=require('playwright-core')
;(async()=>{
let b=await chromium.launch({channel:'msedge',args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-file-for-fake-audio-capture='+require('path').resolve('.audio-tools/check.wav')]})
try{
let p=await b.newPage({viewport:{width:390,height:844}}),errors=[]
p.setDefaultTimeout(20000)
p.on('pageerror',e=>errors.push(e.message))
await p.goto(require('url').pathToFileURL(process.cwd()+'/Paluku.html').href)
let tap=s=>p.getByText(s,{exact:true}).first().click()
await p.screenshot({path:'speaking-home.png'})
await tap('Mic se bolo');await p.locator('main button.quick').first().click()
await p.screenshot({path:'speaking-test.png'})
await p.locator('.speakNow button').first().click()
await tapWait()
async function tapWait(){
await p.getByText('■ Roko').waitFor();await p.waitForTimeout(3000);await tap('■ Roko');await p.waitForFunction(()=>document.querySelector('#analysisHI')?.innerText.length>4)
}
console.log('mic:',await p.locator('#analysisHI').innerText())
await p.screenshot({path:'speaking-result.png'})
console.log(await p.evaluate(async()=>{
 const check=(val,title)=>{if(!val)throw Error(title)}
 const pcm=t=>pcm16(Uint8Array.from(atob(clips[t]),c=>c.charCodeAt(0)).buffer)
 const heard=async t=>hearLocal(await pcm(t))
 check(stage(14)===1,'first microphone')
 let ss=await hearLocal(new Float32Array(35000))
 check(ss.empty,'silence')
 let bad=await heard('పని చేస్తున్నారు'),good=await heard('పని చేస్తున్నాను')
 console.log(bad,good)
 check(!voiceMatch(bad.raw,hl(0,1)),'wrong ending')
 check(voiceMatch(good.raw,hl(0,1)),'correct ending')
 startVoice(0,1);$('#voiceResult').innerHTML='<div id="analysisHI"></div>';await onHeard(bad,'oral')
 let msg=$('#analysisHI').innerText
 check(!P.stats['speak:0:1']?.hits,'failure')
 startVoice(0,1);oralHint();$('#voiceResult').innerHTML='<div id="analysisHI"></div>';await onHeard(good,'oral')
 check(!P.stats['speak:0:1']?.hits,'no pass after hint')
 startVoice(0,1);$('#voiceResult').innerHTML='<div id="analysisHI"></div>';await onHeard(good,'oral')
 check(P.stats['speak:0:1'].hits,'good pass')
 startVoice(0,2);check(!$('.sayForm')&&!main.innerText.includes(hl(0,4)[0]),'no hints')
 $('#voiceResult').innerHTML='<div id="analysisHI"></div>';await onHeard(good,'oral')
 check(P.stats['speak:0:2'].hits,'free pass')
 for(let i=0;i<6;i++){voiceExam(i);check(!$('.sayForm')&&!main.innerText.includes('Madad lo'),'exam blocked');for(let k=0;k<4;k++){oral.at++;showVoice()}check(!P.stats['oralPass:'+i]?.hits,'skip')}
 for(let i=0;i<24;i++)for(let n of [0,1,2]){startVoice(i,n);check($('.speakNow')&&!$('.sayForm'),'mic only')}
 let count=0
 for(let [i,x] of [[0,'Nenu naa friend tho matladutunnanu'],[2,'Naku konchem neellu kavali'],[0,'Nenu ippudu pani chestunnanu'],[1,'Nenu office lo unnanu'],[0,'Nenu ippudu maa amma tho phone lo matladutunnanu'],[0,'Nenu intlo unnaanu. Nenu yoga chestunnanu'],[0,'Nenu chaduvutunnanu'],[0,'Nenu ippudu naa friend tho coffee tagutunnanu'],[4,'Naa peru Vishal']]){
 realChat(i);replyLive(x);check(dialogue.history.length===1,x);liveStep();check(utter(dialogue.i),'reply');count++
 }
 realChat(0);replyLive('Nenu pani chestunnav');check(!dialogue.answered&&$('#response').innerText.includes('nu'),'repair')
 replyLive('Mee peru enti?');check($('#response').innerText.includes('Maya'),'question')
 replyLive('foo xyz');check(!dialogue.answered,'unknown')
 for(let i=0;i<24;i++){realChat(i);for(let j=0;j<8;j++){
 let l=sampleFor(dialogue.i);replyLive(l[0]);if(!dialogue.answered)throw Error(i+' '+dialogue.i+' '+l[0]+' '+$('#response').innerText)
 liveStep()}}
 storyPractice();$('#voiceResult').innerHTML='<div id="analysisHI"></div>';await onHeard(good,'story');joinStory();check(oral.seconds>0,'story');storyDone()
 return [msg,good.roman,count]
}))
if(errors.length)throw Error(errors)
console.log('PASS')
}finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,600));process.exitCode=1})
