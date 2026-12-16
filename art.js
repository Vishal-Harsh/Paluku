function art(n=0,prop='',unitIndex=0){
const backdrop=[
'🌳 🏫','🪟 🛋️','🥣 🍵','🍌 🍍','🚏 🚌','🏦 🌳','🏥 🌳','🏡 📡','🖥️ 📚','🪔 🪔','🌳 🌷','🚉 🚆'][unitIndex]
const person=(x,y,s,hair,cloth,teacher=false)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="actor">
<path fill="#302238" d="M-53 3Q-65-76 1-75Q65-74 55 2L66 71H-59Z"/>
${hair?'':'<ellipse cy="-65" rx="26" ry="19" fill="#302238"/>'}
<path fill="${cloth}" d="M-59 110Q-59 37 0 38Q55 38 60 110"/>
<path fill="#ffd374" d="M-36 45Q-12 76 51 77L60 110Q-12 100-48 56"/>
<rect x="-10" y="23" width="20" height="30" rx="10" fill="#c06843"/>
<g fill="#ee9964"><circle cx="46" r="10"/><circle cx="-46" r="10"/><rect x="-45" y="-53" width="90" height="94" rx="42"/></g>
<path fill="#302238" d="M-48-8Q-9-16 9-46Q22-22 47-19Q43-72 0-65Q-51-64-48-8"/>
<g fill="#302238"><ellipse cx="-18" cy="0" rx="3.4" ry="5"/><ellipse cx="18" cy="0" rx="3.4" ry="5"/></g>
<path fill="#fff" d="M-12 15Q0 19 12 15Q0 34-12 15"/>
${hair?'<path d="M-19 12 Q-9 3 0 10Q9 3 19 12Q10 17 0 12Q-10 17-19 12" fill="#302238"/>':'<circle cy="-14" r="4" fill="#c73935"/>'}
${hair?'':'<g fill="#ffc746"><circle cx="-49" cy="12" r="6"/><circle cx="49" cy="12" r="6"/></g>'}
${teacher?'<g stroke="#40263b" fill="none" stroke-width="2.6"><circle cx="-20" r="15"/><circle cx="20" r="15"/><path d="M-5 0h10"/></g>':''}
<g class="wave"><path d="M-47 74Q-74 65-78 26" stroke="${cloth}" stroke-width="23" fill="none" stroke-linecap="round"/><path stroke="#ee9964" stroke-linecap="round" stroke-width="7" d="M-78 20l-16-18m16 18-6-25m6 25 4-24m-4 24 13-14"/><circle cx="-80" cy="15" r="11" fill="#ee9964"/></g></g></g>`
return `<svg viewBox="0 0 380 235" aria-hidden="true"><circle fill="#ffcd62" cx="235" cy="92" r="73"/><path fill="#fff" opacity=".8" d="M40 69q5-20 28-16q13-41 50 0q23-2 27 16M264 48q8-22 21-14q24-31 43 0q16-2 21 14"/>
<path fill="#93d3b2" d="M0 235Q65 83 175 165Q290 69 380 128V235"/>
<path fill="#55af89" d="M0 235Q84 151 208 210Q318 120 380 168V235"/>
<g fill="#197965"><path d="M380 235H280Q240 159 320 211Q281 96 353 178Q349 107 380 99M2 235Q-5 182 50 213Q4 116 100 195L132 235"/></g>
${n?'<text x="10" y="72" font-size="57">'+backdrop.split(' ')[0]+'</text><text x="292" y="87" font-size="66">'+backdrop.split(' ')[1]+'</text>':''}${person(219,137,1,n&&unitIndex>1?'short':'','#de5439',!n||unitIndex===0)}
${n?person(86,160,.76,'','#246ba3'):`<g class="actor"><path fill="#05766e" d="M97 233L21 231L69 204"/><rect x="53" y="132" width="85" height="103" rx="42" fill="#13a096"/><ellipse cx="105" cy="201" rx="31" ry="35" fill="#a4e3bd"/><circle cx="111" cy="163" r="17" fill="white"/><circle cx="115" cy="161" r="8" fill="#173d3c"/><path fill="#ffaf26" d="M127 169Q158 153 154 190L128 182"/><path fill="#066f69" d="M85 188Q34 181 36 221Q75 230 85 188M90 136Q47 103 85 109L98 133Q92 91 111 113L102 139"/></g>`}
<text class="object" x="260" y="218" font-size="64">${prop}</text><path stroke="#fff7be" stroke-width="6" stroke-linecap="round" d="M40 106h19m-9-10v20m273-34h22m-11-11v22"/></svg>`}
const paths={Learn:'M3 10L12 3l9 7v11h-6v-7H9v7H3Z',Practice:'M3 9v6m4-9v12m10-12v12m4-9v6M7 12h10',Library:'M3 4q5-2 9 1 4-3 9-1v16q-6-2-9 1-4-3-9-1zM12 5v16',Progress:'M5 20v-6m7 6V4m7 16V9',moon:'M20 15A9 9 0 019 3a9 9 0 1011 12Z',lock:'M5 10h14v11H5zM8 10V7a4 4 0 018 0v3',book:'M5 3h14v18H5zM9 8h6M9 12h5',play:'M7 4l13 8-13 8Z',star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z',sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',check:'M4 12l5 5L20 6'}
const ic=k=>`<svg class="ic" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`
paths.Speak='M8 6a4 4 0 018 0v6a4 4 0 01-8 0zM5 11a7 7 0 0014 0M12 18v4M9 22h6'
