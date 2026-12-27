import {defaults,modules,parts} from './kit.js'
import {markView,chooseInk} from './print-study.js'
import {steps,motions} from './content.js'
export const group=id=>modules.find(g=>g.id===id),part=id=>parts.find(p=>p.id===id)
export const fresh=()=>({...defaults,tab:'lab',stage:0,step:1,focus:'',angle:'iso',selected:'',only:'',hidden:new Set(),removed:new Set(),yaw:-25,pitch:7,pan:[0,0],zoom:1,tags:true,light:1,clay:false})
export function setAngle(s,a){
 s.angle=a;s.zoom=1;s.pan=[0,0]
 const [y,p]=({front:[0,0],rear:[180,0],side:[90,0],bottom:[0,-89],top:[0,89]})[a]||s.iso||group(s.focus)?.angle||[-25,7]
 s.yaw=y;s.pitch=p
}
export function inspect(s,id){
 s.only='';s.selected='';s.diagram='';s.study='';s.markPart='';s.mark='';s.set=null;s.skip=null;s.iso=null;s.clay=false
 s.tab='lab';s.focus=id;s.frame=false;s.wire=false;s.explode=0
 s.hidden.delete(id)
 setAngle(s,'iso')
}
export function select(s,id,focus=false,only=false){
 const p=part(id)
 if(!p){s.selected='';s.only='';return}
 if(focus)inspect(s,p.g.id)
 if(p.variant)s.variant=p.variant
 if(p.show)s.adapter=true
 if(!p.inside)s.frame=false
 s.hidden.delete(p.g.id);s.hidden.delete(id)
 s.selected=id;s.only=only?id:''
 if(only){s.explode=0;setAngle(s,'iso')}
}
export function lesson(tab,n){
 const s=fresh();s.tab=tab;s.tags=false;s.section=6
 if(tab==='steps'){
 s.step=n;const d=steps[n-1];s.set=d[2];s.iso=d[4]
 if(n===6)s.skip=[7,8]
 if(n===9)s.skip=[10,16]
 if(n===15){s.lift=.56;s.service=true;s.skip=[16]}
 if(n===16){s.hatch=1;s.lift=.86;s.seat=1;s.service=true}
 if(n===13){s.sight=1;s.bazooka=true}
 if(n===14){s.bazooka=true;s.axe=true}
 }else{
 s.stage=n
 if(n===0){s.decals=false;s.machine=false}
 if(n===1){s.machine=false;s.iso=[0,0];s.clay=true;s.decals=false}
 if(n===2){s.frame=true;s.iso=[27,10];s.decals=false}
 if(n===3){s.focus='head';s.diagram='rings';s.iso=[29,22]}
 if(n===4)markView(s,'all')
 if(n===5){s.iso=[0,0];s.machine=false}
 if(n===6){s.bazooka=true;s.axe=true;s.explode=.33;s.iso=[144,11]}
 }
 setAngle(s,'iso');return s
}
const poses=[...new Set(Object.values(motions).flatMap(m=>m.map(a=>a[0])))]
const options=['machine','bazooka','axe','service','adapter','metal','gear','tags']
const bound=(v,m,M)=>Math.max(m,Math.min(M,Number(v)||0))
export function fromQuery(search){
 const q=new URLSearchParams(search),v=q.get('view'),id=q.get('part')
 let s=fresh()
 if(q.has('step'))s=lesson('steps',Math.round(bound(q.get('step'),1,16)))
 else if(q.has('process'))s=lesson('process',Math.round(bound(q.get('process'),1,7))-1)
 else if(group(v))inspect(s,v)
 if(s.tab==='process'&&s.stage===3){
   if(q.get('form')==='shell')s.diagram='shell'
   if(q.get('form')==='parts'||q.has('explode')){s.diagram='';s.iso=[32,13];s.explode=.58}
   if(q.has('section'))s.section=Math.round(bound(q.get('section'),1,19))-1
   setAngle(s,'iso')
 }
 if(s.tab==='process'&&s.stage===2&&q.get('study')==='seat'){
  s.focus='body';s.study='seat';s.iso=[0,1];setAngle(s,'iso')
 }
 if(s.tab==='process'&&s.stage===4&&q.has('mark')){markView(s,q.get('mark'));setAngle(s,'iso')}
 if(part(id))select(s,id,true,q.get('only')==='1')
 const angle=q.get('angle')||v
 if(['iso','front','side','rear','top','bottom'].includes(angle))setAngle(s,angle)
 const key=motions[s.focus]?.[0]?.[0]
 if(key&&q.has('motion'))s[key]=bound(q.get('motion'),key==='turn'?-100:0,100)/100
 if(q.has('explode')&&!s.only)s.explode=bound(q.get('explode'),0,100)/100
 if(q.has('decals'))chooseInk(s,q.get('decals'))
 if(q.get('variant')==='stabilizer'&&!s.selected)s.variant='stabilizer'
 for(let name of poses)if(q.has(name))s[name]=bound(q.get(name),name==='turn'?-100:0,100)/100
 for(let name of options)if(q.has(name)&&!s.set)s[name]=q.get(name)==='1'
 if(s.selected&&part(s.selected)?.show)s.adapter=true
 if(q.has('yaw')){s.angle='free';s.yaw=bound(q.get('yaw'),-360,360);s.pitch=bound(q.get('pitch'),-89,89)}
 if(q.get('mode')==='wire'){s.wire=true;s.frame=false}
 if(q.get('mode')==='solid'){s.wire=false;s.frame=false;s.clay=false}
 if(q.get('drum')==='rear'&&(!s.focus&&s.tab==='lab'||s.tab==='steps'&&s.step===14)){s.drum=true;s.bazooka=false}
 if((v==='frame'||q.get('mode')==='frame')&&!s.diagram&&!s.only&&!s.markPart&&!group(s.focus)?.gear&&!s.set?.every(id=>group(id)?.gear))s.frame=true
 return s
}
export function href(s){
 const q=new URLSearchParams()
 const ref=s.tab==='lab'||s.selected?fresh():lesson(s.tab,s.tab==='steps'?s.step:s.stage)
 if(s.selected)q.set('part',s.selected)
 else if(s.tab==='steps')q.set('step',s.step)
 else if(s.tab==='process')q.set('process',s.stage+1)
 else if(s.focus)q.set('view',s.focus)
 if(s.only)q.set('only','1')
 if(s.mark&&!s.selected&&s.mark!=='all'){q.set('mark',s.mark);markView(ref,s.mark)}
 if(s.study&&!s.selected)q.set('study',s.study)
 if(s.tab==='process'&&s.stage===3&&!s.selected){q.set('form',s.diagram||'parts');if(s.diagram)q.set('section',s.section+1)}
 if(s.drum)q.set('drum','rear')
 if(s.angle!=='iso'&&s.angle!=='free')q.set('angle',s.angle)
 if(s.angle==='free'){q.set('yaw',Math.round(s.yaw%360));q.set('pitch',Math.round(s.pitch))}
 if(s.explode||s.explode!==ref.explode||s.tab==='process'&&s.stage===3&&!s.diagram)q.set('explode',Math.round(s.explode*100))
 if(!s.decals)q.set('decals','plain');else if(s.inkMode!=='guide')q.set('decals',s.inkMode);else if(!ref.decals)q.set('decals','guide')
 if(s.variant!=='normal')q.set('variant',s.variant)
 const key=motions[s.focus]?.[0]?.[0]
 if(key&&s[key]!==ref[key])q.set('motion',Math.round(s[key]*100))
 for(let name of poses)if(name!==key&&s[name]!==ref[name])q.set(name,Math.round(s[name]*100))
 for(let name of options)if(!s.set&&s[name]!==ref[name])q.set(name,s[name]?'1':'0')
 if(!s.frame&&!s.wire&&(ref.frame||ref.clay&&!s.clay))q.set('mode','solid')
 if(s.wire)q.set('mode','wire')
 if(s.frame)q.set('mode','frame')
 return q.toString()
}
