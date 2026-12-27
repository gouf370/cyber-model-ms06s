import {defaults} from './src/kit.js'
import {sealId} from './src/print-study.js'
import {motions} from './src/content.js'
const parameters=new Map()
for(let settings of Object.values(motions))for(let [key,name,min=0,max=100] of settings)parameters.set(key,{key,name,min,max})
const references={
 head:'B26–B30',body:'B31–B34',pack:'B21、B51–B52',shield:'B38、B42',spikes:'B43–B44',
 'right-arm':'B17–B18、B38','left-arm':'B17–B18、B43',waist:'B35–B36、B72、B78',
 'right-leg':'B19、B45–B47','left-leg':'B19、B45–B47','right-foot':'B20、B49–B50','left-foot':'B20、B49–B50',
 machine:'B73、B75–B78',bazooka:'B69–B72',axe:'B79、B81',service:'B84、B87–B88'
}
const amount={K2:10,K7:10,K3:11,K6:11,K4:9,K5:9}
export function entry(p){
 const controls=[]
 const fn=typeof p.base==='function'?p.base:()=>p.base
 for(const {key,name,min,max} of parameters.values()){
  const start=fn({...defaults,[key]:min/100}),end=fn({...defaults,[key]:max/100})
  if(!start.equals(end))controls.push({key,name,minPercent:min,maxPercent:max})
 }
 const marked=p.meshes.some(m=>m.material.userData.layer)
 return {id:p.id,group:p.g.name,groupKey:p.g.id,code:p.code,qty:1,side:p.side,name:p.name,
 step:p.step,printed:p.page,pdf:p.pdf,joint:p.joint,groupTranslation:p.g.dir,localTranslation:p.dir,
 manualSeparation:p.dir.some(Boolean)?p.dir:[-24,-16,-14],
 frame:p.inside,variant:p.variant||p.show&&'adapter'||'',controls,
 ...(amount[p.code]?{sleeves:amount[p.code],spring:['K4','K5'].includes(p.code)}:{}),
 markings:marked?p.code==='A6'?'印刷第 8 页 · 单眼标记，位置另见第 21 页':'印刷第 21 页 · 贴纸位置示例':'',
 ...(marked?{marks:p.seals.map(a=>({sheet:a.layer===3?'转印贴':'标记贴',code:a.code,symbol:sealId(a.code),label:a.name,localCenter:a.xyz.map(x=>+x.toFixed(4)),localNormal:a.orientation.map(x=>+x.toFixed(5))}))}:{}),
 evidence:'印刷第 '+p.page+' 页 · 步骤 '+p.step+' · 同组参考 '+references[p.g.id]}
}
