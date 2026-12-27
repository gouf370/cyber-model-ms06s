// Technical plate rendered from the same geometry as the viewer.
import fs from 'node:fs'
import {PNG} from 'pngjs'
import {apply,build,defaults,parts} from './src/kit.js'
import {cameraFor} from './src/projection.js'
import {raster} from './src/raster.js'
import {execFileSync} from 'node:child_process'
build()
fs.mkdirSync('artifacts',{recursive:true})
function photo(x,y,w,h,yaw,pitch,s){
 s={...defaults,...s}
 apply(s)
 const k=2,W=w*k,H=h*k
 const cam=cameraFor(W,H,yaw,pitch)
 const {rgba,mask}=raster(cam,W,H,s)
 const data=PNG.sync.write({width:W,height:H,data:Buffer.from(rgba.buffer)})
 const markup='<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" xlink:href="data:image/png;base64,'+data.toString('base64')+'"/>'
 function hit(id){
 const index=parts.findIndex(p=>p.id===id)+1
 let sumx=0,sumy=0,n=0
 for(let i=0;i<mask.length;i++)if(mask[i]===index){n++;sumx+=i%W;sumy+=Math.floor(i/W)}
 if(!n)throw new Error(id)
 let best=Infinity,j
 for(let i=0;i<mask.length;i++)if(mask[i]===index){
 const d=(i%W-sumx/n)**2+(Math.floor(i/W)-sumy/n)**2
 if(d<best){best=d;j=i}
 }
 return [x+(j%W)/k,y+Math.floor(j/W)/k]
 }
 return {markup,hit}
}
const main=photo(0,136,830,1024,-25,7,{})
const head=photo(958,168,904,924,32,13,{focus:'head',explode:.72})
const txt=(x,y,text,size=24,color='#efeff0',anchor='start',weight=500,family='Noto Sans CJK SC')=>'<text x="'+x+'" y="'+y+'" font-family="'+family+'" font-size="'+size+'" font-weight="'+weight+'" text-anchor="'+anchor+'" fill="'+color+'">'+text+'</text>'
const mono=(x,y,text,size=20,color='#aab2c1',anchor='start')=>txt(x,y,text,size,color,anchor,500,'DejaVu Sans Mono')
const ink='#ff796a'
let svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="2060" height="1230" viewBox="0 0 2060 1230">
<defs>
<radialGradient id="bg"><stop stop-color="#303943"/><stop offset="1" stop-color="#12161c"/></radialGradient>
<radialGradient id="ground"><stop stop-color="#050507" stop-opacity=".95"/><stop offset="1" stop-color="#090a0c" stop-opacity="0"/></radialGradient>
<pattern id="grid" patternUnits="userSpaceOnUse" width="46" height="46"><path d="M46 0H0V46" fill="none" stroke="#ddecff" stroke-width=".9" stroke-opacity=".085"/></pattern>
</defs>
<rect width="2060" height="1230" fill="#12161c"/><rect width="844" height="1230" fill="url(#bg)"/><rect x="845" width="1215" height="1230" fill="url(#bg)"/><rect width="2060" height="1230" fill="url(#grid)"/>
<path d="M844 40V1150 M56 1150H2004" stroke="#464e5b" stroke-width="1.4"/>
<rect x="58" y="48" width="7" height="76" fill="#ff5747"/>
<ellipse cx="414" cy="1091" rx="345" ry="57" fill="url(#ground)"/>
<ellipse cx="414" cy="1091" rx="335" ry="42" fill="none" stroke="#7a8290" stroke-opacity=".55" stroke-width="1.4"/>
`
svg+=txt(86,95,'MS-06S',62,'#fff','start',700,'DejaVu Sans')+mono(88,129,'MG   /   1:100   /   Ver.2.0',21,ink)
svg+=txt(772,95,'夏亚专用扎古 II',32,'#f1f2f4','end',700)
svg+=mono(772,131,'MODEL KIT LAB',20,'#acb3c2','end')
svg+=txt(907,94,'头部拆解',43,'#ffffff','start',700)+txt(908,138,'印刷第 8–9 页    /    标准天线 B4',23,'#aab2be')
svg+=mono(2004,95,'STEP 02    /    72%',24,ink,'end')
svg+=main.markup+head.markup
for(let [code,name,x,y] of [
 ['B4','标准天线',938,342],['F11','上盖',938,520],['K2','右侧动力管',938,703],['B7','呼吸器',938,1008],
 ['B5','指挥官头盔',1960,430],['B8','后脑接头',1960,603],['K7','左侧动力管',1960,816],['A8','透明护罩',1960,1008]
]){
 const [u,v]=head.hit('head-'+code.toLowerCase()),left=x<1250,a=left?'start':'end',sign=left?1:-1,bend=u-sign*Math.min(75,Math.abs(u-x)*.38)
 svg+='<path d="M'+x+' '+y+' H'+bend+' L'+u+' '+v+'" fill="none" stroke="#c5cfdb" stroke-width="1.65" stroke-opacity=".8"/><circle cx="'+u+'" cy="'+v+'" r="6" fill="#ff634e" stroke="white" stroke-width="2"/>'
 svg+=mono(x,y-16,code,24,ink,a)+txt(x+sign*(code.length*14.5+14),y-16,name,21,'#e6edf4',a)
}
svg+=txt(58,1197,'说明书版权归万代所有，如有侵权请联系本站删除。',18,'#a1abba')+txt(2004,1197,'模型样例仅供参考，非精准 CAD 建模结果，不可直接用于 3D 打印。',18,'#a1abba','end')+'</svg>'
fs.writeFileSync('artifacts/detail.svg',svg)
execFileSync('inkscape',['artifacts/detail.svg','--export-type=png','--export-filename=artifacts/detail.png'],{env:{...process.env,XDG_CACHE_HOME:'/tmp/kit-cache',INKSCAPE_PROFILE_DIR:'/tmp/kit-inkscape'}})

