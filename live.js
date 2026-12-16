function realChat(i=0,blind=false){
 study=coach=talk=oral=null;page='Speak'
 dialogue={live:true,i,history:[],name:'',blind,help:false,questions:[],spoken:0,wordbook:{}}
 liveStep()
}
function liveStep(){
 let d=dialogue,l=utter(d.i)
 d.help=false;d.answered=false;d.repeats=0
 let number=d.history.length+1
 htop('Maya • '+number+' · '+d.spoken+' mic se',card(tag(d.blind?'Sirf suno':'Maya poochhti hai')+
 (d.blind?'':'<h2>'+l[0]+'</h2>')+hbutton(l)+
 '<div id="what"></div>'+speakButton('chat')+
 '<details '+(d.blind?'':'open')+'><summary>Likh kar abhyaas</summary>'+inputHI()+'<small>Typing bolne ki kasauti mein nahin gini jaati.</small></details>'+
 '<div id="response" role="status"></div><div class="flex">'+bare('Matlab','explainLive(false)')+bare('Ishaara','explainLive(true)')+bare('Vishay badlo','chooseLive()')+'</div>')+
 '<div class="flex">'+B(d.blind?'Shabd dikhaao':'Bina padhe bolo','dialogue.blind=!dialogue.blind;liveStep()')+B('Khatm karo','endLive()')+'</div>'+
 (d.history.length?'<details><summary>Pichhli baat</summary>'+historyLive(d.history.slice(-3))+'</details>':'')+
 '<p class="muted">Apne shabd bolo. Tum bhi sawaal poochh sakte ho. Maya ko kuch naye jawaab samajh nahin aayenge.</p>')
 playExample(l[3],d.blind?1:.9)
}
function historyLive(a){return a.map(x=>'<p><b>'+safe(x.q)+'</b><br>'+safe(x.v)+'<br><small>'+safe(x.hi)+(x.voice?' · mic':' · likha')+'</small></p>').join('')}
function endLive(){
 let d=dialogue;dialogue=null
 htop('Aaj ki baat',card('<h2>'+d.spoken+' jawaab bina madad ke bole</h2><p>Kul '+d.history.length+' jawaab. Sahi uchchaaran ki pushti ke liye apni awaaz zaroor suno.</p>'+historyLive(d.history)+btn('Nayi baat','realChat()')+' '+B('Ghar','go()')))
}
function chooseLive(){
 pop('<h2>Kahaan se shuru karein?</h2>'+scenarios.map(([name,i,desc],j)=>'<p>'+B(name,'modal.close();realChat(scenarios['+j+'][1],dialogue.blind)')+'<br><small>'+desc+'</small></p>').join('')+'<select aria-label="Vishay badlo" onchange="modal.close();realChat(+this.value,dialogue.blind)"><option disabled selected>Saare vishay</option>'+classOrder.map(i=>'<option value="'+i+'">'+hindiTopics[i].name+'</option>').join('')+'</select>')
}
function explainLive(sample){
 let d=dialogue,l=utter(d.i)
 d.help=true;$('#what').innerHTML='<div class="note"><b>'+l[0]+'</b><br>'+l[1]+(sample?'<hr>Ek jawaab'+hcard(sampleFor(d.i)):'')+'</div>';playExample((sample?sampleFor(d.i):l)[3],.76)
}
function replyLive(v,spoken=false){
 if(!v.trim())return
 let d=dialogue
 if(!d?.live||d.answered)return
 const area=$('#response'),k=shortKey(v),q=utter(d.i)
 let display=html=>{area.innerHTML=html;area.scrollIntoView({block:'nearest'})}
 if(/^(malli|mali|konchemnem|nemmadi|arthamkale|nakuarthamkale)/.test(k)&&d.i!==5){
 d.help=true;display('<div class="note">Zaroor. Aur dheere suno.<br>'+q[1]+'</div>');playExample(q[3],.7);return}
 if(/^(namaskaram|hello|hi)$/.test(k)){display(hcard(extraSpeech.find(l=>l[0]==='Namaskaaram')));playExample('నమస్కారం');return}
 if(/^(naparu|naperu)(enti|emiti|gurthunda|gurtunda)$/.test(k)&&d.name){display('<p>Mee peru '+safe(d.name)+'.</p>');return}
 let key=questionAnswer(v,d),a=mayaAnswers[key]
 if(a!=null){
 let answer=typeof a==='string'?utter(a):a
 display(tag('Maya ka jawaab')+hcard(answer)+bare('Mujhse bhi poochho','dialogue.i='+JSON.stringify(key).replaceAll('"',"'")+';liveStep()'))
 d.questions.push({asked:v,reply:answer[0]});playExample(answer[3]);return
 }
 let r=understand(v,d.i)
 if(r.repair){display('<div class="bad">'+r.repair+'<br>'+hcard(r.example)+'</div>');d.help=true;playExample(r.example[3],.8);return}
 if(!r.meaning){
 let part=r.known?.length?'Itna samjhi — '+safe(r.known.join(' '))+'. ':''
 display('<div class="bad">'+part+'Poora matlab pakka nahin hai. '+(r.partial?.length?'“'+safe(r.partial.slice(0,3).join(' '))+'” ko doosre shabdon mein bataao. ':'')+'Galat nahin gina. Chhote tukdon mein bolo.</div>'+B('Doosra sawaal','liveSwitch()'))
 return}
 if(r.name)d.name=r.name
 if(d.i===4&&d.name)r.next=14
 let turns=d.history,prior=turns.slice(-2).map(h=>h.i)
 let next=r.next??0
 if(next===d.i||prior.includes(next)||!utter(next))next=[...(chatLinks[d.i]||[]),'x35',13,0,1,11,14].find(i=>i!==d.i&&!prior.includes(i))
 d.answered=true;d.lastQuestion=d.i
 if(spoken&&!d.help){d.spoken++;record('live:'+d.i,true);earn(6)}
 turns.push({q:q[0],i:d.i,v,hi:r.meaning,voice:spoken})
 d.i=next
 const msg='<div class="note">'+(d.name?safe(d.name)+', ':'')+'maine yeh samjha — <b>'+safe(r.meaning)+'</b></div>'
 display(msg+(r.l?hbutton(r.l):'')+'<div class="flex">'+btn('Agla sawaal →','liveStep()')+bare('Phir se bolo','redoLive()')+'</div>')
 const b=$('.speakNow button');if(b)b.disabled=true
 if(spoken&&d.blind)timer=setTimeout(()=>{if(d===dialogue&&d.answered)liveStep()},2500)
}
function redoLive(){clearTimeout(timer);let d=dialogue,x=d.history.pop();d.i=x.i;if(x.voice&&!d.help)d.spoken--;liveStep()}
function liveSwitch(){dialogue.i=chatLinks[dialogue.i]?.[0]??0;liveStep()}
