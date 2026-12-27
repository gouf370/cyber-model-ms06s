import {T,PI,D,sin,cos,sqrt,abs,pow,V,zero,X,Y,Z,pink,red,deep,bag,black,dark,frame,edge,steel,shadow,line,white,lens,glass,shift,mat,join,spin,align,at,mirrored,polar,unit,piece,sub,ink,put,box,ball,cyl,rod,path,ring,lathe,socket,panel,grid,skin,loft,bolt,jet,hose} from './form.js'
import {palm} from './arm.js'
import {pilot} from './body.js'
const bench=k=>k.focus==='machine'||k.set?.length===1&&k.set[0]==='machine'||k.only?.startsWith('machine-')
const gunBase=k=>bench(k)?mat(zero,[0,90,0]):join(palm(-1,k),mat([1.62,-1.39,1.25],[0,0,-9]),mat(zero,[111+k.elbow*6.5,0,4]))
export function machine(){
 const g=unit('machine','扎古机枪','MACHINE GUN',12,17,[-96,-2,32],[153,18],'machine')
 const P=(code,name,dir,opt={})=>piece(g,code,name,dir,{base:gunBase,joint:'右手握把 · 枪身前后插接',...opt})
 let p=P('J5','机枪机匣',[0,0,0])
 cyl(p,frame,[0,9.71,9.1],3.78,26.8,Z)
 socket(p,dark,[0,9.71,-3.24],4.32,2.16,Z)
 box(p,frame,[0,11.12,6.92],[5.26,5.81,21],.53)
 for(let u of [-1,1]){
 box(p,dark,[u*3.64,9.52,9.76],[.61,1.59,16.4],.26)
 box(p,edge,[u*3.94,9.52,13.91],[.54,1.03,8.44],.18)
 bolt(p,[u*3.91,9.73,4.48],.84,[u,0,0],edge,true)
 }
 for(let z of [10.41,21.1])ring(p,edge,[0,9.71,z],3.77,.19)
 p=P('J11','弧形枪托',[0,0,-25])
 panel(p,frame,[0,9.71,0],[[3.82,2.31],[9.76,2.17],[21.41,1.52],[23.46,2.03],[29.31,11.61],[30.69,11.46],[29.14,-4.55],[30.12,-9.22],[27.47,-9.75],[25.22,-8.62],[23.16,-4.01],[21.18,-3.16],[9.44,-2.01],[3.82,-1.96]],4.13,.38,[0,90,0])
 for(let u of [-1,1]){
 path(p,shadow,[[u*2.08,9.68,-6],[u*2.08,9.67,-12],[u*2.08,8.91,-22.61],[u*2.08,6.76,-26.14]],.41)
 box(p,edge,[u*2.14,9.68,-5.21],[.58,3.79,1.74],.16)
 }
 p=P('J6','握把与护圈',[0,-16,0])
 panel(p,frame,zero,[[5.89,6.49],[4,4.04],[3.68,-4.75],[1.21,-8.22],[-8.83,-8.22],[-29.86,-3.07],[-33.51,-2.9],[-33.69,3.32],[-30.19,4.03],[-29,6.7],[-18.3,6.7],[-17.32,7.31],[4.31,7.31]],3.6,.23,[0,90,0],[[[-1.43,4.69],[-2.17,-3.29],[-1.7,-6.22],[-8.31,-6.22],[-26.94,-1.65],[-27.7,1.62],[-21.62,2.3],[-19.8,4.69]]])
 for(let i=0;i<4;i++)box(p,dark,[0,2.2-i*1.8,-.68],[4.16,.84,4.6],.27,[0,0,0])
 box(p,frame,[0,6.3,13.5],[5.1,2.61,23.71],.51)
 cyl(p,edge,[0,.1,31.45],1.41,6,Y)
 p=P('J15','折叠前握把',[0,-11,18],{base:k=>join(gunBase(k),spin([0,0,31.45],[0,k.grip*83,0])),joint:'J6 下方纵轴'})
 box(p,frame,[0,0,39.18],[3.8,2.82,17.71],.51)
 for(let i=0;i<7;i++)box(p,dark,[0,-1.35,36.9+i*1.47],[3.42,.22,.41],.045)
 p=P('J18','机枪长枪管',[0,0,32])
 lathe(p,frame,[0,9.71,0],[[0,20],[3.45,20],[3.45,46.26],[3.96,46.6],[3.96,51.17],[2.19,51.54],[2.19,57.17],[2.5,57.51],[2.5,59.62],[2.08,59.84],[2.08,61.96],[2.46,62.38],[1.85,73.13],[1.28,73.13],[1.28,63],[0,63]],Z)
 for(let i=0;i<11;i++)ring(p,dark,[0,9.71,23.7+i*2.17],3.39,.15)
 for(let u of [-1,1]){
 box(p,dark,[u*3.3,9.71,35.18],[.65,1.27,22.21],.15)
 box(p,shadow,[u*1.99,9.71,70],[.35,.61,6.23],.13,[-.2,-u*3,0])
 }
 cyl(p,black,[0,9.71,70],1.29,.3,Z)
 const sight=k=>join(gunBase(k),spin([-3,10,21.83],[k.scope*-32,0,0]))
 p=P('J16','机枪瞄准镜',[-12,14,8],{base:sight})
 cyl(p,frame,[0,9.71,23.4],3.91,2.4,Z)
 box(p,frame,[-3.98,13.23,22.94],[1.57,10.06,2.23],.31)
 cyl(p,frame,[-3.96,17.16,22.92],1.65,9,Z)
 socket(p,frame,[-3.96,17.16,26],2.6,4.72,Z,.74)
 ring(p,edge,[-3.96,17.16,27.46],2.57,.19)
 p=P('A5','机枪透明镜片',[-12,14,19],{base:sight})
 cyl(p,0x6e9fa5,[-3.96,17.16,28.03],1.83,.37,Z)
 ball(p,glass,[-3.96,17.16,28.22],1.71,1.71,.43)
 const drum=k=>k.drum&&!bench(k)&&!k.bazooka?mat([0,99,-22.35],[-90,0,0]):join(gunBase(k),shift([0,14.23,10.04]))
 p=P('J7','弹鼓底盘与弹列',[0,15,0],{base:drum,joint:'机匣上方或后裙挂点'})
 cyl(p,frame,zero,9.24,1.26);socket(p,dark,[0,2,0],2.96,3.01)
 for(let j=0;j<28;j++){
 const a=j/28*360
 rod(p,frame,polar(a,3.01,1.3),polar(a,8.96,1.3),.31,.73,10)
 }
 p=P('J8','弹鼓盖',[0,29,0],{base:drum,joint:'J7 顶面卡合'})
 socket(p,frame,[0,2.33,0],9.72,4.62,Y,.65,48)
 cyl(p,frame,[0,4.7,0],9.71,.76,Y,9.5,48)
 for(let j=0;j<28;j++)sub(p,mat(zero,[0,j*360/28,0]),()=>box(p,frame,[0,2.39,9.71],[1.68,4.02,.24],.08))
 box(p,edge,[0,5.19,0],[.64,.4,12.55],.15)
 box(p,edge,[0,5.19,1.33],[7.93,.42,.63],.15)
}
export function bazooka(){
 const g=unit('bazooka','扎古火箭筒','BAZOOKA',13,18,[0,-52,-61],[166,14],'bazooka')
 const base=k=>mat([0,111.81,-26.55],[0,90,0])
 const P=(code,name,dir,opt={})=>piece(g,code,name,dir,{base,joint:'后裙挂架 · 分段筒身插接',...opt})
 let p=P('J10','主握把与套筒',[0,-12,0])
 cyl(p,dark,zero,5.01,19,Z)
 panel(p,frame,zero,[[-9,-3.31],[6.5,-3.01],[7,-7.61],[9.13,-17.6],[7.23,-20.61],[-7.07,-20.2],[-6.44,-17.78],[-6.3,-8.64]],4.07,.36,[0,90,0],[[[-4.98,-7.11],[.7,-7.11],[3.07,-17.51],[2.61,-18.39],[-5.12,-18.21]]])
 for(let i=0;i<4;i++)box(p,dark,[0,-10.62-i*1.67,-5.77-i*.34],[4.62,.83,4.17],.17)
 for(let j of [1,2]){
 const u=j===1?-1:1
 p=P('J'+j,j===1?'后机匣':'前机匣',[0,0,14*u])
 cyl(p,frame,[0,0,u*10.16],5.58,19.93,Z)
 cyl(p,edge,[0,0,u*20.78],5.61,1.86,[0,0,u],4.59)
 for(let v of [-1,1]){
 box(p,dark,[v*5.46,0,9.14*u],[.34,1.53,8.73],.15)
 bolt(p,[v*5.5,-.3,14.43*u],.86,[v,0,0],edge)
 }
 }
 p=P('J19','扩口炮管',[0,0,33])
 lathe(p,frame,zero,[[4.57,20],[4.57,64],[4.82,70],[5.68,77],[6.19,79.67],[6.09,80.52],[5.31,80.52],[4.19,71],[3.59,64],[3.59,20],[4.57,20]],Z)
 for(let z of [22.63,76.8])ring(p,edge,[0,0,z],z>70?5.68:4.57,.12)
 p=P('J20','后段炮管',[0,0,-25])
 cyl(p,frame,[0,0,-40.24],4.39,40.72,Z)
 ring(p,dark,[0,0,-51.3],4.33,.14)
 p=P('J4','四联尾口',[0,0,-43])
 for(let i=0;i<4;i++){
 const a=i*PI/2
 jet(p,[2.67*cos(a),2.67*sin(a),-58.34],2.64,[0,0,-1],11.6)
 }
 p=P('J17','折叠式前握把',[0,-18,13])
 cyl(p,frame,[0,-5.46,15.28],2.21,5.31,X)
 box(p,frame,[0,-12.79,15.73],[3.63,14.28,4.21],.65,[-5,0,0])
 for(let j=0;j<5;j++)box(p,dark,[0,-10.18-j*1.63,15.5+j*.14],[3.97,.66,4.28],.11)
 const scope=k=>join(base(k),mat(zero,[0,0,k.sight*90-90]))
 p=P('J14','瞄具转轴',[0,9,0],{base:scope})
 box(p,frame,[0,6.2,0],[3.6,5.65,5],.55)
 p=P('J3','火箭筒瞄具',[0,19,0],{base:scope})
 cyl(p,frame,[0,10,0],4.08,10.62,Z)
 ring(p,edge,[0,10,1],4.03,.3)
 socket(p,dark,[0,10,6.1],4,2.04,Z,.85)
 p=P('A7','透镜',[0,19,10],{base:scope})
 cyl(p,0x82a5bb,[0,10,6.66],3.26,.5,Z)
 ball(p,glass,[0,10,6.78],3.25,3.25,.47)
 p=P('J9','瞄具翻盖',[0,19,19],{base:k=>join(scope(k),spin([0,14.22,7.48],[-k.cover*130,0,0])),joint:'瞄具上缘横轴'})
 cyl(p,frame,[0,10,7.63],3.87,.85,Z)
 cyl(p,edge,[0,14.01,7.45],.79,5,X)
 box(p,frame,[0,12.81,7.68],[2,3.51,1],.3)
}
export function axe(){
 const g=unit('axe','热能斧','HEAT HAWK',14,18,[52,-12,44],[75,10],'axe')
 let p=piece(g,'J13','侧裙挂扣',[0,0,-10],{base:mat([25.7,106,0]),joint:'左侧裙甲挂点'})
 cyl(p,frame,zero,1.46,5.72,X)
 socket(p,frame,[2.9,0,0],2.56,3.16,[0,1,-1],.86)
 p=piece(g,'J12','热能斧本体',[12,0,0],{base:mat([29.35,104.4,0],[0,90,68]),joint:'J13 夹持 · 单件成型'})
 cyl(p,frame,[0,-7,0],1.24,52)
 cyl(p,frame,[0,-12.33,0],1.89,13.54)
 box(p,shadow,[0,-12.01,1.79],[.56,9,.32],.04)
 socket(p,frame,[0,-29.58,0],1.96,3.14)
 cyl(p,edge,[0,-32.48,0],.39,3.05,Y,1.44)
 const blade=[[0,9],[4.68,9],[4.59,2.3],[9.26,-1.9],[11.76,4],[13.16,10.51],[13.39,16.91],[12.6,22.63],[10.37,28.77],[5.36,25.87],[5.97,18.56],[0,17.81]]
 panel(p,frame,zero,blade,2.27,.23)
 for(let u of [-1,1]){
 for(let j=0;j<5;j++)cyl(p,edge,[4.45+1.94*(j%2),10.19+1.55*j,1.14*u],.66,.27,Z)
 box(p,dark,[0,13.48,u*1.47],[4.03,5.62,1.39],.31);bolt(p,[0,13,u*2.25],1.36,[0,0,u],frame,true)
 }
 const curve=new T.CatmullRomCurve3([[0,17,0],[0,23,0],[-3.64,26.4,0],[-7,23.1,0],[-6,17,0],[-4,7,0],[-1,6,0]].map(V))
 for(let i=0;i<27;i++)rod(p,frame,curve.getPointAt(i/27).toArray(),curve.getPointAt((i+.95)/27).toArray(),1,.94,12)
}

export function liftNodes(v){
 const pts=[[0,15,-12]]
 for(let j=0;j<3;j++){
 const L=j===1?56:43,angle=(j===1?173-54*v:8+56*v)*D
 pts.push(V(pts[j]).add(V([0,L*sin(angle),L*cos(angle)])).toArray())
 }
 return pts
}
export function lift(){
 const g=unit('service','整备升降台','LIFT',15,19,[108,0,36],[102,15],'service')
 const root=mat([7.7,0,49],[0,180,0])
 const P=(code,name,dir,opt={})=>piece(g,code,name,dir,{base:root,joint:'底盘与三段折臂',...opt})
 let p=P('I9','底盘',[0,-8,0])
 box(p,dark,[0,4.04,0],[14.93,3.6,27.51],.97)
 for(let u of [-1,1])cyl(p,edge,[0,3.77,11.12*u],1.12,20.48,X)
 p=P('I10','升降台车身',[0,0,0])
 box(p,frame,[0,6.91,0],[15.16,4.23,29.21],1.21)
 cyl(p,frame,[0,8.77,-12],7.51,4.82);ring(p,edge,[0,10.66,-12],6.91,.29,Y)
 box(p,frame,[0,12.61,-12],[9.11,5.36,10.84],.74)
 for(let u of [-1,1]){
 box(p,frame,[u*10,1.32,0],[4,1.92,8.31],.29)
 cyl(p,frame,[u*9.63,6.1,0],1.21,9.76)
 for(let v of [-1,1])sub(p,mat([u*8.76,3.8,v*11.12],[0,0,90]),()=>loft(p,frame,[[-2.16,4.41,4.41],[2.16,4.41,4.41]],{a:0,b:180,t:.61,n:16,mod:([x,y,z])=>[x,y,z]}))
 }
 p=P('I8','前支腿',[0,2,13])
 box(p,frame,[0,6.52,16.52],[4.67,11.92,3.85],.42)
 for(let y of [1.17,12.4])box(p,frame,[0,y,16.52],[12.63,2.28,5.84],.52)
 for(let u of [-1,1])for(let v of [-1,1]){
 p=P('I21',(u>0?'左':'右')+(v>0?'前轮':'后轮'),[u*16,-3,v*4],{id:'service-wheel-'+(u>0?'l':'r')+(v>0?'f':'b')})
 cyl(p,frame,[u*9.07,3.68,v*11.12],3.66,3.31,X)
 ring(p,dark,[u*10.67,3.68,v*11.12],2.21,.18,X)
 bolt(p,[u*10.75,3.68,v*11.12],1.82,[u,0,0],edge)
 }
 for(let j=0;j<3;j++){
 const base=k=>{
 const nodes=liftNodes(k.lift)
 return join(root,mat(nodes[j],align(V(nodes[j+1]).sub(V(nodes[j])).toArray(),Z)))
 }
 const L=j===1?56:43
 p=P(j===1?'I6':'I5',['下层折臂','中层折臂','上层折臂'][j],[j%2===1?-8:9,10+j*7,0],{base,id:'service-arm-'+j})
 box(p,frame,[0,0,L*.5],[6.01,4.52,L],.43)
 for(let u of [-1,1]){
 for(let i=1;i<14;i++)box(p,j===1?dark:edge,[u*2.99,0,L*i/14],[.25,4.12,.38],.08)
 if(j===1)box(p,dark,[u*3.12,0,L*.5],[.26,2.41,L-4],.12)
 }
 cyl(p,frame,zero,2.97,8.06,X)
 for(let u of [-1,1])bolt(p,[u*4.1,0,0],1.22,[u,0,0],edge)
 if(j===1){
 p=P('I7','中层加强梁',[-19,15,0],{base})
 box(p,frame,[0,2.28,L*.5],[4.71,.66,L-2],.19)
 }
 }
 const base=k=>join(root,shift(liftNodes(k.lift).at(-1)))
 p=P('I4','平台托架',[0,25,0],{base});cyl(p,frame,zero,3.11,10.24,X)
 box(p,frame,[0,2.03,0],[14.61,2.84,11.7],.42)
 p=P('I3','整备平台',[0,35,0],{base})
 box(p,frame,[0,4.32,0],[16.49,2.74,14.22],.4)
 for(let j=-3;j<=3;j++)box(p,edge,[j*1.91,5.7,0],[.23,.25,12.72],.07)
 for(let u of [-1,1]){
 p=P('I2',u>0?'左扶手':'右扶手',[u*15,39,0],{base,id:'service-rail-'+(u>0?'l':'r')})
 const x=u*7.61
 path(p,frame,[[x,4.35,-2.71],[x,8.3,-2.71],[x,10,-5.61],[x,13.73,-5.61],[x,14,-5.34],[x,14,5.3],[x,13.66,5.62],[x,10,5.62],[x,8.3,2.71],[x,4.35,2.71]],.55)
 }
 p=P('E2','站姿驾驶员',[0,52,0],{base:k=>join(base(k),shift([0,16.11,0])),step:16,page:20,joint:'平台上方示意站位'})
 pilot(p,false)
}
