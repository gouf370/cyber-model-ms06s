import {T,PI,D,sin,cos,sqrt,abs,pow,V,zero,X,Y,Z,pink,red,deep,bag,black,dark,frame,edge,steel,shadow,line,white,lens,glass,shift,mat,join,spin,align,at,mirrored,polar,unit,piece,sub,ink,put,box,ball,cyl,rod,path,ring,lathe,socket,panel,grid,skin,loft,bolt,jet,hose,bore} from './form.js'
export function waist(){
 const g=unit('waist','腰部与裙甲','WAIST',9,16,[0,-4,0],[26,14])
 const base=mat([0,103,0])
 const adapter=piece(g,"F29","展示支架转接件",[0,-21,0],{base,step:16,page:20,show:k=>k.adapter,joint:"裆部底孔 · 支架另售"})
 socket(adapter,frame,[0,-17,0],3.2,6.1,Y,.91,8);box(adapter,frame,[0,-13.65,0],[9.65,3,5.4],.51);cyl(adapter,edge,[0,-11,0],2.1,4.5)
 const P=(code,name,dir,inside=true,opt={})=>piece(g,code,name,dir,{inside,base,joint:'髋轴与裙甲球头',...opt})
 let p=P('PC7','髋部轴套',[0,-14,0])
 socket(p,dark,[0,-3,0],5.31,12,X,2.3)
 for(let s of [-1,1]){
 p=P(s<0?'F9':'F8',s<0?'右腰框架':'左腰框架',[s*12,0,0])
 box(p,frame,[s*3.03,-.85,0],[5.92,19.27,21.82],1.33)
 socket(p,edge,[s*6.12,-3,0],5.37,2.21,X,1.04)
 for(let z of [-8,8])bolt(p,[s*6.06,.5,z],1.87,[s,0,0],dark,true)
 if(s>0){cyl(p,frame,[0,12,0],4.31,14.31);ball(p,frame,[0,18.54,0],5)}
 p=P(s<0?'F5':'F4','侧裙球头',[s*17,8,0])
 rod(p,frame,[s*4,10,0],[s*17.81,13.62,0],1.96)
 ball(p,frame,[s*17.82,13.62,0],2.27)
 }
 p=P('F7','腰部承台',[0,17,0])
 box(p,frame,[0,10.95,0],[23.68,3.83,16.53],1.19)
 socket(p,dark,[0,13.33,0],6.56,2.18,Y,2.1)
 loft(p,deep,[[10,14.62,13],[14.3,15.41,12],[16.4,13.86,11.76],[18.42,12.61,10.73]],{t:2,exp:.6})
 p=P('F15','前裙挂臂',[0,3,9])
 box(p,frame,[0,12,9.78],[24.72,3.41,3.39],.45)
 for(let s of [-1,1])ball(p,frame,[s*10.01,12.3,11.67],2.36)
 p=P('A13','腰前上盖',[0,9,15],false)
 box(p,red,[0,11,11],[8.17,8.28,6.82],.81)
 p=P('A14','中央上缘',[0,12,24],false)
 panel(p,red,[0,14.13,15.43],[[-4.13,1.23],[-3.42,-1.75],[3.42,-1.75],[4.13,1.23],[3.14,1.81],[-3.14,1.81]],3.61,.4)
 p=P('A15','中央裙甲',[0,-5,26],false)
 // A15 is a folded shell with an almost planar face and clipped edges.
 const profile=[[-15.52,3.64,3.72,9.5],[-14.4,4.37,4.91,11.63],[-10.68,4.96,6.03,13.32],[-8.44,4.97,5.51,14.36],[8.88,4.12,4.22,13.34],[9.41,3.99,4.29,13.13],[11.42,3.35,3.91,12.29]]
 const central=profile.map(([y,w,d,z])=>{
 const bevel=w*.19
 const half=[[0,y,z+d],[w-bevel,y,z+d-.063],[w,y,z+d-.86],[w,y,z-d+.87],[w-.83,y,z-d],[0,y,z-d]]
 return [...mirrored(-1,half).reverse(),...half.slice(1)]
 })
 for(let i=0;i<10;i++)grid(p,red,central.map(row=>row.slice(i,i+2)))
 for(let j of [0,-1])grid(p,red,[central.at(j),central.at(j).map(([x,y])=>[0,y,profile.at(j)[3]])],false)
 panel(p,deep,[0,-10.13,19.58],[[-2.9,-.52],[2.9,-.52],[2.49,.52],[-2.49,.52]],.224,.054,[19,0,0],[],true)
 p=P('F14','后裙铰链',[0,3,-10])
 cyl(p,frame,[0,11.31,-9.84],1.75,24,X)
 p=P('F16','后裙骨架',[0,0,-17])
 box(p,frame,[0,-.2,-13.35],[17.1,25.47,2.04],.68,[12,0,0])
 p=P('F17','武器锁扣',[0,1,-29],true,{base:k=>join(base,spin([0,1.71,-18.17],[k.bazooka&&k.gear? -88:0,0,0])),joint:'后裙中央锁扣'})
 box(p,dark,[0,7.27,-18.17],[3.41,11.11,2.26],.62)
 p=P('A16','后裙挂架盖',[0,10,-33],false,{base:k=>join(base,spin([0,1.71,-18.17],[k.bazooka&&k.gear? -88:0,0,0]))})
 box(p,red,[0,7.86,-18.86],[6.01,13.59,1.83],.36)
 box(p,shadow,[0,8.54,-19.84],[1.17,5.14,.153],.061)
 box(p,edge,[0,8.51,-19.89],[.719,4.93,.124],.05)
 box(p,deep,[0,1.81,-19.82],[2.86,1.271,.258],.239)
 cyl(p,frame,[0,1.38,-19.87],.457,1.998,X)
 p=P('A19','后裙外甲',[0,0,-24],false)
 loft(p,red,[[-16.54,28.22,21.81],[-15.92,28.26,22.1],[2.4,23.25,19.87],[12.76,19.92,16.5],[15.51,19.16,15.82]],{a:141,b:219,exp:.81,t:1.69,mod:([x,y,z],a,j)=>[x,y+(j<2?abs(x)*.39:0),z]})
 bore(p,[0,-4,-20.61],Z,1.68,3.05,6)
 panel(p,black,[0,-4,-19.3],[[-.67,-3.21],[.67,-3.21],[.67,-1.17],[1.33,-.72],[1.33,.74],[.67,1.17],[.67,3.23],[-.67,3.23],[-.67,1.17],[-1.33,.74],[-1.33,-.72],[-.67,-1.17]],.49,.063,[10,0,0],[],true)
 for(let s of [-1,1]){
 const frontBase=k=>join(base,spin([10*s,12,12],[-k.skirt*34,0,0]))
 p=P(s<0?'A17':'A18',s<0?'右前裙甲':'左前裙甲',[s*16,0,25],false,{base:frontBase})
 // Each plate is slightly convex, with a bevelled bottom lip and a sloping hem.
 sub(p,mat([s*10.5,1.68,15.73],[-12,s*13,s*5]),()=>{
 const rows=[[-13.69,4.98],[-13.16,5.54],[-12.79,5.56],[8.91,4.88],[12.49,3.28],[12.86,3.12]].map(([h,w],j)=>Array.from({length:23},(_,i)=>{
 let f=i/11-1;return [f*w,h+(j<3?f*s*1.65:0),1.13-.64*f*f+(j===0?-.41:j===5?-.257:0)-(abs(f)>.99?.211:0)]
 }))
 skin(p,red,rows,([x,y,z])=>[x,y,z-1.45])

 })
 const side={side:s<0?'右':'左',page:17,step:10,base:k=>join(base,spin([s*17.8,13.64,0],[0,0,k.skirt*s*20]))}
 p=P(s<0?'F12':'F13',side.side+'侧裙支架',[s*17,3,-6],true,side)
 box(p,frame,[s*19,7.54,0],[2.51,14.69,14.72],.71,[0,0,s*18])
 socket(p,dark,[s*17,12,0],3.21,5.07,X)
 p=P(s<0?'A12':'A11',side.side+'侧裙甲',[s*33,4,-6],false,side)
 loft(p,red,[[-9.84,28.23,22.31],[-9.24,28.63,22.75],[-2.47,26.54,21.1],[5,23.25,19.54],[11.6,20.49,17.1],[17.34,20.1,15.7],[17.98,19.62,15.25]],{a:s>0?44:-137,b:s>0?137:-44,t:1.34,mod:([x,y,z],a,j)=>[x,y+(j<2?abs(sin(a*D))*4-1.85:0),z]})
 path(p,deep,mirrored(s,[[28.07,-7.41,0],[26.52,-2.47,0],[23.3,5,0],[20.5,11.6,0],[20.16,17.34,0]]),.092)
 bore(p,[s*24.35,3.1,0],[s,.46,0],1.48,3.52,8)
 socket(p,deep,[s*23.65,3.1,0],1.72,1.13,[s,.46,0],.498)
 cyl(p,black,[s*23.54,3.1,0],1.17,.94,[s,.46,0],1.17,8)
 }
}
