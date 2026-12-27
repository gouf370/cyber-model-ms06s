import {V,at,mat,join,polar,D,cos,sin} from './form.js'
import {parts} from './kit.js'
export function decorations(s,project,w,h,cam){
 const axis=document.querySelector('#axis'),floor=document.querySelector('#ground'),o=document.querySelector('#overlay')
 const px=h/cam.userData.height
 const mid=project([0,0,0])
 const lines=(x1,y1,x2,y2,c='#707680',t=1)=>`<line x1="${x1}" x2="${x2}" y1="${y1}" y2="${y2}" stroke="${c}" stroke-width="${t}"/>`
 const svg=(inner,w,h)=>`<svg width="${w}" height="${h}" aria-hidden="true">${inner}</svg>`
 const vecs=[[1,0,0],[0,1,0],[0,0,1]].map((v,i)=>[...V(v).transformDirection(cam.matrixWorldInverse).toArray(),['X','Y','Z'][i],['#fe6a5e','#83d0a7','#73a7ef'][i]]).sort((a,b)=>a[2]-b[2])
 axis.innerHTML=svg(vecs.map(([x,y,z,n,c])=>{
 const l=24+Math.max(0,z)*4
 return lines(37,37,37-x*l*.7,37+y*l*.7,'#747b87')+lines(37,37,37+x*l,37-y*l,c,1.6)+`<circle cx="${37+x*l}" cy="${37-y*l}" r="8" fill="#1b1e23" stroke="${c}"/><text x="${37+x*l}" y="${40.7-y*l}" font-family="Plex" font-size="11" text-anchor="middle" fill="${c}">${n}</text>`
 }).join('')+'<circle cx="37" cy="37" r="3" fill="#a7afb8"/>',75,75)
 const whole=!s.focus&&!s.only&&!s.set&&!s.explode
 let ground=''
 if(whole&&s.pitch>1&&s.zoom<1.95&&!s.service){
 const [cx,cy]=mid,r=74*px,v=sin(s.pitch*D)
 const arc=(l,a,b,color,t=1)=>`<path d="M ${cx+l*r*cos(a*D)} ${cy+l*r*v*sin(a*D)} A ${r*l} ${r*l*v} 0 ${b-a>180?1:0} 1 ${cx+l*r*cos(b*D)} ${cy+l*r*v*sin(b*D)}" fill="none" stroke="${color}" stroke-width="${t}"/>`
 ground='<defs><radialGradient id="shade"><stop stop-color="#030408" stop-opacity=".86"/><stop offset="1" stop-color="#030508" stop-opacity="0"/></radialGradient></defs>'
 for(let [x,y,a,b] of [[cx,cy,r,r*.16],...[-32,32].map(x=>[...project([x,.02,2]),24*px,Math.max(6,24*px*v)])])ground+=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#shade)"/>`
 for(let l of [1,.94,.72])ground+=arc(l,0,359.96,l===1?'#b8c1d443':'#a1b3c521')
 for(let j=0;j<144;j++){
 const a=j*2.5*D,t=(j%6?.978:.946)
 ground+=lines(cx+r*t*cos(a),cy+r*v*t*sin(a),cx+r*cos(a),cy+r*v*sin(a),j%6?'#bdc8d332':'#c9d8e76b')
 }
 for(let a of [15,149,202,326])ground+=arc(1,a,a+10,'#e85b4bb5',1.7)
 }
 floor.innerHTML=ground
 let overlay='',buttons=''
 if(s.diagram){
  const helmet=parts.find(p=>p.domeRows)
  const rows=helmet.domeRows.map(row=>row.map(x=>project(at(x,helmet.obj.matrixWorld))))
  const path=(row,c,t,dashed='')=>'<polyline points="'+row.map(x=>x.map(n=>n.toFixed(2)).join(',')).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+t+'" '+dashed+'/>'
  const r=s.section,selected=rows[r]
  if(s.diagram==='rings'){
   rows.forEach((row,i)=>{if(i!==r)overlay+=path(row,i%3?'#c2d7eb73':'#d2e7ffd0',i%3?.85:1.25)})
   for(let j=0;j<64;j+=4)overlay+=path(rows.map(row=>row[j]),'#a9c9df72',1,'stroke-dasharray="4 3"')
  }
  overlay+=path(selected,'#171019a6',4.7)+path(selected,s.diagram==='rings'?'#ff624e':'#ffe7bd',2.25)
  for(let j=0;j<64;j+=r===18?64:4){
   const [x,y]=selected[j];overlay+='<circle cx="'+x+'" cy="'+y+'" r="3.15" stroke="#411c1d" fill="#ff8971"/>'
  }
  const geom=helmet.domeRows[r],width=Math.abs(geom[16][0])*2,depth=Math.abs(geom[32][2]-geom[0][2])
  const txt='B5   /   '+(r+1)+' of 19    ·    '+width.toFixed(2)+' × '+depth.toFixed(2)+' mm'
  overlay+='<text x="'+(w/2)+'" y="'+(h-12)+'" fill="#dbe1eb" text-anchor="middle" font-family="Plex,monospace" font-size="13">'+txt+'</text>'
 }
 if(s.tab==='process'&&s.stage===1&&!s.only&&!s.explode&&w>450){
 for(const [y,n] of [[175,'头顶'],[148,'肩轴'],[103,'髋轴'],[68,'膝轴'],[0,'基面']]){
 const [x,b]=project([0,y,0]),end=Math.min(w-130,x+67*px)
 overlay+=`<path d="M${x} ${b} H${end}" stroke-dasharray="4 4" stroke="#ff7667a6"/><circle cx="${end}" cy="${b}" r="2.8" fill="#ff695b"/><text x="${end+8}" y="${b-6}" font-size="13" fill="#f0f2f8">${n}</text><text x="${end+8}" y="${b+11}" font-family="Plex" font-size="12" fill="#ff7667">${y} mm</text>`
 }
 }
 if(s.tags&&whole&&!s.frame&&!s.selected&&s.tab==='lab'&&s.angle==='iso'&&s.zoom===1&&w>700&&h>435&&s.pan.every(v=>!v)){
 for(const [id,anchor,side,dy,label,unit] of [
 ['shield',[-17.22,-29,1],-1,-.032,'右肩盾牌','shield-b2'],
 ['spikes',[5,4.4,14],1,-.055,'左肩刺甲','spikes-b12'],
 ['machine',[0,9.71,22],-1,-.048,'扎古机枪','machine-j18'],
 ['left-leg',[0,36,14],1,.037,'左腿装甲','left-leg-e5']
 ]){
 let p=parts.find(p=>p.id===unit&&p.obj.visible)
 if(!p)continue
 const [x,y]=project(at(anchor,p.obj.matrixWorld)),ey=y+h*dy,midX=x+side*Math.abs(h*dy)
 const end=side>0?Math.min(w-177,Math.max(midX+36,w*.743)):Math.max(122,Math.min(midX-32,w*.231))
 if(side*(end-midX)<15||ey<64||ey>h-25||id==='shield'&&ey<165)continue
 const bx=side>0?end+7:end-8
 overlay+=`<polyline points="${x},${y} ${midX},${ey} ${end},${ey}" stroke="#c7d2df9c" stroke-width="1" fill="none"/><circle cx="${x}" cy="${y}" r="7" stroke="#fff" stroke-opacity=".89" fill="#29202366"/><circle cx="${x}" cy="${y}" r="3.8" fill="#ff5c48"/>`
 buttons+=`<button class="hotspot" data-act="focus" data-val="${id}" style="top:${ey}px;left:${bx}px;transform:translate(${side>0?0:-100}%,-50%)">${label}<svg width="13" height="13" viewBox="0 0 14 14"><path d="M4 2 9 7 4 12" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>`
 }
 }
 o.innerHTML=svg(overlay,w,h)+buttons
 document.querySelector('#loading').hidden=parts.some(p=>p.obj.visible)
 document.querySelector('#loading').textContent='当前部件已隐藏，可在目录中恢复显示'
}
