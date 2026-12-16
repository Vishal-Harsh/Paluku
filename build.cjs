const fs=require('fs')
const units=fs.readFileSync('COURSE_MAP.md','utf8').trim().split(/^## /m).slice(1).map((s,i)=>{
const [h,...lines]=s.trim().split(/\r?\n/),[level,name,signs,icon]=h.split('|')
return {i,level,name,signs:signs.split(' '),icon,lessons:lines.map(line=>{
let [title,a,b,c,d,why]=line.split('|')
return {title:title.slice(3),pairs:[[a,b],[c,d]],why}
})}})
const words=[...new Set(units.flatMap(u=>u.lessons.flatMap(l=>l.pairs.flatMap(([s])=>s.split(' ')))))]
const gloss=`hello|respectful hello|how|are (respectful) / is (elder)|I am well|your (respectful)|name|what|my|Lata
this woman|who|our|mother|father|where|at home|you (close)|you are (close)|I|here|I am
what|want or need|to me|water|tea|would you like|no thanks|thanks|you (respectful)|you eat|cooked rice|I eat
this|how much|ten|rupees|how many|fruits|two|one|mango|please give|here you are
this (before noun)|bus|where to|it goes|to Vijayawada|need to go|to Guntur|ticket|when|it comes|five|at … o’clock
way|can you tell|to the right|please turn|bank|it is|temple|beside|very|is it far|no (denial)|straight|please go
what happened|with a headache|fever|is there|absent|should do|rest|please take
speaking (respectful)|I am Lata|speech|is it audible|yes|it is audible|later|phone|will you do|okay|again|I will do
work|is it finished|still|complete|did not become|why|it was delayed|rain|because of|by when|you can send|by tomorrow|I will send
for the festival|to home|will you come|definitely|I will come|for Sankranti|you do|floor patterns|we draw (patterns)|to you|which|festival|liking|Diwali|as for
happily|job|it came|he|what did he say|tomorrow|he said he would come|she|did not come|to her|was unwell
if it comes|shall we do|right at home|let us stay|after finishing|you will do (close)|meal|having done|outside|I will go|train|if delayed|let us go|by bus`.split(/[|\n]/)
if(words.length!==gloss.length) throw [words.length,gloss.length]
fs.writeFileSync('course.js','const units='+JSON.stringify(units.slice(0,+process.argv[2]||12))+'; const dictionary='+JSON.stringify(Object.fromEntries(words.map((w,i)=>[w,gloss[i]]))))
