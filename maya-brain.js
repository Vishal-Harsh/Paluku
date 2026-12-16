// Bounded, offline conversation. Keep unknown meanings ungraded.
HIphrases.push(...newLines)
const questionBank=hindiTopics.map(t=>t.ask)
const allTurns=[...HIphrases,...newLines]
const byVoiceText=v=>allTurns.find(l=>hiKey(l[0])===hiKey(v)||hiKey(l[3])===hiKey(v))||allTurns.find(l=>shortKey(v)===shortKey(l[0]))
function utter(key){return typeof key==='number'?questionBank[key]:newLines[+key.slice(1)]}
const nextByTopic={0:['x6',1,7,11],1:[0,16,22,11],2:['x13','x10','x10','x11'],3:['x10',2,'x10','x10'],4:[14],5:[0,14,0,0],6:[21],7:[2,2,3,3],8:[16,16,16,16],9:[16],10:['x34','x25','x27','x33'],11:[18],12:[22],13:['x9',23,'x8',7],14:[4,4,19,19],15:['x25','x22','x25','x25'],16:[22,18,'x37',22],17:[8],18:[22],19:[20],20:[18,'x36','x36',11],21:[16],22:[18],23:[13,18,'x8','x37']}
const scenarios=[
 ['Aaj ki baat',0,'Dost ko bataao abhi kya kar rahe ho.'],
 ['Pehli mulaakaat',4,'Naam, haal aur apne shehar ki baat karo.'],
 ['Chai ki dukaan',2,'Apni pasand se kuch maango. Daam poochho aur order badlo.'],
 ['Phone par plan', 'x7','Waqt aur jagah tay karo. Agar waqt na ho toh mana karo.'],
 ['Kal ki kahaani',10,'Kal kya hua, kiske saath aur uske baad kya kiya?'],
 ['Safar',16,'Kahaan ja rahe ho? Safar ka waqt aur tareeka bataao.'],
 ['Telugu seekhna','x49','Bataao tum Telugu kyun seekh rahe ho. Zaroorat pade toh Maya ko roko.'],
 ['Milne ka plan',13,'Kuch aisa socho jo tum dono kar sako. Baarish ho toh doosra plan do.']
]
const alternatives={
 x3:['x1','x4'],x4:['x1',11],x5:[hl(0,1),1],x6:[hl(11,1),'x7'],x7:[hl(3,0),11],x8:[hl(18,1),'x9'],x9:[hl(1,0),22],x10:['x16',17],x11:['x18','x10'],x12:[hl(3,0),'x13'],x13:['x14','x10'],x19:[hl(1,0),16],x20:[newLines[21],0],x22:['x23',5],x25:['x26','x27'],x27:['x30',7],x28:['x29','x27'],x31:[hl(10,3),'x32'],x32:['x1','x33'],x33:[hl(10,0),'x34'],x34:[hl(10,1),'x25'],x35:[hl(13,0),'x8'],x36:[hl(12,0),11],x37:[hl(18,2),22],x38:[hl(12,0),18],x49:[extraSpeech.find(l=>l[0].startsWith('Naaku konchem Telugu')), 'x22'],x52:[hl(0,1),10],x53:[hl(4,1),14],x54:[hl(10,0),'x34'],x64:[hl(2,0),'x10']
}
function sampleFor(i){let r=alternatives[i]?.[0];return !r?hindiTopics[i]?.lines[0]||hl(0,0):typeof r==='string'?utter(r):r}
const mayaAnswers={0:'x43',1:hl(1,0),2:hl(2,1),3:hl(3,0),4:'x42',5:hl(5,0),6:hl(6,0),7:hl(7,0),8:hl(8,1),9:hl(9,0),10:hl(10,0),11:hl(11,1),12:hl(12,0),13:hl(13,2),14:hl(14,0),15:hl(15,0),16:hl(16,0),17:hl(17,1),18:hl(18,2),19:hl(19,0),20:hl(20,0),21:hl(21,1),22:hl(22,0),23:hl(23,0)}
const normalTalk=s=>spokenRoman(s).toLowerCase().replace(/[^a-z\s]/g,' ').replace(/\s+/g,' ').trim()
function questionAnswer(s,mem){
 const k=shortKey(s)
 if(/^(miru|nuvu|mari|marimiru|marinuvu|nuvvu)$/.test(k))return mem.lastQuestion??0
 if(/^(ela|elaa)unnanu$/.test(k))return -1
 if(/^(miru|nuvvu|nuvu)?(em|emi|en)chestun(ar[u]?|av|nav|naru)$/.test(k))return 0
 if(/^(miru|nuvvu|nuvu)?ekk?adaunn?(aru|av)$/.test(k))return 1
 if(/^(mi|ni)peru(enti|emiti|yenti|andi|endi)$/.test(k))return 4
 if(/^(miru|nuvvu|nuvu)?elaun(ar[u]?|av|nav|naru)$/.test(k))return 14
 if(['mottamenta','idi enta','enta','mottamentayindi'].includes(k))return 17
 if(/^(miru)?ekkadauntaru/.test(k))return 'x20'
 return questionBank.findIndex(l=>voiceMatch(s,l))
}
const people={'amma':'maa','naanna':'papa','nanna':'papa','akka':'badi behen','chelli':'chhoti behen','tammudu':'chhota bhai','anna':'bada bhai','friend':'dost','snehitudu':'dost','snehitudito':'dost','friends':'doston','kutumbam':'parivaar','family':'parivaar','bhaarya':'patni','bharya':'patni','teacher':'teacher','sister':'behen','brother':'bhai'}
const timeWords={'ippudu':'abhi','ipudu':'abhi','ippude':'abhi abhi','ivala':'aaj','ivaala':'aaj','eeroju':'aaj','ninna':'kal','repu':'kal','roju':'roz','rojuu':'roz','saayantram':'shaam ko','sayamtram':'shaam ko','tarvaata':'baad mein','tarvata':'baad mein','taruvata':'baad mein','udayam':'subah','konchem':'thoda','kaasepu':'kuch der','chaala':'bahut','chaalaa':'bahut','chaalaaa':'bahut'}
const placeNames={intlo:'ghar par',intiki:'ghar',ikkada:'yahaan',akkada:'wahaan',officelo:'office mein',aafeesulo:'office mein',officeki:'office',schoollo:'school mein',bayata:'baahar',bayatiki:'baahar',badi:'school'}
const actionWords=[
 [/^matladutunanu$/,'baat kar raha hoon','x4'],[/^matladanu$/,'baat ki','x4'],[/^chestunanu$/,'kar raha hoon','x6'],[/^chesanu$/,'kiya','x34'],[/^chestanu$/,'karunga','x8'],[/^tintunanu$/,'kha raha hoon',7],[/^tinanu$/,'khaaya',7],[/^tagutunanu$/,'pee raha hoon',3],[/^chaduvutunanu$/,'padh raha hoon',15],[/^nerchukuntunanu$/,'seekh raha hoon','x22'],[/^(chustunanu|chustunanu)$/,'dekh raha hoon','x25'],[/^vel(l)?anu$/,'gaya','x32'],[/^veltunanu$/,'jaa raha hoon',22],[/^veltanu$/,'jaaunga','x37'],[/^vastanu$/,'aaunga',18],[/^vastunanu$/,'aa raha hoon','x19'],[/^untanu$/,'rehta hoon',0],[/^unn?anu$/,'hoon',0],[/^kavali$/,'chahiye','x10'],[/^ishtam$|^istam$/,'pasand hai',2],[/^ivvandi$/,'dijiye','x10'],[/^veldam$/,'chalein','x8'],[/^kaluddam$/,'milte hain','x9'],[/^ayindi$/,'hua','x34'],[/^avutundi$/,'hoga','x7'],[/^vaddu$/,'nahin chahiye','x10']
]
Object.assign(atomHI,{masala:'masala',biryani:'biryani',biryaani:'biryani',neelu:'paani',nillu:'paani',kafi:'coffee',kaafi:'coffee',sandwich:'sandwich',pizza:'pizza',chapathi:'roti',chapati:'roti',pani:'kaam',intlo:'ghar par',amma:'maa',appadam:'papad',tiffin:'naashta',tifin:'naashta',kaapi:'coffee',food:'khaana',paata:'gaana',paatalu:'gaane',papers:'kaagaz',homework:'homework',job:'naukri',coding:'coding',meeting:'meeting',project:'project',class:'class',game:'game',music:'sangeet',cinema:'film',sinima:'film',telugulo:'Telugu mein',telugu:'Telugu',baaga:'achchha',baagaa:'achchha',manchi:'achchha',vedi:'garam',challa:'thanda',oka:'ek',okati:'ek',rendu:'do',moodu:'teen',naalugu:'chaar',aidu:'paanch',gantalaku:'baje',gantaku:'baje',nimishaalu:'minute',skool:'school',aafeesu:'office',bas:'bus',paalu:'doodh',ticket:'ticket',ticketlu:'ticket',pappu:'daal',koora:'sabzi',tammudu:'chhota bhai',eeroju:'aaj',bengaluru:'Bengaluru',mobile:'mobile',hotel:'hotel',station:'station',gudi:'mandir',bajaar:'bazaar',nadichi:'paidal'})
function parseClause(v,i){
 const s=normalTalk(v).replace(/\bee roju\b/g,'eeroju').replace(/\bphren[dḍ]u?\b/g,'friend').replace(/\bmatladutuna(nu)?\b/g,'maatlaadutunnaanu')
 const k=shortKey(s)
 let found=byVoiceText(v),known=typeof i==='number'?parseHI(v,i):null
 if(/^nenu/.test(k)&&/(avu|av|aru)$/.test(k))return {repair:'Nenu yaani main. Tum ya aap ka ant aa gaya. Apne liye nu bolo.',example:hl(0,1)}
 if(/^nenu/.test(k)&&/(kavali|ishtam)$/.test(k))return {repair:'Mujhe ke liye naaku bolo. Nenu yaani main.',example:hl(k.endsWith('kavali')?2:7,0)}
 let named=s.match(/^naa?\s+pe+ru\s+([a-z]{2,20}(?: [a-z]{2,20}){0,2})$/)
 if(named){let name=named[1].replace(/\b[a-z]/g,c=>c.toUpperCase());return {meaning:'Mera naam '+name+' hai',name,next:14}}
 if(typeof i==='string'&&voiceMatch(s,sampleFor(i)))return {meaning:sampleFor(i)[1],l:sampleFor(i),next:alternatives[i]?.[1]??0}
 let fallback=alternatives[i]?.[1]??chatLinks[i]?.[known?.n??0]??0
 let nxt=nextByTopic[i]?.[known?.n??0]??fallback
 if(/(nillu|nilu|niru)/.test(k)&&/(kavali|ivvandi)/.test(k))nxt='x13'
 if(/matladutunanu/.test(k))nxt=k.includes('to')?'x4':'x3'
 if(i===0&&/chaduvu/.test(k))nxt=15
 if(i===0&&/tintu/.test(k))nxt=7
 if(i===0&&/nerchu/.test(k))nxt='x22'
 if(i===4&&known?.name)return {...known,next:14}
 if(known?.meaning&&!known.more)return {...known,next:nxt}
 if(found&&found[0].endsWith('?')===false&&found[0].split(' ').length>1&&found[3]!==hl(0,4)[3]){
 if(i==='x13')nxt='x10'
 if(i==='x10'&&/anthe|ante|vaddu/.test(k))nxt=17
 return {meaning:found[1],l:found,next:nxt}
 }
 if(known?.meaning)return {...known,next:nxt}
 let words=s.split(' '),tail=shortKey(words.at(-1)),action=actionWords.find(([r])=>r.test(tail))
 let prefix=[],pro='',unseen=[],content=[],withWhom=false
 if(action)words.pop()
 for(let j=0;j<words.length;j++){
 let w=words[j],next=words[j+1]||'',simple=shortKey(w)
 if(['nenu','nenuu'].includes(w)){pro='Main';continue}
 if(simple==='naku'){pro='Mujhe';continue}
 if(simple==='na'||simple==='ma'){continue}
 if(timeWords[w]){prefix.push(timeWords[w]);continue}
 let person=people[w]||people[w.replace(/th?o$/,'')]
 if(person){
 let joined=/th?o$/.test(w)||/^th?o$/.test(next)
 content.push(person+(joined?' ke saath':''));if(joined){withWhom=true;if(/^th?o$/.test(next))j++}continue
 }
 if(placeNames[w]){content.push(placeNames[w]);continue}
 let suff=w.match(/^([a-z]{3,})(lo|ki|ku)$/),base=suff?suff[1]:w,post=suff?.[2]||(/^(lo|ki|ku)$/.test(next)?next:'')
 if(post){content.push((atomHI[base]||base)+(post==='lo'?(base==='phone'?' par':' mein'):''));if(!suff)j++;continue}
 if(atomHI[w]){content.push(atomHI[w]);continue}
 if(['avunu','sare','haa','ledu','kaadu','inka','inkaa','ok','vaddu','ippude','kaasepu','aledu','anthe'].includes(w)){content.push(({avunu:'haan',sare:'theek hai',ledu:'nahin',kaadu:'nahin',inka:'abhi',inkaa:'abhi',vaddu:'nahin chahiye',anthe:'bas itna'})[w]||w);continue}
 unseen.push(w)
 }
 if(unseen.length>0||(!action&&!content.length&&!prefix.length))return {partial:unseen,known:[...prefix,...content,...(action?[action[1]]:[])]}
 let next=action?.[2]??nxt
 if(tail==='kavali'&&/(nillu|nilu)/.test(k))next='x13'
 if(tail==='matladutunanu'&&!withWhom)next='x3'
 if(i==='x13')next='x10'
 if(i==='x10'&&/vaddu|ante/.test(k))next=17
 if(i===0&&tail==='chestunanu'&&content.includes('kaam'))next='x6'
 if(i==='x9'&&content.length)next=22
 if(i==='x8'&&prefix.length)next='x9'
 return {meaning:[pro,...prefix,...content,action?.[1]].filter(Boolean).join(' '),next,l:found}
}
function understand(v,i){
 if(byVoiceText(v))return parseClause(v,i)
 let parts=spokenRoman(v).split(/(?:[.?!,;]+|\s+(?:kaani|kani|mariyu|aa tarvaata|aa tarvata)\s+)/i).map(x=>x.trim()).filter(Boolean)
 if(parts.length<2)return parseClause(v,i)
 let r=parts.map(x=>parseClause(x,i))
 if(r.some(x=>x.repair))return r.find(x=>x.repair)
 if(r.some(x=>!x.meaning))return {partial:r.flatMap(x=>x.partial||[]),known:r.flatMap(x=>x.meaning?[x.meaning]:x.known||[])}
 return {meaning:r.map(x=>x.meaning).join(' · '),next:r.at(-1).next,name:r.find(x=>x.name)?.name}
}
