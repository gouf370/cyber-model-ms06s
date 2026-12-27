import assert from 'node:assert/strict'
import fs from 'node:fs'
import {MeshBVH} from 'three-mesh-bvh'
import {PNG} from 'pngjs'
import {build,apply,defaults,parts} from './src/kit.js'
import {at,mat,V,zero,D} from './src/form.js'
import {parcels} from './src/project-ink.js'
import {prints,printModes,chooseInk,sealId} from './src/print-study.js'
import {fromQuery,href,part} from './src/state.js'
import {cameraFor} from './src/projection.js'
import {raster} from './src/raster.js'

build()
fs.mkdirSync('artifacts',{recursive:true})
const hosts=parts.filter(p=>p.seals?.length),marks=hosts.flatMap(p=>p.seals)
const result={hosts:hosts.length,places:marks.length,transfer:marks.filter(e=>e.layer===3).length,sticker:marks.filter(e=>e.layer===1).length}
assert.deepEqual(result,{hosts:55,places:118,transfer:43,sticker:75})
assert.deepEqual(part('shield-b2').seals.map(m=>m.code),[1,10,10])
assert.deepEqual(part('right-arm-c8').seals.map(m=>m.code),[15,6,23,23])
assert.deepEqual(part('spikes-b12').seals.map(m=>m.code),[3])
assert.deepEqual(part('pack-l2').seals.map(m=>m.code),[16,17,'ち'])
assert(part('pack-l1').seals.some(m=>m.code==='ぬ')&&part('pack-l3').seals.some(m=>m.code==='ね'))
assert.equal(sealId(26),'㉖')
for(const m of marks)assert.equal(m.layer,typeof m.code==='number'?3:1)
for(const p of parts){
 const actual=new Set(p.meshes.map(m=>m.material.userData.layer).filter(Boolean))
 assert.deepEqual(actual,new Set((p.seals||[]).map(m=>m.layer)),p.id)
}
const sets=new Set(parcels)
assert(marks.every(m=>m.id==='head-a6'||sets.has(m)))
for(const m of parcels){
 assert(m.faces>0&&m.area>0&&m.colors.length&&isFinite(m.low)&&isFinite(m.high))
 assert(Math.abs(m.coverage-1)<.002,'Projection area discrepancy '+m.id+' '+m.code+' '+m.coverage)
}
result.projected={total:parcels.length,labels:parcels.filter(p=>p.layer).length,molded:parcels.filter(p=>!p.layer).length,
 minLabelAreaRatio:Math.min(...parcels.filter(p=>p.layer).map(p=>p.coverage)),maxLabelAreaRatio:Math.max(...parcels.filter(p=>p.layer).map(p=>p.coverage))}
const xyz=V([0,0,0]),temp={}
let worst=0,vertexCount=0
for(const p of hosts){
 if(p.id==='head-a6')continue // An actual pink disk behind the separate clear cover.
 const surface=p.meshes.filter(m=>!m.material.userData.layer&&!m.material.transparent)
 const trees=surface.map(m=>new MeshBVH(m.geometry,{indirect:true}))
 for(const mesh of p.meshes.filter(m=>m.material.userData.layer)){
 const g=mesh.geometry
 for(const i of new Set(g.index.array)){
 xyz.fromBufferAttribute(g.attributes.position,i)
 let closest=Infinity
 for(const tree of trees){
 const hit=tree.closestPointToPoint(xyz,temp,0,.04)
 if(hit)closest=Math.min(closest,hit.distance)
 if(closest<.0202)break
 }
 assert(closest<.0202,p.id+' unseated print vertex '+i+' at '+closest)
 worst=Math.max(closest,worst);vertexCount++
 }
 }
}
result.seating={vertexCount,maxObservedDistanceMm:+worst.toFixed(6)}
for(const key of Object.keys(prints))for(const mode of Object.keys(printModes)){
 const s=fromQuery('?process=5&mark='+key+'&decals='+mode)
 const r=fromQuery('?'+href(s))
 for(const k of ['tab','stage','mark','focus','markPart','frame','inkMode','decals','yaw','pitch'])assert.equal(r[k],s[k],key+' '+mode+' '+k)
 apply(r)
 assert(parts.some(p=>p.obj.visible&&p.seals?.length),key)
 for(const p of parts)if(p.obj.visible)for(const mesh of p.meshes){
 const l=mesh.material.userData.layer
 assert.equal(mesh.visible,!l||mode==='guide'||l===1&&mode==='sticker'||l===3&&mode==='transfer')
 }
}
result.views=Object.keys(prints).length*Object.keys(printModes).length
let registrations=0
for(const v of [0,.5,1]){
 apply({...defaults,adapter:true,bazooka:true,service:true,axe:true,elbow:v,shield:v,skirt:v,spikes:v,hatch:v,toe:v,turn:2*v-1,lift:v,explode:v})
 for(const p of hosts)for(const mesh of p.meshes)if(mesh.material.userData.layer){
 assert(p.obj.visible&&mesh.visible&&mesh.parent===p.obj&&mesh.matrixWorld.equals(p.obj.matrixWorld),'Detached marking '+p.id)
 registrations++
 }
}
result.registrations=registrations
console.log(result)
// Compare isolated part renders. Keep the projection centre and transform fixed
// while switching ink. This catches hidden or inward-facing artwork.
const changed=(a,b,i)=>Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>18
const renderPair=(s,cam,w,h)=>{
 chooseInk(s,'plain');apply(s)
 const plain=raster(cam,w,h,{...s,fast:true}).rgba
 chooseInk(s,'guide');apply(s)
 const full=raster(cam,w,h,{...s,fast:true})
 let count=0
 for(let i=0;i<plain.length;i+=4)if(changed(plain,full.rgba,i))count++
 return {count,plain,...full}
}
result.placement=[]
for(const p of hosts)for(const m of p.seals){
 const s={...defaults,only:p.id}
 apply(s)
 const a=p.obj.matrixWorld,v=V(m.orientation).transformDirection(a)
 const yaw=Math.atan2(v.x,v.z)/D,pitch=Math.asin(Math.max(-1,Math.min(1,v.y)))/D
 const center=at(m.xyz,mat(zero,[-pitch,yaw,0]).invert().multiply(a)).slice(0,2)
 const h=Math.max(4,Math.sqrt(m.area||16)*4.8)
 const cam=cameraFor(180,180,yaw,pitch,1,undefined,{center,height:h})
 const {count}=renderPair(s,cam,180,180)
 result.placement.push({unit:p.id,symbol:m.code,description:m.name,changed:count})
 if(count<15)console.log('Check print',p.id,m.code,m.name,count)
}
assert(result.placement.every(row=>row.changed>4))
// Re-render B2 normal to its face. Isolate the five horizontally separated
// groups in each victory row, and check that the back surface stays unprinted.
const s=fromQuery('?process=5&mark=shield'),w=780,h=1320
apply(s)
const cam=cameraFor(w,h,s.yaw,s.pitch)
const {mask,rgba,plain}=renderPair(s,cam,w,h)
const range=()=>[w,h,0,0],rect=range()
function extend(box,x,y){box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y)}
for(let i=0;i<mask.length;i++)if(mask[i])extend(rect,i%w,(i/w)|0)
const spans=[range(),range(),range(),range(),range()],bins=[new Uint16Array(w),new Uint16Array(w)]
for(let i=0;i<mask.length;i++)if(mask[i]&&changed(plain,rgba,i*4)){
 const x=i%w,y=(i/w)|0
 const t=(y-rect[1])/(rect[3]-rect[1])
 const band=t<.194?0:t<.279?1:t<.52?2:t<.605?3:4
 assert.equal(parts[mask[i]-1].id,'shield-b2')
 assert(t>.14&&t<.69,'Vertical bounds of the shield artwork')
 extend(spans[band],x,y)
 if(band>=3)bins[band-3][x]++
}
const groups=bins.map(line=>{
 let runs=0,last=false
 for(const n of line){if(n&&!last)runs++;last=!!n}
 return runs
})
assert.deepEqual(groups,[5,5])
const boxes=spans.map(a=>a.map((v,i)=>+((v-rect[i%2])/(rect[2+i%2]-rect[i%2])*100).toFixed(2)))
const photoPct=[[15.45,16.62,82.94,18.6],[10.07,20.46,88.22,27.14],[27.19,28.61,73.3,50.38],[23.33,53.6,80.17,57.85],[23.24,62.24,79.46,66.25]]
const maxPct=Math.max(...boxes.flat().map((v,i)=>Math.abs(photoPct.flat()[i]-v)))
console.log('Shield bands',boxes,groups,'largest photo difference',maxPct)
assert(maxPct<2.0)
const backCam=cameraFor(330,550,s.yaw+180,-s.pitch)
const rear=renderPair(s,backCam,330,550)
assert.equal(rear.count,0,'Backside bleed')
result.shield={view:[s.yaw,s.pitch],pixels:[w,h],groups,backPixels:rear.count,labels:['PRINCIPALITY OF','ZEON','Winged crest','Upper row','Lower row'],metric:'Visible bounds relative to face, [left,top,right,bottom] in percent. Photo corners estimated. Not dimensional accuracy.',photoPct,modelPct:boxes,maxDeltaPctPoints:+maxPct.toFixed(3)}
fs.writeFileSync('artifacts/shield-check.png',PNG.sync.write({width:w,height:h,data:Buffer.from(rgba)}))
fs.writeFileSync('artifacts/ink-audit.json',JSON.stringify(result,null,2))
console.log('Projection, seating, layer, placement, shield face and reverse checks passed.')
