import {Art,milk,carbon,gold,harvest,signal} from './project-ink.js'
import {D,cos,sin} from './form.js'

// Small gold shoulder transfers 3 and 6. Open roundel, a thin centre spine,
// two pairs of branches and a separated lower chevron and arrowhead.
export function badge(size=1){
 const a=new Art()
 const curve=pts=>pts.map(([x,y])=>[size*x/197,size*(116-y)/197])
 a.poly(curve([[0,1],[4,21],[7,51],[8,80],[6,132],[3,178],[0,215],[-3,178],[-6,132],[-8,80],[-7,51],[-4,21]]),gold)
 for(let s of [-1,1]){
  const half=pts=>a.poly(curve(pts.map(([x,y])=>[x*s,y])),gold)
  half([[0,23],[15,25],[31,30],[44,37],[55,47],[64,58],[69,68],[72,80],[74,91],[77,92],[98,80],[87,95],[75,110],[63,124],[52,133],[40,140],[25,146],[11,150],[0,151],[0,146],[13,141],[27,133],[37,124],[44,115],[48,105],[50,94],[49,81],[46,71],[42,62],[34,52],[25,44],[16,38],[0,33]])
  half([[0,92],[9,77],[20,65],[37,50],[57,31],[75,9],[59,45],[49,60],[33,70],[21,79],[10,93],[0,108]])
  half([[0,108],[12,105],[29,96],[40,89],[29,105],[16,119],[0,132]])
  half([[0,157],[14,155],[29,151],[46,144],[63,133],[49,148],[37,158],[25,166],[16,170],[0,175]])
  half([[0,182],[11,181],[21,175],[0,214]])
 }
 return a
}
// The source only resolves the headline on some warnings. Reproduce the
// print rhythm of the subordinate lines without making up instructions.
export function microRows(w,h,n,c=milk,seed=0){
 const a=new Art()
 for(let row=0;row<n;row++){
 const width=w*(row===n-1&&n>1?.72:1),y=h*(.5-(row+.5)/n)
 let x=-width/2,i=row*11+seed
 while(x<width/2){
 const stride=w*(.112+.092*(Math.sin(i++*91.7)+1)),len=Math.min(stride,width/2-x)
 a.rect(x+len/2,y,len,h/n*.49,c)
 x+=stride+w*.026
 }
 }
 return a
}
export function warning(kind='あ'){
 const a=new Art(),wide=kind==='あ'
 const w=wide?5.17:4.39
 a.word('CAUTION',0,wide?1.05:.88,2.87,.367,carbon)
 a.rect(0,wide?.3:.27,w,.73,harvest)
 a.word(wide?'KEEP OUT':'KEEP CLEAR',0,wide?.298:.27,w*.74,.44,carbon,1)
 if(wide){
 a.circ(-1.72,-.77,.573,carbon,0,.232).rect(-1.283,-.76,.566,.212,carbon)
 a.inset(microRows(2.92,1.18,3,carbon),.691,-.818)
 }else{
 a.circ(-1.68,-.5,.194,carbon)
 a.inset(microRows(3.26,.79,2,carbon),.31,-.54)
 }
 return a
}
export function hazard(){
 let a=new Art().word('CAUTION',0,.64,2.92,.355,carbon)
 a.inset(microRows(4.41,.35,1,carbon),0,.173)
 a.rect(0,-.42,5.1,.67,harvest)
 for(let i=-4;i<=4;i++){
 let x=i*.56
 a.poly([[x-.27,-.75],[x,-.75],[x+.26,-.09],[x-.01,-.09]],carbon,1)
 }
 return a
}
export function danger(kind){
 const a=new Art(),m=kind===26||kind==='ち'
 const x=m?0:kind===18||kind==='ね'?.43:-.43
 a.word('DANGER',x,.35,2.52,.409,carbon)
 a.inset(microRows(2.37,.34,1,carbon),x,-.193)
 if(m)for(let s of [-1,1])a.rect(s*.94,-.81,.54,.47,kind===26?signal:gold)
 else a.rect(x>0?-1.47:1.47,kind==='ぬ'||kind==='ね'?-.558:.254,.55,.53,typeof kind==='number'?signal:gold)
 return a
}
export function caution(w=3.86,c=milk,label='CAUTION',n=2){
 return new Art().word(label,0,.41,w*.8,.36,c).inset(microRows(w,.309*n,n,c),0,-.182)
}
export function strip(){
 const a=new Art()
 a.rect(0,0,3.28,1.076,0x321f30)
 a.word('WARNING',0,.174,2.76,.243,milk,1)
 const rows=microRows(2.77,.32,1,milk)
 for(const p of rows.ink)p.h=1
 return a.inset(rows,0,-.19)
}
export function footArrow(c=harvest){
 return new Art().poly([[-1.12,.706],[1.12,.706],[0,-.973]],c).rect(0,1.137,2.22,.246,c)
}
export function dotline(w=6.3,side=-1,c=milk){
 const a=new Art().circ(side*w*.455,.03,.263,c)
 a.rect(-side*.54,-.07,w-.98,.128,c).rect(side*w*.14,.19,w*.35,.101,c)
 return a
}
export function lines(symbol,c=milk,w=3.6){
 const a=new Art()
 const flip=['た','す','き','ほ','し'].includes(symbol)?-1:1
 if(['し','つ','せ','す'].includes(symbol))a.inset(microRows(w*.804,.76,3,c),0,.09).rect(flip*w*.13,-.47,w*.53,.087,c)
 else if(['そ','た','き','く','ほ'].includes(symbol))a.circ(flip*w*.414,.392,.188,c).inset(microRows(w*.85,.66,2,c),0,-.316)
 else if(symbol==='け'){
 a.rect(.78,.15,1.13,.7,milk,0)
 a.rect(.78,.15,1,.578,0x792238,1)
 a.rect(-.91,.15,1.21,.53,gold)
 a.poly([[-.32,.58],[.15,.15],[-.32,-.283]],gold)
 a.rect(-.875,.153,1.03,.16,carbon,1)
 a.inset(microRows(w,1.01,3),0,-.98)
 }else if(symbol==='さ'){
 a.inset(microRows(9.42,.94,3))
 for(let s of [-1,1])a.rect(s*5.91,0,.29,1.06).circ(s*5.38,0,.334,milk,0,.22)
 }else if(symbol==='ひ')a.circ(0,.33,.54,milk,0,.38).rect(0,-.68,2.31,.124)
 else if(symbol==='ほx')a.inset(microRows(w,.76,3,c)).rect(0,.8,w*.73,.22,c)
 else a.inset(microRows(w,.898,3,c))
 return a
}
export function thighMark(){
 const a=new Art()
 a.inset(microRows(3.4,1.01,3,carbon),0,.709)
 a.inset(microRows(4.61,.74,2,carbon),0,-.977)
 a.rect(0,.036,1.213,.109,carbon)
 return a
}
// Deliberately not a decal. Two fine borders and a floor reproduce the
// moulded index slots that are still visible on an unmarked kit.
export function recess(w,h,angle=0,col=0xc56559,shadow=0x542932,lit=0xffb8a2){
 const a=new Art()
 const rim=(w,h,off,c,level)=>{
 const t=Math.min(w*.21,h*.21,.21)
 a.poly([[-w/2+t,-h/2],[w/2-t,-h/2],[w/2,-h/2+t],[w/2,h/2-t],[w/2-t,h/2],[-w/2+t,h/2],[-w/2,h/2-t],[-w/2,-h/2+t]].map(([x,y])=>[x,y+off]),c,level)
 }
 rim(w+.072,h+.079,-.064,lit,0)
 rim(w,h,.046,shadow,1)
 rim(Math.max(.073,w-.264),Math.max(.073,h-.266),-.021,col,2)
 return new Art().inset(a,0,0,1,1,angle)
}
export function stud(r=.64,c=0xd57468){
 return new Art().circ(0,-.048,r+.082,0xfba592).circ(0,.03,r,0x642938,1).circ(.016,-.043,r*.756,c,2)
}
