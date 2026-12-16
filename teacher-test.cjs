const {chromium}=require('playwright-core')
;(async()=>{
let b=await chromium.launch({channel:'msedge',args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']})
try{
let p=await b.newPage({viewport:{width:375,height:812}}),err=[]
p.on('pageerror',e=>err.push(e.message));p.setDefaultTimeout(4000)
await p.goto(require('url').pathToFileURL(process.cwd()+'/Paluku.html').href)
if(err.length)throw Error(err)
await p.screenshot({path:'teacher-mobile.png'})
await p.evaluate(()=>teacherHome());await p.click('.hero button');await p.waitForFunction(()=>player&&player.currentTime>0);await p.click('#audioBox button');await p.waitForTimeout(250);await p.getByText('Stop recording').click();await p.waitForSelector('audio')
await p.getByText('I said it →').click();await p.getByText('I said it →').click()
await p.locator('.choices button').nth(await p.evaluate(()=>coach.opts.indexOf(currentCoach().q.n))).click()
await p.getByText('Continue →').click()
for(let w of ['Pani','chestunnaanu'])await p.getByText(w,{exact:true}).click()
await p.getByText('Check reply').click();await p.getByText('Good work!').waitFor()
console.log(await p.evaluate(async()=>{
let ac=new AudioContext(),min=99,max=0
for(let [key,data] of Object.entries(clips)){
let buf=await ac.decodeAudioData(Uint8Array.from(atob(data),x=>x.charCodeAt(0)).buffer)
if(!buf.getChannelData(0).some(x=>Math.abs(x)>.08))throw Error(key)
min=Math.min(min,buf.duration);max=Math.max(max,buf.duration)
}
await ac.close()
return [Object.keys(clips).length,min,max]
}))
console.log(await p.evaluate(()=>{
let checks=0,lines=0;function assert(v,k){if(!v)throw Error(k)}
for(let s of sessions){
 for(let l of responseSet(s)){lines++;assert(clips[l[3]]&&matchLine(l[0],l)&&matchLine(l[3],l),l[0]);assert(!matchLine('banana',l),'wrong')}
 teach(s.i)
 while(coach){
 let {q,s,l}=currentCoach()
 assert(document.body.scrollWidth<=innerWidth,'overflow '+l[0])
 if(q.kind!=='show'){
 if(q.kind==='ear')answerCoach(q.n)
 else if(q.kind==='build'){for(let w of l[0].replace(/[?,]/g,'').split(' '))assert(coach.bank.includes(w),w);answerCoach(l[0])}
 else answerCoach(l[3])
 assert(coach.lock&&main.innerText.includes('Good work'),l[0]);checks++
 }
 nextCoach()
 }
 assert(passedLesson(s.i),s.name)
}
rolePlay(0);answerCoach('banana');assert(coach.queue.length===4,'retry');go();assert(reviewItems().length===1,'due')
reviewTeacher();revealCoach();gradeCoach(true);nextCoach();assert(!reviewItems().length,'review clear')
for(let i=0;i<scenes.length;i++){rolePlay(i);while(coach){answerCoach(currentCoach().l[0]);nextCoach()}}
for(let i=0;i<4;i++){
oldFreeTalk();respond('bogus');assert($('#replyMsg').textContent,'no feedback')
for(let k=0;k<4;k++){let s=partner();respond(k%2?i:s.lines[i][0]);if(k<3)freeStep()}
freeDone();assert(chatFlow.history.length===4,'branch')}
allPhrases();filterList('kaam');assert(main.innerText.includes('Pani'),'search');go()
return {lines,checks,xp:P.xp}
}))
await p.reload()
console.log(await p.evaluate(()=>[sessions.filter(s=>passedLesson(s.i)).length,P.xp]))
await p.setViewportSize({width:1280,height:800});await p.evaluate(()=>{P.stats={};P.xp=0;P.daily={};go()});await p.screenshot({path:'teacher-desktop.png'})
if(err.length)throw Error(err);console.log('PASS')
}finally{await b.close()}
})().catch(e=>{console.log(e.message.slice(0,600));process.exitCode=1})
