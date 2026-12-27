import {strict as assert} from 'node:assert'
import fs from 'node:fs'
import {T,V,at} from './src/form.js'
import {build,defaults,parts,modules,apply} from './src/kit.js'
import {fromQuery,href,select,inspect,fresh,part,group,lesson} from './src/state.js'
import {steps,process as workflow,motions} from './src/content.js'
import {cameraFor,project} from './src/projection.js'
import {raster} from './src/raster.js'
import {check} from './contacts.mjs'
build()
fs.mkdirSync('artifacts',{recursive:true})
// Printed runner tables 4–5. Each digit is the number of selectable units at
// the corresponding part number, starting with 1. K pipe sleeves are grouped.
const runners={
 A:'01111111211111111112211122',B:'111110111131',C:'22222222211',
 D:'211411222',E:'111222111',F:'111111111111111111111111111211111',
 G:'111441121111211111111112111121122211111111',H:'1111112211112211112222112222',
 I:'12112111111122221111464111122',J:'11111111111111111111',K:'11111111',L:'111',PC:'122222112111122'
}
const expected=new Map()
for(const [r,ns] of Object.entries(runners))for(let i=0;i<ns.length;i++)if(Number(ns[i]))expected.set(r+(i+1),Number(ns[i]))
const actual=new Map()
assert.equal(parts.length,322);assert.equal(modules.length,16)
assert.equal(new Set(parts.map(p=>p.id)).size,parts.length)
assert.equal(new Set(modules.map(g=>g.id)).size,modules.length)
assert.equal(workflow.length,7);assert.equal(steps.length,16)
let meshes=0,tris=0,marked=0,clear=0,minArea=Infinity
const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
for(const p of parts){
 assert(p.name&&p.code&&p.g&&p.id&&p.meshes.length&&p.joint,p.id)
 assert(p.g.items.includes(p))
 assert(p.page>=7&&p.page<=20&&p.pdf===Math.floor(p.page/2)+1)
 assert(steps[p.step-1][2].includes(p.g.id),p.id+' step')
 const [low,hi]=steps[p.step-1][1].split(/[、–]/).map(Number)
 assert(p.page>=low&&p.page<=(hi||low),p.id+' page')
 actual.set(p.code,(actual.get(p.code)||0)+1)
 assert(p.dir.length===3&&p.dir.every(Number.isFinite)&&p.g.dir.every(Number.isFinite))
 for(const m of p.meshes){
  meshes++;marked+=Number(!!m.material.userData.layer);clear+=Number(m.material.transparent)
  const g=m.geometry,idx=g.index.array,pos=g.getAttribute('position')
  assert(idx.length>0&&idx.length%3===0)
  assert(pos.array.every(Number.isFinite)&&g.getAttribute('normal').array.every(Number.isFinite),p.id)
  for(let i=0;i<idx.length;i+=3){
   a.fromBufferAttribute(pos,idx[i]);b.fromBufferAttribute(pos,idx[i+1]);c.fromBufferAttribute(pos,idx[i+2])
   const area=b.sub(a).cross(c.sub(a)).length()*.5
   assert(area>0,p.id+' degenerate')
   minArea=Math.min(minArea,area);tris++
  }
 }
}
assert.deepEqual(actual,expected)
assert(!actual.has('B6'))
assert.equal(actual.get('B11'),3)
assert.equal(actual.get('I22'),6)
assert.equal(actual.get('I23'),4)
const report={groups:modules.length,units:parts.length,codes:actual.size,meshes,tris,marked,clear,minArea}
console.log(report)
const visible=()=>parts.filter(p=>p.obj.visible)
const close=(p,q)=>assert(V(p).distanceTo(V(q))<1e-7,p+' != '+q)
const pose=(id,coord=[0,0,0])=>at(coord,part(id).obj.matrixWorld)
const full={...defaults,service:true,axe:true,bazooka:true,adapter:true}
apply(full)
const rest=new Map(visible().map(p=>[p.id,p.obj.matrixWorld.clone()]))
const checkRest=()=>{apply(full);for(let p of visible())assert(p.obj.matrixWorld.equals(rest.get(p.id)),p.id+' failed to reset')}
const pivots={
 'head-b5':[0,0,0],'head-f6':[0,0,0],'head-a6':[0,0,0],
 'body-a23':[0,3.04,14.05],'body-a24':[0,3.04,14.05],'body-f33':[0,9,1],
 'pack-i13-l':[0,0,0],'pack-i13-r':[0,0,0],
 'spikes-pc2':[9,0,0],'shield-pc2':[-9,0,0],'left-arm-g19':[0,0,0],'right-arm-g18':[0,0,0],
 'waist-a17':[-10,12,12],'waist-a18':[10,12,12],'waist-a11':[17.8,13.64,0],'waist-a12':[-17.8,13.64,0],
 'left-foot-d8':[0,5.26,6.62],'right-foot-d8':[0,5.26,6.62],'bazooka-j3':[0,0,0]
}
const keys=[...new Set(Object.values(motions).flatMap(d=>d.map(v=>v[0])))]
let poses=0,rigidChecks=0,axisChecks=0
for(let i=0;i<=100;i++){
 const t=i/100
 const s={...full,...Object.fromEntries(keys.map(k=>[k,t])),turn:t*2-1}
 apply(s);poses++
 for(let p of visible()){
  let m=p.obj.matrixWorld
  assert(m.elements.every(Number.isFinite)&&Math.abs(m.determinant()-1)<1e-8,p.id+' rigid')
  const u=new T.Vector3().setFromMatrixColumn(m,0),v=new T.Vector3().setFromMatrixColumn(m,1),w=new T.Vector3().setFromMatrixColumn(m,2)
  assert(Math.abs(u.dot(v))+Math.abs(v.dot(w))+Math.abs(w.dot(u))<1e-8)
  rigidChecks++
 }
 for(let [id,r] of Object.entries(pivots)){close(pose(id,r),at(r,rest.get(id)));axisChecks++}
 close(pose('body-f30'),[(t-.5)*10.4,144.46,2.32]);close(pose('body-e8'),pose('body-f30'))
 close(pose('shield-b2',[-9.96,8.63,0]),pose('shield-pc3',[-9.96,8.63,0]))
 close(pose('bazooka-j9',[0,14.22,7.48]),pose('bazooka-j3',[0,14.22,7.48]))
 close(pose('machine-j15',[0,0,31.45]),pose('machine-j5',[0,0,31.45]))
 close(pose('machine-j16',[-3,10,21.83]),pose('machine-j5',[-3,10,21.83]))
 for(let j=0;j<3;j++)close(pose('service-arm-'+j,[0,0,j===1?56:43]),pose(j<2?'service-arm-'+(j+1):'service-i4'))
 axisChecks+=9
}
checkRest()
Object.assign(report,{poses,rigidChecks,axisChecks})
for(let p of parts){
 const s=fresh();select(s,p.id,true,true);apply(s)
 assert.deepEqual(visible().map(p=>p.id),[p.id])
 const q=fromQuery('?'+href(s))
 assert.equal(q.selected,p.id);assert.equal(q.only,p.id)
 apply(q);assert(part(p.id).obj.visible)
 s.only='';apply(s)
 const before=p.obj.matrixWorld.clone()
 s.removed.add(p.id);apply(s);assert(!before.equals(p.obj.matrixWorld),p.id+' removal')
 s.removed.clear();apply(s);assert(before.equals(p.obj.matrixWorld),p.id+' return')
 s.hidden.add(p.id);apply(s);assert(!p.obj.visible)
}
const testCamera=(s,ww,hh)=>{
 apply(s);assert(visible().length)
 const cam=cameraFor(ww,hh,s.yaw,s.pitch)
 for(const p of visible())for(let m of p.meshes)if(m.visible){
  const {min,max}=m.geometry.boundingBox
  for(let x of [min.x,max.x])for(let y of [min.y,max.y])for(let z of [min.z,max.z]){
    const [u,v]=project(cam,at([x,y,z],m.matrixWorld))
    assert(u>=0&&u<=ww&&v>=0&&v<=hh,p.id+' framing')
  }
 }
}
let views=0
for(let k of ['',...modules.map(g=>g.id)])for(let angle of ['front','side','rear','iso'])for(let n of [0,50,100]){
 const s=fromQuery('?view='+k+'&angle='+angle+'&explode='+n)
 for(let [w,h] of [[1100,670],[345,483],[744,285]]){testCamera(s,w,h);views++}
}
report.views=views
for(let type of ['steps','process'])for(let n=0;n<(type==='steps'?16:7);n++){
 const s=lesson(type,n+(type==='steps'?1:0))
 apply(s);assert(visible().length>0)
 testCamera(s,370,534)
 for(let p of visible())if(type==='steps')assert(p.step<=s.step,p.id+' shown too soon at '+s.step)
 const q=fromQuery(href(s));assert.equal(q.step,s.step);assert.equal(q.stage,s.stage);assert.equal(q.tab,s.tab)
}
assert.equal(fromQuery('?view=rear').yaw,180)
const state=fromQuery('?view=head&angle=side&motion=50&variant=stabilizer')
assert.equal(state.turn,.5);assert.equal(state.yaw,90);apply(state)
assert(part('head-b3').obj.visible&&!part('head-b4').obj.visible)
apply(fromQuery('?decals=plain'));assert(visible().every(p=>p.meshes.every(m=>m.visible===!m.material.userData.layer)))
apply(fromQuery('?view=frame'));assert(visible().every(p=>p.inside&&!p.g.gear))
apply(fromQuery('?process=4&section=12'));assert.deepEqual(visible().map(p=>p.id),['head-b5']);assert.equal(part('head-b5').domeRows.length,19)
assert(part('head-b5').domeRows.every(r=>r.length===65))
apply(fromQuery('?process=4&form=parts'));assert(visible().length>15)
apply(fromQuery('?view=waist&adapter=1'));assert(part('waist-f29').obj.visible)
apply(fromQuery('?step=14&drum=rear'));assert(!part('bazooka-j1').obj.visible&&part('machine-j7').obj.visible)
checkRest()
console.log({poses,axisChecks,rigidChecks,views})
const samples=[]
for(const [id,yaw,pitch] of [['head-a8',25,8],['head-a6',30,13],['spikes-b11-0',40,26],['spikes-b11-1',17,7],['spikes-b11-2',169,7],['shield-b2',-90,0],['right-leg-d4-outer',-90,11],['left-leg-d4-outer',90,11],['pack-i13-r',180,0],['left-foot-a20',14,-82]]){
 const state=fromQuery('?part='+id+'&only=1')
 assert(part(id),id);apply(state);const cam=cameraFor(206,175,yaw,pitch)
 const {mask}=raster(cam,206,175,state)
 const hits=Array.from(new Set(mask)).filter(Boolean).map(i=>parts[i-1].id)
 assert.deepEqual(hits,[id])
 samples.push(id)
}
report.isolatedPickBuffers=samples
const filter=(p,q)=>{
 const s=p.id+'/'+q.id
 return /body-a2[34]\/body-a2[34]|body-a22\/body-a2[34]|body-a[23]\/(shield-b[12]|spikes-b12)|shield-b[12]\/right-arm-[cg]|spikes-(g1|b12)\/left-arm-(g34|c8)|shield-(pc3|g41|g42)\/right-arm-c8|spikes-(pc3|g37|g38)\/left-arm-c8|right-arm-c.\/machine-j11|left-arm-c.\/axe-j12|waist-a19\/bazooka-|waist-a1[578]\/.*-leg-d[1-6]|-leg-e[45]\/.*-foot-d8/.test(s)
}
const near=[]
for(let i=0;i<=100;i+=5){
 const t=i/100,s={...full,...Object.fromEntries(keys.map(k=>[k,t])),sight:0}
 const result=check(s,filter)
 near.push({percent:i,...result})
}
report.near=near
assert(near.every(n=>n.hits.length===0),'Unexpected crossing in the sampled exterior pairs')
console.log('Triangle intersection samples',near.length,'eligible pairs',near.reduce((n,x)=>n+x.pairs,0),'overlapping boxes',near.reduce((n,x)=>n+x.boxed,0),'triangle contacts',near.reduce((n,x)=>n+x.hits.length,0))
fs.writeFileSync('artifacts/audit.json',JSON.stringify(report,null,2))
checkRest()
console.log('Geometry, state, URLs, camera fit, pose and pick checks passed.')

