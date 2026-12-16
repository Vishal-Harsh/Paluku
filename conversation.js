const HIphrases=[...hindiTopics.flatMap(t=>t.lines),...extraSpeech,...chats.flatMap(c=>c.lines)]
const hiKey=s=>String(s).toLowerCase().trim().replace(/[^a-zఀ-౿]/gu,'').replace(/coffee/g,'kaafee').replace(/aa/g,'a').replace(/ee/g,'i').replace(/oo/g,'u').replace(/dh/g,'d').replace(/th/g,'t').replace(/v(u)?$/,'v').replace(/వు$/,'వ్').replace(/baagaa|bagaunna|bagunna/g,'bagunna').replace(/chesthu/g,'chestu').replace(/chadhu/g,'chadu').replace(/tunnanu$/,'tunanu').replace(/neellu|nillu|nilu/g,'nillu')
const latinHI=s=>s.replace(/[ఀ-౿]+/gu,w=>read(w).replace(/c(?!h)/g,'ch').replace(/ā/g,'aa').replace(/ī/g,'ee').replace(/ū/g,'oo').replace(/ē/g,'e').replace(/ō/g,'o').normalize('NFD').replace(/[\u0300-\u036f]/g,''))
const sameHI=(a,b)=>hiKey(a)===hiKey(b)
function answerKeys(l){
 let [r,,,t]=l,variants=[r,t,latinHI(t)]
 if(/(unnaanu|aanu|taanu|tunnaanu|leenu|raanu)$/i.test(r)&&!/^nenu /i.test(r))variants.push('Nenu '+r,'నేను '+t)
 if(/^naaku /i.test(r))variants.push(r.slice(6),t.replace(/^నాకు /,''))
 if(/^Mee peru enti/i.test(r))variants.push('Mee peru emiti','మీ పేరు ఏమిటి')
 if(/^Em /i.test(r))variants.push(r.replace(/^Em /,'Emi '))
 if(/^Naa peru/i.test(r))variants.push(r.replace(/peru/i,'peeru'))
 if(/^Elaa unnaaru/i.test(r))variants.push('Meeru elaa unnaaru','మీరు ఎలా ఉన్నారు')
 if(/^Em chestunnaav/i.test(r))variants.push('Nuvvu em chestunnav','నువ్వు ఏం చేస్తున్నావు')
 if(/^Ekkada unnaav/i.test(r))variants.push('Nuvvu ekkada unnava'.slice(0,-1),'నువ్వు ఎక్కడ ఉన్నావు')
 if(/^Pani chestunnaanu/i.test(r))variants.push('Work chestunnanu')
 if(/^Annam tintunnaanu/i.test(r))variants.push('Bhojanam chestunnanu','భోజనం చేస్తున్నాను')
 if(/^Naaku neellu kaavaali/i.test(r))variants.push('Naaku neeru kaavaali','నీరు కావాలి','నాకు నీరు కావాలి')
 if(/^Vaddandi/i.test(r))variants.push('Vaddu andi')
 return unique(variants.map(hiKey))
}
function matchesHI(v,l){return answerKeys(l).includes(hiKey(v))}
function correction(v,t,l){
 let x=latinHI(v).toLowerCase().trim(),a=hiKey(x),b=hiKey(l[0])
 if(a.startsWith('nenu')&&b.startsWith('naku'))return 'Tumne “nenu” yaani main bola. Yahaan “mujhe” chahiye. Shuru mein “naaku” lagaao.'
 if(a.startsWith('naku')&&/aanu$/i.test(l[0]))return 'Kaam tum khud kar rahe ho. “Naaku” hataao. Pehle “nenu” bol sakte ho.'
 if(a.startsWith('mi')&&/^Naa peru/.test(l[0]))return 'Mee matlab aapka. Apna naam bataane ke liye naa yaani mera bolo.'
 if(/(aru|av)$/.test(a)&&/aanu$/i.test(l[0]))return 'Aakhir ka hissa suno. “Ru” aap ke liye aur “vu” tum ke liye hai. Apne liye yahaan “nu” bolo.'
 if(/nu$/.test(a)&&/unnaaru/i.test(l[0]))return 'Tum apni baat keh rahe ho. Saamne waale se izzat se poochhne ke liye “ru” bolo.'
 if(hiKey(x.split(/\s+/).reverse().join(' '))===b||a.startsWith('chestu')&&b.startsWith('pani'))return 'Shabd sahi hain. Aam bolchaal mein pehle “'+l[0].split(' ')[0]+'” rakho. Kriya ko aakhir mein bolo.'
 if(x.includes('lo')&&l[0].includes('ki velt'))return 'Lo ek jagah par hona hai. Us taraf jaane ke liye ki bolo.'
 if(a.includes('istam')||a.includes('ishtam'))return 'Ishtam pasand ke liye hai. Yahaan maangna hai toh kaavaali bolo.'
 let alt=t.lines.find(y=>matchesHI(v,y))
 if(alt)return 'Yeh bhi Telugu hai. Iska matlab “'+alt[1]+'” hai. Ab “'+l[1]+'” bolo.'
 const actual=x.split(/\s+/),expected=l[0].split(' '),word=expected.find(w=>!actual.some(a=>sameHI(a,w)))
 return word?'Is misaal mein “'+word+'” par dhyaan do. Ho sakta hai tumne doosra sahi tareeka bola ho.':'Shabd mil gaye. Ab unka kram milaao.'
}
function submitHI(v){
 if(!v.trim()){if($('#hout'))$('#hout').textContent='Pehle ek shabd chuno';return}
 if(dialogue)return dialogue.live?replyLive(v):chatReply(v)
 if(!study||study.lock)return
 let {t,l,q}=nowHI(),ok=matchesHI(v,l)
 let note=ok?'':correction(v,t,l)
 if(!ok&&q.type==='say'&&!q.blind&&!study.repair){
 study.repair=true
 stop();$('#hbox').innerHTML='<div class="bad"><b>Ek baar aur</b><p>'+safe(latinHI(v))+'</p>'+note+'</div><h2>'+l[1]+'</h2>'+wordParts(l)+'<p>'+t.again+'</p>'+hbutton(l)+tilesHI()+inputHI()+bare('Baad mein dohraao','gradeHI(false,"",true)')
 study.peek=true;record(hk(q.i,q.n),false);save();playExample(l[3],.76);return
 }
 gradeHI(ok,note,false,latinHI(v))
}
function listenHI(){
 stop()
 let status=$('#micStatus'),r=rec=new(window.SpeechRecognition||window.webkitSpeechRecognition)()
 r.lang='te-IN';r.maxAlternatives=3;status.textContent='Sun rahi hoon…'
 r.onresult=e=>{if(rec!==r||!status.isConnected)return;const a=Array.from(e.results[0],x=>x.transcript),v=a[0];status.textContent='Maine suna — '+latinHI(v)+'. Agar galat suna hai toh neeche badlo.';let field=$('.sayForm input');if(field){field.value=latinHI(v);if(study)speechFeedback(nowHI().l,v);field.focus()}}
 r.onerror=()=>status.textContent='Mic se saaf nahin suna. Shabd likho ya chuno.'
 r.onend=()=>{if(status.textContent==='Sun rahi hoon…')r.onerror()}
 try{r.start()}catch{r.onerror()}
}
const chatLinks=[[15,1,11,7],[0,16,22,11],[3,7,17,8],[7,2,13,2],[14,0,1,15],[0,14,4,3],[21,14,1,7],[2,3,17,13],[16,17,18,22],[16,22,13,1],[0,13,11,16],[18,20,13,1],[22,18,11,1],[23,20,11,7],[4,0,19,1],[0,5,11,4],[22,18,9,8],[8,2,3,7],[22,11,20,12],[20,11,14,2],[18,13,11,23],[6,1,16,0],[18,16,8,9],[13,22,20,11]]
const chatHints=['Ab kya kar rahe ho?','Ab jagah bataao.','Ab kuch maango.','Ab chai ka jawaab do.','Ab naam bataao.','Ab samajh ki baat karte hain.','Ab ghar ki baat karte hain.','Tumhe kya pasand hai?','Ticket lete hain.','Ab raasta bataao.','Beete kal ki baat karte hain.','Call ka waqt bataao.','Kya dikkat hui?','Chalo kuch plan karein.','Pehle haal poochhte hain.','Padhai ki baat karte hain.','Ab kahaan jaana hai?','Ab daam bataao.','Ab milne ka waqt bataao.','Tabiyat kaisi hai?','Kal ka plan bataao.','Saath kaun hai?','Kaise aaoge?','Agar mausam badla toh?']
const expandHI={
 0:/^(?:nenu\s+)?(?:chaduv|telugu|vanta|nidra|aadut|aadu|phone|cinema|tea|kaafee|coffee|work|pustakam|em ledu|emi ledu|katha|vaarthalu|tintu|taagu|chestu)/i,
 1:/unnaanu|unnanu/i,2:/kaavaali|kavali|vaddu/i,3:/vaddu|avunu|kaavaali|kavali|sare/i,5:/artham|cheppandi|telugu/i,7:/ishtam|istam/i,14:/baagu|bagu|baagaa/i,15:/chaduvu|nerchu/i,20:/vastaanu|vastanu|raanu/i
}
const atomHI={pani:'kaam',vanta:'khaana',work:'kaam',yoga:'yoga',exercise:'kasrat',phone:'phone',annam:'chaawal',idli:'idli',dosa:'dosa',roti:'roti',biryani:'biryani',chapati:'roti',pandu:'phal',apple:'seb',tea:'chai',chaai:'chai',kaafee:'coffee',coffee:'coffee',neellu:'paani',paalu:'doodh',juice:'juice',tv:'TV',cinema:'film',video:'video',match:'match',pustakam:'kitaab',book:'kitaab',katha:'kahaani',telugu:'Telugu',hindi:'Hindi',english:'English',office:'office',school:'school',college:'college',market:'bazaar',park:'park',hotel:'hotel',shop:'dukaan',bassu:'bus',car:'car',hyderabad:'Hyderabad',bengaluru:'Bengaluru',delhi:'Delhi',intlo:'ghar',ikkada:'yahaan',akkada:'wahaan',repu:'aane waala kal',ippudu:'abhi',tarvaata:'baad mein',saayantram:'shaam ko',sangeetam:'sangeet',cricket:'cricket'}
const framesHI=[
 [0,'chestunnaanu','pani work vanta yoga exercise phone','kar raha hoon'],[0,'tintunnaanu','annam dosa idli roti biryani chapati pandu apple','kha raha hoon'],[0,'taagutunnaanu','tea chaai coffee kaafee neellu paalu juice','pee raha hoon'],[0,'choostunnaanu','tv cinema match video','dekh raha hoon'],[0,'chaduvutunnaanu','pustakam book katha telugu hindi english','padh raha hoon'],[0,'nerchukuntunnaanu','telugu hindi english','seekh raha hoon'],[0,'aadutunnaanu','cricket','khel raha hoon'],
 [1,'lo unnaanu','office school college market park shop hotel bassu car hyderabad bengaluru delhi','mein hoon'],[1,'unnaanu','intlo ikkada akkada','hoon'],[16,'ki veltunnaanu','office school college market park shop hotel','jaa raha hoon'],[2,'kaavaali','annam dosa idli roti biryani chapati pandu apple tea chaai coffee kaafee neellu paalu juice pustakam book','chahiye'],[7,'ishtam','annam dosa idli roti biryani tea coffee kaafee telugu hindi english cinema cricket sangeetam','pasand hai'],[11,'phone chestaanu','repu ippudu tarvaata saayantram','phone karunga'],[20,'vastaanu','repu ippudu tarvaata saayantram','aaunga']]
function parseHI(v,i){
 let raw=latinHI(v).trim().replace(/[.,?!]/g,''),x=hiKey(raw)
 let name=raw.match(/^(?:naa?\s+peru|naa?\s+pe?eru)\s+([a-z]{2,20}(?: [a-z]{2,20}){0,2})$/i)
 if(name&&i===4)return {meaning:'Mera naam '+name[1]+' hai',name:name[1],n:0}
 let t=hindiTopics[i],n=t.lines.slice(0,4).findIndex(l=>matchesHI(v,l))
 if(n>=0)return {l:t.lines[n],meaning:t.lines[n][1],n}
 if(matchesHI(v,t.ask))return {reverse:true,l:t.lines[0]}
 let exact=HIphrases.find(l=>hiKey(l[0])===x||hiKey(l[3])===hiKey(v))
 if(!exact&&x.startsWith('nenu'))exact=HIphrases.find(l=>hiKey(l[0])===x.slice(4))
 if(exact&&expandHI[i]?.test(exact[0]))return {l:exact,meaning:exact[1],n:0,more:true}
 for(let [j,verb,nouns,h] of framesHI){
 if(j!==i&&!(i===15&&j===0&&/chaduv|nerchu/.test(verb)))continue
 let starts=j===2||j===7?'naku':'nenu'
 for(let word of nouns.split(' ')){
 let full=hiKey(word+verb)
 if(x===full||x===starts+full)return {meaning:(starts==='naku'?'Mujhe ':'')+atomHI[word]+' '+h,n:0,more:true}
 }}
 return {other:exact}
}
function beginChat(i=0){
 coach=talk=study=null;dialogue={i,history:[],name:'',help:false};askChat()
}
function askChat(){
 let d=dialogue,t=hindiTopics[d.i],last=d.history.at(-1)
 d.help=false
 htop('Maya ke saath · '+(d.history.length+1)+' / 6',bar(d.history.length/6)+(last?'<div class="note">'+(d.name?safe(d.name)+', ':'')+safe(chatHints[d.i])+'</div>':'')+
 card(tag('Maya')+'<h2>'+t.ask[0]+'</h2>'+hbutton(t.ask)+'<details><summary>Hindi mein samjho</summary>'+t.ask[1]+'<br>'+t.bits+'</details><hr><h3>Ab tum bolo</h3><p>Apna jawaab do ya mujhse koi seekha hua sawaal poochho. Main seekhe hue tareeke samajh sakti hoon. Har naya vaakya nahin.</p>'+voiceControl()+inputHI()+'<div id="response" aria-live="polite"></div>'+bare('Misaal dikhaao','chatHelp()')+'<div id="examples"></div>')+
 '<select aria-label="Vishay badlo" onchange="beginChat(Number(this.value))">'+classOrder.map(i=>'<option value="'+i+'" '+(d.i===i?'selected':'')+'>'+hindiTopics[i].name+'</option>').join('')+'</select> '+bare('Baat khatm karo','chatDone()'))
 playExample(t.ask[3],.88)
}
function chatHelp(){dialogue.help=true;$('#examples').innerHTML='<p>'+hindiTopics[dialogue.i].again+'</p><div class="choices">'+hindiTopics[dialogue.i].lines.slice(0,4).map((l,n)=>B(l[1],'chatSample('+n+')')).join('')+'</div>'}
function chatSample(n){let l=hl(dialogue.i,n);$('#examples').innerHTML=hcard(l)+'<p>Ek baar bolo. Phir bina dekhe dobara koshish karo.</p>'+bare('Chhupaao',"document.getElementById('examples').innerHTML=''");playExample(l[3])}
function chatReply(v){
 if(askMaya(v))return;let d=dialogue,t=hindiTopics[d.i],r=parseHI(v,d.i),line=latinHI(v)
 if(r.reverse){$('#response').innerHTML=tag('Maya ka jawaab')+hcard(r.l)+'<p>Ab tum bhi apna jawaab do.</p>';playExample(r.l[3]);return}
 if(!r.meaning){
 let tip=r.other?'Tumne kaha “'+r.other[1]+'”. Yahaan sawaal hai “'+t.ask[1]+'”.':/chestun+av/i.test(line)&&d.i===0?'Chestunnaav tumhare sawaal mein aata hai. Apne liye chestunnaanu bolo.':d.i===2&&/^nenu/i.test(line)?'Mujhe ke liye naaku bolo. Nenu ka matlab main hai.':'Is jawaab ko main pakka nahin samajh paayi. Ise galat nahin ginungi.'
 $('#response').innerHTML='<div class="bad">'+safe(tip)+'<p>'+t.rule+'</p>'+bare('Madad lo','chatHelp()')+'</div>';return}
 if(r.name)d.name=r.name
 if(!d.help&&r.l&&!r.more){record(hk(d.i,r.n),true);earn(4)}
 d.history.push({i:d.i,line,meaning:r.meaning})
 let next=chatLinks[d.i][r.n]
 if(d.i===0&&/chaduv|padh/i.test(line))next=15
 if(d.i===0&&/tintu/i.test(line))next=7
 if(d.i===14&&r.n===3)next=19
 if(d.i===4)next=14
 if(d.history.some(x=>x.i===next))next=[...chatLinks[d.i],...classOrder].find(i=>!d.history.some(x=>x.i===i))
 d.i=next
 htop('Baat-cheet',card(tag('Tumne kaha')+'<h2>'+safe(line)+'</h2><p>'+safe(r.meaning)+'</p>'+(r.l?hbutton(r.l):'<small>Is naye jawaab ki recording nahin hai.</small>')+'<hr>'+btn(d.history.length===6?'Baat dekho':'Agla sawaal →',d.history.length===6?'chatDone()':'askChat()')+' '+bare('Khatm karo','chatDone()')))
 if(r.l)playExample(r.l[3])
}
function chatDone(){let d=dialogue;dialogue=null;htop('Baat-cheet',card('<h2>'+d.history.length+' jawaab</h2>'+btn('Phir se','beginChat()')+' '+bare('Ghar','go()'))+d.history.map(x=>card(tag('Maya')+hcard(hl(x.i,4))+'<hr>'+tag('Tum')+'<b>'+safe(x.line)+'</b><p>'+safe(x.meaning)+'</p>')).join(''))}
