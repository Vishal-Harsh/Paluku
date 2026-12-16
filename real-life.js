const missions=[
 ['Naya dost','Apna naam bataao, haal poochho aur bataao abhi kya kar rahe ho.',[4,'ask',0,1]],
 ['Dukaan','Apni pasand se kuch maango. Ek cheez aur lo ya mana karo. Daam bhi poochho.',[2,'x10','ask',3]],
 ['Kal ka din','Kal ki baat bataao, kiske saath the aur baad mein kya hua.',[10,'x32','x34','ask']],
 ['Safar','Apni manzil, safar ka tareeka aur pahunchne ka waqt bataao.',[16,22,18,'ask']],
 ['Phone par plan','Kal ka plan banao. Agar baarish hui toh doosra plan bhi do.',[20,'x8',23,'ask']],
 ['Apni baat','Apni padhai, ghar aur kal ke kaam ke baare mein baat karo.',[15,1,'x35','ask']]
]
const freeTopics={
 x10:/vaddu|ante|anthe|kavali|ivvandi|ledu|c(h)?alu|inka/,
 x32:/to$|t(o|ho)(vel|vach)|okkadi|ontari|friend|amma|anna|kutumbam/,
 x34:/anu$|ledu$|ayindi$|indi$/,
 x8:/repu|sa(y|i)an|tarva|taru|ganta|ip+udu|udayam|roju/,
 x35:/tanu$|dam$|ranu$|velta|vastanu|chesta/
}
function missionMenu(){
 pop('<h2>Roz ki zindagi</h2><p>Har baat mein chaar baar bolo. Ek sawaal tum bhi poochho. Jawaab ke sanket nahin milenge.</p>'+missions.map(([s,tip],j)=>'<hr>'+B((P.stats['mission:'+j]?.hits?'✓ ':'')+s,'modal.close();beginMission('+j+')')+'<p>'+tip+'</p>').join(''))
}
function beginMission(j){
 study=dialogue=coach=talk=null;page='Speak'
 oral={mission:j,at:0,records:[],misses:0}
 missionStep()
}
function missionStep(){
 let o=oral,[title,tip,steps]=missions[o.mission],id=steps[o.at]
 if(id===undefined){
 let passed=o.records.every(x=>x.ok)
 record('mission:'+o.mission,passed);save()
 oral=null
 return htop(title,card('<h1>'+o.records.filter(x=>x.ok).length+' / 4 baatein samajh aayi</h1><p>'+ (passed?'Ab yahi baat naye shabdon se karo.':'Jahaan baat atki, pehle woh suno. Phir dobara koshish karo.')+'</p>'+o.records.map(x=>'<hr>'+tag(x.ok?'Samajh aaya':'Phir karo')+(x.id==='ask'?'Tumhaara sawaal':hcard(utter(x.id)))+'<p>'+safe(x.roman||'Chhod diya')+'</p>'+(!x.ok&&x.id!=='ask'?'<b>Ek misaal</b>'+hcard(sampleFor(x.id)):'')).join('')+'<hr>'+btn('Dobara','beginMission('+o.mission+')')+' '+B('Aur baatein','missionMenu()')))
 }
 o.checked=false
 htop(title+' · '+(o.at+1)+' / 4',bar(o.at/4)+card('<h1>'+(id==='ask'?'Ab tum poochho':'Maya ko jawaab do')+'</h1>'+(id!=='ask'?hbutton(utter(id)):'<p>Is baat se juda ek sawaal Telugu mein poochho.</p>')+speakButton('mission')+'<div id="missionNext"></div>'+bare('Chhod do','missionAdvance(false)')))
 if(id!=='ask')playExample(utter(id)[3],o.at===0?.92:1)
}
function missionHeard(x,el){
 let o=oral,id=missions[o.mission][2][o.at],ans=questionAnswer(x.roman,{}),k=shortKey(x.roman)
 let ok=id==='ask'?ans!==-1:typeof id==='number'?scoreOral(id,x.raw):!!(freeTopics[id]?.test(k)&&understand(x.roman,id).meaning)
 o.latest=x.roman
 el.innerHTML='<p>Maine suna — '+safe(x.roman)+'</p><div class="'+(ok?'note':'bad')+'">'+(ok?'Samajh aaya.':'Is baar pakka nahin samjhi. Dobara bolo ya aage badho.')+'</div>'
 if(ok){
 let a=mayaAnswers[ans]
 if(id==='ask'&&a){let l=typeof a==='string'?utter(a):a;el.innerHTML+=hbutton(l);playExample(l[3])}
 $('#missionNext').innerHTML=btn('Aage →','missionAdvance(true)')
 el.closest('.speakNow').querySelector('button').disabled=true
 }
}
function missionAdvance(ok){
 const o=oral
 o.records.push({id:missions[o.mission][2][o.at++],ok,roman:o.latest});o.latest=''
 missionStep()
}
