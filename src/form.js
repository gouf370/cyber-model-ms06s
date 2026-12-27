// Model coordinates in mm. Y up, +Z forward, +X is the machine's left.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries,toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js'
export {T}
export const {PI,sin,cos,sqrt,abs,pow}=Math,D=PI/180,V=a=>new T.Vector3(...a),zero=[0,0,0],X=[1,0,0],Y=[0,1,0],Z=[0,0,1]
export const pink=0xe88979,red=0x9f2b48,deep=0x61192d,bag=0xcd392d,black=0x131720,dark=0x353b43,frame=0x4a535e,edge=0x66707b,steel=0x8b98a2,shadow=0x232934,line=0x933829,white=0xf2ebde,lens=0xff457a,glass=0x533851
export const shift=([x,y,z])=>new T.Matrix4().makeTranslation(x,y,z)
export function mat(pos=zero,rot=zero,order='YXZ'){
 const q=rot.isQuaternion?rot:new T.Quaternion().setFromEuler(new T.Euler(rot[0]*D,rot[1]*D,rot[2]*D,order))
 return new T.Matrix4().makeRotationFromQuaternion(q).setPosition(...pos)
}
export const join=(...ms)=>ms.reduce((a,b)=>a.multiply(b),new T.Matrix4())
export const spin=(o,r)=>join(mat(o,r),shift(o.map(n=>-n)))
export const align=(axis,source=Y)=>new T.Quaternion().setFromUnitVectors(V(source),V(axis).normalize())
export const at=(a,m)=>V(a).applyMatrix4(m).toArray()
export const mirrored=(s,pts)=>pts.map(([x,y,z])=>[x*s,y,z])
export const polar=(a,r,y=0)=>[r*sin(a*D),y,r*cos(a*D)]
export const materials=new Map()
export function paint(c,layer=0){
 const key=c+'-'+layer
 if(!materials.has(key)){
 const clear=c===glass,metal=[steel,edge,frame,dark,shadow].includes(c)
 const m=new T.MeshStandardMaterial({color:c,roughness:metal?.39:.35,metalness:metal?.42:.08,side:T.DoubleSide,transparent:clear,opacity:clear?.23:1,depthWrite:!clear})
 m.userData={c,layer,metal,clear}
 if(c===lens){m.emissive.setHex(0xff1650);m.emissiveIntensity=.65}
 materials.set(key,m)
 }
 return materials.get(key)
}
export const modules=[],parts=[]
export function unit(id,name,en,step,page,dir,angle=[27,10],gear=false){
 let g={id,name,en,step,page,dir,angle,gear,items:[]};modules.push(g);return g
}
export function piece(g,code,name,dir,opts={}){
 const {step=g.step,page=g.page,base=mat(),inside=false,side='',joint='',move='',variant='',id=g.id+'-'+code.toLowerCase(),show=null}=opts
 let p={g,code,name,dir,id,step,page,pdf:1+Math.floor(page/2),inside,side:side||name.match(/^[左右]/)?.[0]||"",base,joint,move,variant,show,meshes:[],geo:new Map(),layer:0,local:mat(),obj:new T.Group()}
 g.items.push(p);parts.push(p);p.obj.name=id;p.obj.matrixAutoUpdate=false;return p
}
// Poles and cap fans can emit collapsed triangles. Keep only surfaces with measurable area.
function trimFaces(g){
 const p=g.attributes.position,idx=g.index.array
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
 let end=0
 for(let i=0;i<idx.length;i+=3){
  a.fromBufferAttribute(p,idx[i]); b.fromBufferAttribute(p,idx[i+1]); c.fromBufferAttribute(p,idx[i+2])
  if(b.sub(a).cross(c.sub(a)).lengthSq()<1e-16)continue
  idx[end++]=idx[i];idx[end++]=idx[i+1];idx[end++]=idx[i+2]
 }
 if(end<idx.length)g.setIndex(new T.BufferAttribute(idx.slice(0,end),1))
}
export function finish(scene){
 for(const p of parts){
 for(const [m,list] of p.geo){
 const g=list.length===1?list[0]:mergeGeometries(list),mesh=new T.Mesh(g,m)
 if(!g)throw Error(p.id)
 trimFaces(g)
 mesh.userData.part=p;mesh.castShadow=mesh.receiveShadow=!m.transparent
 mesh.renderOrder=m.transparent?2:0
 p.obj.add(mesh);p.meshes.push(mesh)
 }
 p.geo.clear();scene.add(p.obj)
 }
}
export function sub(p,m,fn){
 const old=p.local;p.local=join(old,m);fn();p.local=old
}
export function ink(p,fn){p.layer=1;fn();p.layer=0}
export function put(p,c,g,pos=zero,rot=zero){
 if(!g.index){const count=g.attributes.position.count;g.setIndex(Array.from({length:count},(_,i)=>i))}
 g.deleteAttribute('uv');g.applyMatrix4(join(p.local,mat(pos,rot)))
 const m=paint(c,p.layer);if(!p.geo.has(m))p.geo.set(m,[]);p.geo.get(m).push(g);return g
}
export function box(p,c,pos,size,b=.2,rot=zero){
 const [w,h,d]=size,bv=Math.min(b,w*.46,h*.46,d*.46)
 return put(p,c,bv>0?new RoundedBoxGeometry(w,h,d,1,bv):new T.BoxGeometry(w,h,d),pos,rot)
}
export function ball(p,c,pos,x,y=x,z=x){return put(p,c,new T.SphereGeometry(1,20,14).scale(x,y,z),pos)}
export function cyl(p,c,pos,r,h,axis=Y,r2=r,n=24){
 return put(p,c,new T.CylinderGeometry(r2,r,h,n),pos,align(axis))
}
export function rod(p,c,a,b,r,r2=r,n=16){
 const v=V(b).sub(V(a))
 if(v.length()<1e-5)return
 return cyl(p,c,V(a).lerp(V(b),.5).toArray(),r,v.length(),v.toArray(),r2,n)
}
export function path(p,c,pts,r,smooth=false){
 if(smooth)put(p,c,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(V)),pts.length*5,r,8,false))
 else for(let i=1;i<pts.length;i++)rod(p,c,pts[i-1],pts[i],r,r,8)
}
export function ring(p,c,pos,r,t,axis=Z,n=32){return put(p,c,new T.TorusGeometry(r,t,8,n),pos,align(axis,Z))}
// Revolved cross-section, in order from the inside lip to the outside wall.
export function lathe(p,c,pos,prof,axis=Y,n=40){
 return put(p,c,new T.LatheGeometry(prof.map(([r,h])=>new T.Vector2(r,h)),n),pos,align(axis))
}
export function socket(p,c,pos,r,h,axis=Y,t=r*.21,n=28){
 const e=Math.min(.18,t*.3,h*.23),k=h/2
 lathe(p,c,pos,[[r-t,-k],[r-t,k],[r-e,k],[r,k-e],[r,-k+e],[r-e,-k],[r-t,-k]],axis,n)
}
export function panel(p,c,pos,pts,d,b=.1,rot=zero,holes=[],chamfer=false){
 const shape=new T.Shape(pts.map(v=>new T.Vector2(...v)))
 for(let h of holes)shape.holes.push(new T.Path(h.map(v=>new T.Vector2(...v))))
 b=Math.min(b,d*.45)
 const geo=new T.ExtrudeGeometry(shape,{depth:d-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:chamfer?1:2,curveSegments:12,steps:1}).translate(0,0,b-d/2)
 return put(p,c,chamfer?toCreasedNormals(geo,.44):geo,pos,rot)
}
// Separately indexed inner and outer surfaces and edge walls keep thin shell edges crisp.
export function grid(p,c,rows,smooth=true){
 const w=rows[0].length,xyz=rows.flat(2),indices=[]
 for(let j=1;j<rows.length;j++)for(let i=1;i<w;i++){
 const a=(j-1)*w+i-1
 indices.push(a,a+1,a+w,a+w,a+1,a+w+1)}
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(indices)
 if(!smooth)g=g.toNonIndexed()
 g.computeVertexNormals();put(p,c,g)
}
export function skin(p,c,rows,inner,smooth=true){
 grid(p,c,rows,smooth)
 if(!inner)return
 if(typeof inner==='function')inner=rows.map((row,j)=>row.map((v,i)=>inner(v,i,j)))
 grid(p,c,inner.slice().reverse(),smooth)
 grid(p,c,[inner[0],rows[0]]);grid(p,c,[rows.at(-1),inner.at(-1)])
 for(const i of [0,-1])grid(p,c,[rows.map(r=>r.at(i)),inner.map(r=>r.at(i))],false)
}
const sp=(x,t)=>Math.sign(x)*pow(abs(x),t)
// Each row: height, half-width, half-depth, z offset, x offset, superellipse exponent.
export function loft(p,c,profile,{a=-180,b=180,n=48,t=0,cap=!t,mod,exp=1,smooth=true}={}){
 function rows(inset){return profile.map(([y,w,d,z=0,x=0,e=exp],j)=>Array.from({length:n+1},(_,i)=>{
 const u=(typeof a==='function'?a(j):a),v=(typeof b==='function'?b(j):b),ang=u+(v-u)*i/n
 const pt=[x+(w-inset)*sp(sin(ang*D),e),y,z+(d-inset)*sp(cos(ang*D),e)]
 return mod?mod(pt,ang,j,i):pt}))}
 const r=rows(0);skin(p,c,r,t?rows(t):null,smooth)
 if(cap)for(const j of [0,-1]){
 const [,w,d,z=0,x=0]=profile.at(j),row=r.at(j);grid(p,c,[row,row.map(pt=>[x,pt[1],z])],false)}
 return r
}
export function bolt(p,pos,r,axis=Z,c=edge,slit=false){
 sub(p,mat(pos,align(axis,Z)),()=>{
 cyl(p,shadow,zero,r,.19,Z,r,16);cyl(p,c,[0,0,.11],r*.76,.14,Z,r*.76,slit?20:6)
 if(slit)box(p,shadow,[0,0,.2],[r*1.24,r*.13,.035],0,[0,0,48])
 })
}
export function jet(p,pos,r,axis,h=r*1.5){
 sub(p,mat(pos,align(axis)),()=>{
 lathe(p,frame,zero,[[r*.45,0],[r*.82,h],[r*.94,h],[r,h-.13],[r*.81,h*.26],[r*.85,h*.2],[r*.8,0],[r*.45,0]])
 cyl(p,black,[0,h*.24,0],r*.66,.14)
 ring(p,edge,[0,h*.6,0],r*.6,.09,Y)
 socket(p,shadow,[0,h*.45,0],r*.38,h*.45)
 ring(p,edge,[0,h*.96,0],r*.94,r*.047,Y)
 })
}
export function hose(p,pts,r,count,core=shadow){
 const curve=new T.CatmullRomCurve3(pts.map(V)),L=curve.getLength()/count
 put(p,core,new T.TubeGeometry(curve,44,r*.73,14,false))
 for(let i=0;i<count;i++){
 const f=(i+.5)/count,h=L*.5-.117,dir=curve.getTangentAt(f)
 const center=curve.getPointAt(f)
 lathe(p,pink,center.toArray(),[[.668*r,-h],[.932*r,-h],[r,-h+.128],[r,h-.128],[.932*r,h],[.668*r,h],[.668*r,-h]],dir.toArray(),28)
 // Parting line and the two small sleeve latches are local to each section.
 const z=V([Math.sign(center.x)*.59,-.27,center.z<0?-.82:1]).projectOnPlane(dir).normalize(),x=dir.clone().cross(z).normalize()
 const local=new T.Matrix4().makeBasis(x,dir,z).setPosition(center)
 sub(p,local,()=>{
 const w=h*.41
 grid(p,0xb35d51,[[[-.026,-h+.136,r+.003],[-.026,h-.136,r+.003]],[[.026,-h+.136,r+.003],[.026,h-.136,r+.003]]])
 for(let side of [-1,1]){
 box(p,0xc76b5d,[.148,w*side,r-.006],[.254,.36,.077],.029)
 box(p,pink,[.116,w*side,r+.025],[.199,.267,.036],.016)
 }
 })
 }
}

// Clip a short polygonal drill out of the host shell before merging. Interpolate
// the source normals at cut edges so its curvature is preserved. Sleeves are
// modeled separately and travel with the socket, never with the removable pin.
export function bore(p,center,axis,r,depth=5,n=20) {
 const z=V(axis).normalize(),origin=V(center)
 const u=V(abs(z.y)<.8?Y:X).cross(z).normalize(),v=z.clone().cross(u)
 const planes=Array.from({length:n},(_,i)=>{
 const a=(i+.5)*2*PI/n
 return [u.clone().multiplyScalar(cos(a)).addScaledVector(v,sin(a)),r*cos(PI/n)]})
 planes.push([z,depth],[z.clone().negate(),depth])
 for(let list of p.geo.values())for(let g of list){
 const pos=g.getAttribute('position'),norm=g.getAttribute('normal')
 const index=g.index.array,orig=[],out=[],cuts=[]
 const from=i=>{
 if(!orig[i])orig[i]=[new T.Vector3().fromBufferAttribute(pos,i).sub(origin),new T.Vector3().fromBufferAttribute(norm,i),i]
 return orig[i]}
 const add=a=>{if(a[2]===undefined){a[2]=pos.count+cuts.length;cuts.push(a)}return a[2]}
 const fan=poly=>{for(let j=1;j+1<poly.length;j++)out.push(add(poly[0]),add(poly[j]),add(poly[j+1]))}
 for(let i=0;i<index.length;i+=3){
 let poly=[from(index[i]),from(index[i+1]),from(index[i+2])]
 if(planes.some(([d,r])=>poly.every(a=>d.dot(a[0])>r))){out.push(index[i],index[i+1],index[i+2]);continue}
 for(let [d,lim] of planes){
 if(poly.length<3)break
 const inside=[],outside=[]
 let a=poly.at(-1),k=d.dot(a[0])-lim
 for(let b of poly){
 const l=d.dot(b[0])-lim
 if((k<0)!==(l<0)){
 const t=k/(k-l),q=[a[0].clone().lerp(b[0],t),a[1].clone().lerp(b[1],t).normalize()]
 outside.push(q);inside.push(q)
 }
 ;(l<0?inside:outside).push(b);a=b;k=l
 }
 fan(outside);poly=inside
 }
 }
 if(cuts.length){
 const pts=new Float32Array(pos.array.length+cuts.length*3),nn=new Float32Array(pts.length)
 pts.set(pos.array);nn.set(norm.array)
 for(const [pt,n,i] of cuts){pt.add(origin).toArray(pts,i*3);n.toArray(nn,i*3)}
 g.setAttribute('position',new T.BufferAttribute(pts,3));g.setAttribute('normal',new T.BufferAttribute(nn,3))
 }
 g.setIndex(out)
 }
}

