const {chromium}=require('playwright-core')
;(async()=>{
const b=await chromium.launch({channel:'msedge'}),p=await b.newPage({viewport:{width:375,height:810}}),errors=[]
try{
p.setDefaultTimeout(3000)
p.on('pageerror',e=>errors.push(e.message))
await p.goto(require('url').pathToFileURL(process.cwd()+'/'+(process.argv[2]||'index.html')).href)
const click=s=>p.locator(s).first().click(),label=t=>p.getByText(t,{exact:true}).first().click()
await label('Learn');await click('.hero button');await click('main .card button');await click('canvas');await label('I traced it');await click('main .primary');await label('Pause');await label('Next');await label('Previous');await label('Replay');await label('Skip story')
while(await p.locator('#controls').count()){
let [t,a,c]=await p.evaluate(()=>[S.tasks[S.i].type,S.ans,S.choices.indexOf(S.ans)])
if(t==='pair'){for(let i=0;i<3;i++){await click('[onclick^="connectPair('+i+',false"]');await click('[onclick^="connectPair('+i+',true"]')}}
else if(t==='bank'){for(let w of a.split(' '))await label(w);await label('Check')}
else if(t==='repeat'){await label('I practised');continue}
else if(c>=0)await p.locator('#controls .choices button').nth(c).click()
else{await p.fill('form input',a);await label('Check')}
await label('Continue →')
}
console.log(await p.locator('main').innerText())
await label('Course map');await label('Progress');await label('Settings & backup')
let dl=p.waitForEvent('download');await label('Export progress');let path=await (await dl).path()
let result=await p.evaluate(()=>[P.xp,P.done.length,today().sec])
await p.evaluate(()=>{P.xp=0;save()});await p.setInputFiles('input[type=file]',path)
await p.waitForSelector('.hero');await p.reload()
console.log(result,await p.evaluate(()=>[P.xp,P.done.length,today().sec]))
await click('nav .bare');await label('Library');await label('Grammar');await label('Letters');await label('Words');await p.fill('main input','mother')
console.log(await p.locator('#items').innerText())
await p.evaluate(()=>{
for(let i=0;i<12;i++){notes(i);startStory(i);for(let j=0;j<5;j++)move(1);finishStory()}
go();placement();while(S.tasks[S.i]){check(S.ans);S.i++;question()}
if(next()!==60)throw Error('placement')
let calls=[];let Real=window.SpeechSynthesisUtterance
window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}}
speechSynthesis.speak=x=>calls.push(x.text);voice={lang:'te-IN'}
for(let t of [...words,...all.map(p=>p.t),...unique(chart)]){say(t);if(clips[t]? !player?.src.endsWith(clips[t]):calls.at(-1)!==t)throw Error('speech dispatch')}
window.SpeechSynthesisUtterance=Real;voice=null
for(let j=0;j<3;j++){let u=units[j];lesson(j,0);if(document.body.scrollWidth>innerWidth)throw Error('overflow')}
go();let before=P.done.length;P.done=[];lesson(0,4);while(S.tasks[S.i]){check('');S.i++;question()}if(P.done.length)throw Error('test threshold')
go();let k=all[0].t;record(k,false);if(score(all[0])<7)throw Error('review');drill(1);if(!S.tasks.length)throw Error('mistakes')
if(!P.dark)throw Error('theme');P.goal=20;today().sec=1200;go();if(!main.innerText.includes('Goal reached'))throw Error('goal')
progress();if(!main.innerText.includes('Friendly league'))throw Error('league')
settings();modal.querySelector('button[onclick^="P.reduce"]').click();modal.close()

if(!equivalent('namaskaram','namaskāram')||equivalent('banana','namaskāram'))throw Error('spelling')
})
if(errors.length)throw Error(errors)
console.log('PASS')
}finally{await b.close()}
})().catch(e=>{console.log(e.message.slice(0,700));process.exitCode=1})
