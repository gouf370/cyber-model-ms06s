import {T,parts,V,align,Z} from './form.js'

// Same softbox direction for the software path, WebGL and the study plates.
// Fit to the objects, not to the screen, so zooming does not move the light.
export function keyCamera(cam){
 const orientation=cam.quaternion.clone().multiply(align([-.47,.68,.566],Z))
 const inv=new T.Matrix4().makeRotationFromQuaternion(orientation).invert()
 const bounds=new T.Box3(),tmp=new T.Box3(),m=new T.Matrix4()
 for(const p of parts)if(p.obj.visible)for(const mesh of p.meshes){
 if(!mesh.visible||mesh.material.userData.clear||mesh.material.userData.layer)continue
 const g=mesh.geometry
 if(!g.boundingBox)g.computeBoundingBox()
 tmp.copy(g.boundingBox).applyMatrix4(m.multiplyMatrices(inv,mesh.matrixWorld))
 bounds.union(tmp)
 }
 const size=bounds.getSize(new T.Vector3()),span=Math.max(2,size.x,size.y)*1.06
 const eye=bounds.getCenter(new T.Vector3())
 eye.z+=1001;eye.applyQuaternion(orientation)
 const light=new T.OrthographicCamera(-span/2,span/2,span/2,-span/2,1,2001)
 light.position.copy(eye);light.quaternion.copy(orientation)
 light.updateMatrixWorld(true);light.userData={height:span,width:span}
 return light
}
export const kernel=Array.from({length:16},(_,i)=>{
 const a=2.399963*i,r=Math.sqrt(i/15)
 return [Math.cos(a)*r,Math.sin(a)*r]
})
export function shadowProbe(camera,light,N,w,h,depth){
 const sv=h/camera.userData.height,sl=N/light.userData.height
 const start=V([-w*.5/sv,h*.5/sv,-1001])
 const proj=new T.Matrix4().makeTranslation(N/2,N/2,1001*sl)
 proj.multiply(new T.Matrix4().makeScale(sl,-sl,sl))
 proj.multiply(light.matrixWorldInverse).multiply(camera.matrixWorld)
 proj.multiply(new T.Matrix4().makeTranslation(...start.toArray()))
 proj.multiply(new T.Matrix4().makeScale(1/sv,-1/sv,1/sv))
 const e=proj.elements
 // Depth offsets grow with the light footprint. Keep narrow panel cuts sharp.
 const offsets=kernel.map(([x,y])=>[x*2.52,y*2.52])
 return (px,py,z)=>{
 const x=e[0]*px+e[4]*py+e[8]*z+e[12]
 const y=e[1]*px+e[5]*py+e[9]*z+e[13]
 const lit=e[2]*px+e[6]*py+e[10]*z+e[14]
 const base=depth[Math.round(y)*N+Math.round(x)]-lit
 let hits=0
 const radius=base<4?1:Math.min(6.1,1+(base-4)*.093)
 const threshold=2.06+.56*radius
 for(const [u,v] of offsets){
 const dz=depth[Math.round(y+v*radius)*N+Math.round(x+u*radius)]-lit
 if(dz>threshold)hits+=Math.min(1,(dz-threshold)*.47)
 }
 return Math.max(0,hits-1.44)/14.56
 }
}
