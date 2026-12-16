const spokenText=`Namaskaaram|Namaste
Namaskaaram andi|Namaste ji
Elaa unnaaru?|Aap kaise hain?
Baagunnaanu|Main theek hoon
Mee peru enti?|Aapka naam kya hai?
Naa peru Lata|Mera naam Lata hai
Eeme evaru?|Ye kaun hain?
Eeme maa amma|Ye meri maa hain
Mee naanna ekkada unnaaru?|Aapke papa kahaan hain?
Intlo unnaaru|Ghar par hain
Nuvvu ekkada unnaav?|Tum kahaan ho?
Nenu ikkada unnaanu|Main yahaan hoon
Em kaavaali?|Kya chahiye?
Naaku neellu kaavaali|Mujhe paani chahiye
Tea kaavaalaa?|Chai chahiye?
Vaddu, dhanyavaadaalu|Nahin, shukriya
Meeru em tintaaru?|Aap kya khaate hain?
Nenu annam tintaanu|Main chaawal khaata hoon
Idi enta?|Yeh kitne ka hai?
Padi roopaayalu|Das rupaye
Enni pandlu kaavaali?|Kitne phal chahiye?
Rendu pandlu kaavaali|Do phal chahiye
Oka maamidipandu ivvandi|Ek aam dijiye
Idigondi|Ye lijiye
Ee bassu ekkadiki veltundi?|Ye bus kahaan jaati hai?
Vijayawaadaku veltundi|Vijayawada jaati hai
Ekkadiki vellaali?|Kahaan jaana hai?
Guntooruku oka ticket ivvandi|Guntur ka ek ticket dijiye
Bassu eppudu vastundi?|Bus kab aayegi?
Aidu gantalaku vastundi|Paanch baje aayegi
Daari cheppagalaraa?|Raasta bata sakte hain?
Kudivaipu tiragandi|Daayein mudiye
Banku ekkada undi?|Bank kahaan hai?
Gudi pakkana undi|Mandir ke bagal mein hai
Chaalaa dooramaa?|Bahut door hai kya?
Kaadu, nerugaa vellandi|Nahin, seedhe jaiye
Emaindi?|Kya hua?
Naaku talanoppigaa undi|Mere sir mein dard hai
Jwaram undaa?|Bukhaar hai?
Jwaram ledu|Bukhaar nahin hai
Nenu em cheyaali?|Mujhe kya karna chahiye?
Vishraanti teesukondi|Aaraam kijiye
Evaru maatlaadutunnaaru?|Kaun bol raha hai?
Nenu Latanu|Main Lata hoon
Naa maata vinipistondaa?|Meri awaaz aa rahi hai?
Avunu, vinipistondi|Haan, aa rahi hai
Tarvaata phone chestaaraa?|Baad mein phone karenge?
Sare, mallee chestaanu|Theek hai, phir karunga
Pani poortayindaa?|Kaam poora hua?
Inkaa poorti kaaledu|Abhi tak poora nahin hua
Enduku aalasyamaindi?|Der kyun hui?
Varsham valla aalasyamaindi|Baarish ki wajah se der hui
Eppatilogaa pampagalaru?|Kab tak bhej sakte hain?
Repatilogaa pamputaanu|Kal tak bhej doonga
Pandagaku maa intiki vastaaraa?|Tyohaar par hamaare ghar aayenge?
Tappakundaa vastaanu|Zaroor aaunga
Sankraantiki em chestaaru?|Sankranti par kya karte hain?
Muggulu vestaam|Hum rangoli banaate hain
Meeku e pandaga ishtam?|Aapko kaunsa tyohaar pasand hai?
Naaku Deepaavali ante ishtam|Mujhe Diwali pasand hai
Enduku santoshangaa unnaav?|Tum khush kyun ho?
Naaku udyogam vachchindi|Mujhe naukri mili
Atanu emannaadu?|Usne kya kaha?
Repu vastaanannaadu|Usne kaha ki woh kal aayega
Aame enduku raaledu?|Woh kyun nahin aayi?
Aameku baagaaledu|Uski tabiyat kharaab thi
Varsham vaste em cheddaam?|Baarish hui toh kya karein?
Intlone undaam|Ghar par hi rehte hain
Pani ayyaaka em chestaav?|Kaam ke baad kya karoge?
Bhojanam chesi bayatiki veltaanu|Khaana khaakar baahar jaaunga
Railu aalasyamaite elaa veldaam?|Train late hui toh kaise jaayen?
Bassulo veldaam|Bus se chalte hain`.split('\n')
const chats=[{name:'Chat with a friend',icon:'👋',hint:'Em means kya. Chestunnav means kar rahe ho. With elders, say Em chestunnaaru?',lines:[
['Em chestunnav?','Kya kar rahe ho?','What are you doing?','ఏం చేస్తున్నావ్'],
['Annam tintunnaanu','Main khaana kha raha hoon','I’m eating rice','అన్నం తింటున్నాను'],
['Ekkada unnaav?','Kahaan ho?','Where are you?','ఎక్కడ ఉన్నావ్'],
['Intlo unnaanu','Ghar pe hoon','I’m at home','ఇంట్లో ఉన్నాను'],
['Tarvaata maatlaadadaamaa?','Baad mein baat karein?','Shall we talk later?','తర్వాత మాట్లాడదామా'],
['Sare, mallee phone chestaanu','Theek hai, phir phone karunga','Okay, I’ll call again','సరే మళ్లీ ఫోన్ చేస్తాను']]},
...units.map(u=>({name:u.name,icon:u.icon,hint:['Replace Lata with your name. Mee is respectful, like aapka.','Nuvvu is for close friends. Meeru is respectful.','Swap neellu for tea to ask for tea.','Use ivvandi like dijiye when asking politely.','Change Guntooruku to Vijayawaadaku for a different destination.','Kudi is right. Edama is left.','Naaku works like mujhe.','Use your own name in the reply.','Repu means tomorrow.','Use your favourite festival instead of Deepaavali.','Enduku means kyun.','Veldaam means let’s go.'][u.i],lines:unit(u.i).map((p,i)=>[...spokenText[u.i*6+i].split('|'),p.m,({4:'మీ పేరు ఏంటి',10:'నువ్వు ఎక్కడ ఉన్నావ్',12:'ఏం కావాలి',16:'మీరు ఏం తింటారు',40:'నేను ఏం చేయాలి',56:'సంక్రాంతికి ఏం చేస్తారు',60:'ఎందుకు సంతోషంగా ఉన్నావ్',66:'వర్షం వస్తే ఏం చేద్దాం',68:'పని అయ్యాక ఏం చేస్తావ్'})[u.i*6+i]||p.t])}))]
let talk=null,mic=null,clip
function speakingHome(){coach=null;
talk=null
let done=i=>chats[i].lines.filter(l=>P.stats['~'+l[3]]?.step).length
let i=chats.findIndex((c,j)=>done(j)<6);if(i<0)i=0
let c=chats[i]
draw('<div class="grid"><section><div class="hero">'+art()+'<div>'+tag('Spoken Telugu • '+c.name)+'<h1>'+c.lines[0][0]+'</h1><p>'+c.lines[0][1]+'</p>'+btn('Start speaking →','startTalk('+i+')')+'</div></div><h2>Conversations</h2><p class="muted">Speak both sides. No typing or script needed.</p>'+chats.map((x,j)=>card('<div class="between"><div class="row"><span class="tile">'+x.icon+'</span><div>'+tag(done(j)+' / 6 recalled')+'<h3>'+x.name+'</h3></div></div>'+B('Speak →','startTalk('+j+')')+'</div><hr><b>'+x.lines[0][0]+'</b> · '+x.lines[0][1])).join('')+'</section><aside>'+card('<h3>Today’s practice</h3>'+Math.floor(today().sec/60)+' of '+P.goal+' minutes'+bar(today().sec/(P.goal*60))+(today().sec>=P.goal*60?'<b>Goal reached!</b>':'')+quick('🎙️','Review aloud','startTalk(-1)')+quick('💬','All phrases','talkList()'))+card(tag('With friends')+'<h3>Em chestunnav?</h3>Kya kar rahe ho?<hr>'+tag('With elders or strangers')+'<h3>Em chestunnaaru?</h3>Aap kya kar rahe hain?'+hear('ఏం చేస్తున్నారు')+'<hr>Hold aa, ee and oo a little longer. Hindi examples show meaning. Telugu first-person verbs here work for any gender.')+card('Synthetic Telugu examples are available offline.')+'</aside></div>')}
function talkList(){draw('<section class="study">'+bare('← Conversations','go()')+'<h1>Spoken phrases</h1><input placeholder="Search Hindi, Telugu or English" oninput="filterList(this.value)"><br><br><div id="items">'+chats.flatMap(c=>c.lines.map(l=>card(model(l)))).join('')+'</div></section>')}
function model(l){return '<h2>'+l[0]+'</h2><b>'+l[1]+'</b><p>'+l[2]+'</p>'+audioButtons(l[3])+'<details><summary>Telugu script</summary>'+l[3]+'</details>'}
function startTalk(i){
let queue=[]
if(i<0){queue=chats.flatMap((c,j)=>c.lines.map((l,n)=>({j,n,r:P.stats['~'+l[3]]}))).filter(x=>x.r).sort((a,b)=>a.r.due-b.r.due).slice(0,6);if(!queue.length)return startTalk(0)}
else for(let n of [0,1,2,3,4,5,1,3,5,0,2,4])queue.push({j:i,n,echo:queue.length<6})
talk={queue,pos:0,count:0,i};turn()}
function turn(show=false){
let {queue,pos,count,i}=talk,q=queue[pos]
if(!q){talk=null;return draw('<section class="study">'+card('<h1>Conversation complete</h1><p>You recalled '+count+' of 6 lines by yourself.</p><p>Try one of them with a Telugu speaker today.</p>'+btn('Conversations','go()')+' '+B('Repeat','startTalk('+i+')'))+'</section>')}
let c=chats[q.j],l=c.lines[q.n],other=q.n%2?c.lines[q.n-1]:null,visible=q.echo||show
draw('<section class="study speaking"><div class="between">'+bare('← Conversations','go()')+tag(c.name)+'</div>'+bar((pos+1)/queue.length)+card(tag((pos+1)+' / '+queue.length+' • '+(q.echo?'Listen and repeat':other?'Reply in Telugu':'Ask in Telugu'))+(!q.echo&&other?'<div class="note"><b>'+other[0]+'</b> '+audioButtons(other[3])+'</div>':'')+(visible?model(l):'<h2>'+l[1]+'</h2><p>'+l[2]+'</p>')+'<hr><p>Say it aloud. '+'Use the English letters.'+'</p><div id="audioBox">'+(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder?B('Record myself','recordMe(this)')+' <small>Optional · stays on device</small>':'')+'</div><br><div class="flex">'+(q.echo?btn('I said it →','advance()'):show?btn('Got it','advance(true)')+B('Need practice','advance(false)'):btn('Show answer','turn(true)'))+'</div>')+card(c.hint)+'</section>')
if(visible||other)playExample((visible?l:other)[3])}
function advance(ok){let q=talk.queue[talk.pos++];if(!q.echo){record('~'+chats[q.j].lines[q.n][3],ok);if(ok)talk.count++;earn(ok?5:1)}else earn(1);turn()}
function clearMic(){if(mic){if(mic.state==='recording')mic.stop();mic.stream.getTracks().forEach(t=>t.stop());mic=null}if(clip){URL.revokeObjectURL(clip);clip=null}}
async function recordMe(b){
let box=$('#audioBox'),stream
if(mic){clearMic();return}
silence();window.speechSynthesis?.cancel();clearMic();b.disabled=true
try{stream=await navigator.mediaDevices.getUserMedia({audio:true})
if(!box.isConnected){stream.getTracks().forEach(t=>t.stop());return}
let r=mic=new MediaRecorder(stream),data=[]
r.ondataavailable=e=>data.push(e.data)
r.onstop=()=>{if(!box.isConnected)return;clip=URL.createObjectURL(new Blob(data,{type:r.mimeType}));box.innerHTML='<audio controls style="max-width:100%" src="'+clip+'"></audio><br>'+B($('.hindi')?'Phir se':'Try again','recordMe(this)')}
r.start();b.disabled=false;b.textContent=study||dialogue||$('.hindi')?'Roko':'Stop recording';setTimeout(()=>{if(mic===r)clearMic()},15000)
}catch{stream?.getTracks().forEach(t=>t.stop());box.textContent=$('.hindi')?'Recording nahin ho paayi. Bolkar abhyaas jaari rakho.':'Recording unavailable. Keep practising aloud.'}}
window.addEventListener('pagehide',clearMic)
