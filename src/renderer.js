import {keyCamera} from './light.js'
import {T,parts,lens} from './form.js'
import {scene} from './kit.js'
import {raster} from './raster.js'
import {cameraFor,project} from './projection.js'
const vert=`
varying vec3 N;
void main(){
 N=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const frag=`
varying vec3 N;
uniform vec3 albedo;
uniform float specular, opacity, glow, luminosity, dim, metal, label;
float satur(float v){return clamp(v,0.,1.);}
float spot(vec3 a,vec3 b,float e){return pow(max(0.,dot(a,b)),e);}
void main(){
 vec3 n=normalize(N);if(n.z<0.)n=-n;
 float key=max(0.,dot(n,vec3(-.47,.68,.566))), fill=max(0.,dot(n,vec3(.826,.27,.389)));
 float rim=spot(n,vec3(.88,.45,-.17),4.);
 float spec=specular*(.345*spot(n,vec3(-.349,.413,.84),98.)+.22*spot(n,vec3(.59,.512,.622),145.)+.184*spot(n,vec3(.103,.582,.805),172.)+.0627*spot(n,vec3(-.276,.404,.867),19.));
 float keyStrip=max(0.,1.-abs(n.x+.421*n.z+.134*n.y)*5.65-abs(n.y-.087)*1.81);
 float fillStrip=max(0.,1.-abs(n.x-.823*n.z+.123*n.y)*5.43-abs(n.y-.156)*1.61);
 spec+=specular*(.12157*keyStrip*keyStrip+.0549*fillStrip*fillStrip);
 float fres=pow(1.-satur(n.z),3.);
 float diff=mix(.459+.085*n.y+.562*key+.244*fill,.756+.304*key+.076*fill,label)*luminosity;
 vec3 col=albedo*(diff+vec3(.033*key,0.,.039*fill))+spec+(1.-label*.88)*(vec3(.192,.278,.361)*rim+vec3(.082,.106,.153)*fres);
 col+=metal*vec3(.086,.102,.125)*pow(satur(.5-n.y*1.65),3.)*(.61+.39*n.x);
 if(glow>0.)col=vec3(1.,.357+spec,.565+spec);
 if(opacity<1.)col=vec3(.244,.206,.306)+spec*3.+.37*spot(n,vec3(-.38,0.,.925),64.)+fres*.56;
 gl_FragColor=vec4(col*dim,opacity);
}`
const screen=`
varying vec2 U;
uniform sampler2D rgb,dep,keyMap;
uniform mat4 reproject;
uniform vec2 px,aa;
uniform float zScale,lightSize,soft;
float shade(vec2 uv,float z,float r){
 float d=(z-texture2D(dep,uv).x)*zScale;
 return d/(abs(d)+r);
}
float shadeKey(vec2 uv,float depth){
 vec3 q=(reproject*vec4(vec3(uv,depth)*2.-1.,1.)).xyz*.5+.5;
 float dz=(q.z-texture2D(keyMap,q.xy).x)*lightSize;
 float radius=clamp(1.+(dz-4.)*.093,1.,6.1),hits=0.;
 for(int j=0;j<16;j++){
 float i=float(j),a=2.399963*i;
 float r=sqrt(i/15.)*2.52*radius*soft;
 float delta=(q.z-texture2D(keyMap,q.xy+vec2(cos(a),sin(a))*r).x)*lightSize;
 hits+=clamp((delta-2.06-.56*radius)*.47,0.,1.);
 }
 return max(0.,hits-1.44)/14.56;
}
void main(){
 vec4 c=texture2D(rgb,U);
 if(aa.x>0.){
 vec2 t=vec2(aa.x,-aa.y);
 c=(texture2D(rgb,U+aa)+texture2D(rgb,U-aa)+texture2D(rgb,U+t)+texture2D(rgb,U-t))*.25;
 }
 if(c.a<.001)discard;
 float z=texture2D(dep,U).x;
 float occ=0.;
 for(int j=0;j<20;j++){
 float i=float(j);
 float a=i*2.4;
 float r=1.58*exp(i*.17);
 vec2 o=px*vec2(cos(a),sin(a))*r;
 occ+=max(0.,shade(U+o,z,r)+shade(U-o,z,r)-.047);
 }
 c.rgb*=max(.36,1.-.06975*occ);
 if(soft>0.&&z<.999){
 float eye=smoothstep(.13,.27,c.b-c.g)*smoothstep(.32,.53,c.r-c.g);
 c.rgb*=1.-.207*shadeKey(U,z)*(1.-eye);
 }
 gl_FragColor=c;
}`
function shader(source){
 const {c,metal,clear}=source.userData
 return new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,transparent:clear,depthWrite:!clear,side:T.DoubleSide,uniforms:{
 albedo:{value:new T.Color()},specular:{value:1},luminosity:{value:1},metal:{value:metal?1:0},label:{value:0},opacity:{value:clear?.19:1},glow:{value:Number(c===lens)},dim:{value:1}
 },userData:{...source.userData}})
}
function webgl(canvas,gl){
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,premultipliedAlpha:true,antialias:false})
 renderer.setClearColor(0,0)
 const target=new T.WebGLRenderTarget(2,2,{depthTexture:new T.DepthTexture(2,2,T.UnsignedIntType)})
 const N=Math.min(2048,gl.getParameter(gl.MAX_TEXTURE_SIZE))
 const keyPass=new T.WebGLRenderTarget(N,N,{depthTexture:new T.DepthTexture(N,N,T.UnsignedIntType)})
 const depth=new T.MeshDepthMaterial({side:T.DoubleSide})
 const pass=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const uniforms={rgb:{value:target.texture},dep:{value:target.depthTexture},px:{value:new T.Vector2()},aa:{value:new T.Vector2()},zScale:{value:1},
 keyMap:{value:keyPass.depthTexture},soft:{value:0},lightSize:{value:N},reproject:{value:new T.Matrix4()}}
 pass.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms,vertexShader:'varying vec2 U; void main(){U=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:screen,depthTest:false,depthWrite:false})))
 const pool=new Map()
 return (cam,w,h,s,fast)=>{
 const q=Math.min(2.1,window.devicePixelRatio||1),ww=Math.round(w*q),hh=Math.round(h*q)
 if(canvas.width!==ww||canvas.height!==hh)renderer.setSize(ww,hh,false)
 const mult=fast?Math.min(1,1150/h,1540/w):Math.min(2.88,2520/h,3460/w)
 const rw=Math.round(w*mult),rh=Math.round(h*mult)
 if(target.width!==rw||target.height!==rh)target.setSize(rw,rh)
 uniforms.px.value.set(1/rw,1/rh)
 if(!fast&&mult/q>1.21)uniforms.aa.value.set(.226/ww,.226/hh)
 else uniforms.aa.value.set(0,0)
 uniforms.soft.value=0
 if(!fast&&!s.wire){
 const light=keyCamera(cam),hidden=[]
 for(const p of parts)if(p.obj.visible)for(const mesh of p.meshes){
 if(mesh.visible&&(mesh.material.userData.layer||mesh.material.userData.clear)){
 hidden.push(mesh);mesh.visible=false
 }
 }
 scene.overrideMaterial=depth
 try{renderer.setRenderTarget(keyPass);renderer.render(scene,light)}
 finally{scene.overrideMaterial=null;for(const m of hidden)m.visible=true}
 uniforms.reproject.value.copy(light.projectionMatrix).multiply(light.matrixWorldInverse).multiply(cam.matrixWorld).multiply(cam.projectionMatrixInverse)
 uniforms.soft.value=1/N
 uniforms.lightSize.value=N*2000/light.userData.height
 }
 uniforms.zScale.value=2000*rh/cam.userData.height
 for(const p of parts)if(p.obj.visible)for(const m of p.meshes){
 const {c,layer,metal}=m.material.userData,selected=p.id===s.selected
 const key=c+'-'+layer+'-'+Number(selected)
 if(!pool.has(key))pool.set(key,shader(m.material))
 const sh=pool.get(key),u=sh.uniforms
 m.material=sh
 sh.wireframe=s.wire
 const print=layer>0&&c!==lens
 u.albedo.value.setHex(selected&&!s.only&&!print?0xffa441:s.clay&&!metal&&!print?0xcbcfd6:c,T.LinearSRGBColorSpace)
 u.label.value=Number(print)
 u.specular.value=print?.105:s.metal?1.53:metal?1.063:.88
 u.metal.value=Number(!print&&(s.metal||metal))
 u.luminosity.value=s.light
 u.dim.value=s.selected&&!selected?.6:1
 }
 renderer.setRenderTarget(target);renderer.render(scene,cam)
 renderer.setRenderTarget(null);renderer.render(pass,camera)
 }
}
export function viewer(canvas,forced,callback){
 const gl=!forced&&canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true})
 const gpu=gl&&webgl(canvas,gl)
 const ctx=!gpu&&canvas.getContext('2d')
 let cam,mask,frame=0,fineTimer
 const ray=new T.Raycaster()
 function draw(s,fast=false){
 if(frame)cancelAnimationFrame(frame)
 clearTimeout(fineTimer)
 frame=requestAnimationFrame(()=>{
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 cam=cameraFor(w,h,s.yaw,s.pitch,s.zoom,s.pan,s.lock)
 if(gpu)gpu(cam,w,h,s,fast)
 else{
 const mult=fast?Math.min(.85,560/h,800/w):Math.min(2.25,1750/h,2200/w)
 const nw=Math.round(w*mult),nh=Math.round(h*mult)
 let res=raster(cam,nw,nh,{...s,fast});mask=res.mask
 if(canvas.width!==nw||canvas.height!==nh){canvas.width=nw;canvas.height=nh}
 ctx.putImageData(new ImageData(res.rgba,nw,nh),0,0)
 }
 callback((v)=>project(cam,v),w,h,cam)
 frame=0
 if(fast)fineTimer=setTimeout(()=>draw(s),130)
 })
 }
 return {draw,engine:gpu?'WebGL 2':'CPU',pick(x,y){
 if(!cam)return
 if(mask)return parts[mask[Math.floor(y*canvas.height)*canvas.width+Math.floor(x*canvas.width)]-1]
 ray.setFromCamera({x:2*x-1,y:1-2*y},cam)
 const hits=ray.intersectObjects(parts.filter(p=>p.obj.visible).flatMap(p=>p.meshes.filter(m=>m.visible)),false)
 return hits[0]?.object.userData.part
 }}
}
