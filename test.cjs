const {chromium}=require('playwright-core'),fs=require('fs'),{execFileSync}=require('child_process')
;(async()=>{
let b=await chromium.launch({channel:'msedge'}),p=await b.newPage(),errors=[]
p.on('pageerror',e=>errors.push(e.message))
try{
for(let n=+(process.argv[2]||1);n<=+(process.argv[3]||12);n++){
// Verify each unit against the complete release.
await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href)
if(errors.length)throw Error(errors)
console.log(n,await p.evaluate(n=>{
if(units.length!==12)throw Error('count')
let i=n-1,count=0
function solve(){while(S.tasks[S.i]){
let {type,p}=S.tasks[S.i],a=S.ans
if(type!=='repeat'){
if(!a||S.choices.length&&!S.choices.includes(a)||type==='bank'&&!a.split(' ').every(w=>S.bank.includes(w)))throw Error(type)
if(type==='meaning'&&a!==p.m||type==='reverse'&&a!==p.t||type==='reply'&&a!==unit(i)[p.j*2+1].t||type==='mistake'&&a===p.t||type==='gap'&&a!==p.t.split(' ').at(-1))throw Error('bad key')
let prev=S.correct;check(type==='type'?read(a):a);if(S.correct!==prev+1)throw Error('grade '+a);count++
}
S.i++;question()}}
notes(i);if(main.innerText.includes('undefined'))throw Error('notes')
for(let j=0;j<5;j++){lesson(i,j);if(j<3){startStory(i,j);move(1);finishStory()}solve()}
if(n%4===0){finalTest(i);solve()}
if(next()!==5*n)throw Error('unlock')
go();return count},n))
}
console.log(await p.evaluate(async()=>{
let assert=(a,t)=>{if(!a)throw Error(t)}
let c=0;for(let t of [...words,...all.map(p=>p.t),...unique(chart)]){assert(read(t)&&read(t,true)&&hear(t).includes(t),'audio');c++}
for(let i=0;i<5;i++)library(i)
for(let t of unique(chart)){letter(t);modal.close()}
settings();modal.close();progress();practice();drill(0);check('');drill(1);drill(2);placement();go()
let old=P;P={...P,daily:{[day()-2]:{xp:10,sec:1}},stats:{},freeze:1};earn(5);assert(streak()===2&&P.freeze===0,'freeze')
for(let d of [1,3,7,14,30]){record('xx',true);assert(P.stats.xx.due===day()+d,'due')}
let json=JSON.stringify(P);P=old;await restore(new Blob([json]));assert(P.freeze===0,'restore');return [audioStatus(),c,P.xp]}))
await p.reload()
console.log(await p.evaluate(()=>[P.xp,P.done.length]))
await p.evaluate(()=>{window.onpagehide=null;localStorage.clear()});await p.reload();await p.screenshot({path:'desktop.png'});await p.setViewportSize({width:390,height:844});await p.evaluate(()=>{window.onpagehide=null;localStorage.clear()});await p.reload()
await p.screenshot({path:'mobile.png'})
await p.evaluate(()=>go('Learn'));await p.locator('.hero button').click({timeout:2500});await p.locator('main .primary').click({timeout:2500});await p.getByText('Skip story').click({timeout:2500});await p.locator('.choices button').first().click({timeout:2500})
if(errors.length)throw Error(errors);console.log('OK')
}finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,500));process.exitCode=1})
