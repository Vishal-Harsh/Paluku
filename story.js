function startStory(i,j=-1){story={i,j,pos:0,speed:1,lines:unit(i).filter(p=>j<0||p.j===j)};scene()}
function scene(play=true){
let o=story,p=o.lines[o.pos],u=units[o.i],a=p.k?'Lata':o.i===1?'Amma':o.i===2?'Nanna':o.i===0?'Maya':'Ravi',w=p.t.split(' ')
wrap('Story • '+(o.pos+1)+' / '+o.lines.length,card('<div class="center"><h2>'+u.name+'</h2><p>'+situations[o.i][p.j]+'</p><div class="scene speaker'+p.k+' '+(play?'':'pause')+'">'+art(p.k+1,u.icon,o.i)+'</div>'+tag(a+' • '+(p.k?'Reply':'First speaker'))+'<div class="big" id="spoken">'+tap(p.t)+'</div>'+reading(p.t)+'<p>'+p.m+'</p></div><div class="flex">'+B('Previous','move(-1)')+B(play?'Pause':'Play','scene('+!play+')')+B('Next','move(1)')+B('Replay','story.pos=0;scene()')+B(o.speed+'× speed','story.speed=story.speed===1?.7:story.speed===.7?1.3:1;scene()')+bare('Skip story','finishStory()')+'</div><small>'+(clips[p.t]?'Offline audio • estimated word timing':voice?'Word timing estimated unless the voice supplies timing.':'Silent reading • timed highlights')+'</small>')+card('💬 <b>Ravi asks</b> What does '+w[0]+' mean? <br><b>Maya</b> '+dictionary[w[0]]+'. '+p.why))
if(!play)return
let index=0,highlight=i=>document.querySelectorAll('#spoken button').forEach((x,j)=>x.style.background=i===j?'var(--sand)':'')
function tick(){highlight(index++);if(index<w.length)timer=setTimeout(tick,750/o.speed);else if(!voice&&!clips[p.t])timer=setTimeout(()=>move(1),2300/o.speed)}
tick();if(voice||clips[p.t])say(p.t,()=>{if(story===o&&o.lines[o.pos]===p){clearTimeout(timer);timer=setTimeout(()=>move(1),1600/o.speed)}},o.speed*.85,e=>{if(e.name==='word'){clearTimeout(timer);highlight(p.t.slice(0,e.charIndex).split(' ').length-1)}})}
function move(n){story.pos=Math.max(0,story.pos+n);if(story.pos>=story.lines.length)finishStory();else scene()}
function finishStory(){let o=story;story=null;if(o.j<0)notes(o.i);else run(o.lines,labels(units[o.i])[o.j],o.i*5+o.j,'learn')}
function norm(s){return s.trim().toLowerCase().replace(/ā/g,'aa').replace(/ī/g,'ii').replace(/ū/g,'uu').replace(/ē/g,'e').replace(/ō/g,'o').replace(/[śṣ]/g,'sh').replace(/c(?!h)/g,'ch').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,?!।’'\s]/g,'').replace(/ee/g,'i').replace(/oo/g,'u').replace(/sh/g,'s').replace(/([aiu])\1/g,'$1').replace(/ṃ/g,'m')}
function equivalent(a,b){let x=norm(a),y=norm(b);if(a.trim()&&/^[a-z ]+$/i.test(b)&&englishVariants(b).includes(x))return true;if(x===y)return true;if(!/^[a-z]{6,}$/.test(y)||!x)return false
let d=Array.from({length:y.length+1},(_,i)=>i)
for(let c of x){let last=d[0]++;for(let i=1;i<=y.length;i++){let prev=d[i];d[i]=Math.min(last+(c!==y[i-1]),prev+1,d[i-1]+1);last=prev}}return d[y.length]<=1}
function record(key,ok){let r=P.stats[key]??={hits:0,tries:0,step:0};r.tries++;r.hits+=+ok;r.step=ok?Math.min(5,r.step+1):0;r.due=day()+(ok?[1,3,7,14,30][r.step-1]:0);r.missed=!ok}
const score=p=>{let keys=[p.t,'!'+p.u+'-'+p.j,...p.t.split(' ').map(w=>'#'+w)];return Math.max(...keys.map(key=>{let r=P.stats[key];return !r?3:r.missed?10:r.due<=day()?7:1-r.hits/r.tries}))}
function run(pool,title,id=null,mode='practice'){
stop();story=null;let [a,b]=pool,prior=all.filter(p=>p.u*3+p.j<a.u*3+a.j).sort((a,b)=>score(b)-score(a))[0]||a
let tasks=mode==='learn'?['meaning','listen','sound','reverse','pair','gap','reply','mistake','bank','repeat','dictate','english','type','meaning'].map((type,i)=>({type,p:i===13?prior:pool[i%2]})):pool.flatMap((p,i)=> (mode==='test'?['meaning',i%2?'type':'bank']:mode==='review'?['reverse',i%2?'gap':'bank','meaning']:mode==='final'?['meaning',i%2?'type':'bank']:mode==='placement'?['reverse']:['meaning','bank','type']).map(type=>({type,p})))
S={tasks,title,id,mode,i:0,correct:0,extra:0,miss:new Set()};question()}
function options(ans,list){return shuffle([ans,...shuffle(unique(list).filter(x=>x!==ans)).slice(0,2)])}
function question(){
let s=S,q=s.tasks[s.i];if(!q)return finish()
let {type:t,p}=q
if(s.mode==='learn'&&s.i===11&&s.correct<6)t=q.type='reverse'
if(s.mode==='learn'&&s.i===13&&s.correct>=11)t=q.type='type'
let w=p.t.split(' '),r=read(p.t),prompt='',ask='',choices=[],ans=p.t,ui='',pool=all.filter(x=>x!==p),sound=(voice||clips[p.t])&&['listen','dictate','repeat'].includes(t)
s.checked=false;s.pick=[];s.p=p;s.key=p.t
switch(t){
case 'meaning':case 'listen':prompt=sound?hear(p.t):tap(p.t);ask=sound?'Listen and choose the meaning':'What does this mean?';ans=p.m;choices=options(ans,all.map(x=>x.m));break
case 'sound':let c=group(units[p.u],p.j)[0];prompt=c;ask='Choose the reading';ans=read(c);choices=options(ans,unique(chart).map(x=>read(x)));s.key='@'+c;break
case 'reverse':case 'mistake':prompt=p.m;ask=t==='mistake'?'Spot the wrong meaning. Which line does NOT fit?':'Choose the Telugu phrase';if(t==='mistake'){ans=shuffle(pool)[0].t;choices=shuffle([p.t,r,ans])}else choices=options(ans,pool.map(x=>x.t));break
case 'reply':prompt=tap(unit(p.u)[p.j*2].t);ask='Choose the reply from the story';ans=unit(p.u)[p.j*2+1].t;s.p=by(ans);s.key=ans;choices=options(ans,all.filter(x=>!x.k).map(x=>x.t));break
case 'pair':ask='Match the words and meanings';prompt='';s.matches=unique([...w,...unit(p.u).flatMap(x=>x.t.split(' ')),...words]).filter((x,i,a)=>a.findIndex(y=>dictionary[y]===dictionary[x])===i).slice(0,3);ans=dictionary[w[0]];s.key='#'+w[0];s.left=null;s.pairsDone=0;s.pairMiss=false;ui='<div class="match">'+[false,true].map(right=>'<div class="choices">'+shuffle([0,1,2]).map(i=>B(right?dictionary[s.matches[i]]:s.matches[i],'connectPair('+i+','+right+',this)')).join('')+'</div>').join('')+'</div><p id="pairmsg">Choose a word first.</p>';break
case 'gap':ask='Fill in the blank';ans=w.at(-1);prompt=w.slice(0,-1).join(' ')+' ___<br>'+p.m;s.key='#'+ans;choices=options(ans,words);break
case 'bank':ask='Build the Telugu line in order';prompt=p.m;s.bank=shuffle([...w,...shuffle(words.filter(x=>!w.includes(x))).slice(0,2)]);ui='<div class="note" id="answer">Tap words below</div><div class="flex">'+s.bank.map((x,i)=>B(x,'pick('+i+',this)')).join(' ')+bare('Clear','question()')+'</div><br>'+btn('Check','check(S.pick.join(\' \'))');break
case 'repeat':ask='Say this aloud, then compare';prompt=hear(p.t)+tap(p.t)+'<br>'+r;ui='<p>'+p.m+'</p><p id="heard">Self-check • ungraded. Optional microphone recognition may send audio to the browser provider.</p>'+((window.SpeechRecognition||window.webkitSpeechRecognition)?B('Try microphone','speak()'):'')+btn('I practised','S.i++;question()');break
default:ask=t==='english'?'Type the English meaning':sound?'Type what you hear':'Type in Telugu or English letters';prompt=t==='english'?tap(p.t):sound?hear(p.t):t==='dictate'?tap(p.t):p.m;ans=t==='english'?p.m:p.t;ui='<form onsubmit="check(this.elements[0].value);return false"><input autocomplete="off" aria-label="Answer" required><br><br>'+btn('Check','')+'</form>'
}
s.ans=ans;s.choices=choices
wrap(s.title+' • '+(s.i+1)+' / '+s.tasks.length,bar(s.i/s.tasks.length)+card('<h2>'+ask+'</h2><div class="big">'+prompt+'</div><div id="controls">'+(choices.length?'<div class="choices">'+choices.map((x,i)=>B((t==='meaning'?units[all.find(y=>y.m===x).u].icon+' ':'')+x,'check(S.choices['+i+'])')).join('')+'</div>':ui)+'</div><div id="feedback">'+bare('Hint','hint()')+bare('Show answer','check(\'\')')+'</div>'))
if(sound)say(p.t)}
function connectPair(i,right,b){
if(!right){S.left?.b.classList.remove('active');S.left={i,b};b.classList.add('active');return}
if(!S.left)return
let w=S.matches[S.left.i],ok=i===S.left.i
$('#pairmsg').textContent=w+' means '+dictionary[w]+'. '+(ok?'Good match!':'Try again.')
if(!ok){S.pairMiss=true;record('#'+w,false);return}
b.disabled=S.left.b.disabled=true;S.left=null;S.pairsDone++;if(i!==0)record('#'+w,true);if(S.pairsDone===3)check(S.ans)}
function englishVariants(s){
let versions=[s,s.replace(/ respectfully| informally/,'').replace('Lata','Latha'),s.replace('I am','I’m').replace('What is','What’s').replace('I will','I’ll'),...({'I am well':['I am fine','I am good','Im fine'],'Hello':['Greetings','Hi'],'Hello respectfully':['Hello','Greetings'],'My name is Lata':['My name is Latha'],'How much is this':['What is the price'],'I want water':['I need water'],'No thanks':['No thank you'],'Yes I can hear you':['Yes I hear you']})[s]||[]]
return versions.map(norm)}
function hint(){let p=S.p;pop(S.key.startsWith('@')?soundGuide(S.key.slice(1)):phrase(p)+why(p))}
function pick(i,b){b.disabled=true;S.pick.push(S.bank[i]);$('#answer').textContent=S.pick.join(' ')}
function speak(){let r=rec=new (window.SpeechRecognition||window.webkitSpeechRecognition)();r.lang='te-IN';let h=$('#heard');h.textContent='Listening…';r.onresult=e=>h.textContent='Heard '+e.results[0][0].transcript;r.onerror=()=>h.textContent='Recognition unavailable. Repeat aloud instead.';r.start()}
function check(v){let s=S;if(s.checked)return;s.checked=true;let {ans,p}=s,t=s.tasks[s.i].type,ok=v===ans||(['dictate','type'].includes(t)&&equivalent(v,read(ans)))||(t==='english'&&equivalent(v,ans));if(s.pairMiss&&t==='pair')ok=false
if(ok)s.correct++;else{s.miss.add(p);if(['learn','practice'].includes(s.mode)&&s.extra<3){s.tasks.push({p,type:t==='meaning'?'reverse':'meaning'});s.extra++}}
record(s.key,ok);if(s.key===p.t){p.t.split(' ').forEach(w=>{if(!ok||!P.stats['#'+w]?.missed||['bank','type','dictate'].includes(t))record('#'+w,ok)});record('!'+p.u+'-'+p.j,ok)}
earn(ok?5:1)
$('#controls').hidden=true;$('#feedback').innerHTML='<div class="'+(ok?'note':'bad')+'"><b>'+(ok?'Correct • +5 XP':'Keep practising • +1 XP')+'</b><p>Answer — '+ans+'</p>'+(t==='pair'?s.matches.map(w=>w+' — '+dictionary[w]).join('<br>')+'<hr>':'')+(s.key.startsWith('@')?soundGuide(s.key.slice(1)):phrase(p)+'<p>'+p.why+'</p>')+'</div>'+btn('Continue →','S.i++;question()')
}
function finish(){let s=S,total=s.tasks.filter(q=>q.type!=='repeat').length,passed=s.correct/total>=.8,msg=''
if(s.mode==='placement'){let n=0;while(n<units.length&&!Array.from(s.miss).some(p=>p.u===n))n++;for(let i=0;i<n*5;i++)if(!P.done.includes(i))P.done.push(i);msg=n+' units placed out.'}
if(s.mode==='final'&&passed&&!P.level.includes(s.title))P.level.push(s.title)
if(s.id!==null&&(s.mode!=='test'||passed)&&!P.done.includes(s.id))P.done.push(s.id)
save();let p=s.tasks[0].p
wrap('Session complete',card('<h1>'+s.correct+' / '+total+' correct</h1><p>'+msg+(['test','final'].includes(s.mode)?passed?'Passed!':'Aim for 80%. Retry anytime.':'')+'</p>'+tag('Remember')+p.why+'<hr>'+btn('Course map',"go('Learn')")+' '+B('Practise mistakes','drill(1)')))}
function placement(){run(units.flatMap(u=>unit(u.i).filter((_,i)=>i===1||i===5)),'Placement',null,'placement')}
function finalTest(i){run(all.filter(p=>units[p.u].level===units[i].level&&p.k),units[i].level,null,'final')}
function drill(k){S=story=null;let pool=shuffle(all.filter(p=>P.stats[p.t]||p.u*5+p.j<=next())).sort((x,y)=>score(y)-score(x));if(k===1)pool=all.filter(p=>P.stats[p.t]?.missed||P.stats['!'+p.u+'-'+p.j]?.missed||p.t.split(' ').some(w=>P.stats['#'+w]?.missed));if(!pool.length)return pop('No mistakes waiting. Try a lesson.');run(pool.slice(0,k?5:2),'Practice')}
function practice(){wrap('Practice',shortcuts()+card('<h2>Spaced review</h2><p>Correct answers return after 1, 3, 7, 14 and 30 days. Misses return sooner.</p>'+B('Review due phrases','due()')))}
function due(){let a=all.filter(p=>score(p)>=7);a.length?run(a.slice(0,8),'Due today'):pop('All caught up.')}
