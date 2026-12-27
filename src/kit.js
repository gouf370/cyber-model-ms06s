import {markings} from './marks.js'
import {machine,bazooka,axe,lift} from './gear.js'
import {T,parts,modules,finish,shift,join} from './form.js'
import {head} from './head.js'
import {body,backpack} from './body.js'
import {arms,shoulder} from './arm.js'
import {leg,foot} from './leg.js'
import {waist} from './waist.js'
export {modules,parts}
export const scene=new T.Scene()
export const defaults={turn:0,adapter:false,hatch:0,seat:0,thrust:0,shield:0,spikes:0,elbow:0,skirt:0,toe:0,lift:1,scope:0,grip:0,cover:0,sight:0,drum:false,normal:true,machine:true,bazooka:false,axe:false,service:false,variant:'normal',gear:true,decals:true,inkMode:'guide',frame:false,wire:false,metal:false,explode:0}
export function build(){
 if(parts.length)return
 head();body();backpack();shoulder(-1);shoulder(1);arms(-1);arms(1);waist();leg(-1);leg(1);foot(-1);foot(1);machine();bazooka();axe();lift()
 markings()
 finish(scene)
}
export function apply(s){
 for(const p of parts){
 const g=p.g,key=g.id,single=s.only===p.id,local=s.focus===key
 let visible=single||(!s.only&&(!s.set||s.set.includes(key))&&(!s.focus||local)&&(!s.markPart||p.id===s.markPart)&&(!s.diagram||p.domeRows)&&(!g.gear||local||s.gear&&s[g.gear])&&(!s.frame||p.inside&&!g.gear)&&(!p.variant||p.variant===s.variant)&&(!p.show||p.show(s))&&(!s.skip||!s.skip.includes(p.step))&&!s.hidden?.has(key)&&!s.hidden?.has(p.id))
 p.obj.visible=!!visible
 if(!visible)continue
 const base=typeof p.base==='function'?p.base(s):p.base
 const spread=s.only?0:s.explode
 const delta=local?0:spread
 const amount=single?0:(local?1:.48)*spread
 const manual=!single&&s.removed?.has(p.id)?(p.dir.some(Boolean)?p.dir:[-24,-16,-14]):[0,0,0]
 p.obj.matrix.copy(join(shift(g.dir.map(v=>v*delta)),base,shift(p.dir.map((v,i)=>v*amount+manual[i]))))
 p.obj.matrixWorldNeedsUpdate=true
 for(let m of p.meshes){
  const layer=m.material.userData.layer
  m.visible=!layer||s.decals&&(s.inkMode==='transfer'?layer===3:s.inkMode==='sticker'?layer===1:true)
 }
 }
 scene.updateMatrixWorld(true)
}
