function beatsHI(text){
 return text.replace(/[?,]/g,'').split(' ').map(w=>w.toLowerCase().replace(/(aa|ee|oo|ai|au|[aeiou])([^aeiou]+)(?=[aeiou])/g,(_,v,z)=>v+(z.length>1&&!/^(ch|sh|th|dh|bh|kh|ph|tr|pr|dr|kr|br|gr|sr)$/.test(z)?z[0]+'·'+z.slice(1):'·'+z))).join(' / ')
}
function slowHI(l){
 let word=l[0].toLowerCase().replace(/[?,]/g,'')
 let tip=word.endsWith('aaru')?'Aakhri “ru” ko saaf bolo. Yahaan aap se baat ho rahi hai.':word.endsWith('aavu')?'Aakhri “vu” ko suno. Doston mein kabhi sirf “v” sunaai deta hai.':word.endsWith('aanu')?'Aakhir ka “nu” suno. “Ru” bolne se matlab badal sakta hai.':word.includes('neellu')?'Nee ko kheecho. Jeebh ki nok thodi peeche mod kar llu bolo.':'aa, ee aur oo ko thoda lamba bolo. Do ek jaise akshar saath hon toh ek pal ruko.'
 return '<details class="beats"><summary>Tukdon mein bolo</summary><p><b>'+beatsHI(l[0])+'</b></p>'+tip+'<br>'+bare('Aur dheere suno',"playExample('"+l[3]+"',.65)")+'</details>'
}
function speechFeedback(l,v){
 let box=$('#micStatus')
 if(!box)return
 if(matchesHI(v,l)){box.textContent='Maine suna — '+latinHI(v)+'. Shabd mil gaye. Apni awaaz bhi milaao.';return}
 let said=latinHI(v).toLowerCase().split(/\s+/)
 let parts=l[0].split(' ').map((word,i)=>sameHI(said[i]||'',word)?word:'<mark>'+word+'</mark>').join(' ')
 box.innerHTML='Maine suna — '+safe(latinHI(v))+'<br>In shabdon ko phir suno — '+parts+'<br>Mic bhi galat sun sakta hai. '+hbutton(l)
 study.peek=true
}
function hindiStats(){
 let count=route.filter((_,i)=>finished(i)).length,items=Object.entries(P.stats).filter(([k])=>k.startsWith('hindi:')),hard=items.filter(([,v])=>v.missed)
 return card('<h3>Bolne ki taiyaari</h3>'+count+' / 48 paath'+bar(count/48)+'<p>'+items.length+' sawaal aur jawaab kiye · '+myDue().length+' dohraane hain</p>'+hard.slice(0,3).map(([k])=>{let [,i,n]=k.split(':');return '<p>'+hl(+i,+n)[0]+' · '+hl(+i,+n)[1]+'</p>'}).join('')+B('Dohraao','hReview()'))
}
function askMaya(v){
 let t=hindiTopics.find(s=>matchesHI(v,s.ask))
 if(!t)return false
 let l=t.i===4?['Naa peru Maya','Mera naam Maya hai','','']:t.lines[0]
 $('#response').innerHTML=tag('Maya ka jawaab')+(l[3]?hcard(l):'<h3>Naa peru Maya.</h3><p>Mera naam Maya hai.</p>')+'<p>Ab isi baat par tum jawaab doge?</p>'+B('Haan, poochho','changeTopic('+t.i+')')
 if(l[3])playExample(l[3])
 return true
}
function changeTopic(i){dialogue.i=i;askChat()}

