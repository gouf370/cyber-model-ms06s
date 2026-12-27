import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=p=>fs.readFileSync('dist/'+p)
const encode=(f,t)=>'data:'+t+';base64,'+read(f).toString('base64')
const assets={}
for(const dir of ['thumb','check'])for(const f of fs.readdirSync('dist/'+dir))if(f.endsWith('.png'))assets[dir+'/'+f]=encode(dir+'/'+f,'image/png')
assert.equal(Object.keys(assets).length,31)
let css=read('style.css').toString()
for(const file of ['title.woff2','mono.woff2'])css=css.replace('./'+file,encode(file,'font/woff2'))
const script=read('lab.js').toString()
assert(!/<\/script/i.test(script))
const data='globalThis.embeddedKit='+JSON.stringify(assets)+';'
const html=read('index.html').toString()
.replace('<link rel="stylesheet" href="./style.css">',()=>'<style>'+css+'</style>')
.replace('<script src="./lab.js"></script>',()=>'<script>'+data+script+'</script><script type="text/plain" id="third-party-licenses">'+read('licenses.txt').toString()+'</script>')
assert(!/(src|href)="\.\//.test(html))
fs.mkdirSync('artifacts',{recursive:true})
fs.writeFileSync('artifacts/viewer.html',html)
console.log('Standalone reader, '+Object.keys(assets).length+' embedded images, '+Buffer.byteLength(html)+' bytes')
