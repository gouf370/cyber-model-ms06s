import {keyCamera,shadowProbe} from './light.js'
import {T,parts,lens} from './form.js'
// A CPU orthographic renderer for the audit sheets, thumbnails and WebGL-less clients.
// Vertices are transformed into camera pixels. All triangles share a depth buffer.
const clamp=(x,m=1)=>Math.min(m,Math.max(0,x))
let buff=new Float32Array(0)
export function raster(camera,w,h,style={}){
 const depthOnly=style.depthOnly
 const n=w*h,zbuf=new Float32Array(n).fill(-1e6),mask=new Uint16Array(depthOnly?0:n),rgba=new Uint8ClampedArray(depthOnly?0:n*4)
 let visibility=null
 if(!depthOnly&&!style.fast&&!style.wire&&style.shadows!==false&&h>190){
 const key=keyCamera(camera),size=Math.min(1792,Math.max(512,Math.round(Math.max(w,h)*1.28)))
 const depth=raster(key,size,size,{depthOnly:true})
 visibility=shadowProbe(camera,key,size,w,h,depth)
 }
 const packed=new Uint32Array(rgba.buffer),scale=h/camera.userData.height
 const m=new T.Matrix4()
 function draw(mesh,pid,transparent){
 const data=mesh.material.userData,g=mesh.geometry,c=data.c
 if(depthOnly&&(transparent||data.layer))return
 const {position:pos,normal:nrm}=g.attributes
 const index=g.index.array,a=pos.array,no=nrm.array
 const e=m.multiplyMatrices(camera.matrixWorldInverse,mesh.matrixWorld).elements
 if(buff.length<pos.count*6)buff=new Float32Array(pos.count*6)
 let mat=style.metal||data.metal?1:0
 let red=c>>16,green=(c>>8)&255,blue=c&255
 const label=data.layer>0&&c!==lens,selected=style.selected===mesh.userData.part.id&&!style.only
 const white=style.clay&&!data.metal&&!label
 if(white){red=191;green=195;blue=203}
 if(selected&&!label){red=255;green=164;blue=65}
 const v=buff
 for(let i=0,j=0;i<a.length;i+=3,j+=6){
 const x=a[i],y=a[i+1],z=a[i+2],u=no[i],b=no[i+1],d=no[i+2]
 v[j]=w*.5+scale*(e[0]*x+e[4]*y+e[8]*z+e[12])
 v[j+1]=h*.5-scale*(e[1]*x+e[5]*y+e[9]*z+e[13])
 v[j+2]=scale*(e[2]*x+e[6]*y+e[10]*z+e[14]+1001)
 v[j+3]=e[0]*u+e[4]*b+e[8]*d
 v[j+4]=e[1]*u+e[5]*b+e[9]*d
 v[j+5]=e[2]*u+e[6]*b+e[10]*d
 }
 for(let i=0;i<index.length;i+=3){
 const j=index[i]*6,k=index[i+1]*6,q=index[i+2]*6
 const x0=v[j],y0=v[j+1],x1=v[k],y1=v[k+1],x2=v[q],y2=v[q+1]
 const xMin=Math.max(0,Math.ceil(Math.min(x0,x1,x2))),xMax=Math.min(w-1,Math.floor(Math.max(x0,x1,x2)))
 if(xMax<xMin)continue
 const yMin=Math.max(0,Math.ceil(Math.min(y0,y1,y2))),yMax=Math.min(h-1,Math.floor(Math.max(y0,y1,y2)))
 if(yMax<yMin)continue
 const dx=x1-x0,dy=y1-y0,du=x2-x0,dv=y2-y0
 const area=dx*dv-dy*du
 if(Math.abs(area)<.001)continue
 const f=dv/area,g=-du/area,a=-dy/area,b=dx/area
 const z0=v[j+2],z1=v[k+2]-z0,z2=v[q+2]-z0
 const edge=Math.max(Math.hypot(du,dv),Math.hypot(dx,dy),Math.hypot(x2-x1,y2-y1))*.55/Math.abs(area)
 for(let y=yMin;y<=yMax;y++){
 let u=(xMin-x0)*f+(y-y0)*g,d=(xMin-x0)*a+(y-y0)*b
 for(let x=xMin;x<=xMax;x++,u+=f,d+=a){
 if(u<-.00001||d<-.00001||u+d>1.00001)continue
 const idx=y*w+x,z=z0+z1*u+z2*d
 if(z<=zbuf[idx])continue
 if(depthOnly){zbuf[idx]=z;continue}
 const l=1-u-d
 let nx=v[j+3]*l+v[k+3]*u+v[q+3]*d,ny=v[j+4]*l+v[k+4]*u+v[q+4]*d,nz=v[j+5]*l+v[k+5]*u+v[q+5]*d
 if(nz<0){nx=-nx;ny=-ny;nz=-nz}
 const inv=1/Math.sqrt(nx*nx+ny*ny+nz*nz+.000001)
 nx*=inv;ny*=inv;nz*=inv
 const key=Math.max(0,-.47*nx+.68*ny+.566*nz),fill=Math.max(0,.826*nx+.27*ny+.389*nz)
 const rim=Math.max(0,.88*nx+.45*ny-.17*nz)**4
 const shine=label?.105:style.metal?1.53:data.metal?1.063:.88
 const strip=Math.pow(Math.max(0,-.349*nx+.413*ny+.84*nz),98)
 let spec=shine*(88*strip+56*Math.pow(Math.max(0,.59*nx+.512*ny+.622*nz),145)+47*Math.pow(Math.max(0,.103*nx+.582*ny+.805*nz),172)+16*Math.pow(Math.max(0,-.276*nx+.404*ny+.867*nz),19))
 const keyStrip=Math.max(0,1-Math.abs(nx+.421*nz+.134*ny)*5.65-Math.abs(ny-.087)*1.81)
 const fillStrip=Math.max(0,1-Math.abs(nx-.823*nz+.123*ny)*5.43-Math.abs(ny-.156)*1.61)
 spec+=shine*(31*keyStrip*keyStrip+14*fillStrip*fillStrip)
 const fres=(1-nz)**3
 let light=label?.756+.304*key+.076*fill:.459+.085*ny+.562*key+.244*fill
 if(style.light!=null)light*=style.light
 const sheen=label?.12:1
 let R=red*(light+.033*key)+spec+sheen*(49*rim+21*fres),G=green*light+spec+sheen*(71*rim+27*fres),B=blue*(light+.039*fill)+spec+sheen*(92*rim+39*fres)
 if(mat&&!label){const refl=clamp(.5-ny*1.65)**3*(.61+.39*nx);R+=22*refl;G+=26*refl;B+=32*refl}
 if(c===lens){R=255;G=91+spec;B=144+spec}
 if(transparent){
 const glint=14*Math.pow(Math.max(0,.925*nz-.38*nx),64)+4
 R=rgba[4*idx]*.83+12+spec*.65+glint;G=rgba[4*idx+1]*.83+10+spec*.65+glint;B=rgba[4*idx+2]*.84+18+spec*.65+glint
 }
 if(style.wire){const f=Math.min(l,u,d)<edge?.93:.15;R*=f;G=G*f+42*f;B=B*f+61*f}
 if(style.selected&&mesh.userData.part.id!==style.selected){R*=.58;G*=.61;B*=.68}
 zbuf[idx]=z;mask[idx]=pid
 packed[idx]=(255<<24)|((Math.min(255,B)|0)<<16)|((Math.min(255,G)|0)<<8)|(Math.min(255,R)|0)
 }
 }
 }
 }
 for(let clear of (depthOnly?[false]:[false,true]))for(let i=0;i<parts.length;i++){
 const p=parts[i];if(!p.obj.visible)continue
 for(let mesh of p.meshes)if(mesh.visible&&mesh.material.transparent===clear)draw(mesh,i+1,clear)
 }
 if(depthOnly)return zbuf
 if(!style.fast&&!style.wire){
 const pairs=[]
 for(let r of [1.4,3.2,7,15,31]){
 if(h<260&&r>7)break
 for(let j=0;j<5;j++){
 let angle=j*Math.PI*.2+r
 pairs.push([Math.round(r*Math.sin(angle))*w+Math.round(r*Math.cos(angle)),r])
 }}
 for(let i=0;i<n;i++){
 if(!mask[i])continue
 const z=zbuf[i]
 let occ=0
 for(let k=0;k<pairs.length;k++){
 const d=pairs[k][0],r=pairs[k][1],za=zbuf[i+d]-z,zb=zbuf[i-d]-z
 if(Number.isNaN(za+zb))continue
 const fa=za/(Math.abs(za)+r),fb=zb/(Math.abs(zb)+r)
 occ+=Math.max(0,fa+fb-.05)
 }
 const isEye=parts[mask[i]-1].id==='head-a6'||parts[mask[i]-1].id==='head-a8'
 const cast=visibility&&!isEye?visibility(i%w,(i/w)|0,z):0
 const ao=Math.max(.36,1-occ/pairs.length*1.395)*(1-.207*cast)
 rgba[i*4]*=ao;rgba[i*4+1]*=ao;rgba[i*4+2]*=ao
 }}
 return {rgba,mask}
}
