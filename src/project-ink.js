import {T,mat,V,zero,parts,put,D,cos,sin} from './form.js'
import plates from './type-plates.js'

// Local flat artwork in mm, with the same handedness as the outward face.
// Store actual outlines, including counters and negative space, not a bitmap.
const glyphs=new Map()
const point=([x,y])=>new T.Vector2(x,y)
const area=([x,y],[a,b],[c,d])=>(a-x)*(d-y)-(b-y)*(c-x)
function triangulate(outer,holes=[]){
 const all=[outer,...holes].flat()
 return T.ShapeUtils.triangulateShape(outer.map(point),holes.map(c=>c.map(point))).map(t=>t.map(i=>all[i]))
}
function letters(str){
 if(!glyphs.has(str)){
 if(!plates[str])throw Error('Unknown lettering '+str)
 const ts=plates[str].flatMap(g=>{
 const [curve,...holes]=g.map(line=>{
 const xy=[];for(let i=0;i<line.length;i+=2)xy.push([line[i]/4000,line[i+1]/4000])
 if(xy[0][0]===xy.at(-1)[0]&&xy[0][1]===xy.at(-1)[1])xy.pop()
 return xy
 })
 return triangulate(curve,holes)
 })
 glyphs.set(str,ts)
 }
 return glyphs.get(str)
}
export const milk=0xfffef8,carbon=0x211920,sky=0xf4f8ff,gold=0xffb522,signal=0xc51c37,harvest=0xffc727
export class Art{
 constructor(){this.ink=[]}
 add(tris,c,h=0){
 for(let tri of tris)if(Math.abs(area(...tri))>1e-9)this.ink.push({tri,c,h})
 return this
 }
 poly(points,c=milk,h=0,holes=[]){return this.add(triangulate(points,holes),c,h)}
 rect(x,y,w,d,c=milk,h=0,angle=0){
 let a=cos(angle*D),b=sin(angle*D)
 return this.poly([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+(u*w*a-v*d*b)/2,y+(u*w*b+v*d*a)/2]),c,h)
 }
 circ(x,y,r,c=milk,h=0,rin=0,n=20){
 const loop=s=>Array.from({length:n},(_,i)=>[x+s*Math.cos(Math.PI*2*i/n),y+s*Math.sin(Math.PI*2*i/n)])
 return this.poly(loop(r),c,h,rin?[loop(rin)]:[])
 }
 word(str,x,y,w,d,c=milk,h=0,angle=0){
 const a=cos(angle*D),b=sin(angle*D)
 return this.add(letters(str).map(t=>t.map(([u,v])=>[x+u*w*a-v*d*b,y+u*w*b+v*d*a])),c,h)
 }
 inset(art,x=0,y=0,sx=1,sy=sx,angle=0){
 const a=cos(angle*D),b=sin(angle*D)
 for(const {tri,c,h} of art.ink)this.add([tri.map(([u,v])=>[x+u*sx*a-v*sy*b,y+u*sx*b+v*sy*a])],c,h)
 return this
 }
}
// Sutherland–Hodgman in tangent space. Interpolate the original surface
// normals at each clipped vertex. A 12 micron offset keeps the print flush.
const cut=(points,dist)=>{
 if(!points.length)return points
 let a=points.at(-1),u=dist(a),out=[]
 for(const b of points){
 const v=dist(b)
 if((u<0)!==(v<0)){const t=u/(u-v);out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])}
 if(v>=0)out.push(b)
 u=v;a=b
 }
 return out
}
const bounds=pts=>{
 let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity
 for(const [x,y] of pts){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 return [x0,x1,y0,y1]
}
const match=([x0,x1,y0,y1],[a,b,c,d])=>x0<b&&x1>a&&y0<d&&y1>c
export const parcels=[]
export function stamp(id,code,name,center,angles,art,opts={}){
 const p=typeof id==='string'?parts.find(p=>p.id===id):id
 if(!p)throw Error('Missing host '+id)
 const layer=opts.layer??(typeof code==='number'?3:1)
 const matrix=center.isMatrix4?center:mat(center,angles||zero)
 const inverse=matrix.clone().invert(),limits=opts.depth||[-.63,.38]
 const list=[],tags=bounds(art.ink.flatMap(a=>a.tri)),store=new Map()
 for(const [material,geos] of p.geo){
 if(material.userData.layer||material.transparent||opts.color!==undefined&&material.userData.c!==opts.color)continue
 for(const geo of geos){
 if(opts.only&&geo!==opts.only||opts.first&&geo!==geos[0])continue
 const {position,normal}=geo.attributes,idx=geo.index.array,coords=[],normals=[]
 for(let i=0;i<position.count;i++){
 coords.push(new T.Vector3().fromBufferAttribute(position,i).applyMatrix4(inverse).toArray())
 normals.push(new T.Vector3().fromBufferAttribute(normal,i).transformDirection(inverse))
 }
 for(let i=0;i<idx.length;i+=3){
 const ids=[idx[i],idx[i+1],idx[i+2]]
 let tri=ids.map(j=>coords[j])
 if(tri.every(a=>a[2]<limits[0])||tri.every(a=>a[2]>limits[1]))continue
 const bb=bounds(tri)
 if(!match(bb,tags))continue
 const [a,b,c]=tri,d=area(a,b,c)
 if(Math.abs(d)<1e-8)continue
 const dzdx=((b[2]-a[2])*(c[1]-a[1])-(c[2]-a[2])*(b[1]-a[1]))/d
 const dzdy=((b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]))/d
 if(dzdx*dzdx+dzdy*dzdy>(opts.slope??2.8)**2)continue
 const sign=Math.sign(d)
 const z=([x,y])=>a[2]+(x-a[0])*dzdx+(y-a[1])*dzdy
 const n=ids.map(j=>normals[j])
 const limits2d=[pt=>sign*area(a,b,pt),pt=>sign*area(b,c,pt),pt=>sign*area(c,a,pt),pt=>z(pt)-limits[0],pt=>limits[1]-z(pt)]
 const emit=(pt,h,buffer)=>{
 let normal=new T.Vector3()
 normal.addScaledVector(n[0],area(b,c,pt)/d).addScaledVector(n[1],area(c,a,pt)/d).addScaledVector(n[2],area(a,b,pt)/d).normalize()
 if(normal.z<0)normal.negate()
 buffer.v.push(pt[0],pt[1],z(pt)+.012+h*.006)
 buffer.n.push(normal.x,normal.y,normal.z)
 }
 list.push({bb,limits2d,emit,z})
 }
 }
 }
 let expected=0,printed=0,faces=0,low=Infinity,high=-Infinity
 for(const {tri,c,h} of art.ink){
 const bb=bounds(tri)
 expected+=Math.abs(area(...tri))
 for(const host of list){
 if(!match(bb,host.bb))continue
 let poly=tri
 for(const boundary of host.limits2d){poly=cut(poly,boundary);if(poly.length<3)break}
 if(poly.length<3)continue
 if(!store.has(c))store.set(c,{v:[],n:[],index:[]})
 const buf=store.get(c),start=buf.v.length/3
 for(const q of poly){
 host.emit(q,h,buf)
 const z=host.z(q)
 if(z<low)low=z;if(z>high)high=z
 }
 for(let j=1;j<poly.length-1;j++){
 const ar=area(poly[0],poly[j],poly[j+1])
 if(Math.abs(ar)<1.5e-8)continue
 printed+=Math.abs(ar);faces++
 if(ar>0)buf.index.push(start,start+j,start+j+1)
 else buf.index.push(start,start+j+1,start+j)
 }
 }
 }
 const old=p.layer;p.layer=layer
 for(const [c,b] of store){
 if(!b.index.length)continue
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(b.v,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3))
 g.setIndex(b.index);g.applyMatrix4(matrix);put(p,c,g)
 }
 p.layer=old
 const info={id:p.id,code,name,layer,faces,area:expected/2,coverage:printed/expected,low,high,colors:[...store.keys()],xyz:new T.Vector3().setFromMatrixPosition(matrix).toArray(),orientation:new T.Vector3(0,0,1).transformDirection(matrix).toArray()}
 if(layer)(p.seals??=[]).push(info)
 parcels.push(info)
 return info
}
