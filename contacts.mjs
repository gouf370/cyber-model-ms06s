import {MeshBVH} from 'three-mesh-bvh'
import {T,parts} from './src/form.js'
import {apply,build,defaults} from './src/kit.js'
import {writeFileSync} from 'node:fs'
build()
const temp=new T.Matrix4()
function contact(p,q){
 temp.copy(p.obj.matrixWorld).invert().multiply(q.obj.matrixWorld)
 for(let a of p.meshes)if(!a.material.userData.layer)for(let b of q.meshes)if(!b.material.userData.layer&&a.bbox.intersectsBox(b.bbox)){
 for(const m of [a,b])if(!m.geometry.boundsTree)m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
 if(a.geometry.boundsTree.intersectsGeometry(b.geometry,temp))return true
 }
 return false
}
export function check(s={},filter=()=>true){
 apply({...defaults,...s})
 const list=parts.filter(p=>p.obj.visible)
 for(let p of list){
 p.box=new T.Box3()
 for(let m of p.meshes){
 m.geometry.computeBoundingBox()
 m.bbox=m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)
 p.box.union(m.bbox)
 }
 }
 const hits=[]
 let pairs=0,boxed=0
 for(let i=0;i<list.length;i++){
 let p=list[i]
 for(let q of list.slice(i+1)){
 if(!filter(p,q))continue
 ++pairs
 if(!p.box.intersectsBox(q.box))continue
 ++boxed
 if(contact(p,q))hits.push(p.id+' / '+q.id)
 }}
 return {pairs,boxed,hits}
}
if(process.argv[1]?.endsWith('contacts.mjs')){
 const scenarios={rest:{},half:{explode:.5},full:{explode:1},side:{bazooka:true,axe:true,service:true},onboard:{service:true,hatch:1,seat:1,lift:.86,machine:false},extend:{spikes:1,shield:1,elbow:1,skirt:1,toe:1,turn:1,hatch:1,thrust:1},mid:{spikes:.5,shield:.5,elbow:.5,skirt:.5,toe:.5,turn:.5,hatch:.5,thrust:.5},drum:{drum:true}}
 const report={}
 for(let [k,s] of Object.entries(scenarios)){
 const result=check(s,(p,q)=>p.g.id!==q.g.id)
 report[k]=result
 console.log(k,result.pairs,result.boxed,result.hits.length)
 }
 writeFileSync(process.argv[2]||'artifacts/contacts.json',JSON.stringify(report,null,2))
}
