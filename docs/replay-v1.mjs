// Optional audit helper. Requires the original site commit in the Git checkout.
// No old source is used by the app. The prepared images are included in docs/v1.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {choices} from '../src/print-study.js'
const tag='917e35d222c18bf045c426322a1b3d5698c01d14'
const old='artifacts/replay-v1'
fs.mkdirSync(old+'/src',{recursive:true})
for(const filename of execFileSync('git',['ls-tree','-r','--name-only',tag,'src'],{encoding:'utf8'}).trim().split('\n').filter(name=>name.endsWith('.js'))){
 fs.writeFileSync(old+'/'+filename,execFileSync('git',['show',tag+':'+filename]))
}
for(const name of ['render.mjs','src/projection.js','src/light.js','src/raster.js'])fs.copyFileSync(name,old+'/'+name)
const read=n=>fs.readFileSync(n,'utf8')
const re=/^export const pink=.*$/m
const palette=read('src/form.js').match(re)[0]
fs.writeFileSync(old+'/src/form.js',read(old+'/src/form.js').replace(re,palette))
const {render}=await import('../'+old+'/render.mjs')
const locks=JSON.parse(read('docs/v1/locks.json'))
for(const k of (process.argv.includes('--all')?Object.keys(locks):Object.keys(choices))){
 const {options,yaw,pitch,w,h}=locks[k]
 render((Object.hasOwn(choices,k)?'docs/v1/':old+'/')+k,{machine:false,...options},yaw,pitch,w,h,locks[k])
}
