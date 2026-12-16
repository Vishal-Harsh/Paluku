const fs=require('node:fs')
const html=fs.readFileSync('index.html','utf8')
const assets=['index.html','style.css','MayaVoice','fonts',...Array.from(html.matchAll(/<script src="([^"]+)"/g),m=>m[1])]
fs.mkdirSync('dist',{recursive:true})
for(const f of assets) fs.cpSync(f,'dist/'+f,{recursive:true})
console.log('Prepared Paluku assets:',assets.length)
