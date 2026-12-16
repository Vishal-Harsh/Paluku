// Title, prompt, pattern explanation, repair, spoken challenge. Telugu spelling is the audio key.
const moreTopics=`Haal poochho|Elaa unnaaru?|Aap kaise hain?|ఎలా ఉన్నారు
Baagaa unnaanu|Main theek hoon|బాగా ఉన్నాను|baa-gun-naa-nu
Chaalaa baagaa unnaanu|Bahut achchha hoon|చాలా బాగా ఉన్నాను|chaa-laa / baa-gun-naa-nu
Paravaaledu|Theek thaak hoon|పరవాలేదు|pa-ra-vaa-le-du
Naaku baagaaledu|Meri tabiyat theek nahin hai|నాకు బాగాలేదు|naa-ku / baa-gaa-le-du

Kya padh rahe ho?|Em chaduvutunnaavu?|Kya padh rahe ho?|ఏం చదువుతున్నావు
Pustakam chaduvutunnaanu|Kitaab padh raha hoon|పుస్తకం చదువుతున్నాను
Telugu nerchukuntunnaanu|Telugu seekh raha hoon|తెలుగు నేర్చుకుంటున్నాను
Katha chaduvutunnaanu|Kahaani padh raha hoon|కథ చదువుతున్నాను
Vaarthalu chaduvutunnaanu|Khabrein padh raha hoon|వార్తలు చదువుతున్నాను

Kahaan ja rahe ho?|Ekkadiki veltunnaavu?|Kahaan ja rahe ho?|ఎక్కడికి వెళ్తున్నావు
Intiki veltunnaanu|Ghar ja raha hoon|ఇంటికి వెళ్తున్నాను
Office ki veltunnaanu|Office ja raha hoon|ఆఫీసుకి వెళ్తున్నాను
Market ki veltunnaanu|Bazaar ja raha hoon|మార్కెట్ కి వెళ్తున్నాను
School ki veltunnaanu|School ja raha hoon|స్కూలుకి వెళ్తున్నాను

Daam bataao|Idi enta?|Yeh kitne ka hai?|ఇది ఎంత
Padi roopaayalu|Das rupaye|పది రూపాయలు
Iravai roopaayalu|Bees rupaye|ఇరవై రూపాయలు
Yaabhai roopaayalu|Pachaas rupaye|యాభై రూపాయలు
Vanda roopaayalu|Sau rupaye|వంద రూపాయలు

Waqt bataao|Enni gantalaku vastaavu?|Kitne baje aaoge?|ఎన్ని గంటలకు వస్తావు
Oka gantaku vastaanu|Ek baje aaunga|ఒక గంటకు వస్తాను
Rendu gantalaku vastaanu|Do baje aaunga|రెండు గంటలకు వస్తాను
Aidu gantalaku vastaanu|Paanch baje aaunga|ఐదు గంటలకు వస్తాను
Enimidi gantalaku vastaanu|Aath baje aaunga|ఎనిమిది గంటలకు వస్తాను

Tabiyat ka haal|Emaindi?|Kya hua?|ఏమైంది
Naaku talanoppi|Mere sir mein dard hai|నాకు తలనొప్పి
Naaku jwaram undi|Mujhe bukhaar hai|నాకు జ్వరం ఉంది
Naaku kadupu noppi|Mere pet mein dard hai|నాకు కడుపు నొప్పి
Naaku daggu vastondi|Mujhe khaansi aa rahi hai|నాకు దగ్గు వస్తోంది

Aana ya mana karna|Repu vastaavaa?|Kya kal aaoge?|రేపు వస్తావా
Vastaanu|Aaunga|వస్తాను
Raanu|Nahin aaunga|రాను
Raaleenu|Nahin aa sakta|రాలేను
Tarvaata vastaanu|Baad mein aaunga|తర్వాత వస్తాను

Saath kaun hai?|Neetho evaru unnaaru?|Tumhaare saath kaun hai?|నీతో ఎవరు ఉన్నారు
Maa amma unnaaru|Meri maa hain|మా అమ్మ ఉన్నారు
Maa naanna unnaaru|Mere papa hain|మా నాన్న ఉన్నారు
Maa anna unnaadu|Mera bada bhai hai|మా అన్న ఉన్నాడు
Maa tammudu unnaadu|Mera chhota bhai hai|మా తమ్ముడు ఉన్నాడు

Safar ka tareeka|Elaa vastaavu?|Kaise aaoge?|ఎలా వస్తావు
Bassulo vastaanu|Bus se aaunga|బస్సులో వస్తాను
Railulo vastaanu|Train se aaunga|రైలులో వస్తాను
Kaarulo vastaanu|Car se aaunga|కారులో వస్తాను
Nadichi vastaanu|Paidal aaunga|నడిచి వస్తాను

Agar baarish hui|Varsham vaste em cheddaam?|Baarish hui toh kya karein?|వర్షం వస్తే ఏం చేద్దాం
Intlone undaam|Ghar par hi rahein|ఇంట్లోనే ఉందాం
Repu veldaam|Kal chalein|రేపు వెళ్దాం
Kaasepu aagudaam|Thodi der rukein|కాసేపు ఆగుదాం
Bassulo veldaam|Bus se chalein|బస్సులో వెళ్దాం`.split('\n\n').map((block,k)=>{
 const [h,...rows]=block.split('\n').map(r=>r.split('|'))
 return {i:14+k,name:h[0],ask:[h[1],h[2],h[2],h[3]],lines:rows.map(([r,m,t])=>[r,m,m,t])}
})
const extraSpeech=`Chaduvutunnaanu|Padh raha hoon|చదువుతున్నాను
Nenu chaduvutunnaanu|Main padh raha hoon|నేను చదువుతున్నాను
Nenu pani chestunnaanu|Main kaam kar raha hoon|నేను పని చేస్తున్నాను
Nenu annam tintunnaanu|Main khaana kha raha hoon|నేను అన్నం తింటున్నాను
Nenu intlo unnaanu|Main ghar par hoon|నేను ఇంట్లో ఉన్నాను
Nenu baagaa unnaanu|Main theek hoon|నేను బాగా ఉన్నాను
Nuvvu elaa unnaavu?|Tum kaise ho?|నువ్వు ఎలా ఉన్నావు
Meeru elaa unnaaru?|Aap kaise hain?|మీరు ఎలా ఉన్నారు
Em chestunnaavu?|Tum kya kar rahe ho?|ఏం చేస్తున్నావు
Em chestunnaaru?|Aap kya kar rahe hain?|ఏం చేస్తున్నారు
Ekkada unnaavu?|Tum kahaan ho?|ఎక్కడ ఉన్నావు
Ekkada unnaaru?|Aap kahaan hain?|ఎక్కడ ఉన్నారు
Nenu|Main|నేను
Naaku|Mujhe|నాకు
Naa|Mera|నా
Mee|Aapka|మీ
Pani|Kaam|పని
Annam|Paka hua chaawal|అన్నం
Neellu|Paani|నీళ్లు
Chestunnaanu|Kar raha hoon|చేస్తున్నాను
Tintunnaanu|Kha raha hoon|తింటున్నాను
Taagutunnaanu|Pee raha hoon|తాగుతున్నాను
Unnaanu|Main hoon|ఉన్నాను
Intlo|Ghar mein|ఇంట్లో
Kaavaali|Chahiye|కావాలి
Nidrapotunnaanu|So raha hoon|నిద్రపోతున్నాను
Vanta chestunnaanu|Khaana bana raha hoon|వంట చేస్తున్నాను
Aadutunnaanu|Khel raha hoon|ఆడుతున్నాను
Phone lo maatlaadutunnaanu|Phone par baat kar raha hoon|ఫోన్లో మాట్లాడుతున్నాను
Em ledu|Kuch nahin|ఏం లేదు
Cinema choostunnaanu|Film dekh raha hoon|సినిమా చూస్తున్నాను
Tea taagutunnaanu|Chai pee raha hoon|టీ తాగుతున్నాను
Kaafee taagutunnaanu|Coffee pee raha hoon|కాఫీ తాగుతున్నాను
Naaku dosa kaavaali|Mujhe dosa chahiye|నాకు దోస కావాలి
Naaku idli kaavaali|Mujhe idli chahiye|నాకు ఇడ్లీ కావాలి
Naaku neellu vaddu|Mujhe paani nahin chahiye|నాకు నీళ్లు వద్దు
Naaku tea vaddu|Mujhe chai nahin chahiye|నాకు టీ వద్దు
Naaku Telugu ishtam|Mujhe Telugu pasand hai|నాకు తెలుగు ఇష్టం
Nenu vastaanu|Main aaunga|నేను వస్తాను
Repu vastaanu|Kal aaunga|రేపు వస్తాను
Ninna vellaanu|Kal gaya tha|నిన్న వెళ్లాను
Pani chestaanu|Kaam karunga|పని చేస్తాను
Naaku Telugu raadu|Mujhe Telugu nahin aati|నాకు తెలుగు రాదు
Naaku konchem Telugu vachchu|Mujhe thodi Telugu aati hai|నాకు కొంచెం తెలుగు వచ్చు
Namaskaaram|Namaste|నమస్కారం
Dhanyavaadaalu|Shukriya|ధన్యవాదాలు
Mallee kaluddaam|Phir milenge|మళ్లీ కలుద్దాం
Sare|Theek hai|సరే
Avunu|Haan|అవును
Kaadu|Nahin, aisa nahin|కాదు
Nenu Telugu nerchukuntunnaanu|Main Telugu seekh raha hoon|నేను తెలుగు నేర్చుకుంటున్నాను
Konchem Telugu vachchaa?|Thodi Telugu aati hai?|కొంచెం తెలుగు వచ్చా
Pustakam|Kitaab|పుస్తకం
Cheppandi|Boliye|చెప్పండి
Akkada|Wahaan|అక్కడ
Ikkada|Yahaan|ఇక్కడ
Paalu|Doodh|పాలు
Badi|School|బడి
Taata|Daada ya naana|తాత
Tappu|Galti|తప్పు
Tamaataa|Tamaatar|టమాటా
Kala|Sapna|కల
Kaalu|Pair|కాలు
Ivi|Ye cheezein|ఇవి
Eega|Makkhi|ఈగ
Uppu|Namak|ఉప్పు
Ooru|Gaon|ఊరు
Amma|Maa|అమ్మ
Aavu|Gaay|ఆవు
Enugu|Haathi|ఏనుగు
Erupu|Laal|ఎరుపు
Oka|Ek|ఒక
Oda|Jahaaz|ఓడ
Aidu|Paanch|ఐదు
Aunu|Haan|ఔను
Kukka|Kutta|కుక్క
Gadi|Kamra|గది
Chali|Thand|చలి
Janta|Jodi|జంట
Dabbu|Paise|డబ్బు
Daari|Raasta|దారి
Manishi|Insaan|మనిషి
Rendu|Do|రెండు
Vaana|Baarish|వాన
Samayam|Waqt|సమయం`.split('\n').map(x=>{let [a,b,t]=x.split('|');return [a,b,b,t]})
