// Offline input for the native GLES shader regression. No browser or HTTP server.
import fs from 'node:fs'
import {build,apply,parts} from '../src/kit.js'
import {T,lens} from '../src/form.js'
import {fromQuery} from '../src/state.js'
import {cameraFor} from '../src/projection.js'
import {keyCamera} from '../src/light.js'
import {raster} from '../src/raster.js'
build()
fs.mkdirSync('artifacts/gles',{recursive:true})
for(const [id,query] of Object.entries({shield:'?process=5&mark=shield',reverse:'?view=shield&yaw=86&pitch=-15',shoulder:'?process=5&mark=back',full:''})){
 const s=fromQuery(query),w=510,h=690
 apply(s)
 const cam=cameraFor(w,h,s.yaw,s.pitch)
 const light=keyCamera(cam)
 const reproj=light.projectionMatrix.clone().multiply(light.matrixWorldInverse).multiply(cam.matrixWorld).multiply(cam.projectionMatrixInverse)
 const batch=[],buffers=[]
 let offset=0
 const add=v=>{const b=Buffer.from(v.buffer,v.byteOffset,v.byteLength);buffers.push(b);offset+=b.length;return offset-b.length}
 for(const p of parts)if(p.obj.visible)for(const m of p.meshes)if(m.visible){
  const {position,normal}=m.geometry.attributes
  const {c,metal,clear,layer}=m.material.userData
  const label=!!layer&&c!==lens
  const mv=cam.matrixWorldInverse.clone().multiply(m.matrixWorld)
  batch.push({
    item:p.id,clear,layer,vertices:add(position.array),normals:add(normal.array),
    indices:add(new Uint32Array(m.geometry.index.array)),count:m.geometry.index.count,
    camera:mv.toArray(),light:light.matrixWorldInverse.clone().multiply(m.matrixWorld).toArray(),
    normal:new T.Matrix3().getNormalMatrix(mv).toArray(),
    albedo:[c>>16,(c>>8)&255,c&255].map(x=>x/255),
    params:{specular:label?.105:metal?1.063:.88,opacity:clear?.19:1,glow:+(c===lens),luminosity:1,dim:1,metal:+(!label&&metal),label:+label}
  })
 }
 const path='artifacts/gles/'+id
 fs.writeFileSync(path+'.json',JSON.stringify({w,h,batch,reproject:reproj.toArray(),camera:cam.projectionMatrix.toArray(),light:light.projectionMatrix.toArray(),height:cam.userData.height,span:light.userData.height}))
 fs.writeFileSync(path+'.bin',Buffer.concat(buffers))
 const masks=[]
 for(const decals of [true,false]){
  apply({...s,decals})
  const {rgba}=raster(cam,w,h,{...s,fast:true})
  masks.push(Buffer.from(rgba))
 }
 fs.writeFileSync(path+'.cpu',Buffer.concat(masks))
}
