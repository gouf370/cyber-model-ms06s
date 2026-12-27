import {T,PI,D,sin,cos,sqrt,abs,pow,V,zero,X,Y,Z,pink,red,deep,bag,black,dark,frame,edge,steel,shadow,line,white,lens,glass,shift,mat,join,spin,align,at,mirrored,polar,unit,piece,sub,ink,put,box,ball,cyl,rod,path,ring,lathe,socket,panel,grid,skin,loft,bolt,jet,hose,bore} from './form.js'
const footMat=s=>mat([s*32,0,0],[0,s*23,0])
export function foot(s){
 const r=s<0,side=r?'右':'左',g=unit(r?'right-foot':'left-foot',side+'脚与踝关节',r?'RIGHT FOOT':'LEFT FOOT',6,13,[s*38,-67,12],[s*38,15])
 let base=footMat(s)
 const P=(code,name,dir,inside=true,opt={})=>piece(g,code,name,dir,{base,side,inside,joint:'足底前后轴与脚踝球窝',...opt})
 let p=P('H22','脚掌底座',[0,-6,0])
 box(p,frame,[0,4.73,.32],[18.67,4.07,17],1.71)
 for(let u of [-1,1]){
 socket(p,frame,[u*7.11,6.62,-6.31],3.46,7.98,Y,1.47)
 cyl(p,shadow,[u*7.11,6.2,-6.31],2.14,1.2)
 }
 lathe(p,frame,zero,[[0,1.91],[2.29,1.91],[3.61,.95],[4.81,.82],[5.27,2.79],[0,3.31]])
 ring(p,edge,[0,1,0],4.29,.32,Y)
 p=P('PC5','踝部球窝',[0,7,0])
 socket(p,dark,[0,8.42,0],4.86,5.8,Y,1.45)
 p=P('I16','脚掌转盘',[0,13,0])
 box(p,frame,[0,8.02,.38],[14.75,3.78,14.6],1.86)
 socket(p,frame,[0,10.46,0],6.19,3.22,Y,1.77)
 for(let j=0;j<2;j++){
 const front=j===0,u=front?1:-1
 base=front?k=>join(footMat(s),spin([0,5.26,6.62],[-k.toe*18,0,0])):footMat(s)
 p=P(front?'G32':'G33',front?'前掌横轴':'后跟横轴',[0,-1,u*10])
 cyl(p,edge,[0,5.26,u*6.62],1.67,18.46,X)
 for(let v of [-1,1]){
 p=P('H'+(25+j*2+(v===1?1:0)),(front?'前掌':'后跟')+'连杆'+(v===s?' · 外':' · 内'),[v*16,0,u*13])
 box(p,frame,[v*6.27,4.68,front?12.42:-9.79],[4.13,4.16,front?12.41:7.73],1)
 box(p,frame,[v*3.11,4.22,front?18.72:-12.35],[6.25,4.48,4.28],.84)
 bolt(p,[v*8.61,5.32,u*6.51],2.29,[v,0,0],edge,true)
 rod(p,edge,[v*5.81,5.7,front?16.6:-12],[v*4.73,9.37,u*7.24],1.13)
 }
 // Shoe halves have one straight mating edge, the toes are narrower than the instep.
 const shoe=(p,c,rows,t=0)=>{
 const lines=rows.map(([y,w,d,z])=>Array.from({length:81},(_,i)=>{
 const k=i/40-1,a=Math.sign(k)*pow(abs(k),1.58)*PI/2,v=cos(a)
 const x=Math.sign(a)*pow(abs(sin(a)),.51)*w*(1-(front?.165:.05)*v**2)
 let yy=y-(front?pow(v,1.86)*Math.max(0,y-8)*.602:0)
 let zz=z+u*d*pow(v,.51)
 if(front&&c===pink&&y>=13.44){
 const opening=Math.max(0,Math.min(1,(6.03-abs(x))/.94))
 yy-=opening*Math.max(0,yy-10.23)
 zz+=opening*Math.max(0,19.07-zz)
 }
 return [x,yy,zz]
 }))
 if(front&&c===dark){
 // A20 has a low crescent relief across the toe. Build the rolled edge
 // into the sole rather than layering a stroke under the front surface.
 const lip=(d,dz)=>lines[2].map(([x,w,z],i)=>{
 const arch=Math.max(0,1-(x/6.54)**2),edge=Math.min(1,arch*6)
 const y=1.13+arch*2.27+d
 const [ax,ay,az]=lines[1][i],[bx,by,bz]=lines[3][i]
 const t=(y-ay)/(by-ay)
 return [ax+(bx-ax)*t,y,az+(bz-az)*t+edge*dz]
 })
 lines[0]=lines[0].map(([x,y,z])=>[x,y,z+.37*Math.min(1,Math.max(0,1-abs(x)/6.57)*10)])
 lines[1]=lines[1].map(([x,y,z])=>[x,y,z+.41*Math.min(1,Math.max(0,1-abs(x)/6.57)*10)])
 lines.splice(2,1,lip(-.27,.31),lip(-.103,.19),lip(.041,-.22),lip(.163,-.31),lip(.283,-.24))
 }
 skin(p,c,lines,t?([x,y,z])=>[x*.882,y-.35,z*.91]:null)
 if(!t)for(let i of [0,-1]){
 const row=lines.at(i)
 grid(p,c,[row,row.map(([x,y])=>[x,y,rows.at(i)[3]])],false)
 }
 if(!t)grid(p,c,lines.map(l=>[l[0],l.at(-1)]))
 }
 p=P(front?'A20':'A21',front?'前掌鞋底':'后跟鞋底',[0,-13,u*14],false)
 shoe(p,dark,front?[[.28,12.51,20.4,2.2],[.61,12.75,21.13,2.27],[2.96,12.58,21.65,1.72],[7.98,12.18,22.72,.29],[8.37,11.87,22.75,.15]]:[[.28,12.34,16.6,1.65],[.69,12.83,16.94,1.72],[7.33,12.27,14.58,-.2],[8.44,11.9,14.24,-.33]],1.3)
 // Separate tread blocks leave the central thruster open.
 for(let v of [-1,1]){
 box(p,dark,[v*8.43,1.69,front?8.4:-4.14],[6.44,3.25,front?10.78:9.41],.53)
 box(p,shadow,[v*8.63,.11,u*7.41],[1.21,.24,3.43],.1)
 }
 box(p,dark,[0,1.61,front?17.54:-9.47],[front?17.43:16.4,3.22,front?6.62:5.88],.71)
 box(p,shadow,[0,.15,front?18.83:-10.21],[7,.41,1.22],.11)
 box(p,dark,[0,1.84,front?11:-6.8],[10,3.46,front?5.53:2.71],.41)
 p=P(front?'D8':'D7',front?'脚尖外甲':'后跟外甲',[0,7,u*21],false)
 shoe(p,pink,front?[[8.68,11.85,22.75,.05],[9.02,11.7,22.55,-.06],[13.44,10.23,19.65,-1],[15.38,8.71,17.68,-1.48],[15.61,8.28,17.13,-1.61]]:[[8.68,11.89,14.12,-.47],[9.08,11.83,13.91,-.54],[14.09,10.43,11.94,-1.65],[14.45,9.97,11.65,-1.88]],1.28)
 if(!front)for(let v of [-1,1])ring(p,line,[v*9.19,10.18,-7.26],.58,.1,[v,.38,-.46],16)
 }
 base=footMat(s)
 p=P('H8','后跟伸缩杆',[0,10,-14])
 rod(p,steel,[0,7.8,-8.59],[0,20.32,-5.9],1.12)
 rod(p,frame,[0,10,-8.17],[0,16.71,-6.72],2.26)
 p=P('H7','前掌伸缩杆',[0,14,12])
 rod(p,edge,[0,8.56,13.39],[0,17.86,5],1.27)
 rod(p,frame,[0,11.76,10.32],[0,17.86,5],2.28)
 p=P(r?'H9':'H10','踝关节前轴',[0,17,6])
 cyl(p,frame,[0,18.08,4.12],2.74,8,X)
 bolt(p,[s*4.18,18.08,4.12],2.32,[s,0,0])
 p=P('H14','踝关节支架',[s*13,16,0])
 ball(p,frame,[0,11.7,0],4.29)
 box(p,frame,[0,17.76,0],[6.5,11.52,8.51],1.47)
 socket(p,frame,[0,21.43,-4.17],3.34,8.72,X)
 p=P(r?'G30':'G31','踝部连接轴',[s*-11,15,0])
 cyl(p,edge,[0,21.43,-4.17],1.96,10.47,X);cyl(p,frame,[0,24.21,-2.81],2.13,6.17)
 p=P('D9','脚背中央甲',[0,16,22],false,{page:r?14:15,step:r?7:8})
 const boot=[[10.74,3.35,18.15,15.22],[11.08,3.78,18.36,13.8],[14.6,4.22,17.82,8.88],[15.88,4.62,17.52,7.66],[20.66,4.88,16.28,5.07],[24.22,4.48,14.71,5.58],[26.32,4.21,13.72,6.69],[26.77,3.81,13.19,7.03],[26.87,3.46,12.99,7.62]]
 const instep=boot.map(([y,w,z,rear])=>{
 const offset=-s*Math.max(0,y-18)*.147
 const side=[[w-.23,y,rear],[w,y,rear+.36],[w,y,z-1.25],[w-.16,y,z-.89],[w*.72,y,z-.084],[w*.675,y,z]]
 return [...mirrored(-1,side),[0,y,z+.115],...side.reverse()].map(([x,y,z])=>[x+offset,y,z])
 })
 const lining=instep.map(row=>row.map(([x,y,z],i)=>[x-(i<=3?-1:i>=9?1:0)*.83,y,z-(i>=3&&i<=9?.84:0)]))
 for(let i=1;i<instep[0].length;i++){
 grid(p,pink,instep.map(row=>row.slice(i-1,i+1)))
 grid(p,pink,lining.map(row=>row.slice(i-1,i+1)))
 }
 for(let j of [0,-1]){
 grid(p,pink,[instep.at(j),lining.at(j)],false)
 grid(p,pink,[instep.map(r=>r.at(j)),lining.map(r=>r.at(j))],false)
 }
 for(let a of [-1,1]){
 box(p,shadow,[a*3.54,19.83,7.89],[1.68,3.37,5.45],.32)
 ring(p,edge,[a*4.45,19.56,6.72],.98,.14,X)
 }
}

export function leg(s){
 const r=s<0,side=r?'右':'左',g=unit(r?'right-leg':'left-leg',side+'腿与膝关节',r?'RIGHT LEG':'LEFT LEG',r?7:8,r?14:15,[s*27,-26,0],[s*37,9])
 const shin=join(mat([s*32,19.5,-.31],[0,0,s*11.4]),mat(zero,[0,s*23,0]),shift([0,-19.5,0]))
 const thigh=join(shin,mat([0,68.67,0],[0,-s*23,0]),mat(zero,[.4,0,s*6.34]),mat(zero,[0,s*23,0]),shift([0,-68.67,0]))
 let base=thigh,page=g.page
 const P=(code,name,dir,inside=true,opt={})=>piece(g,code,name,dir,{base,page,inside,side,joint:'膝部横轴与腿部承力架',...opt})
 let p=P('H13','膝部活塞杆',[0,15,-10])
 cyl(p,steel,[0,79.2,-6.41],1.17,15.76)
 cyl(p,edge,[0,86,-6.41],1.57,6.17,X)
 p=P('G29','膝部活塞筒',[0,4,-16])
 cyl(p,frame,[0,74.41,-6.41],2.39,9.1)
 cyl(p,edge,[0,78.14,-6.41],2.68,1.42)
 for(let u of [-1,1]){
 p=P('H'+((r?17:15)+(u===s?1:0)),u===s?'外膝轴承板':'内膝轴承板',[u*14,2,0])
 panel(p,frame,[u*4.2,65,0],[[-6,-3],[-5.75,5],[-2.33,8],[2.61,7.55],[6,4.76],[5.85,-2.1],[3,-6.19],[-2.75,-6.21]],3.87,.45,[0,90,0])
 for(let y of [62,68.67]){
 cyl(p,frame,[u*4.41,y,0],y===62?4.48:6.19,4.1,X)
 socket(p,dark,[u*6.55,y,0],3.17,1.73,X,1.09)
 bolt(p,[u*7.04,y,0],2.14,[u,0,0],frame,true)
 }
 }
 p=P('H21','大腿支柱',[0,13,0])
 box(p,frame,[0,82.43,0],[10.21,21.83,10.69],1)
 cyl(p,dark,[0,84.88,0],7.81,17)
 for(let j=0;j<5;j++)ring(p,frame,[0,77.2+j*3.55,0],7.83,.43,Y)
 cyl(p,edge,[0,68.67,0],2.03,11.5,X)
 p=P('PC4','腿管内衬',[s*17,6,5])
 socket(p,shadow,[s*8.96,83,-1],2.62,3.83,X,.99)
 for(let j=0;j<3;j++){
 const a=j===0?[-54,54]:j===1?[54,180]:[-180,-54]
 p=P(j===0?'H20':'I'+((r?26:24)+((j===1)===(s>0)?0:1)),['大腿前格栅','大腿侧框','大腿侧框'][j],j===0?[0,8,15]:[j===1?17:-17,3,-4])
 for(let k=0;k<5;k++){
 let y=74+k*4.97,v=8+k*.56
 loft(p,frame,[[y,v,v],[y+1.31,v+.19,v+.19]],{a:a[0],b:a[1],t:1.73,n:16,exp:.8})
 }
 for(let k=0;k<2;k++){
 let angle=a[0]+k*(a[1]-a[0])*.54
 loft(p,frame,[[74,8.06,8.06],[95,10.34,10.34]],{a:angle,b:angle+14,t:1.53,n:6,exp:.8})
 }
 if(j===0){
 box(p,frame,[s*7.84,75.85,-.42],[1.67,3.253,7.42],.242)
 box(p,frame,[s*8.01,80.23,2.31],[1.17,8.92,1.17],.125)
 }
 }
 p=P(r?'PC13':'PC12','髋部软胶轴套',[-s*15,15,0])
 socket(p,dark,[0,99,0],5.91,8.33,X,2.72)
 for(let u of [-1,1]){
 p=P('H'+((r?5:3)+(u===s?1:0)),u===s?'髋关节外壳':'髋关节内壳',[u*13,22,0])
 loft(p,frame,[[94.5,9.35,9.41],[96.4,9.67,9.6],[100,8.88,8.72],[102.72,7,7],[104.22,4.12,4.21],[105.29,.21,.21]],{a:u===1?1:181,b:u===1?179:359,t:1.23})
 ring(p,edge,[0,96,0],9.67,.13,Y)
 }
 p=P(r?'H12':'H11','髋部插销',[-s*19,23,4])
 cyl(p,frame,[-s*9.74,99,0],3.12,14.55,X)
 cyl(p,frame,[-s*4.56,99,0],4.22,11,Z)
 bolt(p,[-s*4.56,99,6],3.84,Z,frame,true)
 for(let u of [-1,1]){
 p=P('D4','膝关节圆盖'+(u===s?' · 外':' · 内'),[u*22,0,0],false,{id:g.id+'-d4-'+(u===s?'outer':'inner')})
 sub(p,mat([u*7,68.67,0],[0,u*90,0]),()=>{
 lathe(p,pink,zero,[[4.62,0],[5.41,0],[5.59,.48],[5.45,2.97],[4.91,3.57],[0,3.57]],Z)
 ring(p,line,[0,0,3.57],4.75,.115)
 box(p,0x7b3834,[0,0,3.57],[.61,9.46,.095],.045,[0,0,u*45])
 box(p,0xc9645a,[0,0,3.634],[.35,9.29,.04],.017,[0,0,u*45])
 })
 }
 base=shin
 p=P('H19','小腿主框',[0,-5,0])
 box(p,frame,[0,42,.2],[8.68,37.82,10.45],1)
 cyl(p,frame,[0,62,0],3.72,8,X)
 socket(p,frame,[0,22,-1.85],3.82,10,X)
 for(let u of [-1,1])box(p,edge,[u*4.39,43,1],[.77,22.28,3.42],.11)
 p=P(r?'H1':'H2','膝甲浮动支架',[0,1,16])
 box(p,frame,[0,58.4,8.61],[6.54,8.87,6.3],.86)
 cyl(p,edge,[0,58.41,7],2.61,9.12,X)
 for(let y of [56.6,60.1])box(p,dark,[0,y,11.73],[5.47,1.22,.76],.16)
 p=P(r?'H24':'H23','小腿后框',[0,-3,-16])
 box(p,frame,[0,34.29,-6.83],[11.2,15.31,7],1.23)
 for(let i=0;i<3;i++)box(p,dark,[0,29+i*3.21,-10.24],[7.37,1.29,2.42],.56)
 for(let u of [-1,1]){
 p=P('I'+((r?19:17)+(u>0?1:0)),u===s?'小腿外格栅':'小腿内格栅',[u*19,0,0])
 const a=u>0?9:185,b=u>0?175:351
 loft(p,frame,[[23,8,9],[27,11,12,-1.21],[35,12,13.11,-1.5],[40,11.02,12.05,-1.37],[50,7.73,8.04],[54,7.01,7.11]],{a,b,t:2,n:24})
 if(u===s){
 box(p,frame,[u*8.54,47.22,-.13],[1.051,2.443,6.09],.124)
 socket(p,frame,[s*10.39,41.36,.11],3.26,2.27,[s,.52,0],.67)
 }
 for(let j=0;j<6;j++){
 let y=35+j*3.07,v=12.12-j*.84
 loft(p,edge,[[y,v,v+1,-1.1],[y+.55,v-.1,v+.94,-1.1]],{a:a+14,b:b-13,n:20,t:.83})
 }
 }
 p=P('I28','小腿后壁',[0,-2,-22])
 loft(p,frame,[[27,11.1,12.77,-1],[32,11.92,13.69,-.8],[36,12.08,13.3,-1]],{a:123,b:237,t:1})
 p=P('I29','后喷口安装座',[0,-8,-24])
 loft(p,dark,[[20,10.1,11.14,-1],[26,12.4,13.42,-1.27]],{a:113,b:247,t:2.1})
 // Two I23s forward, three I22s across the rear cradle (runner I, p. 5).
 const ports=[[-1,64],[1,64],[-1,144],[0,180],[1,144]]
 for(const [u,loc] of ports){
 const back=loc>90,a=u===0?180:u*loc
 const axis=polar(a,1,back?-.40:-.37),pos=polar(a,back?(u===0?14.34:13.79):12.36,back?(u===0?23.08:23.64):25.13)
 pos[2]-=1.82
 const side=u===0?'center':u===s?'outer':'inner'
 p=P(back?'I22':'I23',(back?'后':'前')+'微型喷口'+(u===0?' · 中':u===s?' · 外':' · 内'),polar(a,u===0?42:34,u===0?-16:-11),true,{id:g.id+(back?'-i22-':'-i23-')+side,page:back&&!r?16:page,joint:back?'I29 后喷口安装座 · 每腿 3 枚':'小腿侧框 · 每腿 2 枚'})
 const R=back?2.45:2.04
 sub(p,mat(pos,align(axis)),()=>{
 box(p,shadow,[0,-1.19,0],[R*2.44,4.21,R*2.55],.22)
 lathe(p,frame,zero,[[0,-1.3],[1.44,-1.3],[R*.96,-.14],[R,1.23],[R-.06,1.43],[R-.35,1.47],[R-.45,1.32],[R-.73,.46],[0,.41]],Y,32)
 cyl(p,black,[0,.48,0],R*.72,.22,Y)
 socket(p,edge,[0,.73,0],R*.49,.46,Y,.18,24)
 cyl(p,dark,[0,.71,0],R*.34,.23)
 })
 }
 p=P('E6','小腿上沿',[0,9,-14],false)
 loft(p,pink,[[50.8,9.1,10,-.13],[51.06,9.13,10.09,-.1],[54,9.67,10.53],[57.21,10.56,11.24],[57.47,10.53,11.17]],{a:44,b:316,t:1.31,mod:([x,y,z],a,j)=>[x,y-Math.max(0,-cos(a*D))*2.21,z]})
 // Each longitudinal edge uses the same ring stations as its neighbour.
 // Last column is the front seam's azimuth on that particular ring.
 const profile=[[21.3,11.76,13.19,-1.98,46.8],[25.7,13.06,14.27,-2.06,39.1],[28.45,13.82,15.09,-2.04,34.6],[32.4,14.29,15.56,-2.14,30.45],[35.9,14.18,15.41,-2.21,28.4],[39.68,13.33,14.63,-2.01,28.86],[44.6,11.33,12.43,-1.12,32.65],[48.4,9.63,10.45,-.48,39.77],[50.66,9.09,9.99,-.14,43.85]]
 for(let u of [-1,1]){
 p=P((r?(u<0?'E1':'E7'):(u<0?'E9':'E3')),s===u?'小腿外侧甲':'小腿内侧甲',[u*30,-3,-5],false)
 function patch(lo,hi,n,start=0){
 const rows=profile.slice(start).map(([y,w,d,z,b],i)=>Array.from({length:n+1},(_,j)=>{
 let a=u*((lo||b)+(hi-(lo||b))*j/n)
 let drop=i===0&&!start?Math.max(0,-cos(a*D))*1.19:0
 if(start===2&&i===0)drop=Math.abs(a)>112?.28+(j===0||j===n?.42:0):.47
 return [w*sin(a*D),y-drop,z+d*cos(a*D)]
 }))
 skin(p,pink,rows,([x,y,z])=>[x*.9,y,(z+1.9)*.91-1.9])
 }
 patch(null,51,9);patch(77,131.8,22);patch(156.2,167.62,5)
 patch(51,77,10,2);patch(131.8,156.2,10,2);patch(167.62,179.72,6,2)
 // The actual rear split and the corner around each nozzle remain open.
 path(p,line,profile.slice(2).map(([y,w,d,z])=>[.076*u,y,z-d+.065]),.082)
 for(const a of [64,144,179.5]){
 const pts=Array.from({length:13},(_,j)=>{
 const t=u*(a===179.5?167.62+12*j/12:a+(j/6-1)*(a===64?13:12.2))
 return [13.82*sin(t*D),a===64?28.02:28.2,-2.04+15.09*cos(t*D)]
 })
 path(p,line,pts,.078)
 }
 if(u===s)bore(p,[s*12.24,42,.34],[s,.58,0],2.62,3.8)
 }
 // The front guard has a crisp centre land, two folded edges and a genuine
 // U opening over the instep. Its upper notch surrounds the knee cover.
 p=P('E5','胫部正面护甲',[0,-4,29],false)
 const rim=profile.map(([y,w,d,z,a])=>[y,w*sin(D*(a-.35)),z+d*cos(D*(a-.35))])
 const edgeRow=(y,x,z,w,h,u=0,v=h,notch=0)=>{
 const pts=[[x,y,z],[x-.17,y,z+.39],[w+.24,y,h-.27],[w,y,h-.08],[w-.17,y,h],[u,y-notch,v]]
 return pts
 }
 for(let s of [-1,1]){
 const sidepts=[
 edgeRow(14.87,11.04,12.28,10.31,13.77,9.87,13.86),
 edgeRow(15.36,10.67,11.87,9.94,14.33,9.25,14.6),
 edgeRow(19.4,9.23,8.95,8.08,15.16,7.41,15.44),
 edgeRow(...rim[0],7.62,15.27,6.68,15.51),
 edgeRow(...rim[1],6.36,15.43,5.58,15.63),
 edgeRow(27.23,7.94,9.86,6.13,15.47,5.16,15.69)
 ].map(r=>mirrored(s,r))
 skin(p,pink,sidepts,([x,y,z])=>[x-s*.95,y,z-.88])
 path(p,line,sidepts.map(r=>r[0]),.088)
 }
 const across=[
 [27.23,7.94,9.86,6.13,15.47,5.16,15.69],
 [...rim[2],6,15.41,5.12,15.6],
 [...rim[3],5.45,15.11,4.76,15.3],
 [...rim[4],5.09,14.83,4.21,15.01],
 [...rim[5],4.82,14.53,3.89,14.68],
 [...rim[6],4.66,13.93,3.57,14.04],
 [47.17,6.08,8.39,4.42,13.24,3.56,13.33],
 [47.92,6.08,7.9,4.45,13.18,3.56,13.28,.03],
 [...rim[7],4.52,13.19,3.56,13.26,.44],
 [...rim[8],4.97,13,3.56,13.26,2.7],
 [54.4,6.76,7.48,5.92,12.78,3.56,13.26,6.44],
 [57.17,7.25,8.04,6.44,12.61,3.56,13.26,9.21],
 [57.43,7.26,8.09,6.51,12.55,3.56,13.26,9.47]
 ].map(args=>{
 let points=edgeRow(...args)
 let right=points.at(-1)
 if(args[0]>47.9)points[4][1]-=Math.min(.92,(args[0]-47.9)*.17)
 return [...mirrored(-1,points),[0,right[1],right[2]+.24],...points.reverse()]
 })
 const underside=across.map(row=>row.map(([x,y,z],i)=>[x-(i<4?-1:i>8?1:0)*.88,y,z-.98]))
 for(let i=1;i<13;i++){
 grid(p,pink,across.map(row=>row.slice(i-1,i+1)))
 grid(p,pink,underside.map(row=>row.slice(i-1,i+1)))
 }
 for(let j of [0,-1]){
 grid(p,pink,[across.at(j),underside.at(j)],false)
 grid(p,pink,[across.map(r=>r.at(j)),underside.map(r=>r.at(j))],false)
 }
 for(let i of [0,12])path(p,line,across.map(r=>r[i]),.09)
 path(p,line,across.at(-1).slice(2,11),.132)
 p=P('E4','脚踝喇叭形裙甲',[0,-16,-18],false,{page:r?14:16})
 loft(p,pink,[[7.65,17.1,18.7,-2.05],[7.88,17.14,18.69,-2.09],[14.49,15.01,16.62,-2.2],[20.92,11.94,13.51,-2.12],[21.18,11.76,13.29,-2.01]],{a:j=>[43,43,42.5,46.65,46.65][j],b:j=>360-[43,43,42.5,46.65,46.65][j],t:1.21,n:88,mod:([x,y,z],a,j)=>[x*(1+(j===2?.118:.085)*Math.max(0,-x*s/13)*Math.max(0,1-j/3)),y+(j<2?(cos(a*D)+1)*3.7:j===2?Math.max(0,cos(a*D))*1.61:-Math.max(0,-cos(a*D))*1.19),z]})
 page=r?14:16
 p=P('A25','膝部正面护甲',[0,6,29],false)
 // Planar knee cheeks meet a beveled spine. Duplicate stations instead
 // of averaging normals across the shoulder of the main facet.
 const cap=[[48.41,3.21,12.36,8.1],[48.89,3.56,12.91,7.73],[59,4.6,14.65,6.49],[60.03,4.66,14.71,6.14],[62.14,4.66,14.55,5.92],[64.61,4.51,13.68,4.63],[71.92,3.74,9.69,2.49],[72.54,3.58,9.22,2.36],[72.79,3.44,8.96,2.34]]
 const knee=cap.map(([y,w,z,k])=>[[w*.7,y,k],[w,y,k+1.8],[w,y,z-1.99],[w*.72,y,z-.13],[w*.68,y,z],[0,y,z+.12]])
 for(let u of [-1,1]){
 const r=knee.map(pts=>mirrored(u,pts))
 for(let i=0;i<5;i++)grid(p,dark,r.map(row=>row.slice(i,i+2)))
 grid(p,dark,r.map(row=>[row[0],[0,row[0][1],row[0][2]]]))
 for(let j of [0,-1])grid(p,dark,[r.at(j),r.at(j).map(([x,y])=>[0,y,j===0?10.08:5.46])],false)
 }

 base=thigh
 for(let u of [-1,1]){
 p=P((r?(u>0?'D2':'D5'):(u>0?'D3':'D6')),u>0?'大腿前甲':'大腿后甲',[0,7,u*25],false)
 loft(p,pink,[[67.32,9.26,10.01],[68.14,9.58,10.52],[72.48,10.53,11.38],[78.02,10.93,11.71],[85.05,11.43,12.07],[91.62,11.37,11.99],[97.12,10.88,11.65],[97.39,10.45,11.38]],{a:u>0?-89.7:90.3,b:u>0?89.7:269.7,t:1.19,mod:([x,y,z],a,j)=>{
 let dz=Math.max(0,(abs(cos(a*D))-.65)*2.86),h=Math.max(0,1-abs(x)/9.54)
 return [x,y+(j<=2?Math.max(dz*(u>0?6.1:7),Math.max(0,1-h*3)*6.58)*(1-j*.4):0),z]}})
 bore(p,[s*11.22,83,-.98],X,2.75,3.2)
 }
 p=P('D1','髋部圆顶外盖',[0,28,0],false)
 loft(p,pink,[[97.72,10.2,10.62],[99.62,9.71,10.13],[103.45,7.55,8.16],[105.64,4.92,5.52],[106.65,1.45,2.12],[106.77,.1,.1]],{a:s>0?-20:160,b:s>0?160:340,t:.99})
 p=P(r?'K1':'K8','腿管上接头',[s*23,8,0],false,{page:r?14:15})
 socket(p,dark,[s*11.64,83,-.94],2.81,2.67,X)
 base=shin
 p=P(r?'K4':'K5','弹簧动力管',[s*37,3,0],false,{page:r?14:15,joint:'大腿至小腿外侧 · 9 节套管和弹簧合并展示'})
 const start=at([s*12.41,83,-1],join(shin.clone().invert(),thigh))
 hose(p,[start,...mirrored(s,[[15.77,78.76,-.78],[18.1,71.83,.08],[17.84,61.34,.17],[16.29,50.11,.31],[13.15,42.67,.41]])],2.29,9,frame)
 socket(p,dark,[s*12.48,42,.41],2.82,2.6,[s,1,0])
}
