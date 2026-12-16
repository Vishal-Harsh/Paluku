function hFind(){study=dialogue=null;htop('Shabd aur vaakya','<input aria-label="Dhoondho" placeholder="Jaise kaam, chestunnaanu, paani" oninput="filterList(this.value)"><br><br><div id="items">'+[...new Map(HIphrases.map(l=>[l[3],l])).values()].map(l=>card(hcard(l))).join('')+'</div>')}
const contrastsHI=[
 ['Unnaa-ru / Unnaa-nu','Aakhir mein ru bolo toh yahaan aap, nu bolo toh main. Pehle sirf ru aur nu bolo. Phir poora vaakya.',hl(14,4),hl(14,0)],
 ['Tum / Aap','Dost se chestunnaavu, bade se chestunnaaru. Aakhri hissa dheere bolo. Doston se chhota roop “chestunnav” bhi sunoge.',hl(0,4),extraSpeech.find(l=>l[0]==='Em chestunnaaru?')],
 ['Main / Mujhe','Nenu mein jeebh oopar lagaao. Naaku mein aa thoda lamba kheecho. Dono ko Hindi ke main aur mujhe se jodo.',extraSpeech.find(l=>l[0]==='Nenu'),extraSpeech.find(l=>l[0]==='Naaku')],
 ['Pani / Neellu','Telugu ka pani matlab kaam. Paani peene ke liye neellu bolo. Nee lamba, phir jeebh ko thoda peeche mod kar llu bolo.',hl(0,1),hl(2,0)],
 ['Kaavaali / Kaavaalaa','Pehle kaa ko kheecho. Aakhir ka li bayaan hai. Aakhir ka laa sawaal hai.',hl(2,1),hl(3,4)],
 ['Aaj / Kal','Che-stun-naa-nu abhi ka kaam hai. Che-saa-nu beeta hua kaam hai. Dono mein aakhir ka nu suno.',hl(0,1),hl(10,0)],
 ['Jagah / Disha','Int-lo ko do hisson mein bolo. In-ti-ki ko teen mein. Ghar pe ho ya ghar ja rahe ho?',hl(1,0),hl(16,0)],
 ['Ek / Kai','Ticket ke baad lu ko suno. Rendu mein jeebh peeche mod kar du bolo. Hindi ke du se thoda alag.',hl(8,0),hl(8,1)]
]
function soundLab(k=0){
 study=dialogue=null
 let [title,h,a,b]=contrastsHI[k]
 htop('Uchchaaran • '+(k+1)+' / '+contrastsHI.length,card('<h1>'+title+'</h1><p>'+h+'</p>'+hcard(a)+'<hr>'+hcard(b)+'<hr><p>Pehle suno. Phir record karo. Apni awaaz aur misaal ka aakhri hissa milaao.</p>'+localMic()+'<br>'+btn('Sun kar pehchaano','soundQuiz('+k+')'))+contrastsHI.map(([s],i)=>quick('♪',s,'soundLab('+i+')')).join(''))
}
let ear
function soundQuiz(k){let [title,h,...lines]=contrastsHI[k],j=Math.floor(Math.random()*2);ear={k,j,lines}
 htop('Awaaz pehchaano',card('<h2>Kya suna?</h2>'+hbutton(lines[j])+'<div class="choices">'+lines.map((l,n)=>B(l[1],'earAnswer('+n+')')).join('')+'</div>'))
 playExample(lines[j][3],.88)}
function earAnswer(n){let {k,j,lines}=ear;ear=null;record('sound:'+k,n===j);earn(n===j?5:1);htop('Uchchaaran',card('<h2>'+(n===j?'Bilkul sahi!':'Ek baar aur suno')+'</h2>'+hcard(lines[j])+'<p>'+contrastsHI[k][1]+'</p>'+btn(n===j?'Aage →':'Phir se','soundLab('+((k+(n===j?1:0))%contrastsHI.length)+')')));playExample(lines[j][3],.8)}
const examplesHI=Object.fromEntries('అ:అమ్మ ఆ:ఆవు ఇ:ఇవి ఈ:ఈగ ఉ:ఉప్పు ఊ:ఊరు ఎ:ఎరుపు ఏ:ఏనుగు ఐ:ఐదు ఒ:ఒక ఓ:ఓడ ఔ:ఔను క:కుక్క గ:గది చ:చలి జ:జంట ట:టమాటా డ:డబ్బు త:తాత ద:దారి న:నాకు ప:పుస్తకం బ:బడి మ:మనిషి ర:రెండు వ:వాన స:సమయం'.split(' ').map(x=>x.split(':')))
function letterSound(c,t){
 const word=examplesHI[c],l=extraSpeech.find(x=>x[3]===word)
 return l?'<div class="note">Pehli awaaz suno • '+l[0]+' = '+l[1]+'<br>'+hbutton(l)+'</div>':hear(t)
}
