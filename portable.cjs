const fs=require('fs'),get=f=>fs.readFileSync(f,'utf8')
let css=get('style.css').replace(/url\((fonts\/[^)]+)\)/g,(_,f)=>'url(data:font/woff2;base64,'+fs.readFileSync(f).toString('base64')+')')
let html=get('index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>').replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>'+get(f)+'</script>')
fs.writeFileSync('Paluku.html',html+'\n<!-- '+get('fonts/telugu.txt')+'\n'+get('fonts/devanagari.txt')+' -->')
