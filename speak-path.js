let oral=null
const phaseNames=['Suno aur dohraao','Hindi se bolo','Sirf sunkar jawaab do','Khud baat sambhaalo']
function oralBadge(){
 let free=classOrder.filter(i=>P.stats['speak:'+i+':2']?.hits).length
 let tested=stepsHI.filter((_,i)=>P.stats['oralPass:'+i]?.hits).length
 return '<div class="note viva"><div class="between"><b>Bolne ki kasauti</b><b>'+tested+' / 6</b></div>'+bar(tested/6)+'<p>'+free+' / 24 vishayon par bina madad ke bole. Likhne ke ank alag hain.</p><div class="flex">'+btn('Mic se bolo','voiceHome()')+B('Kahaani sunaao','storyPractice()')+bare('Roz ki zindagi · '+missions.filter((_,j)=>P.stats['mission:'+j]?.hits).length+' / 6 →','missionMenu()')+'</div></div>'
}
function voiceHome(){
 study=dialogue=coach=talk=oral=null;page='Speak'
 htop('Awaaz se seekho','<h1>Bolne ki kasauti</h1>'+card('Pehle Maya ki nakal karo. Phir apna jawaab do. Har agle kadam mein madad kam hogi. Yahaan sirf mic ke jawaab gine jaate hain.<hr><small>Mic isi device par chalta hai. Awaaz save nahin hoti. Yeh pehchaane gaye shabd aur bolne ki raftaar jaanchta hai. Har dhwani ki sahi pehchaan ki guarantee nahin hai.</small>')+
 stepsHI.map((name,k)=>card(tag('Hissa '+(k+1))+'<h2>'+name+'</h2>'+classOrder.slice(k*4,k*4+4).map(i=>quick(['🎙️','💬','🎧','✓'][stage(i)],hindiTopics[i].name,'startVoice('+i+')')).join('')+'<hr>'+B((P.stats['oralPass:'+k]?.hits?'✓ ':'')+'Bina madad ke bolo','voiceExam('+k+')'))).join('')+B('Awaaz aur model ki jaankaari','voiceNotes()'))
}
function stage(i){for(let n=0;n<3;n++)if(!P.stats['speak:'+i+':'+n]?.hits)return n;return 3}
function startVoice(i,n=stage(i)){
 if(n===3)return realChat(i,true)
 study=dialogue=talk=coach=null;page='Speak'
 oral={list:[{i,n,line:n===0?0:n===1?1:2}],at:0,score:0}
 showVoice()
}
function voiceExam(k){
 study=dialogue=talk=coach=null;page='Speak'
 oral={list:shuffle(classOrder.slice(k*4,k*4+4)).map(i=>({i,n:2,line:0})),at:0,score:0,exam:k}
 showVoice()
}
function showVoice(){
 let o=oral,q=o.list[o.at]
 if(!q){
  let passed=o.score===o.list.length
  if(passed){record('oralPass:'+o.exam,true);save()}
  oral=null
  return htop('Kasauti',card('<h1>'+o.score+' / '+o.list.length+' bina madad ke</h1>'+(passed?'Har sawaal ka jawaab mic se diya. Ab ek poori baat karo.':'Kuch sawaalon ko phir se aazmaao. Galti par koi rok nahin hai.')+'<hr>'+btn('Maya se baat','realChat('+o.list[0].i+',true)')+' '+B('Dobara','voiceExam('+o.exam+')')))
 }
 o.lock=false;o.help=false
 let t=hindiTopics[q.i],l=t.lines[q.line],exam=o.exam!=null
 htop(exam?'Kasauti · '+(o.at+1)+' / 4':t.name,
 '<h1>'+phaseNames[q.n]+'</h1>'+card((!exam?'<div class="steps">'+phaseNames.map((x,j)=>B(j+1,'startVoice('+q.i+','+j+')',q.n===j?'active':'')).join('')+'</div>':'')+
 (q.n===0?hcard(l)+slowHI(l):q.n===1?'<h2>'+l[1]+'</h2><p>Ab yahi baat Telugu mein bolo.</p>':hbutton(t.ask)+'<p>Sawaal sunkar apna jawaab do. Yaad kiya hua jawaab zaroori nahin.</p>')+
 speakButton('oral')+'<div id="vHint"></div><hr><div class="flex">'+(exam?bare('Abhi chhodo','oral.at++;showVoice()'):bare('Madad lo','oralHint()'))+bare('Vishay badlo','voiceHome()')+'</div>'))
 if(q.n!==1)playExample((q.n===0?l:t.ask)[3],q.n===0?.86:exam?1:.94)
}
function anotherVoice(){
 let q=oral.list[oral.at];if(q.n===2)return
 q.line=(q.line+2)%4;showVoice()
}
function oralHint(){
 let q=oral.list[oral.at];oral.help=true
 $('#vHint').innerHTML=card(hcard(hl(q.i,4))+wordParts(hl(q.i,q.line))+'<p>Ab sirf abhyaas. Agli baar bina madad ke bolo.</p>')
}
function scoreOral(i,v){
 let t=hindiTopics[i]
 if(voiceMatch(v,t.ask)||questionAnswer(spokenRoman(v),{})!==-1)return false
 if(t.lines.slice(0,4).some(l=>voiceMatch(v,l)))return true
 if(understand(v,i).repair)return false;let guessed=parseHI(v,i)
 if(guessed.meaning&&!guessed.more)return true
 const s=shortKey(v),rules=[/tunanu|emledu/,/unanu/,/kavali|ivvandi/,/vaddu|kavali|avunu|ivvandi/,/^naperu[a-z]+/,/artham|cheppandi|nerchu/,/ma(amma|akka|chelli)/,/ishtam|istam/,/ticket|tiket/,/tiragandi|vellandi/,/ninna|chesanu|vel(l)?anu|tinanu|chusanu/,/phone|phon|call/,/valla/,/dam$/, /bag|parava/,/chaduvu|nerchu/,/veltu|intiki|officeki/,/rupay/,/ganta/,/noppi|jwaram|daggu/,/vastanu|ranu|ralenu/,/amma|nana|nanna|tammudu|anna/,/vastanu/,/dam$/]
 return !!(rules[i].test(s)&&understand(v,i).meaning)
}
async function onHeard(x,mode){
 let el=$('#analysisHI');if(!el)return
 if(x.empty){el.textContent='Saaf shabd nahin mile. Mic ke paas aaraam se phir bolo. Koi ank nahin kata.';return}
 let heard='<p><b>Maine suna</b> · '+safe(x.roman)+'</p>'
 if(mode==='story')return storyHeard(x,el)
 if(mode==='mission')return missionHeard(x,el)
 if(mode==='chat'){
  el.innerHTML=heard
  let field=$('.sayForm input');if(field)field.value=x.roman
  return replyLive(x.roman,true)
 }
 let q=mode==='oral'?oral?.list[oral.at]:null
 if(mode==='oral'&&!q)return
 let l=q?hl(q.i,q.line):nowHI().l
 let free=q?.n===2,ok=free?scoreOral(q.i,x.raw):voiceMatch(x.raw,l)
 let line=(free&&ok?(byVoiceText(x.roman)||null):l)
 let pace=line?await rhythmCheck(x,line):''
 if(!el.isConnected)return
 el.innerHTML=heard+(line?'<p>'+pace+'</p>':'')
 if(!ok){
 let tip=free?'Mujhe is sawaal se jawaab milaane mein dikkat hui. Thoda dheere phir bolo. Mic bhi galat sun sakta hai.':syllableTip(l,x.roman)
 el.innerHTML+='<div class="bad">'+safe(tip)+'</div>'+(!free?hcard(l)+slowHI(l):'')
 if(q){record('voiceTry:'+q.i,false);if(!free)el.innerHTML+=B('Doosri misaal se karo','anotherVoice()')}
 save();return
 }
 if(!q){
  el.innerHTML+='<div class="note">Misaal ke shabd mile. Ab tum apni recording sun sakte ho.</div>'
  if(nowHI().q.type==='say')el.innerHTML+=btn('Aage →','gradeHI(true,"Mic se shabd mile.")')
  return
 }
 if(oral.lock)return
 oral.lock=true
 let counted=!oral.help
 if(counted){record('speak:'+q.i+':'+q.n,true);oral.score++;earn(8)}
 el.innerHTML+='<div class="note">'+(counted?'Maya ko tumhaare shabd samajh aaye.':'Ab bina madad ke phir bolo.')+'</div>'+
 (oral.exam!=null?btn('Agla sawaal →','oral.at++;showVoice()'):btn(counted?(q.n===2?'Maya se baat':'Agla kadam →'):'Phir se','startVoice('+q.i+','+(q.n+Number(counted))+')'))
 let control=el.closest('.speakNow').querySelector('button');control.disabled=true;control.textContent='Recording poori'
}
const longForm=[
 ['Apne baare mein', 'x53','Naam, jagah aur pasand ki baat karo.'],
 ['Kal ka din',10,'Kahaan gaye, kya kiya aur kiske saath the?'],
 ['Kal ka plan','x35','Milne ka waqt, jagah aur safar bataao.'],
 ['Koi ghatna','x38','Kya hua, kyun hua, phir kya kiya?']]
function storyPractice(k=0){
 study=dialogue=talk=coach=null;oral={story:k,parts:[],seconds:0}
 drawStory()
}
function drawStory(){
 let o=oral,[title,id,tip]=longForm[o.story],n=o.parts.length
 let hist=o.parts.map((p,j)=>'<p><b>'+(j+1)+'</b> '+safe(p)+'</p>').join('')
 htop('Apni kahaani',card('<h1>'+title+'</h1>'+(!n?'<p>'+tip+'</p>':'')+hbutton(utter(n===0?id:n===1?'x32':n===2?'x34':'x25'))+'<p>'+Math.round(o.seconds)+' second • '+n+' hisse</p>'+bar(o.seconds/120)+
 '<p>Ek baar mein 35 second tak bolo. Phir aage ki baat jodo. Pehle 10 second bhi kaafi hain.</p>'+speakButton('story')+'<div id="storyNext"></div>')+
 (hist?card('<h3>Maine suna</h3>'+hist+bare('Baat poori karo','storyDone()')):'')+longForm.map(([s],i)=>quick('🎙️',s,'storyPractice('+i+')')).join(''))
 playExample(utter(n===0?id:n===1?'x32':n===2?'x34':'x25')[3])
}
function storyHeard(x,el){
 let sentence=x.roman,parts=sentence.split(/\s+/).length
 el.innerHTML='<p>'+safe(sentence)+'</p><p>'+parts+' shabd sune. '+(x.meter.pause>1.2?'Lamba viraam tha. Agli baar “aa tarvaata” se do baatein jodo.':'Pehle apni awaaz se milaao. Sirf waqt aur shabd gine hain.')+'</p>'
 oral.last=x
 $('#storyNext').innerHTML=btn('Yeh hissa jodo','joinStory()')
}
function joinStory(){let x=oral.last;if(!x)return;oral.last=null;oral.parts.push(x.roman);oral.seconds+=x.meter.span;drawStory()}
function storyDone(){let o=oral;oral=null;let r=P.stats['speakingTime:'+o.story]??={best:0};r.best=Math.max(Math.round(o.seconds),r.best);save()
 htop('Kahaani',card('<h1>'+Math.round(o.seconds)+' second</h1><p>Ab tak ka sabse lamba abhyaas · '+r.best+' second</p>'+o.parts.map(s=>'<p>'+safe(s)+'</p>').join('')+'<p>Agli baar bina dekhe ek wajah aur ek misaal jodo.</p>'+btn('Phir se','storyPractice('+o.story+')')))}
function voiceNotes(){pop('Offline recognition uses AI4Bharat IndicConformer Telugu, <a href="https://huggingface.co/sulabhkatiyar/indicconformer-120m-onnx">ONNX conversion</a>, CC BY 4.0, locally quantized for this app. ONNX Runtime Web, Microsoft, MIT. Audio stays on this device when using the offline mic. Recognition and timing estimates can be wrong. No accent or fluency score is inferred.')}
