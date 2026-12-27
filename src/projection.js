import {T,V,mat,zero,parts} from './form.js'
export function cameraFor(w,h,yaw,pitch,zoom=1,pan=[0,0],lock=null){
 const rot=mat(zero,[pitch*-1,yaw,0]),inv=rot.clone().invert()
 let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity
 const m=new T.Matrix4()
 for(let p of parts)if(p.obj.visible){
 const e=m.multiplyMatrices(inv,p.obj.matrixWorld).elements
 for(const mesh of p.meshes)if(mesh.visible){
 const g=mesh.geometry
 if(!g.boundingBox)g.computeBoundingBox()
 const {min,max}=g.boundingBox
 for(let u of [min.x,max.x])for(let v of [min.y,max.y])for(let f of [min.z,max.z]){
 const x=e[0]*u+e[4]*v+e[8]*f+e[12],y=e[1]*u+e[5]*v+e[9]*f+e[13]
 if(x<l)l=x;if(x>r)r=x;if(y<b)b=y;if(y>t)t=y
 }
 }
 }
 if(!Number.isFinite(l)){l=b=-100;t=r=100}
 const center=lock?.center||[(r+l)/2,(t+b)/2]
 const height=(lock?.height||Math.max((r-l)*h/w,t-b,1.1)*1.11)/zoom,width=height*w/h
 const target=V([center[0]-pan[0]*width,center[1]+pan[1]*height,0]).applyMatrix4(rot)
 const cam=new T.OrthographicCamera(-width/2,width/2,height/2,-height/2,1,2001)
 cam.position.copy(V([0,0,1001]).applyMatrix4(rot)).add(target)
 cam.quaternion.setFromRotationMatrix(rot);cam.updateMatrixWorld(true)
 cam.userData={center,height,width,w,h}
 return cam
}
export function project(cam,xyz,w=cam.userData.w,h=cam.userData.h){
 let a=V(xyz).project(cam)
 return [(a.x*.5+.5)*w,(.5-.5*a.y)*h]
}
