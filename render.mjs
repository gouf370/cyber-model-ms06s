import {PNG} from 'pngjs'
import fs from 'node:fs'
import {apply,defaults,build,modules,parts} from './src/kit.js'
import {cameraFor} from './src/projection.js'
import {raster} from './src/raster.js'
build()
export function render(name,settings={},yaw=24,pitch=7,w=840,h=1024,lock=null){
 const s={...defaults,...settings};apply(s)
 const cam=cameraFor(w,h,yaw,pitch,1,undefined,lock)
 // 2 × 2 subpixels keep thin printed details and contours clean in the static plates.
 const k=name.startsWith('dist/')||name.startsWith('docs/v1/')||process.env.MSAA==='2'?2:1
 const {rgba}=raster(cam,w*k,h*k,s)
 let data=Buffer.from(rgba.buffer)
 if(k===2){
 data=Buffer.alloc(w*h*4)
 const stride=8*w
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const src=(y*2*stride+x*8),dst=(y*w+x)*4
 const a=rgba[src+3],b=rgba[src+7],c=rgba[src+stride+3],d=rgba[src+stride+7]
 const sum=a+b+c+d
 if(!sum)continue
 for(let i=0;i<3;i++){
 const j=src+i
 data[dst+i]=Math.round((rgba[j]*a+rgba[j+4]*b+rgba[j+stride]*c+rgba[j+stride+4]*d)/sum)
 }
 data[dst+3]=Math.round(sum/4)
 }
 }
 const out=PNG.sync.write({width:w,height:h,data})
 fs.writeFileSync(name+'.png',out)
}
if(process.argv[1]?.endsWith('render.mjs')){
 const file=process.argv[2]||'shots'
 const states=JSON.parse(process.argv[3]||'{}')
 for(let name of file.split(',')){
 let g=modules.find(g=>g.id===name)
 let focus=g?name:null
 let [yaw,pitch]=g?g.angle:({front:[0,0],rear:[180,0],side:[90,0],hero:[24,7],alt:[-27,8],frame:[36,10]}[name]||[27,9])
 render('artifacts/'+name,{focus,frame:name==='frame',...states},yaw,pitch,g?870:820,g?780:1050)
 }
}
