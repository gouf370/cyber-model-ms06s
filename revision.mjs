// Export a review sheet using the viewer's own parts and locked B2 renders.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {render} from './render.mjs'
import {fromQuery} from './src/state.js'
import {PNG} from 'pngjs'
fs.mkdirSync('artifacts',{recursive:true})
const svg=['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="2380" height="1500" viewBox="0 0 2380 1500">']
const drift='#ff8375',ink='#eef1f5',sub='#b5bdc9',line='#373d46'
const put=s=>svg.push(s)
function txt(x,y,t,size=22,c=ink,w=500,align='start',font='Noto Sans CJK SC'){
 put('<text font-family="'+font+'" font-size="'+size+'" fill="'+c+'" font-weight="'+w+'" text-anchor="'+align+'" x="'+x+'" y="'+y+'">'+t+'</text>')
}
function mono(x,y,t,size=19,c=sub,align='start'){txt(x,y,t,size,c,500,align,'DejaVu Sans Mono')}
function rule(x,y,a,b,c=line,w=1.4){put('<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'"/>')}
function ellipse(x,y,w,h,fill){put('<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+fill+'"/>')}
function photo(file,x,y,w,h,trim=true){
 const input=PNG.sync.read(fs.readFileSync(file))
 let l=input.width,t=input.height,r=0,b=0
 for(let j=0;j<input.height;j++)for(let i=0;i<input.width;i++){
 if(input.data[(j*input.width+i)*4+3]>5){l=Math.min(l,i);r=Math.max(r,i);t=Math.min(t,j);b=Math.max(b,j)}
 }
 if(trim==='shield'){l=117;r=572;t=39;b=1090}
 if(trim){l=Math.max(0,l-8);r=Math.min(input.width-1,r+8);t=Math.max(0,t-8);b=Math.min(input.height-1,b+8)}
 const pic=trim?new PNG({width:r+1-l,height:b+1-t}):input
 if(trim)PNG.bitblt(input,pic,l,t,pic.width,pic.height,0,0)
 const data=PNG.sync.write(pic).toString('base64')
 put('<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet" xlink:href="data:image/png;base64,'+data+'"/>')
}
function active(k,x,y,w,h){
 const s=k==='hero'?{yaw:-25,pitch:7,machine:true}:fromQuery('?process=5&mark='+k)
 const path='artifacts/plate-'+k
 render(path,s,s.yaw,s.pitch,w*2,h*2)
 photo(path+'.png',x,y,w,h)
}
put(`<defs>
 <radialGradient id="wall" cx="50%" cy="43%" r="65%"><stop stop-color="#323a47"/><stop offset="1" stop-color="#171b21"/></radialGradient>
 <radialGradient id="floor"><stop stop-color="#070a0e" stop-opacity=".85"/><stop offset="1" stop-color="#070a0e" stop-opacity="0"/></radialGradient>
 <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#949fac" stroke-width="1.2" opacity=".135"/></pattern>
 </defs>
 <rect width="2380" height="1500" fill="#111419"/>
 <rect x="53" y="187" width="872" height="1178" rx="15" fill="url(#wall)"/>
 <rect x="53" y="187" width="872" height="1178" rx="15" fill="url(#grid)"/>
 <rect x="952" y="187" width="868" height="1178" rx="15" fill="#1b2027"/>
 <rect x="1847" y="187" width="480" height="573" rx="15" fill="url(#wall)"/>
 <rect x="1847" y="788" width="480" height="577" rx="15" fill="url(#wall)"/>`)
rule(62,49,62,129,drift,9)
txt(91,105,'MS-06S',68,ink,700,'start','DejaVu Sans')
txt(403,99,'夏亚专用扎古 II',44,ink,700)
mono(94,142,'MG  /  1:100  /  Ver.2.0',21,drift)
mono(2323,77,'MODEL KIT LAB      /      834      /      REV. 02',24,sub,'end')
txt(2323,132,'装甲修形与贴纸校准',32,ink,600,'end')
ellipse(492,1255,358,59,'url(#floor)')
put('<ellipse cx="492" cy="1250" rx="330" ry="44" fill="none" stroke="#768294" stroke-width="1" opacity=".55"/>')
active('hero',83,228,813,1042)
mono(89,243,'01  /  MS-06S',18,sub)
txt(89,1321,'修订版整机',29,ink,700)
txt(887,1321,'外甲折面、喷口与成型色',22,sub,500,'end')
mono(995,241,'02  /  B2',19,drift)
txt(995,296,'右肩盾牌',35,ink,700)
txt(1777,292,'同机位、同灯光',22,sub,500,'end')
rule(995,321,1778,321)
rule(1386,362,1386,1172)
for(let [k,x,label] of [['before',1168,'上一版'],['after',1604,'修订版']]){
 photo('dist/check/'+k+'-shield.png',x-205,349,410,802,'shield')
 txt(x,1198,label,25,k==='before'?sub:drift,600,'middle')
}
rule(995,1232,1778,1232)
txt(995,1283,'①   两行白字与翼徽',24,ink,600)
txt(995,1325,'⑩   两排战果标记，每排 5 枚',24,ink,600)
mono(1777,1325,'P.21',21,sub,'end')
for(let [key,base,idx,title,label] of [['front',187,'03','右肩正面','⑮   A12 编号与机师名'],['back',788,'04','右肩背面','⑥   金色徽章与 MS-06']]){
 mono(1887,base+54,idx+'  /  C8',19,drift)
 txt(2289,base+58,title,26,ink,700,'end')
 active(key,1891,base+98,392,386)
 txt(2087,base+537,label,23,sub,500,'middle')
}
rule(57,1410,2321,1410)
txt(58,1461,'根据说明书与同版实拍重建。微小字样和尺寸为近似表达。',21,sub)
txt(2323,1461,'说明书版权归万代所有，如有侵权请联系本站删除。模型样例仅供参考，非精准 CAD 建模结果，不可直接用于 3D 打印。',19,sub,400,'end')
put('</svg>')
fs.writeFileSync('artifacts/revision.svg',svg.join('\n'))
execFileSync('inkscape',['artifacts/revision.svg','--export-type=png','--export-filename=artifacts/revision.png'],{env:{...process.env,XDG_CACHE_HOME:'/tmp/kit-cache',XDG_CONFIG_HOME:'/tmp/kit-config'}})
console.log('Saved artifacts/revision.png')
