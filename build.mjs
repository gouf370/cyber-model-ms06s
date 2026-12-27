import fs from 'node:fs'
import {build as bundle} from 'esbuild'
import {render} from './render.mjs'
import {parts,modules} from './src/kit.js'
import {choices} from './src/print-study.js'
import {entry} from './catalog.mjs'
for(let p of ['dist','dist/check','dist/thumb','artifacts'])fs.mkdirSync(p,{recursive:true})
const cp=fs.copyFileSync
cp('src/index.html','dist/index.html')
cp('src/style.css','dist/style.css')
cp('node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2','dist/title.woff2')
cp('node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2','dist/mono.woff2')
fs.writeFileSync('dist/licenses.txt',['three/LICENSE','lucide/LICENSE','@fontsource/barlow-condensed/LICENSE','@fontsource/ibm-plex-mono/LICENSE'].map(file=>fs.readFileSync('node_modules/'+file,'utf8')).join('\n\n'))
await bundle({entryPoints:['src/app.js'],bundle:true,minify:true,format:'iife',target:'es2022',outfile:'dist/lab.js'})
if(!process.argv.includes('--ui')){
 for(let g of modules){
 const angle=({'machine':[162,17],'pack':[144,17],shield:[-60,20],spikes:[38,24],service:[116,16]})[g.id]||g.angle
 render('dist/thumb/'+g.id,{focus:g.id,lift:.16},...angle,170,154)
 }
 render('dist/thumb/all',{},-25,7,170,154)
 const locks=JSON.parse(fs.readFileSync('docs/v1/locks.json','utf8'))
 for(let k of Object.keys(choices)){
 const {yaw,pitch,options,w,h}=locks[k]
 cp('docs/v1/'+k+'.png','dist/check/before-'+k+'.png')
 render('dist/check/after-'+k,{machine:false,...options},yaw,pitch,w,h,locks[k])
 }
 fs.writeFileSync('docs/parts.json',JSON.stringify(parts.map(entry),null,2))
}
console.log('Built',parts.length,'selectable units in',modules.length,'groups')

