const hindiTopics=[...sessions,...moreTopics].map((s,i)=>{
 const [name,r,h,bits,rule,again,challenge]=notesHI[i]
 const lines=s.lines.map((l,j)=>[l[0],l[1],glossHI[i][j],l[3]])
 const ask=[r,h,bits,({'Em chestunnaavu?':'ఏం చేస్తున్నావు','Ekkada unnaavu?':'ఎక్కడ ఉన్నావు'}[r]||s.ask[3])]
 return {name,i,lines:[...lines,ask],ask,bits,rule,again,challenge}
})
const route=classOrder.flatMap(i=>[0,2].map(n=>({i,n})))
const hk=(i,n)=>'hindi:'+i+':'+n,hs=(i,n)=>P.stats[hk(i,n)],hl=(i,n)=>hindiTopics[i].lines[n]
const finished=k=>!!P.stats['pass:'+k]?.hits
const myDue=()=>hindiTopics.flatMap(t=>t.lines.map((l,n)=>({i:t.i,n,r:hs(t.i,n),type:'say'}))).filter(x=>x.r?.due<=day()).sort((a,b)=>a.r.due-b.r.due)
const firstClass=()=>Math.max(0,route.findIndex((_,k)=>!finished(k)))
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const hbutton=(l,sl=.72)=>bare(ic('sound')+'Suno',"playExample('"+l[3]+"',1)")+bare('Dheere',"playExample('"+l[3]+"',"+sl+")")
function hcard(l){return '<div class="big">'+l[0]+'</div><p>'+l[1]+'</p>'+hbutton(l)}
const htop=(title,inside)=>draw('<section class="study hindi"><div class="between">'+bare('← Ghar','go()')+tag(title)+'</div>'+inside+'</section>')
const stepsHI=['Pehli mulaakaat','Roz ki baatein','Apni pasand aur parivaar','Safar aur bazaar','Waqt aur waade','Milkar baat karo']
let study=null,dialogue=null
function hindiHome(){
 oral=coach=talk=study=dialogue=null;page='Speak'
 let k=firstClass(),s=hindiTopics[route[k].i],num=route.filter((_,j)=>finished(j)).length,due=myDue().length
 let sections=stepsHI.map((title,i)=>{
 let set=route.slice(i*8,i*8+8),count=set.filter((_,j)=>finished(i*8+j)).length
 return '<details class="chapter" '+(Math.floor(k/8)===i?'open':'')+'><summary>'+title+' <small>'+count+' / 8</small></summary>'+set.map(({i,n},j)=>{let z=route.findIndex(t=>t.i===i&&t.n===n);let t=hindiTopics[i]
 return '<button class="lessonRow '+(z===k?'active':'')+'" onclick="startHindi('+z+')"><span class="tile">'+(finished(z)?ic('check'):String(z+1).padStart(2,'0'))+'</span><span><strong>'+t.name+' · '+(n?2:1)+'</strong><small>'+t.lines[n][0]+' · '+t.lines[n][1]+'</small></span><span>›</span></button>'}).join('')+B('Mic ki kasauti →','voiceExam('+i+')')+' '+bare('Likh kar dohraao','checkpoint('+i+')')+'</details>'}).join('')
 draw('<div class="grid hindi"><section><div class="hero">'+art()+'<div>'+tag('Maya ke saath • Paath '+(k+1))+'<h1>'+s.name+'</h1><p><b>'+s.ask[0]+'</b><br>'+s.ask[1]+'</p>'+btn((P.stats['resume:'+k]?.at?'Aage badho':'Shuru karo')+' →','startHindi('+k+')')+'</div></div><div class="between"><h2>Bolna seekho</h2><b>'+num+' / 48</b></div>'+bar(num/48)+'<div class="flex">'+B('Maya se baat','realChat()')+B('Dohraao · '+due,'hReview()')+B('Uchchaaran','soundLab()')+'</div>'+oralBadge()+sections+'</section><aside>'+
 card('<div class="between"><h3>Aaj ki padhai</h3>'+bare('Badlo','settings()')+'</div>'+Math.floor(today().sec/60)+' / '+P.goal+' minute'+bar(today().sec/(P.goal*60))+(today().sec>=P.goal*60?'<b>Goal reached!</b>':'')+'<p>Ek baar mein sirf do jawaab. Pehle suno, phir bina dekhe bolo.</p>'+quick('🎙️','Maya se baat','realChat()')+quick('🎧','Bina padhe bolo','realChat(0,true)')+quick('🔎','Matlab dhoondho','hFind()')+quick('📖','Pehla course','teacherHome()'))+
 card(tag('Aaj ka farq')+hcard(hl(14,4))+'<hr>'+hcard(hl(14,0))+'<p>Unnaa<b>ru</b> → aap hain<br>Unnaa<b>nu</b> → main hoon</p>')+card('Awaaz computer ne banaayi hai. Kuch uchchaaran alag ho sakte hain. '+bare('Audio credits','credits()'))+'</aside></div>')
}
function tasksFor(k){
 let {i,n}=route[k],a=(type,num)=>({i,n:num,type})
 let queue=[a('ask',4),a('learn',n),a('listen',n),a('learn',n+1),a('listen',n+1),a('build',n),a('build',n+1),a('say',n),a('say',n+1),a('say',4)]
 if(k){let p=route[k-1];queue.splice(7,0,{i:p.i,n:p.n+(k%2),type:'say',old:true})}
 return queue
}
function startHindi(k,restart=false){
 let list=tasksFor(k),r=P.stats['resume:'+k]
 let pos=restart||!Number.isInteger(r?.at)||r.at<0||r.at>=list.length?0:r.at
 launchHI(k,list,pos)
}
function launchHI(k,list,pos=0){oral=null;page='Speak';
 coach=talk=dialogue=null
 study={k,list,pos,fix:[],hit:0,tried:0,manual:0,retry:0}
 showHI()
}
function checkpoint(i){
 let list=route.slice(i*8,i*8+8).map(({i,n},j)=>({i,n:n+j%2,type:'say',blind:true}))
 launchHI(-2,shuffle(list))
}
function hReview(){
 let list=myDue()
 if(!list.length)list=shuffle(route.flatMap(({i,n})=>[n,n+1].map(n=>({i,n,type:'say'}))).filter(q=>hs(q.i,q.n)))
 if(!list.length)return pop('Pehle ek paath karo. Phir yahaan purane sawaal milenge.<br>'+btn('Pehla paath','modal.close();startHindi(0)'))
 launchHI(-1,list.slice(0,6))
}
function nowHI(){let q=study.list[study.pos],t=hindiTopics[q.i];return {q,t,l:t.lines[q.n]}}
function wordParts(l){
 let groups=l[0].replace(/[?,]/g,'').replace(/(Office|Bassu|Shop) lo/ig,'$1_lo').replace(/(Office|Market|School) ki/ig,'$1_ki').split(' '),m=l[2].split(' / ')
 if(m.length!==groups.length)return '<div class="note">'+l[2]+'</div>'
 return '<div class="parts">'+groups.map((x,i)=>'<span><b>'+x.replace('_',' ')+'</b><small>'+m[i]+'</small></span>').join('')+'</div>'
}
function localMic(){return '<div id="audioBox">'+(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder?B('Record karo','recordMe(this)')+' <small>15 second · sirf is device par</small>':'Bolkar abhyaas karo.')+'</div>'}
function voiceControl(){return (window.SpeechRecognition||window.webkitSpeechRecognition)?'<details><summary>Mic se shabd jaancho</summary><p>Browser aapki awaaz server par bhej sakta hai. Sirf shabd milte hain, accent ki jaanch nahin hoti.</p>'+B('Mic chalaao','listenHI()')+'<p id="micStatus"></p></details>':''}
function inputHI(){return '<form class="sayForm" onsubmit="submitHI(this.elements[0].value);return false"><input autocomplete="off" maxlength="160" required placeholder="Telugu ko English letters mein likho" aria-label="Telugu jawaab">'+btn('Jaancho','')+'</form>'}
function showHI(){
 let c=study
 if(c.pos>=c.list.length)return finishHI()
 let {q,t,l}=nowHI()
 c.lock=c.peek=c.repair=false;c.tokens=[]
 if(c.k>=0){P.stats['resume:'+c.k]={at:q.retry?0:Math.max(0,tasksFor(c.k).findIndex(x=>x.i===q.i&&x.n===q.n&&x.type===q.type))};save()}
 let title='',body='',play=null
 if(q.type==='ask'||q.type==='learn'){
 let ask=q.type==='ask'
 title=ask?'Pehle sawaal suno':'Ab jawaab bolo'
 body=tag(ask?'Maya poochhti hai':t.ask[0]+' · '+t.ask[1])+hcard(l)+wordParts(l)+slowHI(l)+'<p>'+(ask?t.rule:t.again)+'</p>'+localMic()+'<p>Do baar dheere bolo. Jaldi karne ki zaroorat nahin.</p>'+btn('Aage →','nextHI()')
 play=l
 }else if(q.type==='listen'){
 title='Kya suna?'
 let other=q.n%2?q.n-1:4
 c.options=shuffle([q.n,other])
 body=hbutton(l)+'<p>Sunkar sahi matlab chuno.</p><div class="choices">'+c.options.map(n=>B(t.lines[n][1],'chooseHI('+n+')')).join('')+'</div>'
 play=l
 }else{
 title=q.type==='build'?'Jawaab jodo':q.n===4?'Ab tum poochho':'Pehle khud bolo'
 if(q.n!==4)play=t.ask
 body=(q.n===4?'':tag('Maya')+'<h3>'+(q.blind?'Sawaal suno':t.ask[0])+'</h3>'+hbutton(t.ask)+'<details><summary>Matlab</summary>'+t.ask[1]+'</details><hr>')+tag('Telugu mein bolo')+'<h2>'+l[1]+'</h2>'
 body+=q.type==='build'?tilesHI():speakButton('class')+inputHI()+'<div id="support" class="flex">'+(q.blind?'':B('Shabd chuno','tilesHelp()')+B('Ishaara','hintHI()'))+bare('Jawaab dekho','seeHI()')+'</div><div id="help"></div>'
 }
 htop((c.k<0?c.k===-2?'Kasauti':'Dohraao':'Paath '+(c.k+1))+' · '+(c.pos+1)+' / '+c.list.length,bar(c.pos/c.list.length)+tag((q.retry?'Phir se • ':q.old?'Pichhla paath • ':'')+t.name)+'<h1>'+title+'</h1><div id="hbox" class="card">'+body+'</div><div class="between">'+(c.pos?bare('← Peechhe','study.pos--;showHI()'):'')+(c.k>=0?bare('Shuru se','startHindi('+c.k+',true)'):'')+'</div>')
 if(play)playExample(play[3],.88)
}
function tilesHI(){
 let {t,l}=nowHI(),w=l[0].replace(/[?,]/g,'').split(' ')
 let others=unique(t.lines.flatMap(a=>a[0].replace(/[?,]/g,'').split(' '))).filter(x=>!w.includes(x))
 study.tokens=[];study.bank=shuffle([...w,...shuffle(others).slice(0,2)])
 return '<div id="htiles"><div id="hout" class="note">Pehla shabd chuno</div><div class="flex">'+study.bank.map((x,i)=>B(x,'hitTile('+i+',this)')).join('')+'</div><br>'+btn('Jaancho',"submitHI(study.tokens.join(' '))")+bare('Phir se',"document.getElementById('htiles').outerHTML=tilesHI()")+'</div>'
}
function hitTile(i,b){study.tokens.push(study.bank[i]);b.disabled=true;$('#hout').textContent=study.tokens.join(' ')}
function tilesHelp(){if(!$('#htiles'))$('#help').innerHTML=tilesHI()}
function hintHI(){study.peek=true;let {l,t}=nowHI();$('#help').innerHTML='<div class="note">'+t.again+'<br>Pehli awaaz — '+l[0].slice(0,2)+'…</div>'}
function seeHI(){let {l}=nowHI();study.peek=true;stop();$('#hbox').innerHTML=tag('Khud milaao')+hcard(l)+wordParts(l)+slowHI(l)+'<p>Yeh sirf abhyaas hai. Bina dekhe bolne ka mauka phir milega.</p>'+btn('Phir koshish karo','showHI()')+' '+bare('Baad mein dohraao','gradeHI(false,"",true)');playExample(l[3],.8)}
function chooseHI(n){let {q,t}=nowHI();gradeHI(n===q.n,t.lines[n][0]+' ka matlab “'+t.lines[n][1]+'” hai.')}
function nextHI(){study.pos++;showHI()}
function gradeHI(ok,why='',manual=false,v=''){
 let c=study;if(!c||c.lock)return;c.lock=true;stop()
 let {q,t,l}=nowHI(),passed=ok&&!c.peek&&!manual
 if(q.type==='say'){let prior=hs(q.i,q.n);if(!passed||!prior?.step||prior.due<=day())record(hk(q.i,q.n),passed)}
 if(q.type==='listen'||q.type==='build')record('skill:'+q.type+':'+q.i+':'+q.n,passed)
 if(manual)c.manual++;else{c.tried++;if(passed)c.hit++}
 if(!passed){
 c.fix.push(q)
 if(!q.retry&&c.retry<5){c.retry++;c.list.splice(Math.min(c.pos+3,c.list.length),0,{...q,retry:true,type:q.type==='listen'?'listen':'say'})}
 }
 earn(passed?5:1)
 $('#hbox').innerHTML='<div class="'+(passed?'note':'bad')+'"><h3>'+(passed?'Bilkul sahi!':ok?'Ab bina ishaare ke karenge':'Chalo, phir samjhein')+'</h3>'+(v?'<p>Tumne kaha — '+safe(v)+'</p>':'')+why+'</div>'+hcard(l)+wordParts(l)+slowHI(l)+(passed?'':'<p>'+t.again+'</p>')+btn('Aage →','nextHI()')
 scrollTo(0,0);playExample(l[3],.85)
}
function finishHI(){
 let c=study,goal=c.k>=0?route[c.k]:null
 let complete=goal&&[goal.n,goal.n+1,4].every(n=>hs(goal.i,n)?.step>0)
 if(goal){delete P.stats['resume:'+c.k];if(complete)record('pass:'+c.k,true)}
 save();study=null
 let items=unique(c.fix.map(q=>hl(q.i,q.n)))
 htop('Aaj ka abhyaas',card('<h1>'+(complete?'Paath ka abhyaas poora!':'Abhyaas poora')+'</h1><p>'+c.hit+' / '+c.tried+' bina madad ke sahi · '+c.manual+' baad ke liye</p>'+(goal?btn('Bolkar aazmaao','startVoice('+goal.i+')')+'<div class="note">'+hindiTopics[goal.i].challenge+'</div>':'')+'<div class="flex">'+(goal&&complete&&c.k<47?btn('Agla paath →','startHindi('+(c.k+1)+')'):'')+(goal&&!complete?btn('Phir karo','startHindi('+c.k+')'):'')+B('Maya se baat','realChat('+(goal?.i??0)+')')+B('Ghar','go()')+'</div>')+items.map(l=>card(hcard(l))).join(''))
}
