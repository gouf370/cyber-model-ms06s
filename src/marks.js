import {T,parts,mat,join,polar,shift,zero,D,cos,sin,pink,bag,dark,red,frame} from './form.js'
import {stamp,Art,milk,carbon,sky,gold,signal,harvest} from './project-ink.js'

// Reconstructed from the original clear transfer, #1. Draw in a 2-D chart.
// The large open delta and the feather ends are parts of the same mark.
function falcon(){
 const a=new Art(),fine=(pts)=>pts.map(([x,y])=>[(x-300)*.0336,(423-y)*.0336])
 const path=(pts)=>a.poly(fine(pts))
 path([[243,341],[300,229],[357,341],[347,350],[300,243],[253,350]])
 for(let s of [-1,1]){
 const half=pts=>path(pts.map(([x,y])=>[300+s*(x-300),y]))
 half([[387,407],[457,549],[438,553],[418,560],[397,570],[379,582],[365,595],[346,617],[358,594],[372,574],[392,554],[421,536],[405,500],[400,491],[392,487],[353,484],[351,476],[387,472],[392,467],[391,459],[375,416]])
 half([[299,395],[310,386],[325,387],[337,383],[346,376],[350,366],[350,353],[454,261],[452,276],[448,290],[437,302],[376,354],[444,309],[436,324],[426,335],[376,365],[428,343],[420,355],[411,361],[372,375],[412,367],[404,376],[397,380],[366,386],[395,385],[387,394],[381,396],[356,396],[381,401],[372,407],[367,409],[348,407],[365,414],[358,419],[342,417],[352,423],[345,428],[335,426],[341,432],[327,441],[312,460],[299,458]])
 half([[301,440],[319,443],[320,458],[326,469],[310,471],[302,460]])
 half([[337,475],[340,486],[346,486],[344,475]])
 half([[309,492],[318,491],[314,510],[309,509]])
 half([[323,491],[329,491],[325,503],[322,504]])
 }
 path([[276,360],[284,354],[303,355],[318,350],[313,360],[312,370],[317,382],[332,392],[315,442],[300,454],[279,429],[267,387],[280,384],[285,375],[284,367],[274,365]])
 a.rect(0,-1.91,1.77,.25)
 a.rect(0,-2.70,.206,.82)
 for(let s of [-1,1])for(let j=0;j<2;j++)a.rect(s*(.69+.218*j),-1.9,.128,.361,milk,0,7*s)
 return a
}
function victory(){
 // #10, one silhouette. Three oblique spars terminate above a narrow plinth.
 const a=new Art()
 const shape=pts=>a.poly(pts.map(([x,y])=>[(x-25)*.0497,(23-y)*.0509]))
 shape([[5,44],[22,42],[21,37],[17,33],[13,33],[8,24],[10,23],[16,28],[14,22],[20,20],[23,15],[29,21],[28,23],[33,28],[33,31],[39,37],[39,32],[41,29],[45,40],[49,42],[50,45],[32,44],[6,46]])
 shape([[1,8],[4,5],[19,22],[15,23]])
 shape([[6,5],[8,3],[24,21],[21,21]])
 shape([[11,2],[13,0],[29,19],[25,18]])
 shape([[13,29],[24,33],[28,39],[20,35]])
 return a
}
function shield(){
 const crest=new Art()
 crest.word('PRINCIPALITY OF',0,6.32,15.99,1.2)
 crest.word('ZEON',0,2.55,18.33,4.15)
 crest.inset(falcon(),0,-7.06,1.026)
 stamp('shield-b2',1,'PRINCIPALITY OF ZEON · 翼徽',[-17.22,0,0],[0,-90,0],crest)
 const fleet=new Art()
 for(let i=-2;i<=2;i++)fleet.inset(victory(),.17+2.726*i,0,1,1.068)
 for(let j=0;j<2;j++)stamp('shield-b2',10,'战果标记 · '+(j?'下排':'上排')+' 5 枚',[-17.22,-16.91-j*5.23,0],[0,-90,0],fleet)
}
export function markings(){
 shield()
 shoulderLabels()
 trunkLabels()
 headLabels()
 skirtLabels()
 interiorAndGear()
 for(let s of [-1,1]){lowerLabels(s);armLabels(s)}
}

import {microRows,badge,warning,hazard,danger,caution,strip,footArrow,dotline,lines,thighMark,recess,stud} from './graphics.js'
const grow=(a,w,h=w)=>new Art().inset(a,0,0,w,h)
const mold=(id,center,angles,art,opts={})=>stamp(id,'—','模内细节',center,angles,art,{...opts,layer:0})
const uv=(r,d,y,z,a)=>[r*sin(a*D),y,z+d*cos(a*D)]
function lowerLabels(s){
 const left=s>0,side=left?'left':'right',leg=side+'-leg-',foot=side+'-foot-'
 const front=leg+(left?'d3':'d2'),back=leg+(left?'d6':'d5')
 const E=u=>leg+(left?(u>0?'e3':'e9'):(u>0?'e7':'e1'))
 stamp(front,25,'大腿外上侧警示',[s*4.88,84.31,10.92],[-1,24*s,0],thighMark(),{color:pink})
 stamp(front,'え','前裙下方短铭文',[-s*3.38,88.36,11.46],[1,-19*s,0],grow(caution(3.41,carbon,'WARNING'),.84),{color:pink})
 stamp(front,'て','膝盖上方小字',[-s*5.37,74.47,9.94],[7,-29*s,0],grow(caution(3.04,carbon,'WARNING'),.88),{color:pink})
 stamp(front,'こ','大腿内侧双斜线',[-s*10.88,83,3.34],[0,-73*s,0],new Art().rect(-1.14,.58,.18,.71,carbon,0,-31).rect(-.76,.58,.18,.71,carbon,0,-31).inset(microRows(3,.51,2,carbon),0,-.25),{color:pink})
 stamp(back,'お','大腿后上警告',[s*3.61,85.81,-11.32],[0,s*161,0],grow(caution(3.56,carbon,'WARNING',3),.91),{color:pink})
 stamp(back,'あ','膝关节上方黄带',[s*3.8,76.18,-10.87],[6,s*160,0],warning(),{color:pink})
 stamp(back,'う','大腿管口上缘',uv(11.42,12.07,87.41,0,104*s),[-2,s*104,0],grow(hazard(),.745),{color:pink})
 stamp(back,left?'く':'き','大腿侧面小字',uv(11.4,12.07,83,0,115*s),[0,s*115,0],lines(left?'く':'き',carbon,3.3),{color:pink})
 stamp(leg+'e6','い','膝后黄带',uv(9.64,10.68,52.97,-.07,180),[12,180,0],grow(warning('い'),.95),{color:pink})
 for(let u of [-1,1]){
 const id=E(u)
 const marker=left?(s===u?18:19):(s===u?19:18)
 stamp(id,marker,'前侧喷口旁红黑警告',uv(12.53,13.88,23.38,-2.02,93*u),[17,93*u,0],grow(danger(marker),.905),{color:pink})
 stamp(id,26,'后喷口之间双红方块',uv(12.91,14.1,24.54,-2.05,162*u),[17,162*u,0],grow(danger(26),.658),{color:pink})
 stamp(id,'の','小腿圆孔下方小字',uv(10.93,12.11,45.34,-.99,57*u),[-26,57*u,0],grow(caution(2.9,carbon,'DANGER',3),.757),{color:pink})
 mold(id,uv(10.02,10.83,47.67,-.608,57*u),[-23,57*u,0],stud(.708),{color:pink})
 mold(id,uv(14.01,15.26,34.1,-2.17,91*u),[1,91*u,0],recess(2.32,.573),{color:pink})
 mold(id,uv(14,15.3,30.36,-2.09,144*u),[15,144*u,0],recess(.37,1.23),{color:pink})
 mold(id,uv(13.78,15,28.91,-2.06,144*u),[15,144*u,0],recess(4.08,1.19,0,0xca7062,0x713e39),{color:pink})
 mold(id,uv(13.91,15.21,29.51,-2.07,163*u),[15,163*u,0],recess(1.07,.33),{color:pink})
 mold(id,uv(13.37,14.58,26.66,-2.06,81*u),[18,81*u,0],recess(1.35,.48,-26*u),{color:pink})
 mold(leg+'e5',[1.69*u,45.82,13.9],[5,0,0],recess(.615,1.95),{color:pink})
 for(let [y,x,z,angle] of [[69.57,2.09,10.94,-28],[50.84,2.13,13.29,9]]){
 mold(leg+'a25',[x*u,y,z],[angle,0,0],recess(1.44,1.19,0,0x43484c,0x0c1018,0x777d80),{color:dark})
 }
 }
 for(let u of [-1,1])mold(foot+'d8',[u*9.2,10.19,16.33],[-39,u*59,0],stud(.605),{color:pink,first:true})
 stamp(foot+'d9',29,'脚背黄色倒三角',[-s*.62,22.07,15.78],[-24,0,0],grow(footArrow(),.845),{color:pink})
 stamp(foot+'d9','え','脚背下缘小字',[0,14.22,17.94],[-8,0,0],grow(caution(3.49,carbon,'WARNING'),.91),{color:pink})
 for(let u of [-1,1])for(let [y,x,z,t] of [[23.48,1.995,15.16,-24],[12.91,2.14,18.12,-8]])mold(foot+'d9',[u*x-s*Math.max(0,y-18)*.143,y,z],[t,u*4,0],recess(1.97,1.21),{color:pink})
 stamp(foot+'a21','か','鞋跟白色警示',[0,3.26,-15.24],[20,180,0],caution(3.59,milk,'WARNING',3),{color:dark})
 for(const u of [-1,1])stamp(foot+'a20','に','鞋底侧面小字',[u*12.5,2.59,7.88],[3,u*87,0],lines('に',milk,3.48),{color:dark,first:true})
 const e=new Art().word('E',0,.37,1.25,1.52,gold).inset(microRows(2.51,.657,2),0,-.976)
 stamp(foot+'a21','は','鞋跟金色 E',[s*12.59,2.53,-4.59],[5,s*96,0],e,{color:dark,first:true})
 const motif=new Art().inset(microRows(3,.51,2),0,-.828).rect(0,.379,.209,1.49,gold).rect(0,.367,1.74,.175,gold).rect(0,.051,1,.15,gold)
 stamp(foot+'a21','ふ','鞋跟金色标记',[s*12.27,2.53,-8.22],[4,s*108,0],motif,{color:dark,first:true})
}


function shoulderLabels(){
 const a=new Art()
 a.word('A12',0,1.62,9.81,3.87)
 a.word('C. AZNABLE',0,-1.81,4.31,.491)
 a.word('PRINCIPALITY OF ZEON',0,-2.65,7.48,.507)
 stamp('right-arm-c8',15,'A12 · 右肩正面',[0,0,8.39],zero,a,{color:pink})
 const reverse=new Art()
 reverse.inset(badge(3.49),0,2.39)
 reverse.inset(microRows(3.57,.466,2),-3.96,1.32)
 reverse.inset(microRows(3.57,.466,2),3.96,1.32)
 reverse.word('M S - 0 6',0,-1.05,10.73,1.35)
 stamp('right-arm-c8',6,'MS-06 · 右肩背面',[0,0,-8.39],[0,180,0],reverse,{color:pink})
 for(let u of [-1,1])stamp('right-arm-c8',23,'肩甲下沿白点线',[.59,-5.1,8.39*u],[0,u===1?0:180,0],dotline(6.64),{color:pink})
 const crest=new Art()
 crest.word('PRINCIPALITY OF',0,2.46,5.28,.47)
 crest.word('ZEON',0,1.35,6.12,1.29)
 crest.inset(badge(3.4),0,-1.37)
 stamp('spikes-b12',3,'ZEON · 金色吉翁徽章',[17.97,-.49,0],[0,90,0],crest,{first:true,color:pink,depth:[-1.03,.23]})
}
function armLabels(s){
 const arm=(s>0?'left':'right')+'-arm-'
 for(let u of [-1,1]){
 const rot=[0,u>0?0:180,0]
 mold(arm+'c8',[-s*5.43,5.34,u*8.39],rot,stud(.709),{color:pink})
 mold(arm+'c8',[s*4.84,-5.1,u*8.39],rot,recess(2.94,.88,-s*34*u),{color:pink})
 const n=u===s?(s>0?8:7):(s>0?7:8)
 stamp(arm+'c7',n,'上臂侧面点线',[u*6.02,-13.11,2.41],[2,u*90,0],dotline(3.26,u===s?-1:1),{color:pink})
 }
 stamp(arm+'c7','あ','上臂前方黄带',[0,-13.86,6.02],[3.1,0,0],warning(),{color:pink})
 stamp(arm+'c1','い','前臂黄带',[0,-8.65,7.24],[6.54,0,0],warning('い'),{color:pink})
 mold(arm+'c5',[0,-16.53,6.33],[6.18,0,0],stud(.714),{color:pink})
 const e=new Art().word('MS-06',0,-3.73,2.89,.498)
 for(let v of [-1,1]){
 e.rect(v*2.69,-2.48,.54,1.42,milk,0,-v*36)
 e.rect(v*2.11,-3.25,.138,.51,milk,0,-v*36)
 }
 stamp(arm+(s>0?'c3':'c2'),4,'肘部弧形 MS-06',[s*8.21,0,0],[0,90*s,0],e,{color:pink})
 stamp(arm+'a26','ひ','肘后白色圆圈',[0,.016,-8.74],[0,180,0],lines('ひ'),{color:dark})
 for(let u of [-1,1]){
 mold(arm+'a26',[u*3.12,.6,-8.53],[0,u*161,0],recess(1.08,1.12,0,0x393e45,0x0d121b,0x777d84),{color:dark,first:true})
 mold(arm+'a26',[u*2.42,-5.49,-8.52],[0,u*164,0],recess(1,1.17,0,0x444752,0x131924,0x777d84),{color:dark,first:true})
 }
 const hand=arm+(s>0?'c11':'c10')
 stamp(hand,'へ','手背白线',[s*7.21,.91,0],[s*-7.5,s*90,0],dotline(5.34,s),{color:pink})
 mold(hand,[s*7.32,.4,s*3.87],[s*-7.5,s*90,0],stud(.546),{color:pink})
}


function trunkLabels(){
 for(let s of [-1,1]){
 const id=s<0?'body-a2':'body-a3'
 stamp(id,'な','胸甲前侧黑底警示',[s*16.64,.46,15.102],zero,strip(),{color:red})
 stamp(id,'な','胸甲后侧黑底警示',[s*16.74,.41,-12.252],[0,180,0],strip(),{color:red})
 mold(id,[s*17.82,4.91,14.74],[-15,0,0],recess(1.01,2.6,0,0x932739,0x491526,0xed6877),{color:red})
 mold(id,[s*18.24,-6.65,14.37],[9,0,0],stud(.681,0x9e3549),{color:red})
 const logo=s>0?new Art().inset(badge(.95),-2.47,.61).word('ZEONIC',.55,.61,4.49,.67).inset(microRows(5.44,.816,3),0,-.64):new Art().word('ZAKUII',0,.56,5.22,1.21).word('MS - 06S',0,-.499,5.25,.51).inset(microRows(5.12,.471,2),0,-1.18)
 stamp(id,s>0?12:13,'侧胸 · '+(s>0?'ZEONIC':'ZAKU II'),[s*20.57,-8.2,.43],[0,90*s,0],logo,{color:red})
 const gun=0x3a404a
 for(const [y,z,an,ax] of [[7.21,13.99,19,-18],[8.91,13.14,29,-17]]){
 mold('body-a22',[s*8.82,y,z],[-an,10*s,ax*s],recess(2.37,.514,0,0x292c33,0x0c1016,0x878f96),{color:gun})
 }
 mold('body-a22',[s*7.91,10.1,12.31],[-45,9*s,0],recess(2.16,.756,0,0x424950,0x161923,0x959ca5),{color:gun})
 mold('body-a10',[s*6.94,-14,17.09],zero,recess(.388,2.73,0,0x6b2333,0x481527,0xd9606a),{color:red})
 }
 stamp('body-a23',14,'舱门横线',[-9.59,2.06,15.07],[-5,-5,0],microRows(2.53,.58,2),{color:0x2d313a})
 stamp('body-a3','け','舱门黄色箭头',[14.71,-7.06,14.37],[10,0,0],lines('け',milk,3.89),{color:red})
 stamp('body-a10','さ','腹部导管白色警告',[0,-14,17.09],zero,lines('さ'),{color:red})
 const unit=new Art().word('ZAKUII',0,.676,5.41,1.364,carbon).word('MS - 06S',0,-.774,9.77,1.039,carbon)
 stamp('pack-l2',16,'ZAKU II · MS-06S',[0,8.769,-11.61],[-21,180,0],unit,{color:bag,depth:[-.74,.42]})
 const names=new Art().word('C. AZNABLE',-1.43,.584,3.77,.462,carbon)
 names.word('CUSTOM',2.033,.584,2.46,.452,carbon).inset(microRows(6.58,.92,3,carbon),0,-.347)
 stamp('pack-l2',17,'机师名与背包铭文',[0,4.981,-12.153],[0,180,0],names,{color:bag})
 stamp('pack-l2','ち','排气口黄点警示',[0,2.17,-12.153],[0,180,0],grow(danger('ち'),.889),{color:bag})
 for(let s of [-1,1]){
 const side='pack-'+(s>0?'l1':'l3')
 mold('pack-l2',[s*6.11,4.06,-12.153],[0,180,0],recess(.421,2.21,0,0xad382b,0x60212a,0xfc7953),{color:bag})
 stamp(side,'う','背包侧面黄黑警示',[s*12.695,4.01,-3.21],[0,90*s,0],hazard(),{color:bag})
 stamp(side,s>0?'ぬ':'ね','背包侧面黄点',[s*12.695,-5.23,-5.64],[0,90*s,0],grow(danger(s>0?'ぬ':'ね'),.84),{color:bag})
 }
}


function headLabels(){
 // Kana み belongs to the pink disk on A6, not on the outside of the visor.
 const eye=parts.find(p=>p.id==='head-a6')
 eye.seals=[{id:eye.id,code:'み',name:'单眼粉色圆贴',layer:1,xyz:[0,0,9.05],orientation:[0,0,1]}]
 stamp('head-b5','う','头盔后方黄黑带',[0,3.65,-9.582],[-12,180,0],grow(hazard(),.857),{color:pink,first:true})
 for(let s of [-1,1]){
 const yaw=s*70.29
 const small=new Art().inset(microRows(2.76,.53,2,carbon),0,-.248)
 for(const k of [-.99,-.63])small.rect(k,.479,.113,.679,carbon,0,-19)
 stamp('head-b5','こ','头盔侧面双斜线',uv(10.31,10.44,3.75,.981,yaw),[-17,yaw,0],small,{color:pink,first:true})
 mold('head-b5',uv(9.02,9.12,6.21,.638,s*143.1),[-34,s*143.1,0],stud(.784),{color:pink,first:true})
 mold('head-b5',uv(10.56,10.64,2.63,1.04,s*43),[-6,s*43,0],recess(.98,.59,0,0xcf695f,0xa85648,0xffab99),{color:pink,first:true})
 stamp('head-b9','い','面罩两侧小字',uv(10.45,10.56,-3.13,.237,s*49.5),[0,s*57,0],new Art().word('CAUTION',0,0,2.38,.343,carbon),{color:pink,first:true})
 }
}


function skirtLabels(){
 const slot=(w,h,r)=>recess(w,h,r,0x962739,0x461427,0xe47881)
 for(let s of [-1,1]){
 const id=s>0?'waist-a18':'waist-a17'
 const loc=(x,y,z)=>join(mat([s*10.5,1.68,15.73],[-12,s*13,s*5]),shift([s*x,y,z]))
 const upper=s>0?'し':'つ'
 stamp(id,upper,'前裙上侧白色小字',loc(1.58,8.98,1.06),null,lines(upper,milk,3.52),{color:red})
 stamp(id,s>0?'た':'そ','前裙下侧白点线',loc(-2.41,-9.59,.973),null,lines(s>0?'た':'そ',milk,3.59),{color:red})
 mold(id,loc(3.85,-9.61,.786),null,slot(1.01,2.73,s*23),{color:red})
 const side=s>0?'waist-a11':'waist-a12'
 const flank=s>0?'つ':'し'
 stamp(side,flank,'侧裙前上缘白色小字',uv(21.25,17.77,9.91,0,s*51),[-20,s*46.3,-s*5.83],lines(flank,milk,3.34),{color:red})
 for(let k of [1,-1]){
 const a=s*(k>0?52.5:128.33)
 const center=uv(27.21,21.63,-4.46,0,a)
 const code=k>0?(s>0?'せ':'す'):(s>0?'す':'せ')
 stamp(side,code,'侧裙'+(k>0?'前缘':'后缘')+'白字',center,[-18,a+s*(k>0?-6:6),-11*s*k],lines(code,milk,3.33),{color:red})
 mold(side,uv(28.18,22.44,-7.14,0,a),[-17,a+s*(k>0?-6:6),-14*s*k],slot(.99,2.547,-s*k*8),{color:red})
 }
 stamp(side,'ほ','侧裙挂点上方',[21.62*s,8.78,-1.996],[-22,95*s,0],lines('ほ',milk,3.93),{color:red})
 const code=s<0?'た':'そ'
 stamp('waist-a19',code,'后裙下方小字',[s*12.27,-8.21,-20.35],[-10,s*166,14*s],lines(code,milk,3.63),{color:red})
 mold('waist-a19',[s*15.36,-7.53,-19.4],[-12,s*160,0],slot(.974,2.634,-s*26),{color:red})
 }
 stamp('waist-a19','と','后裙上缘白字',[-5.81,10.34,-16.53],[-15,-167,0],lines('と',milk,3.88),{color:red,depth:[-.89,.79]})
 stamp('waist-a16','ほ','后裙盖板白字',[0,3.82,-19.777],[0,180,0],lines('ほx',milk,4.08),{color:red})
 stamp('waist-a19','ほ','后裙挂口白字',[-4.474,-4.22,-20.65],[-9,183,0],lines('ほ',milk,4.67),{color:red})
}


function interiorAndGear(){
 const warningSign=new Art().circ(0,0,1.199,harvest,0,0,42).circ(0,0,.185,carbon,1)
 for(let j=0;j<3;j++){
 const sector=[]
 for(let i=0;i<11;i++){
 const a=D*(120*j+i*6-30)
 sector.push([1.13*sin(a),1.13*cos(a)])
 }
 for(let i=10;i>=0;i--){
 const a=D*(120*j+i*6-30)
 sector.push([.31*sin(a),.31*cos(a)])
 }
 warningSign.poly(sector,carbon,1)
 }
 stamp('body-f19','む','反应炉 · 两种标识择一',[0,-7.816,0],[-90,0,0],warningSign,{color:frame,depth:[-.12,.11]})
 stamp('body-f27',21,'背包内侧白色警示',[0,11.14,-10],[0,180,0],grow(caution(3.17,milk,'CAUTION',3),.78),{color:frame})
 for(let s of [-1,1]){
 const leg=(s>0?'left':'right')+'-leg-'
 const emergency=new Art().rect(1.48,.19,.411,1.47,carbon).rect(1.48,.19,1.364,.411,carbon).rect(1.48,-.918,.541,.13,carbon)
 emergency.inset(microRows(2.36,1.66,4,carbon),-.911,0)
 stamp(leg+'h20',24,'大腿内架十字标志',[s*8.675,75.85,-.42],[0,s*90,0],emergency,{color:frame,depth:[-.04,.04]})
 stamp(leg+(s>0?'i18':'i19'),9,'小腿内架白字',[s*9.065,47.22,-.13],[0,s*90,0],microRows(4.92,1.22,3),{color:frame,depth:[-.04,.04]})
 }
 const drum=new Art().word('120mm',0,.533,4.611,.816).word('100',.807,-.546,2.575,.849)
 for(let s of [-1,1])drum.rect(-1.279,-.529,.81,.129,milk,0,45*s)
 stamp('machine-j8',20,'弹鼓 · 120mm × 100',[-4.19,5.08,2.62],[-90,0,0],drum,{color:frame})
 stamp('machine-j8',28,'弹鼓方向三角',[0,5.08,7.726],[-90,0,0],grow(footArrow(signal),.804),{color:frame})
 const caliber=new Art().word('280mm BAZOOKA',0,.754,17.384,1.163).inset(badge(1.67),-7.51,-.728).inset(microRows(14.24,1.114,3),1.15,-.664)
 stamp('bazooka-j20',11,'280mm BAZOOKA',[4.39,0,-34.52],[0,90,0],caliber,{color:frame})
 for(let s of [-1,1]){
 stamp('bazooka-j19',28,'炮口方向三角',[s*4.863,-1.16,70.78],[12,s*90,-s*90],grow(footArrow(signal),.846),{color:frame})
 stamp('service-i10',22,'升降台 · KEEP OUT',[s*4.91,9.025,1.03],[-90,0,90],new Art().word('KEEP OUT',0,0,5.74,1.08),{color:frame})
 }
}
