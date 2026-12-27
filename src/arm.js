import {T,PI,D,sin,cos,sqrt,abs,pow,V,zero,X,Y,Z,pink,red,deep,bag,black,dark,frame,edge,steel,shadow,line,white,lens,glass,shift,mat,join,spin,align,at,mirrored,polar,unit,piece,sub,ink,put,box,ball,cyl,rod,path,ring,lathe,socket,panel,grid,skin,loft,bolt,jet,hose} from './form.js'
import {bore} from './form.js'
export function upper(s){return mat([s*31.4,148,.1],[0,s*4,s*15])}
export const lower=(s,k)=>join(upper(s),mat([0,-25,0],[s<0?-21-k.elbow*53:-14-k.elbow*53,s*6,-s*4]))
export const palm=(s,k)=>join(lower(s,k),mat([0,-28.7,0],[0,0,0]))
export function arms(s){
 const r=s<0,side=r?'右':'左',g=unit(r?'right-arm':'left-arm',side+'臂与手掌',r?'RIGHT ARM':'LEFT ARM',r?3:4,r?9:12,[s*47,2,5],[s*46,12])
 let base=upper(s),page=g.page
 const P=(code,name,dir,inside=true,opt={})=>piece(g,code,name,dir,{base,page,inside,side,joint:'肩轴与肘部连杆',...opt})
 let p=P('PC15','肩部轴套',[s*-13,0,0])
 socket(p,dark,[-3*s,0,0],3.76,7.42,X,1.04)
 p=P('G13','肩关节座',[0,6,0])
 box(p,frame,zero,[10.53,11,10],1.22)
 p=P('G34','肩部转轴',[s*12,10,0])
 cyl(p,edge,[s*5,0,0],2.18,9,X);ball(p,frame,[s*9,0,0],2.56)
 for(let u of [-1,1]){
 p=P('G'+((r?39:35)+(u<0?1:0)),u>0?'肩部前盖':'肩部后盖',[0,3,u*14])
 cyl(p,frame,[0,0,5.19*u],6.1,2.9,Z)
 ring(p,dark,[0,0,6.64*u],4.31,.27,Z)
 bolt(p,[0,0,6.74*u],2.86,[0,0,u],edge,true)
 for(let i=0;i<8;i++)sub(p,mat([0,0,u*6.58],[0,0,45*i]),()=>box(p,edge,[0,4.25,0],[.53,.86,.33],.08))
 box(p,frame,[0,-4.84,4.52*u],[10.25,4.6,3.2],.49)
 }
 p=P('PC14','上臂回转套',[0,-3,-12])
 socket(p,dark,[0,-8.61,0],3.31,4.55)
 p=P(r?'G21':'G20','上臂后骨架',[0,-2,-17])
 box(p,frame,[0,-12.63,-2.31],[8.79,9.11,4.19],.62)
 p=P(r?'G23':'G22','上臂前骨架',[0,1,15])
 box(p,frame,[0,-12.63,2.46],[8.79,9.11,4.46],.56)
 cyl(p,edge,[0,-10.7,0],3.89,5.31,Y)
 for(let i=0;i<3;i++)box(p,dark,[0,-11.2-i*1.62,4.69],[6.4,.71,.61],.1)
 for(let u of [-1,1]){
 p=P('G'+((r?16:14)+(u===1?1:0)),'肘部双轴夹板'+(u===s?' · 外':' · 内'),[u*14,1,0])
 box(p,frame,[u*2.25,-22,0],[3.75,6.46,7.62],.52)
 for(let y of [-19,-25]){
 cyl(p,frame,[u*2.25,y,0],4.48,3.87,X)
 socket(p,shadow,[u*4,y,0],2.31,1,X,.71)
 bolt(p,[u*4.21,y,0],1.54,[u,0,0],frame,true)
 }
 }
 base=k=>lower(s,k)
 p=P(r?'G18':'G19','前臂连杆',[0,-5,0])
 box(p,dark,[0,-2.64,0],[3.86,8.26,7.46],.83)
 cyl(p,edge,zero,2,9.52,X)
 p=P(r?'G28':'G27','前臂骨架',[0,-5,10])
 loft(p,frame,[[-20.72,4.5,4],[-13,5.55,5.26],[-9,6.17,6.47],[-5.72,5.6,5.3]],{n:24,exp:.63})
 for(let j=0;j<4;j++)box(p,dark,[0,-10.5-1.76*j,5.67-j*.24],[7.28,.76,1],.12)
 for(let u of [-1,1])cyl(p,edge,[u*3.27,-13.75,3.66],.41,13)
 p=P(r?'G26':'G25','前臂背梁',[0,-6,-13])
 box(p,frame,[0,-12.4,-4],[7.29,12.5,3.97],.48)
 base=upper(s)
 p=P('C8','肩部方形外甲',[s*17,7,0],false)
 // shoulder frame open to the top and outer side
 for(let u of [-1,1]){
 const outline=[[-7.22,-6.77],[-6.69,-7.27],[6.68,-7.27],[7.22,-6.71],[7.22,6.69],[6.69,7.24],[-6.64,7.24],[-7.22,6.7]]
 panel(p,pink,[0,0,u*7.08],outline,2.62,.65,zero,[],true)
 }
 // The G35–42 brackets pass up through C8. The middle of its roof stays open.
 for(let u of [-1,1]){
 box(p,pink,[0,7.08,u*5.25],[15.59,1.62,3.11],.20)
 box(p,pink,[s*7.04,4.69,u*4.91],[1.63,4.69,2.09],.187)
 }
 box(p,pink,[-s*6.34,7.09,0],[2.91,1.64,7.67],.209)
 for(let u of [-1,1])box(p,pink,[u*7,-5.68,0],[1.88,4.36,12.12],.34)
 page=12
 p=P('C9','肩甲封边',[s*-16,8,0],false,{page:r?12:13})
 box(p,pink,[0,-7.27,0],[13.64,1.46,11.37],.24)
 for(let u of [-1,1])box(p,pink,[s*-6.91,-1.09,u*5.64],[1.98,12,1.11],.34)
 for(let u of [-1,1]){
 p=P(u<0?'C6':'C7',u<0?'上臂后装甲':'上臂前装甲',[0,0,u*23],false)
 loft(p,pink,[[-21.04,5.28,5.34],[-20.75,5.52,5.54],[-16.84,5.89,5.82],[-13.77,6.07,6.04],[-9.02,6.23,6.15],[-8.67,5.91,5.87]],{a:u<0?90.000001:-89.999999,b:u<0?269.999999:89.999999,exp:.245,n:36,t:1.07,mod:([x,y,z],a,j)=>[x,y+(j<2&&abs(x)<4.33?4.19:0),z]})
 }
 base=k=>lower(s,k)
 p=P('A26','肘后护板',[0,0,-21],false)
 loft(p,dark,[[-9,3.54,1.18,-6.28],[-6.83,4.11,2,-6.51],[1.23,4.61,2.17,-6.63],[4.82,4.51,1.52,-6.08],[5.32,4.24,1.4,-5.81]],{exp:.39,n:24})
 for(let u of [-1,1]){
 p=P(u>0?'C3':'C2','肘部圆形护盖'+(s===u?' · 外':' · 内'),[u*21,0,0],false)
 sub(p,mat([0,0,0],[0,90*u,0]),()=>{
 lathe(p,pink,zero,[[0,4.67],[5.35,4.67],[5.93,4.99],[5.94,6.3],[5.5,7.72],[4.96,8.21],[0,8.21]],Z)
 ring(p,line,[0,0,8.19],4.71,.114)
 box(p,0x743535,[0,0,8.205],[.474,9.31,.042],.016,[0,0,39*u])
 box(p,0xc66961,[0,0,8.25],[.263,9.26,.04],.016,[0,0,39*u])
 panel(p,pink,[0,0,5.81],[[-4.19,-3.49],[-3.09,-9.05],[-2.54,-10],[.53,-10.5],[4.81,-5.37],[5.15,-.58],[0,1.28]],2.21,.33)
 })
 }
 p=P('C1','前臂侧护架',[s*19,-9,-9],false,{page:r?9:12})
 for(let u of [-1,1])box(p,pink,[6.28*u,-11.63,-1.88],[1.83,17.19,6.78],.38,[0,0,-u*5.2])
 loft(p,pink,[[-12.54,6.52,6.52],[-12.29,6.78,6.82],[-7.01,7.32,7.47],[-5.81,7.32,7.48],[-4.86,7.18,7.31],[-3.74,6.41,6.69],[-3.41,6.1,6.45]],{a:-79,b:79,t:1.16,exp:.67})
 p=P('C5','前臂中段护甲',[0,-6,18],false,{page:r?9:12})
 loft(p,pink,[[-18.47,5.83,5.82],[-18.24,6.12,6.13],[-13.12,6.72,6.71],[-12.84,6.51,6.49]],{a:-84,b:84,t:1.1,exp:.64})

 p=P('C4','腕部外甲',[0,-13,10],false)
 loft(p,pink,[[-24.18,5.26,5.29],[-23.94,5.51,5.58],[-18.96,6.11,6.11],[-18.72,5.91,5.9]],{t:1.01,exp:.53})
 p=P('PC6','腕部球窝',[0,-9,-9])
 socket(p,shadow,[0,-22.18,0],4.72,4.46)
 p=P('G24','腕部垫片',[0,-15,0],true,{page:r?12:13})
 box(p,frame,[0,-24.59,0],[7.6,1.43,7.11],.58)
 base=k=>palm(s,k)
 p=P('G8','手腕球头',[0,-20,0])
 ball(p,frame,[0,4.36,0],2.56);cyl(p,edge,[0,2.6,0],1.81,4.67)
 p=P(r?'G12':'G11','掌部框架',[0,-25,0])
 box(p,frame,[s*2.59,-1.36,0],[4.66,7.54,10.73],1.23)
 box(p,dark,[s*.2,-1.17,0],[.92,4.22,4.52],.36)
 for(let j=0;j<3;j++)box(p,edge,[s*4.76,-1.76,-3.5+j*3.25],[1.1,4.75,2.18],.41)
 p=P(r?'C10':'C11','手背甲',[s*13,-21,0],false)
 panel(p,pink,[s*5.64,-1.42,0],[[-4.79,-3.06],[-3.78,-3.91],[4.04,-3.91],[5.07,-2.71],[5.07,3.11],[4.38,3.74],[-4.41,3.74],[-5.02,3.09]],3.11,.56,[s*-7.5,s*90,0],[],true)
 for(let v of [-1,1])box(p,pink,[s*3.87,-1.1,v*5.44],[2.25,6.72,.71],.2)
 p=P(r?'G6':'G7','拇指',[-s*10,-20,10])
 const thumb=mirrored(s,[[1.56,1.011,4.24],[.21,1.14,5.27],[-1.76,1.05,5.36],[-3.37,.22,4.38],[-4.77,-1.44,2.49]])
 for(let j=0;j<thumb.length-1;j++)rod(p,j===1?dark:frame,thumb[j],thumb[j+1],1.49-j*.115,1.42-j*.108,8)
 for(let j of [0,2,3]){
 const [x,y,z]=thumb[j]
 cyl(p,frame,[x,y,z],1.445-j*.089,2.36,[0,-.31,.96],1.417-j*.098,10)
 cyl(p,dark,[x,y-.37,z+1.176],.78,.16,[0,-.31,.96],.79,12)
 cyl(p,edge,[x,y-.409,z+1.27],.491,.12,[0,-.31,.96],.49,10)
 }
 box(p,frame,thumb[4],[2.26,1.99,2.11],.38,[31,s*11,-s*22])
 for(let j=0;j<4;j++){
 const z=3.72-2.45*j,kind=['食指','中指','无名指','小指'][j]
 if(j<2)p=P(j?(r?'G10':'G9'):(r?'G3':'G2'),j?'三指根部':'食指根部',[s*2,-32,10-8*j])
 const offset=[.12,0,.08,.297][j]
 const root=[s*3.05,-4.91+offset,z],hinge=[-s*.99,-6.06+offset,z]
 cyl(p,dark,root,1.326,1.94,Z,1.326,12)
 box(p,frame,[s*1.18,-5.64+offset,z],[4.13,2.07,2.19],.24,[0,0,14*s])
 box(p,shadow,[s*1.4,-6.619+offset,z],[1.51,.265,.96],.061,[0,0,14*s])
 for(let u of [-1,1])cyl(p,edge,[root[0],root[1],z+1.027*u],.696,.136,Z,.692,14)
 const f=P(r?'G5':'G4',kind+'指节',[-s*7,-36,18-10*j],true,{id:g.id+'-finger-'+j})
 // Two facets, a relieved hinge and a short pad on each curled fingertip.
 const bend=4.23-offset,centre=[-s*bend,-4.44+offset,z]
 cyl(f,dark,hinge,1.086,2.01,Z,1.093,12)
 box(f,frame,[-s*2.585,-5.23+offset,z],[3.81-offset,1.956,2.073],.236,[0,0,-s*26])
 box(f,shadow,[-s*2.985,-6.09+offset,z],[1.76,.302,.794],.118,[0,0,-s*26])
 cyl(f,dark,centre,1.108,2.036,Z,1.106,12)
 box(f,frame,[-s*(bend+.246),-3.43+offset,z],[1.984,2.54,2.027],.276,[0,0,s*10])
 box(f,dark,[-s*(bend+1.191),-3.18+offset,z],[.226,1.39,.951],.052,[0,0,s*10])
 for(const [x,y,z] of [hinge,centre])for(let u of [-1,1]){
 cyl(f,frame,[x,y,z+u*1.068],.755,.135,Z,.753,14)
 cyl(f,shadow,[x,y,z+u*1.142],.462,.065,Z,.462,12)
 cyl(f,edge,[x,y,z+u*1.181],.26,.049,Z,.264,10)
 }
 }
}


export function shoulder(s){
 const r=s<0,side=r?'右':'左',g=unit(r?'shield':'spikes',r?'右肩盾牌':'左肩刺甲',r?'SHIELD':'SPIKE ARMOR',r?3:4,r?12:13,[s*83,25,-15],r?[-94,15]:[78,12])
 const pivot=[s*9,0,0],base=k=>join(upper(s),spin(pivot,[0,0,s*(r?k.shield*-20:k.spikes*-32)]))
 const P=(code,name,dir,inside=true,opt={})=>piece(g,code,name,dir,{side,inside,base,joint:'肩部外侧球头与支臂',...opt})
 let p=P('PC2','肩甲球窝',[0,1,-12])
 socket(p,dark,pivot,3.04,4.2,Z)
 p=P('PC3','支臂转轴',[s*8,10,0])
 socket(p,frame,[s*9.96,8.63,0],2.7,5.91,Z)
 for(let u of [-1,1]){
 p=P('G'+((r?41:37)+(u<0?1:0)),u>0?'支臂前半':'支臂后半',[0,0,u*15])
 panel(p,frame,[0,0,u*2.21],[[6,0],[6,6],[-2,8.56],[-3.62,10.6],[-2.52,12],[10,11.92],[12.83,9.65],[12.83,0],[11,-2.3],[8,-2.32]].map(([x,y])=>[x*s,y]),2.3,.32)
 for(let a of [[9.51,0],[9.44,8.71],[.76,10.32]])bolt(p,[s*a[0],a[1],3.51*u],1.56,[0,0,u],edge,true)
 }
 if(r){
 const plate=k=>join(base(k),spin([-9.96,8.63,0],[0,0,-k.shield*28.5]))
 p=P('B2','L 形盾牌外板',[-20,1,0],false,{base:plate})
 // B2 is a continuous bent plate. Keep the straight runs flat, the bend
 // tangent at either end and the stamped edge chamfer a separate facet.
 const fillet=(r)=>Array.from({length:23},(_,i)=>{
 const a=i*PI/44
 return [-10.52-r*cos(a),10.38+r*sin(a)]
 })
 const shape=[[-16.64,-43.34],...fillet(6.12),[5.82,16.5],[5.82,12.09],...fillet(1.71).reverse(),[-12.23,-43.34]]
 panel(p,pink,zero,shape,23.48,.58,zero,[],true)
 p=P('B1','盾牌内侧加强框',[11,1,0],false,{base:plate})
 sub(p,mat([-11.31,-12.9,0],[0,90,0]),()=>{
 const edgeLoop=[[-10.82,-29.52],[-10.43,-30.22],[10.43,-30.22],[10.82,-29.52],[10.82,22.61],[10.31,24.23],[6,24.23],[6,16.38],[4.11,14.29],[2.92,14.28],[2.92,12.14],[2.84,11.62],[2.47,10.74],[1.97,10.31],[1.09,9.93],[0,9.79],[-1.09,9.93],[-1.97,10.31],[-2.47,10.74],[-2.84,11.62],[-2.92,12.14],[-2.92,14.28],[-4.11,14.29],[-6,16.38],[-6,24.23],[-10.31,24.23],[-10.82,22.61]]
 const die=[[-2.08,-14.17],[-1.79,-14.45],[1.79,-14.45],[2.08,-14.17],[2.08,8.13],[1.79,8.48],[-1.79,8.48],[-2.08,8.13]]
 const tail=[[-7.21,-24.36],[-8.92,-23.58],[-8.92,-19.02],[-6.53,-18.51],[-3.61,-15.92],[3.61,-15.92],[6.53,-18.51],[8.92,-19.02],[8.92,-23.58],[7.21,-24.36],[6.25,-28.37],[-6.25,-28.37]]
 const ribs=[die,tail]
 for(let s of [-1,1])ribs.push([[3.95,-14.09],[7.35,-17.43],[8.4,-17.43],[8.97,-16.87],[8.97,12.08],[8.41,12.55],[7.4,12.54],[3.95,8.48]].map(([x,y])=>[x*s,y]))
 panel(p,pink,zero,edgeLoop,1.78,.145,zero,ribs,true)
 for(let s of [-1,1]){
 ring(p,line,[s*8.11,-27,.886],.98,.085)
 cyl(p,pink,[s*8.11,-27,.87],.88,.16,Z)
 box(p,pink,[s*8.31,24.14,-.21],[5.14,1.17,2.18],.15)
 }
 })
 }else{
 // A flared opening on the torso side transitions into a curved, skirted shell.
 const make=(p,c,prof,a=-118,b=118,count=56)=>{
 if(c===pink){
 // Form the moulded, rolled rim as a continuation of the dome. Keep a
 // narrow undercut on the edge rather than closing the shoulder with a disk.
 const stations=[[-121,1.01,.12],[-120.3,1.11,.14],[-119.1,1.04,.12],[-117,.72,.098],[-114.5,.31,.056],[-110,.075,.02],...Array.from({length:53},(_,i)=>[-106+i*212/52,0,0]),[110,.075,.02],[114.5,.31,.056],[117,.72,.098],[119.1,1.04,.12],[120.3,1.11,.14],[121,1.01,.12]]
 const rows=prof.map(([x,r,h])=>stations.map(([ang,flare,toe])=>{
 const t=ang*D,f=(1-cos(t))/(1-cos(121*D))
 const end=-7.8+1.76*sin(Math.min(1,Math.max(0,(x+7.3)/24))*PI)-.53*Math.max(0,1-(x+8)/3)
 const y=h+r*cos(t)-(h+r*cos(121*D)-end)*f**4
 const k=Math.min(1,Math.max(0,(x-6)/12))
 const xlip=k*k*flare-.43*flare*Math.max(0,1-(x+8)/3)
 return [x+xlip,y+toe,r*sin(t)*(1+flare*.083)]
 }))
 skin(p,c,rows,([x,y,z],i,j)=>[x-.96*Math.max(0,(x-5)/14),y-.91*(1-Math.min(1,abs(stations[i][0])/113)**2),z*.928])
 return
 }
 const rows=prof.map(([x,r,h])=>Array.from({length:count+1},(_,i)=>{
 let t=D*(a+(b-a)*i/count)
 const y=h+r*cos(t),delta=Math.max(0,x-10)*.54*(1-cos(t))
 return [x,y-delta,r*sin(t)]}))
 skin(p,c,rows,([x,y,z])=>[x-.49,y*.933,z*.935])
 }
 const shell=k=>join(base(k),mat([2.83,.18,0],[0,-5.5,0]))
 p=P('G1','刺甲镂空内架',[9,4,0],true,{base:shell})
 for(let x of [-6.43,1.44,8.81])make(p,frame,[[x,12.23,1],[x+1.84,12.27,1]],-115,115)
 for(let i=-2;i<=2;i++)make(p,frame,[[-6.4,12.12,1],[9,12.26,1],[13.4,9.16,1],[15.98,3.31,1]],i*47-6,i*47+6,8)
 // Outer guide track and the spoke openings beneath it, visible from below.
 const arch=Array.from({length:41},(_,i)=>[4.86+10.76*Math.sin(i*PI/40),10.67*Math.cos(i*PI/40)])
 const band=[[-5.96,10.67],...arch,[-5.96,-10.67],[-5.96,-9.64],...arch.slice().reverse().map(([x,z])=>[4.86+(x-4.86)*.861,z*.904]),[-5.96,9.64]]
 panel(p,dark,[0,-4.58,0],band,1.71,.11,[90,0,0],[],true)
 for(let u of [-1,1]){
 socket(p,frame,[4.93,4.18,u*11.37],3.91,3.61,[.31,.096,u],2.18)
 box(p,frame,[10.75,-2.93,5.64*u],[1.96,2.41,5.83],.21)
 }
 box(p,dark,[14.33,-3.68,0],[1.86,1.82,1.9],.248)
 socket(p,frame,[11.94,-3.17,0],3.22,1.89,Y,1.79)
 socket(p,pink,[11.94,-3.116,0],1.426,2.31,Y,.72)
 box(p,frame,[11.34,-.1,0],[3.56,4.51,3.54],.506)
 ball(p,dark,[11.44,2.11,0],2.46)
 p=P('B12','弧形刺甲外壳',[21,15,0],false,{base:shell})
 make(p,pink,[[-8.22,14.74,.1],[-8.1,15.06,.18],[-7.83,15.17,.13],[-7.12,14.24,.24],[-5.33,13.77,.64],[-2.42,13.87,1],[2,14.28,1.42],[5.6,14.37,1.42],[8.9,13.83,1.38],[11.37,13.06,1.24],[13.47,11.79,1.19],[15.39,10.22,1.22],[16.86,7.26,1.12],[17.69,4.34,1.03],[17.98,0,1.01]])
 for(let u of [-1,1])ring(p,0xce6853,[10,2.43,13.19*u],.73,.094,[.3,.14,u])
 const seats=[[0,[13.21,11.25,0],[1.19,1,0]],[1,[5,4.4,13.64],[.31,.096,1]],[2,[5,4.4,-13.64],[.31,.096,-1]]]
 for(const [,pos,ax] of seats)bore(p,pos,ax,1.69,3.6)
 for(const [,pos,ax] of seats){
 const dir=V(ax).normalize()
 socket(p,pink,V(pos).addScaledVector(dir,-1.06).toArray(),2.05,4.14,ax,.72)
 ring(p,line,V(pos).addScaledVector(dir,1.01).toArray(),1.58,.095,ax)
 }
 for(const [j,pos,ax] of seats){
 p=P('B11',['顶部尖刺','前侧尖刺','后侧尖刺'][j],V(ax).normalize().multiplyScalar(27).toArray(),false,{base:shell,id:'spikes-b11-'+j,joint:'B12 肩甲圆座'})
 lathe(p,pink,pos,[[0,-.95],[4.78,-.95],[4.96,.64],[4.81,.97],[3.47,4.07],[3.33,4.16],[3.4,4.34],[.61,10.73],[.35,10.91],[0,10.97]],ax)
 ring(p,line,V(pos).addScaledVector(V(ax).normalize(),.34).toArray(),4.97,.12,ax)
 cyl(p,pink,V(pos).addScaledVector(V(ax).normalize(),-2.65).toArray(),1.23,4.45,ax)
 }
 }
}
