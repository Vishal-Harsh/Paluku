const {chromium}=require('playwright-core')
;(async()=>{
const b=await chromium.launch({channel:'msedge',args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']})
try{
let p=await b.newPage({viewport:{width:375,height:812}}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(3200)
await p.goto(require('url').pathToFileURL(process.cwd()+'/Paluku.html').href)
if(errors.length)throw Error(errors)
let click=t=>p.getByText(t,{exact:true}).first().click()
await p.screenshot({path:'hindi-mobile.png'})
await p.click('.hero button');await p.waitForFunction(()=>player?.currentTime>0)
await click('Dheere');await p.waitForFunction(()=>player?.playbackRate===.72&&player.currentTime>0)
await p.click('#audioBox button');await p.waitForTimeout(400);await p.click('#audioBox button');await p.waitForSelector('audio')
await click('Aage →');await p.screenshot({path:'hindi-line.png'});await p.reload();await p.click('.hero button')
if(!await p.getByText('Ab jawaab bolo').isVisible())throw Error('resume')
await click('Aage →');await click('Main theek hoon');await click('Aage →')
await click('Aage →');await click('Bahut achchha hoon');await click('Aage →')
await click('unnaanu');await click('Baagaa');await click('Jaancho');console.log('order:',(await p.locator('#hbox').innerText()).slice(0,170))
await click('← Ghar');await click('Maya se baat')
await p.fill('form input','Nenu chaduvutunnanu');await click('Jaancho');await click('Agla sawaal →')
console.log('new topic',await p.locator('main h2').innerText())
await click('← Ghar')
console.log(await p.evaluate(async()=>{
let ctx=new AudioContext(),a=0
for(let [t,mp3] of Object.entries(clips)){
 let b=await ctx.decodeAudioData(Uint8Array.from(atob(mp3),x=>x.charCodeAt(0)).buffer)
 if(!b.getChannelData(0).some(x=>Math.abs(x)>.05))throw Error(t)
 a++
}
await ctx.close();return a+' audio files'
}))
console.log(await p.evaluate(()=>{
 function ok(x,msg){if(!x)throw Error(msg)}
 let n=0,asks=0,check=0,gloss=[],over=[]
 for(let l of HIphrases)ok(!!clips[l[3]],'audio '+l)
 for(let t of hindiTopics){
  for(let l of t.lines){
   ok(matchesHI(l[0],l)&&matchesHI(l[3],l)&&!matchesHI('banana',l),'matching '+l[0])
   ok(l.every(x=>x),'missing '+l)
   if(t.ask!==l&&!wordParts(l).includes('parts'))gloss.push(l[0])
  }
 }
 for(let k=0;k<48;k++){
  startHindi(k,true)
  while(study){
   let {q,l,t}=nowHI()
   if(document.body.scrollWidth>innerWidth)over.push([k,q.type])
   if(q.type==='ask'||q.type==='learn'){n++;nextHI();continue}
   if(q.type==='listen'){ok(study.options.includes(q.n),'listen');chooseHI(q.n)}
   else{
    if(q.type==='build'){
     const tiles=[...study.bank]
     for(let w of l[0].replace(/[?,]/g,'').split(' ')){ok(tiles.includes(w),'tile '+w);tiles.splice(tiles.indexOf(w),1)}
    }
    submitHI(q.type==='build'?l[0]:l[3])
   }
   ok(study.lock&&main.innerText.includes('Bilkul sahi'),l[0])
   asks++;nextHI()
  }
  ok(finished(k),'unfinished '+k)
 }
 for(let k=0;k<6;k++){checkpoint(k);while(study){submitHI(nowHI().l[0]);check++;nextHI()}}
 for(let i=0;i<8;i++){soundLab(i);soundQuiz(i);earAnswer(ear.j)}
 for(let k of Object.keys(examplesHI)){letter(k);ok(modal.innerText.includes('Pehli awaaz'),k);modal.close()}
 for(let [i,x] of [[4,'Naa peru Vishal'],[0,'Nenu chaduvutunnanu'],[0,'Nenu yoga chestunnanu'],[0,'నేను చదువుతున్నాను'],[2,'Naaku biryani kavali'],[1,'Hyderabad lo unnanu'],[7,'Naaku cricket ishtam'],[16,'College ki veltunnanu'],[0,'Biryani tintunnanu'],[0,'Nenu Telugu nerchukuntunnanu']]){
  ok(parseHI(x,i).meaning,x)
 }
 for(let i=0;i<24;i++){beginChat(i);for(let j=0;j<6;j++){let l=hl(dialogue.i,j%4);chatReply(l[0]);ok(dialogue.history.length===j+1,'chat '+i+' '+l);if(j<5)askChat()}chatDone()}
 beginChat(0);chatReply('random banana');ok(!dialogue.history.length,'unknown')
 go()
 launchHI(-1,[{i:2,n:0,type:'say'}]);submitHI('Nenu neellu kavali');ok(main.innerText.includes('naaku'),'explain');submitHI('naaku neellu kavali');ok(study.list.length===2&&myDue().length>0,'retry');nextHI();submitHI('naaku neellu kavali');nextHI()
 startStory(0);ok(player,'story audio');move(1);scene(false);ok(!player,'pause');go()
 return {n,asks,check,over:over.slice(0,6),gloss}
}))
await p.reload();console.log(await p.evaluate(()=>[route.filter((_,i)=>finished(i)).length,document.body.scrollWidth]))
await p.setViewportSize({width:1280,height:850});await p.evaluate(()=>{P.stats={};P.xp=0;P.daily={};go()});await p.screenshot({path:'hindi-desktop.png'})
if(errors.length)throw Error(errors);console.log('PASS')
}finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,700));process.exitCode=1})
