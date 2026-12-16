let coach=null,player=null
function silence(){if(player){player.pause();player=null}}
function playExample(t,speed=1,end){
 silence();window.speechSynthesis?.cancel()
 if(!clips[t]){say(t,null,speed);return}
 const a=player=new Audio('data:audio/mpeg;base64,'+clips[t])
 a.playbackRate=speed;if(end)a.onended=()=>{if(player===a)end()}
 a.play().catch(()=>{if(player===a)pop('Unable to play this clip. Try the Listen button or check your device sound.')})
}
function audioButtons(t){return bare(ic('sound')+'Listen',"playExample('"+t+"')")+bare('Slow',"playExample('"+t+"',.72)")}
const idFor=(i,n)=>'coach:'+i+':'+n
const passedLesson=i=>P.stats['lesson:'+i]?.hits>0
const responseSet=s=>[...s.lines,s.ask]
function reviewItems(){return sessions.flatMap(s=>responseSet(s).map((l,n)=>({i:s.i,n,kind:'reply',r:P.stats[idFor(s.i,n)]}))).filter(x=>x.r&&x.r.due<=day()).sort((a,b)=>a.r.due-b.r.due)}
const modules=['First conversations','Family and everyday life','Getting around','Stories and plans']
function teacherHome(){study=dialogue=null;
 coach=null;talk=null;page='Speak'
 let current=sessions.find(s=>!passedLesson(s.i))||sessions[0],done=sessions.filter(s=>passedLesson(s.i)).length,due=reviewItems().length
 let list=sessions.map(s=>{let j=[0,4,8,10].indexOf(s.i)
 return (j<0?'':'<h3 class="module">'+modules[j]+'</h3>')+'<button class="lessonRow '+(current===s?'active':'')+'" onclick="teach('+s.i+')"><span class="tile">'+(passedLesson(s.i)?ic('check'):String(s.i+1).padStart(2,'0'))+'</span><span><strong>'+s.name+'</strong><small>'+s.ask[0]+' · '+s.ask[1]+'</small></span><span>›</span></button>'}).join('')
 draw('<div class="grid"><section><div class="hero">'+art()+'<div>'+tag('Maya’s class • Lesson '+(current.i+1))+'<h1>'+current.name+'</h1><p>'+current.ask[0]+'<br>'+current.ask[1]+'</p>'+btn((done?'Continue lesson':'Start lesson')+' →','teach('+current.i+')')+'</div></div><div class="between"><h2>Speaking course</h2><b>'+done+' / 14</b></div>'+bar(done/14)+'<div class="flex">'+B('Talk with Maya','freeTalk()')+B('Review · '+due,'reviewTeacher()')+bare('Role-play','chooseScene()')+'</div>'+list+'</section><aside>'+card('<div class="between"><h3>Today’s practice</h3>'+bare('Edit','settings()')+'</div>'+Math.floor(today().sec/60)+' of '+P.goal+' minutes'+bar(today().sec/(P.goal*60))+(today().sec>=P.goal*60?'<b>Goal reached!</b>':'')+quick('↻','Review aloud · '+due+' due','reviewTeacher()')+quick('🎭','Role-play a scene','chooseScene()')+quick('💬','Conversation library','speakingHome()')+quick('🔎','Find a phrase','allPhrases()'))+card(tag('Pronunciation')+'<h3>Em chestunnav?</h3>Kya kar rahe ho?<br>'+audioButtons('ఏం చేస్తున్నావ్')+'<hr>With an elder, say<br><b>Em chestunnaaru?</b><br>Aap kya kar rahe hain?<br>'+audioButtons('ఏం చేస్తున్నారు'))+card('<h3>How to practise</h3>Speak before revealing the answer. Compare your recording or check the words with your microphone. You can also tap the words in order.<hr><small>Offline audio is synthetic. The word checker compares phrases and cannot grade your accent. '+bare('Audio credits','credits()')+'</small>')+'</aside></div>')
}
let chatFlow
function freeTalk(){return realChat()}
function oldFreeTalk(){
 talk=null;coach=null
 chatFlow={at:0,history:[]}
 freeStep()
}
function partner(){return sessions[chatFlow.at]}
function freeStep(){
 let s=partner(),f=chatFlow
 let last=f.history.at(-1)
 draw('<section class="study speaking"><div class="between">'+bare('← Speaking course','go()')+tag('Talk with Maya • '+(f.history.length+1)+' / 4')+'</div>'+bar(f.history.length/4)+
 (last?'<div class="note"><b>You · '+last.line[0]+'</b><br>'+last.feedback+'</div>':'')+
 card(tag('Maya asks')+model(s.ask)+'<hr><h3>Your turn</h3>Say any one of the four replies. Your choice changes the conversation.'+
 '<div class="choices">'+s.lines.map((l,n)=>B(l[1],'respond('+n+')')).join('')+'</div><p class="muted">Tap your meaning to hear the Telugu, or check your words below.</p>'+micBox()+
 '<form onsubmit="respond(this.elements[0].value);return false"><input required aria-label="Your Telugu reply" placeholder="Telugu in English letters"><br><br>'+B('Check words','')+'</form>'+
 ((window.SpeechRecognition||window.webkitSpeechRecognition)?'<details><summary>Use speech recognition</summary>Audio may be sent to the browser provider.<br>'+B('Speak now','listenCoach(true)')+'<p id="listenStatus"></p></details>':'')+
 '<div id="replyMsg" role="status"></div><details><summary>Help me answer</summary>'+s.lines.map(l=>'<p><b>'+l[0]+'</b> · '+l[1]+'</p>').join('')+s.why+'</details>')+'</section>')
 playExample(s.ask[3])
}
function respond(v){
 let s=partner(),f=chatFlow,typed=typeof v==='string',n=typed?s.lines.findIndex(l=>matchLine(v,l)):v
 if(n<0){
 let a=$('#replyMsg');a.innerHTML='<div class="bad">I can check only the four lesson replies. Try one of these patterns.<br><b>'+s.rule+'</b><br>'+s.why+'</div>';a.scrollIntoView({block:'nearest'});return
 }
 let line=s.lines[n],next=({0:[7,11,1,3],7:[2,2,3,3],2:[3,7,7,7],1:[13,11,12,2],11:[1,13,13,1],3:[7,13,2,7],13:[1,3,7,2],12:[11,11,1,11]})[s.i][n]
 if(f.history.some(x=>x.i===next))next=[1,11,13,7,3,2].find(k=>k!==s.i&&!f.history.some(x=>x.i===k))
 let feedback=['Now tell me more.','Let’s make a plan.','Let’s keep talking.','You finished the conversation.'][f.history.length]
 f.history.push({i:s.i,line,feedback})
 if(typed)record(idFor(s.i,n),true)
 earn(typed?5:1);f.at=next
 draw('<section class="study speaking">'+card(tag(typed?'Matched your words':'Say your choice aloud')+model(line)+'<div class="note">'+line[4]+'</div>'+btn(f.history.length===4?'See conversation':'Next question →',f.history.length===4?'freeDone()':'freeStep()'))+'</section>')
 playExample(line[3])
}
function freeDone(){
 draw('<section class="study"><h1>Your conversation</h1>'+card('Try the whole exchange again without looking. '+bare('Speak again','freeTalk()')+bare('Speaking course','go()'))+chatFlow.history.map(x=>card(tag('Maya')+model(sessions[x.i].ask)+'<hr>'+tag('You')+model(x.line))).join('')+'</section>')
}
function credits(){pop('Telugu examples generated locally with <a href="https://huggingface.co/facebook/mms-tts-tel">Meta MMS Telugu</a> using the <a href="https://huggingface.co/bernettorlando/mms-tts-tel-ONNX-q8">quantized ONNX model</a> and <a href="https://huggingface.co/ravivarmapatturi/vayyuedge-mms-tts-tel-onnx">full precision ONNX</a>. Model license <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a>. Use this edition for personal, noncommercial learning. Audio and wording await native review.')}
function allPhrases(){draw('<section class="study">'+bare('← Speaking course','go()')+'<h1>Find a phrase</h1><input placeholder="Try kaam, chestunnaanu or water" oninput="filterList(this.value)"><br><br><div id="items">'+[...new Map([...sessions.flatMap(responseSet),...chats.flatMap(c=>c.lines)].map(l=>[l[3],l])).values()].map(l=>card(model(l))).join('')+'</div></section>')}
function teach(i){
 let s=sessions[i],queue=[{kind:'show',i,n:0},{kind:'show',i,n:1},{kind:'ear',i,n:shuffle([0,1])[0]},{kind:'build',i,n:1},{kind:'show',i,n:2},{kind:'show',i,n:3},{kind:'ear',i,n:shuffle([2,3])[0]},{kind:'build',i,n:3},...shuffle([0,1,2,3]).map(n=>({kind:'reply',i,n})),{kind:'reply',i,n:4}]
 if(i>0)queue.splice(8,0,{kind:'reply',i:i-1,n:(i-1)%4})
 beginCoach(queue,i,s.name)
}
function beginCoach(queue,i,title){talk=null;coach={queue,i,pos:0,good:0,title,errors:[],retries:0};coachStep()}
function reviewTeacher(){
 let q=reviewItems()
 if(!q.length)q=shuffle(sessions.flatMap(s=>responseSet(s).map((l,n)=>({kind:'reply',i:s.i,n}))).filter(x=>P.stats[idFor(x.i,x.n)]))
 if(!q.length)return teach(0)
 beginCoach(q.slice(0,8),-1,'Review aloud')
}
const scenes=[
 ['A friend phones','Your friend calls while you’re busy. Tell them where you are and agree to call later.',[[1,0],[0,1],[11,1]]],
 ['At a café','Choose your favourite breakfast, order it, then respond to an offer of tea.',[[7,0],[2,0],[3,1]]],
 ['A change of plans','Explain your delay, say where you are now and make a suggestion.',[[12,1],[1,2],[13,2]]],
 ['Meet a neighbour','Introduce yourself as Ravi, introduce your sister and ask your neighbour to repeat something.',[[4,1],[6,1],[5,2]]]
]
function chooseScene(){pop('<h2>Role-play</h2>'+scenes.map(([t,d],i)=>'<p>'+B(t,'modal.close();rolePlay('+i+')')+'</p>'+d+'<hr>').join(''))}
function rolePlay(i){let [title,desc,lines]=scenes[i];beginCoach(lines.map(([i,n])=>({i,n,kind:'reply',desc})), -2,title)}
function currentCoach(){let q=coach.queue[coach.pos],s=sessions[q.i];return {q,s,l:responseSet(s)[q.n]}}
function micBox(){return '<div id="audioBox">'+(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder?B('Record myself','silence();recordMe(this)')+' <small>Local • up to 15 seconds</small>':'Say your answer aloud.')+'</div>'}
function coachStep(){
 let c=coach
 if(c.pos>=c.queue.length)return finishCoach()
 let {q,s,l}=currentCoach(),content='',title='',auto='',head=''
 c.lock=false;c.chosen=[];c.revealed=false
 if(q.kind==='show'){
 title=q.n===0?'Listen to Maya':'Change the reply'
 head=card(tag(s.scene)+model(s.ask)+'<div class="note"><b>'+s.rule+'</b><br>'+s.why+'</div>')
 content=tag('Say it back • '+(q.n+1)+' / 4')+model(l)+'<p>'+l[4]+'</p><hr>'+micBox()+'<br>'+btn('I said it →','nextCoach()')
 auto=q.n===0?s.ask[3]:l[3]
 }else if(q.kind==='ear'){
 title='What did you hear?';auto=l[3];c.opts=shuffle([0,1,2,3])
 content=audioButtons(auto)+'<div class="choices">'+c.opts.map(k=>B(s.lines[k][1],'answerCoach('+k+')')).join('')+'</div>'
 }else{
 title=q.kind==='build'?'Build your reply':q.n===4?'Your turn to ask':'Answer Maya aloud'
 if(q.n!==4){auto=s.ask[3];head=card(tag(q.desc||s.scene)+'<h2>'+s.ask[0]+'</h2>'+audioButtons(auto)+'<details><summary>What did Maya say?</summary>'+s.ask[1]+'</details>')}
 content=tag('Say this in Telugu')+'<h2>'+l[1]+'</h2>'+(l[2]!==l[1]?'<p>'+l[2]+'</p>':'')+(q.kind==='build'?wordBank():oralControls())
 }
 draw('<section class="study speaking"><div class="between">'+bare('← Speaking course','go()')+tag((c.pos+1)+' / '+c.queue.length+' • '+c.title)+'</div>'+bar(c.pos/c.queue.length)+'<h1>'+title+'</h1>'+head+'<div class="card" id="activity">'+content+'</div><small>Synthetic Telugu voice • aa, ee and oo are longer sounds.</small></section>')
 if(auto)playExample(auto)
}
function oralControls(){return micBox()+'<div class="flex coachActions">'+btn('Compare answer','revealCoach()')+B('Use word tiles','showTiles()')+'</div><div id="inputArea"></div><details><summary>Check my spoken words or type</summary><p>Speech recognition may send audio to your browser provider. It can mishear Telugu. Choose recording above to stay offline.</p>'+((window.SpeechRecognition||window.webkitSpeechRecognition)?B('Check with microphone','listenCoach()'):'')+'<p id="listenStatus"></p><form onsubmit="answerCoach(this.elements[0].value);return false"><input aria-label="Telugu in English letters" placeholder="Type what you said" required><br><br>'+B('Check words','')+'</form></details>'}
function wordBank(){
 let {l,s}=currentCoach(),w=l[0].replace(/[?,]/g,'').split(' ')
 coach.bank=shuffle([...w,...shuffle(unique(responseSet(s).flatMap(a=>a[0].replace(/[?,]/g,'').split(' '))).filter(x=>!w.includes(x))).slice(0,2)])
 return '<div id="tiles"><div class="note" id="output">Tap words in speaking order</div><div class="flex">'+coach.bank.map((w,i)=>B(w,'addTile('+i+',this)')).join('')+'</div><br>'+btn('Check reply','answerCoach(coach.chosen.join(\' \'))')+bare('Clear','resetTiles()')+'</div>'
}
function addTile(i,b){coach.chosen.push(coach.bank[i]);b.disabled=true;$('#output').textContent=coach.chosen.join(' ')}
function resetTiles(){coach.chosen=[];$('#tiles').outerHTML=wordBank()}
function showTiles(){if(!$('#tiles'))$('#inputArea').innerHTML=wordBank()}
function revealCoach(){if(coach.revealed)return;coach.revealed=true;let {l}=currentCoach();$('#activity').insertAdjacentHTML('beforeend','<div class="note" id="compare">'+tag('One way to say it')+model(l)+(l[4]||'')+'<hr>Did you recall this before looking?<br><br><div class="flex">'+btn('Yes, I said it','gradeCoach(true)')+B('Try again later','gradeCoach(false)')+'</div></div>');$('#compare').scrollIntoView({block:'nearest'});playExample(l[3])}
function plain(x){return x.toLowerCase().replace(/[.,!?।\s’'-]/g,'').replace(/coffee/g,'kaafee').replace(/aa/g,'a').replace(/ee/g,'i').replace(/oo/g,'u').replace(/th/g,'t').replace(/dha/g,'da').replace(/chestunnavu$/,'chestunnav').replace(/avu$/,'av').replace(/వు$/,'వ్')}
function matchLine(v,l){
 let a=plain(v),roman=plain(l[0]),script=plain(l[3])
 return matchesHI(v,l)||[roman,script,plain(read(l[3]))].some(t=>a===t||(/^(nenu|నేను)/.test(a)&&/(aanu|a?nu|ను)$/i.test(t)&&a.replace(/^(nenu|నేను)/,'')===t))
}
function answerCoach(v){
 let {s,l,q}=currentCoach()
 if(typeof v==='number')return gradeCoach(v===q.n,v===q.n?'':'You picked “'+s.lines[v][0]+'”, which means “'+s.lines[v][1]+'”.')
 if(!v.trim()){if($('#output'))$('#output').textContent='Choose at least one word first.';return}
 let other=responseSet(s).find(a=>matchLine(v,a))
 let why=other?'That means “'+other[1]+'”.':plain(v).startsWith('nenu')&&l[0].startsWith('Naaku')?'Use naaku for mujhe. Nenu means main.':plain(v).startsWith('mee')&&l[0].startsWith('Naa')?'Mee means your. Switch to naa for my.':plain(v).endsWith('av')&&l[0].endsWith('aanu')?'You used a familiar you ending. Switch to -aanu for yourself.':'That does not match this model. Another phrasing may be valid.'
 gradeCoach(matchLine(v,l),matchLine(v,l)?why:correction(v,{lines:s.lines},l),v)}
function gradeCoach(ok,why='',v=''){
 let c=coach;if(!c||c.lock)return;c.lock=true;stop()
 let {q,s,l}=currentCoach()
 if(q.kind==='reply')record(idFor(q.i,q.n),ok)
 if(ok)c.good++;else{
 c.errors.push(q)
 if(!q.retry&&c.retries<5){c.queue.splice(Math.min(c.pos+3,c.queue.length),0,{...q,retry:true,kind:'reply'});c.retries++}
 }
 earn(ok?5:1)
 $('#activity').innerHTML='<div class="'+(ok?'note':'bad')+'"><b>'+(ok?'Good work!':'Let’s practise that again.')+'</b><p id="attempt"></p>'+(ok?'':why)+'</div>'+model(l)+'<p>'+(l[4]||s.rule)+'</p>'+(!ok?'<p>'+s.why+'</p>':'')+btn('Continue →','nextCoach()')
 if(v)$('#attempt').textContent='Your words — '+v
 $('#activity').scrollIntoView({block:'start'});playExample(l[3])
}
function nextCoach(){coach.pos++;coachStep()}
function finishCoach(){
 let c=coach,s=sessions[c.i],total=c.queue.filter(x=>x.kind!=='show').length
 let mastered=s&&responseSet(s).every((_,n)=>P.stats[idFor(s.i,n)]?.step>0)
 if(mastered){record('lesson:'+s.i,true);save()}
 coach=null
 draw('<section class="study">'+card(tag(c.title)+'<h1>'+c.good+' of '+total+' checks</h1><p>Includes self-checks and retries.</p>'+(s?'<div class="note"><b>Use it today</b><br>'+s.task+'</div><p>'+(mastered?'You recalled all five lines.':'Practise the remaining lines before moving on.')+'</p>':'')+'<div class="flex">'+(s?btn(mastered&&sessions[s.i+1]?'Next lesson':'Repeat lesson','teach('+(mastered&&sessions[s.i+1]?s.i+1:s.i)+')'):'')+B('Speaking course','go()')+'</div>')+(c.errors.length?card('<h3>Revisit these lines</h3>'+unique(c.errors.map(q=>responseSet(sessions[q.i])[q.n])).map(model).join('<hr>')):'' )+'</section>')
}
function listenCoach(free=false){
 stop();let h=$('#listenStatus'),r=rec=new (window.SpeechRecognition||window.webkitSpeechRecognition)()
 r.lang='te-IN';r.maxAlternatives=3;h.textContent='Listening…'
 r.onresult=e=>{if(r!==rec||!h.isConnected)return;let a=Array.from(e.results[0],v=>v.transcript);if(free)respond(a.find(v=>partner().lines.some(l=>matchLine(v,l)))||a[0]);else answerCoach(a.find(v=>matchLine(v,currentCoach().l))||a[0])}
 r.onerror=()=>h.textContent='Couldn’t recognise that. Use the tiles or compare your recording.'
 r.onend=()=>{if(h.textContent==='Listening…')h.textContent='No words detected. Please try again.'}
 try{r.start()}catch{r.onerror()}
}
