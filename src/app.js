import {Box,Boxes,Layers,Workflow,BookOpen,CircleHelp,Search,RotateCcw,Orbit,Maximize,Minimize,PanelLeft,PanelLeftClose,Scan,Grid2X2,ScanText,SlidersHorizontal,Plus,Minus,Eye,EyeOff,ChevronRight,ChevronLeft,ChevronDown,X,ChevronsUpDown,Layers3,Info,Settings2,SquareStack,Component,Check,Move3D,MousePointerClick,Focus,Link,Undo2,List,Copy,Expand} from 'lucide'
import {build,apply,defaults,parts,modules} from './kit.js'
import {viewer} from './renderer.js'
import {decorations} from './scene-ui.js'
import {prints,choices,printModes,currentMode,markView,chooseInk,sealId,sealCodes} from './print-study.js'
import {steps,process as workflow,sources,motions,actionNote,manual,shieldRef,sheetRef} from './content.js'
import {fresh,group,part,fromQuery,href,select,inspect,setAngle,lesson} from './state.js'
const icons={Box,Boxes,Layers,Workflow,BookOpen,CircleHelp,Search,RotateCcw,Orbit,Maximize,Minimize,PanelLeft,PanelLeftClose,Scan,Grid:Grid2X2,ScanText,SlidersHorizontal,Plus,Minus,Eye,EyeOff,ChevronRight,ChevronLeft,ChevronDown,X,Split:Layers3,Info,Settings2,SquareStack,Component,Check,Move3D,MousePointerClick,Focus,Link,Undo2,List,Copy,Expand}
const $=sel=>document.querySelector(sel),all=sel=>Array.from(document.querySelectorAll(sel))
const icon=(key,size=18)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key][2].map(([tag,a])=>'<'+tag+' '+Object.entries(a).filter(([k])=>k!=='key').map(([k,v])=>k+'="'+v+'"').join(' ')+' />').join('')}</svg>`
const btn=(act,val,inner,cls='',tip='')=>`<button data-act="${act}" data-val="${val}" class="${cls}" ${tip?'aria-label="'+tip+'" title="'+tip+'"':''}>${inner}</button>`
const anchor=(url,t)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${t}</a>`
const pdf=(n,t)=>anchor(manual+'#page='+(1+Math.floor(n/2)),icon('BookOpen',16)+t)
const toggle=(key,label)=>btn('toggle',key,label+'<b></b>','toggle'+(s[key]?' on':''))
const chip=(act,val,text,on=false)=>btn(act,val,text,'chip'+(on?' on':''))
const close=(act)=>btn(act,'',icon('X'),'x','关闭')
const asset=name=>globalThis.embeddedKit?.[name]||'./'+name
const thumb=id=>`<span class="thumb"><img src="${asset('thumb/'+id+'.png')}" alt=""></span>`
const heading=(name,extra='')=>`<div class="heading"><h2>${name}</h2>${extra}${btn('drawer','',icon(mobile()?'X':'PanelLeftClose',18),'','收起目录')}</div>`
const canvas=$('#canvas'),list=$('#list'),top=$('#sidehead'),foot=$('#sidefoot'),query=$('#search'),panel=$('#panel'),detail=$('#selected'),modal=$('#modal'),explode=$('#explode')
const mobile=()=>matchMedia('(max-width:910px)').matches
const forced=new URLSearchParams(location.search).get('engine')==='software'
let s,view,scroll=0,comparison='shield',copyTimeout
all('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i,e.dataset.i==='CircleHelp'?21:18))
function draw(fast=false){apply(s);view.draw(s,fast)}
function setQuery(){
 if(location.protocol==='file:')return
 let h=href(s)
 if(modal.open&&modal.classList.contains('compare'))h+=(h?'&':'')+'compare='+comparison
 if(forced)h+=(h?'&':'')+'engine=software'
 const url=location.pathname+(h?'?'+h:'')
 try{history.replaceState(null,'',url)}catch{}
}
function bar(input){
 const v=Number(input.value),pct=(v-Number(input.min))/(Number(input.max)-Number(input.min))*100
 input.style.setProperty('--progress',pct+'%')
 input.nextElementSibling&&(input.nextElementSibling.textContent=s.diagram&&input===explode?v+'/19':v+'%')
 if(input.dataset.slider)input.closest('label').querySelector('output').textContent=v+'%'
}
function slider(key,label,min=0,max=100){
 const v=Math.round(s[key]*100)
 return `<label class="slider"><span>${label}</span><output class="pct">${v}%</output><input type="range" data-slider="${key}" min="${min}" max="${max}" value="${v}"></label>`
}
const formModes=()=>'<div class="line modes3">'+[['rings','截面'],['shell','放样'],['','分件']].map(([v,t])=>chip('form',v,t,s.diagram===v)).join('')+'</div>'
const frameStudy=()=>'<div class="line modes3">'+chip('study','all','内架全景',!s.study)+chip('study','seat','座舱特写',!!s.study)+'</div>'
const drumModes=()=>'<div class="spread drum"><span>机枪弹鼓</span><div class="line">'+chip('drum','gun','枪身',!s.drum)+chip('drum','rear','后裙',s.drum)+'</div></div>'
const inkTabs=()=>'<div class="inkTabs" role="group" aria-label="贴纸图层">'+Object.entries(printModes).map(([k,v])=>btn('ink',k,v,currentMode(s)===k?'on':'')).join('')+'</div>'
const inkQuick=()=>btn('ink',s.decals?'plain':'guide',icon(s.decals?'EyeOff':'Eye',15)+(s.decals?'素组':'全部贴纸'))
const inkJump=key=>btn('mark',key,icon('ScanText',16)+'贴纸特写','inkJump')
const comparisonLink=key=>btn('compare',key,icon('SquareStack',16)+'修订对照','cLink')
function printStudy(){
 const k=s.mark||'all',item=prints[k]
 const warning=k==='shield'&&currentMode(s)==='sticker'?'盾牌只用转印贴。切回「转印贴」或「全部」查看图案。':item[3]
 return '<div class="controls printStudy"><div class="spread"><strong>'+item[0]+'</strong>'+anchor(k==='shield'?shieldRef:sheetRef,k==='shield'?'盾牌实拍 ↗':'贴纸实拍 ↗')+'</div>'+inkTabs()+'<p class="hint">'+warning+'</p><div class="inkGrid">'+Object.entries(prints).map(([name,v])=>chip('mark',name,v[0],name===k)).join('')+'</div>'+toggle('metal','金属光泽')+comparisonLink(({all:'hero',spikes:'torso',front:'torso',back:'rear',foot:'shoes',leg:'shoes',pack:'rear',head:'torso',body:'torso',arm:'torso',waist:'front',cannon:'rear',drum:'hero'})[k]||'shield')+'</div>'
}
function sealInfo(p){
 if(!p?.seals?.length)return
 const rows=p.seals.map(a=>'<div class="sealRow"><b>'+sealId(a.code)+'</b><span>'+a.name+'</span><small>'+(a.layer===3?'转印贴':'标记贴')+'</small></div>').join('')
 dialog(p.code+' · 贴纸位置',rows+'<p>按说明书印刷第 21 页定位。图形和字样参照随盒贴纸重绘，无法辨读的小字以短行表示。</p><div class="spread">'+pdf(21,'查看标识位置')+anchor(p.id==='shield-b2'?shieldRef:sheetRef,p.id==='shield-b2'?'盾牌实拍 ↗':'贴纸实拍 ↗')+'</div>')
}
function controls(id){
 let c=''
 if(id==='head')c='<div class="line">'+chip('variant','normal','B4 标准',s.variant==='normal')+chip('variant','stabilizer','B3 稳定器',s.variant==='stabilizer')+'</div>'
 if(id==='shield')c+='<div class="spread"><strong>B2 · ① + ⑩ × 2</strong>'+anchor(shieldRef,'实物 ↗')+'</div>'+inkTabs()+'<div class="line inkLinks">'+inkJump('shield')+comparisonLink('shield')+'</div>'
 if(id==='waist')c+=toggle('adapter','F29 支架转接件')
 if(motions[id])c+=motions[id].map(a=>slider(...a)).join('')
 if(actionNote[id])c+='<p class="hint">'+actionNote[id]+'</p>'
 return c?'<div class="controls">'+c+'</div>':''
}
function catalogRow(g){
 const off=s.hidden.has(g.id)||g.gear&&(!s.gear||!s[g.gear])
 return `<div class="row ${off?'off':''}">${btn('focus',g.id,thumb(g.id)+'<span><strong>'+g.name+'</strong><small>'+g.items.length+' 个单元</small></span>','group')}${btn('visible',g.id,icon(off?'EyeOff':'Eye',17),'eye',(off?'显示':'隐藏')+g.name)}${btn('focus',g.id,icon('ChevronRight',16),'go','查看'+g.name)}</div>`
}
function partRow(p,search=false){
 const off=s.hidden.has(p.id)||p.variant&&p.variant!==s.variant||p.show&&!p.show(s)||s.frame&&!p.inside
 const checked=s.selected===p.id
 return `<div class="part ${off?'off':''} ${checked?'on':''}">${btn(search?'result':'select',p.id,'<span class="sku">'+p.code+'</span><span><span class="name">'+p.name+'</span>'+(search?'<small>'+p.g.name+' · 步骤 '+p.step+'</small>':s.removed.has(p.id)?'<small>已拆下</small>':'')+'</span>','choose')}${btn(search?'result':'hide',p.id,icon(search?'ChevronRight':off?'EyeOff':'Eye',16),'eye',search?'定位':off?'显示':'隐藏')}</div>`
}
function renderList(){
 const q=query.value.trim().toUpperCase().replace(/[\s-]/g,'')
 if(q){
 let matches=parts.filter(p=>q.startsWith('#')?p.seals?.some(a=>'#'+a.code===q):(p.code+' '+p.name+' '+p.side+' '+p.g.name+' '+p.g.en+' '+sealCodes(p)+' '+(p.seals||[]).map(a=>a.name).join(' ')).toUpperCase().replace(/[\s-]/g,'').includes(q))
 if(matches.some(p=>p.code===q))matches=matches.filter(p=>p.code===q)
 list.innerHTML=q==='B6'?'<p class="tips">B6 是普通型头盔，印刷第 4 页标为不使用。本版选用 B5 指挥官头盔。</p>'+partRow(part('head-b5'),true):matches.length?'<div class="label">'+matches.length+' 个匹配单元</div>'+matches.map(p=>partRow(p,true)).join(''):'<p class="tips">未找到匹配单元。可尝试 B11、K4 或「喷口」。</p>'
 }else{
 const g=group(s.focus)
 if(!g){
 list.innerHTML=`<div class="row on">${btn('home','',thumb('all')+'<span><strong>整机总览</strong><small>'+modules.length+' 组 · '+parts.length+' 个单元</small></span>','group')}${btn('home','',icon('Box',18),'eye','整机总览')}</div><div class="inkLinks">${inkJump('shield')}${comparisonLink('shield')}</div><div class="label">机体组件</div>`+modules.filter(g=>!g.gear).map(catalogRow).join('')+'<div class="label">武装与附件</div>'+modules.filter(g=>g.gear).map(catalogRow).join('')
 }else list.innerHTML=controls(g.id)+'<div class="label">零件清单 · '+g.items.length+'</div>'+g.items.map(p=>partRow(p)).join('')
 }
}
function sidebar(reset){
 const old=reset?0:list.scrollTop
 top.innerHTML='';foot.innerHTML=''
 $('#searchbox').hidden=s.tab!=='lab'
 if(s.tab==='lab'){
 const g=group(s.focus)
 top.innerHTML=g?'<div class="spread grouphead">'+btn('return','',icon('ChevronLeft',16)+'整机目录','back')+btn('drawer','',icon(mobile()?'X':'PanelLeftClose',18),'x','收起目录')+'</div><div class="detail">'+thumb(g.id)+'<div><h2>'+g.name+'</h2><span class="sub">步骤 '+g.step+' · 印刷第 '+g.page+' 页</span></div></div>':heading('部件目录')
 renderList()
 if(g)foot.innerHTML=chip('return','','返回整机')+chip('restoreGroup','','恢复本组')
 else foot.innerHTML=toggle('gear','显示武装与附件')
 }else{
 const is=s.tab==='steps',n=is?s.step-1:s.stage,arr=is?steps:workflow,a=arr[n]
 top.innerHTML=heading(is?'拼装步骤':'建模流程','<span class="count">'+(n+1)+' / '+arr.length+'</span>')
 let lesson=is?`<span class="sub">印刷第 ${a[1]} 页</span><h3>${a[0]}</h3><p>${a[3]}</p>${pdf(parseInt(a[1]),'打开对应图解')}`:`<h3>${a[1]}</h3><p>${a[2]}</p><p>${a[3]}</p>${a[5]?pdf(a[5],a[4]):btn(n===5?'compare':'sources','',icon(n===5?'SquareStack':'BookOpen',16)+a[4])}`
 list.innerHTML=(!is&&n===4?printStudy():'')+'<div class="lesson">'+lesson+'</div>'+(!is&&n===2?'<div class="controls">'+frameStudy()+(s.study?slider('seat','F30 横移')+'<p class="hint">F33 拨杆带动 F30，E8 与座舱一起平移。实物需先取下背包。</p>':'')+'</div>':!is&&n===3?'<div class="controls">'+formModes()+'<p class="hint">'+(s.diagram?'拖动底部滑杆，查看各圈的估算宽度和深度。':'各板件可单独点选。')+'</p></div>':is&&n===13?'<div class="controls">'+drumModes()+'</div>':!is&&n===0?'<div class="controls">'+btn('boards','',icon('List',16)+'查看板件清单','widebtn')+'</div>':is&&n===15?controls('body')+controls('service')+'<div class="controls">'+toggle('adapter','F29 支架转接件')+'</div>':is&&a[2].length===1?controls(a[2][0]):is&&n===0?controls('body')+controls('pack'):is&&n===2?controls('shield')+controls('right-arm'):is&&n===3?controls('spikes')+controls('left-arm'):is&&n===5?controls('left-foot'):'')+arr.map((e,i)=>btn('lesson',i,'<b>'+String(i+1).padStart(2,'0')+'</b>'+e[0]+(n===i?icon('ChevronRight',16):''),'step'+(i===n?' on':''))).join('')
 foot.innerHTML=btn('lesson',n-1,'上一步')+btn(n===arr.length-1?'home':'lesson',n+1,n===arr.length-1?'进入拆解':'下一步','primary')
 foot.firstElementChild.disabled=n===0
 }
 list.scrollTop=old;all('[data-slider]').forEach(bar)
}
function info(){
 const p=part(s.selected)
 detail.hidden=!p
 if(!p)return
 const removed=s.removed.has(p.id)
 detail.innerHTML=`<div class="spread"><h3><span class="sku">${p.code}</span> ${p.name}</h3>${close('deselect')}</div>
 <p>${p.g.name} · ${btn('jump',p.step,'步骤 '+p.step,'stepinline')} · 印刷第 ${p.page} 页<br>${p.joint}</p>
 ${p.seals?.length?btn('sealinfo',p.id,'贴纸 '+sealCodes(p)+icon('ChevronRight',14),'sealInline'):''}
 <div class="line">${chip('isolate','',s.only?'返回':'仅看此件',!!s.only)}${chip('remove','',removed?'装回':'拆下',removed)}${chip('hide',p.id,'隐藏')}</div>
 <div class="spread">${pdf(p.page,'图解 · PDF '+p.pdf)}${s.tab==='lab'&&s.focus===p.g.id?'':btn('result',p.id,'进分组')}${location.protocol==='file:'?'':btn('copy','',icon('Link',14)+'复制链接')}</div>`
}
function settings(){
 panel.innerHTML='<div class="spread"><h3>显示设置</h3>'+close('settings')+'</div>'+
 toggle('tags','部件标注')+toggle('decals','说明书标识')+inkTabs()+toggle('metal','金属光泽')+slider('light','灯光亮度',65,145)+(!s.focus&&!s.set?'<hr>'+toggle('gear','显示武装与附件')+modules.filter(g=>g.gear).map(g=>toggle(g.gear,g.name)).join('')+(s.machine&&s.gear?drumModes():''):'')+
 '<hr><div class="spread"><span class="sub">'+view.engine+'</span>'+btn('sources','',icon('BookOpen',15)+'资料来源')+'</div>'
 all('#panel [data-slider]').forEach(bar)
}
function ui(reset=false){
 if(reset)query.value=''
 draw();sidebar(reset);info();setQuery()
 const g=group(s.focus),p=part(s.only)
 const title=$('#title')
 if(s.tab==='lab'&&!g&&!s.only)title.innerHTML='<h1>MS-06S</h1><h2>夏亚专用扎古 II</h2><div class="badges"><b>MG</b><b>1/100</b><b>Ver.2.0</b></div>'
 else{
 let [en,txt]=p?[p.code,p.name]:s.tab==='steps'?['STEP '+String(s.step).padStart(2,'0')+' / 16',steps[s.step-1][0]]:s.tab==='process'?['MODELING · '+(s.stage+1)+' / 7',workflow[s.stage][0]]:[g.en,g.name]
 if(s.tab==='process'&&s.stage===4&&!p&&s.mark!=='all')txt=prints[s.mark][0]+' · 贴纸'
 title.innerHTML='<small>'+en+'</small><h3>'+txt+'</h3>'
 }
 all('nav button').forEach(b=>b.classList.toggle('on',b.dataset.val===s.tab))
 const mode=s.wire?'wire':s.frame?'frame':'solid'
 all('#modes button').forEach(b=>{b.classList.toggle('on',b.dataset.val===mode);b.disabled=b.dataset.val==='frame'&&!!(s.only||s.diagram||s.markPart||g?.gear||s.set?.every(id=>group(id)?.gear))})
 all('#angles button').forEach(b=>b.classList.toggle('on',b.dataset.val===s.angle))
 $('#tools [data-act=tags]').classList.toggle('on',s.tags)
 $('#tools [data-act=settings]').classList.toggle('on',!panel.hidden)
 if(!panel.hidden)settings()
 canvas.classList.toggle('sketch',s.diagram==='rings')
 $('#exploder label span').textContent=s.diagram?'头盔截面':'拆解程度'
 explode.min=s.diagram?1:0;explode.max=s.diagram?19:100
 explode.value=s.diagram?s.section+1:Math.round(s.explode*100);explode.disabled=!!(s.only||s.markPart);bar(explode)
 if(s.diagram)$('#exploder output').textContent=(s.section+1)+'/19'
 let note=''
 if(!s.selected){
 if(s.tab==='process'&&s.stage===2)note=frameStudy()
 else if(s.tab==='process'&&s.stage===3)note=formModes()
 else if(s.tab==='process'&&s.stage===4)note='<div class="line modes3">'+btn('drawerShow','',icon('List',16)+'贴纸部位')+inkQuick()+'</div>'
 else if(s.tab==='process'&&s.stage===5)note=comparisonLink('shield')
 else if(s.focus&&s.tab==='lab')note=btn('return','',icon('Boxes',16)+'整机总览')
 else if(s.tab!=='lab')note=btn('drawerShow','',icon('List',16)+(s.tab==='steps'?'步骤详解':'查看流程'))
 }
 $('#note').innerHTML=note
 $('#note').hidden=!mobile()&&!document.body.classList.contains('collapsed')&&s.tab!=='lab'&&!([2,3,4,5].includes(s.stage)&&s.tab==='process')
}
function dialog(title,content,cls=''){
 modal.className=cls;modal.innerHTML='<div class="spread"><h2>'+title+'</h2>'+close('close')+'</div>'+content
 if(!modal.open)modal.showModal()
}
function compare(){
 const [name,note,key]=choices[comparison]
 const buttons=Object.entries(choices).map(([k,[title]])=>chip('compare',k,title,comparison===k)).join('')
 const pictures=['before','after'].map((n,i)=>{
  const caption=i?'本次修订':'上一版'
  return '<div><img alt="'+name+' · '+caption+'" src="'+asset('check/'+n+'-'+comparison+'.png')+'"><span>'+caption+'</span></div>'
 }).join('')
 const link=comparison==='shield'?anchor(shieldRef,'右盾实拍 ↗'):pdf(21,'原册贴纸位置')
 dialog('同机位修订对照','<div class="line compareTabs">'+buttons+'</div><div class="pair">'+pictures+'</div><p>'+note+'</p><div class="spread">'+btn('mark',key,icon('Box',16)+'在三维模型中查看')+link+'</div><p class="cmpHint">均为本站模型。上一版也按本次配色与灯光重新渲染。两版采用相同的机位、姿势和取景。</p>','compare')
 setQuery()
}
function boards(){
 const rows='A B C D E F G H I J K L PC'.split(' ').map(r=>{
  const entries=parts.filter(p=>p.code.match(/^[A-Z]+/)[0]===r)
  const ids=Array.from(new Set(entries.map(p=>p.code))).sort((a,b)=>parseInt(a.slice(r.length))-parseInt(b.slice(r.length)))
  return '<div class="board"><div class="spread"><h3>'+(r==='PC'?'PC-200':r+' 板')+'</h3><small>'+ids.length+' 个板号 · '+entries.length+' 个单元</small></div><div class="codes">'+ids.map(code=>btn('find',code,code)).join('')+'</div></div>'
 }).join('')
 dialog('板件与编号','<p>选择板号可查找对应的装配位置。K 板的管芯、弹簧和套管按管线计数。B6 在本版禁用。</p>'+rows,'boards')
}
function sourcesPanel(){
 dialog('资料与建模记录','<p>MG 1/100 MS-06S シャア専用ザク Ver.2.0<br>2007 年 5 月 · 品番 2001372</p>'+sources.map(([n,url,c])=>'<div class="spread">'+anchor(url,n)+'<small>'+c+'</small></div>').join('')+
 '<p>本次按第 21 页和同版实拍重绘贴纸。55 个部件上共设置 118 处，盾牌下方每排战果标记各计一处。可搜索 #10 查看对应的板件。</p>'+
 '<p>原册共 11 个 PDF 文件页，多数为跨页。部件信息同时记录文件页序和印刷页码。322 个可选单元含两种天线、展示转接件与附件，动力管套节按管线合并。</p><p>依据 17.5 米设定值推算模型头顶约 175 毫米。未实测原件，曲面、插销、贴纸小字与活动范围为近似表达。三维几何由本站按图重建。</p>')
}
function help(){
 dialog('如何使用拆解台','<p>在目录中选择一组或点击机体上的零件。搜索 B11 可找到三枚肩刺，搜索 K4 可定位右腿动力管，搜索 #10 可找到使用第 10 号转印贴的部件。</p>'+[['旋转视角','单指或鼠标拖动'],['缩放画面','双指或滚轮 · ＋ / −'],['平移','双指移动或右键拖动'],['定位部件','单击选中 · 双击特写'],['搜索板号','/'],['适应窗口 · 复位','F · R'],['退出单件或分组','Esc']].map(([a,b])=>'<div class="spread"><span>'+a+'</span><span>'+b+'</span></div>').join('')+'<p>整机状态下，拆解滑杆分开主要组件。进入分组后，可进一步分离内部零件。目录里的眼睛图标控制可见性。</p>'+btn('sources','',icon('BookOpen')+'查看资料与建模记录','chip'))
}

const body=document.body
function drawer(show){
 body.classList.toggle('draweropen',mobile()&&show)
 body.classList.toggle('collapsed',!mobile()&&!show)
}
function navigate(tab,index=0){
 s=tab==='lab'?fresh():lesson(tab,index+(tab==='steps'?1:0))
 panel.hidden=true;ui(true)
}
function fit(){s.zoom=1;s.pan=[0,0];draw()}
function zoom(k,point=[.5,.5],fast=false){
 const v=Math.max(.35,Math.min(9,s.zoom*k)),f=v/s.zoom;s.zoom=v
 s.pan=s.pan.map((n,i)=>(n+.5-point[i])*f+point[i]-.5)
 draw(fast)
}
function back(){
 if(s.only){s.only='';setAngle(s,'iso')}
 else if(s.selected)s.selected=''
 else if(s.mark&&s.mark!=='all')s=lesson('process',4)
 else if(s.focus)inspect(s,'')
 else if(s.tab!=='lab')s=fresh()
 else fit()
 ui()
}
function focusOn(id){
 if(!s.focus)scroll=list.scrollTop
 inspect(s,id);if(mobile())drawer(false)
 ui(true)
}
function visibility(id){
 const g=group(id)
 if(g.gear){
 s[g.gear]=!s.gear||!s[g.gear]
 if(g.gear==='bazooka'&&s[g.gear])s.drum=false
 s.gear=true
 }else{
 if(s.hidden.has(id))s.hidden.delete(id);else s.hidden.add(id)
 }
 if(part(s.selected)?.g.id===id){s.selected='';s.only=''}
 ui()
}
function showPart(p,inGroup=false){
 select(s,p.id,inGroup)
 if(mobile())drawer(false)
 ui(inGroup)
 if(s.focus)list.querySelector('.part.on')?.scrollIntoView({block:'nearest'})
}
function flip(key){
 s[key]=!s[key]
 if(key==='bazooka'&&s.bazooka)s.drum=false
 if(['machine','bazooka','axe','service'].includes(key)&&s[key])s.gear=true
 if(s.selected&&((key==='adapter'&&part(s.selected).show)||key==='gear'||part(s.selected).g.gear===key))select(s,'')
 ui()
}
async function copy(el){
 const url=location.origin+location.pathname+'?'+href(s)
 try{await navigator.clipboard.writeText(url);el.textContent='已复制';clearTimeout(copyTimeout);copyTimeout=setTimeout(info,1800)}
 catch{dialog('当前部件链接','<p style="overflow-wrap:anywhere">'+url+'</p>')}
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-act]'),act=b?.dataset.act,val=b?.dataset.val
 if(!panel.hidden&&!panel.contains(ev.target)&&act!=='settings'){panel.hidden=true;$('#tools [data-act=settings]').classList.remove('on')}
 if(!b)return
 switch(act){
 case 'drawer':drawer(mobile()?!body.classList.contains('draweropen'):body.classList.contains('collapsed'));return
 case 'drawerShow':drawer(true);return
 case 'boards':boards();return
 case 'find':modal.close();navigate('lab');drawer(true);query.value=val;renderList();list.scrollTop=0;return
 case 'drum':
 s.drum=val==='rear';s.gear=true;s.machine=true
 if(s.drum)s.bazooka=false;else if(s.tab==='steps'&&s.step===14)s.bazooka=true
 select(s,'');ui();return
 case 'mark':{
 if(modal.open)modal.close()
 const m=currentMode(s),keep=s.tab==='process'&&s.stage===4,metal=s.metal,light=s.light
 s=lesson('process',4);markView(s,val);chooseInk(s,keep?m:'guide')
 s.metal=metal;s.light=light;setAngle(s,'iso')
 if(mobile())drawer(false)
 ui(!keep);return}
 case 'ink':chooseInk(s,val);ui();return
 case 'sealinfo':sealInfo(part(val));return
 case 'study':
 s=lesson('process',2);if(val==='seat'){s.focus='body';s.study='seat';s.iso=[0,1];setAngle(s,'iso')}
 if(mobile())drawer(false);ui(true);return
 case 'form':
 s.diagram=val;s.frame=false;s.wire=false;s.only='';s.hidden.clear();s.removed.clear()
 s.selected='';s.iso=val?[29,22]:[32,13];s.explode=val?0:.58;setAngle(s,'iso')
 if(mobile())drawer(false)
 ui();return
 case 'tab':navigate(val);drawer(!mobile()||val!=='lab');return
 case 'jump':navigate('steps',Number(val)-1);drawer(!mobile());return
 case 'lesson':navigate(s.tab,Number(val));if(mobile())drawer(false);return
 case 'home':navigate('lab');if(mobile())drawer(false);return
 case 'reset':{
 const id=s.focus,t=s.tab,n=t==='steps'?s.step-1:s.stage
 if(t==='process'&&n===4){const k=s.mark;s=lesson('process',4);markView(s,k);setAngle(s,'iso');ui();return}
 navigate(t,n);if(t==='lab'&&id)focusOn(id);return}
 case 'return':inspect(s,'');panel.hidden=true;ui(true);list.scrollTop=scroll;if(mobile())drawer(false);return
 case 'focus':focusOn(val);return
 case 'restoreGroup':{
 const id=s.focus
 group(id).items.forEach(p=>{s.hidden.delete(p.id);s.removed.delete(p.id)})
 motions[id]?.forEach(([key])=>s[key]=defaults[key])
 if(id==='head')s.variant='normal'
 if(id==='waist')s.adapter=false
 inspect(s,id);ui(true);return}
 case 'result':showPart(part(val),true);return
 case 'select':if(val===s.selected){select(s,'');ui()}else showPart(part(val));return
 case 'deselect':select(s,'');ui();return
 case 'visible':visibility(val);return
 case 'hide':{
 const p=part(val)
 if(s.hidden.has(val))s.hidden.delete(val)
 else if(p.variant&&p.variant!==s.variant)s.variant=p.variant
 else if(p.show&&!s.adapter)s.adapter=true
 else if(s.frame&&!p.inside)s.frame=false
 else s.hidden.add(val)
 if(s.selected===val||p.variant&&part(s.selected)?.variant)select(s,'')
 ui();return}
 case 'isolate':s.only=s.only?'':s.selected;s.explode=0;setAngle(s,'iso');ui();return
 case 'remove':s.only='';s.removed.has(s.selected)?s.removed.delete(s.selected):s.removed.add(s.selected);ui();return
 case 'toggle':flip(val);return
 case 'variant':s.variant=val;if(part(s.selected)?.variant)select(s,'');ui();return
 case 'mode':s.frame=val==='frame';s.wire=val==='wire';s.clay=false;if(s.frame&&!part(s.selected)?.inside)select(s,'');ui();return
 case 'angle':setAngle(s,val);ui();return
 case 'in':zoom(1.16);return
 case 'out':zoom(1/1.16);return
 case 'fit':fit();return
 case 'tags':s.tags=!s.tags;if(s.tags&&s.tab==='lab'&&!s.focus&&!s.selected&&!s.explode&&!s.frame)setAngle(s,'iso');ui();return
 case 'screen':{
 const req=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
 if(req)req.catch(()=>body.classList.toggle('zen'));else body.classList.toggle('zen')
 return}
 case 'settings':panel.hidden=!panel.hidden;ui();return
 case 'help':help();return
 case 'sources':sourcesPanel();return
 case 'compare':if(Object.hasOwn(choices,val))comparison=val;compare();return
 case 'copy':copy(b);return
 case 'close':modal.close();setQuery();return
 }
})
document.addEventListener('fullscreenchange',()=>{
 $('#tools [data-act=screen]').innerHTML=icon(document.fullscreenElement?'Minimize':'Maximize')
})
modal.addEventListener('close',setQuery)
modal.addEventListener('click',ev=>{if(ev.target===modal){
 const r=modal.getBoundingClientRect()
 if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)modal.close()
}})
document.addEventListener('input',e=>{
 const el=e.target
 if(el===query){renderList();list.scrollTop=0;return}
 if(el.type!=='range')return
 bar(el)
 if(el===explode&&s.diagram)s.section=Number(el.value)-1
 else if(el===explode)s.explode=Number(el.value)/100
 else s[el.dataset.slider]=Number(el.value)/100
 draw(true)
})
document.addEventListener('change',e=>{if(e.target.type==='range'){draw();setQuery()}})
document.addEventListener('keydown',e=>{
 if(modal.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.target===query){
 if(e.key==='Escape'){query.value='';renderList();query.blur()}
 if(e.key==='Enter')list.querySelector('[data-act=result]')?.click()
 return
 }
 if(e.key==='/'){e.preventDefault();if(s.tab!=='lab')navigate('lab');drawer(true);query.focus()}
 if(e.key==='Escape'){
 if(!panel.hidden){panel.hidden=true;ui()}
 else if(body.classList.contains('draweropen'))drawer(false)
 else if(body.classList.contains('zen'))body.classList.remove('zen')
 else back()
 }
 if(e.key.toLowerCase()==='f')fit()
 if(e.key.toLowerCase()==='r')$('#exploder button').click()
 if(e.key==='='||e.key==='+')zoom(1.18)
 if(e.key==='-')zoom(1/1.18)
 if(e.target===canvas&&e.key.startsWith('Arrow')){
 e.preventDefault();s.yaw+=({'ArrowRight':10,'ArrowLeft':-10})[e.key]||0
 s.pitch=Math.max(-89,Math.min(89,s.pitch+({'ArrowUp':8,'ArrowDown':-8}[e.key]||0)));s.angle='free';ui()
 }
})
let pointers=new Map(),moved=false,lastTap=0,lastPart=''
const pos=e=>[e.clientX,e.clientY]
const span=points=>Math.hypot(points[1][0]-points[0][0],points[1][1]-points[0][1])
const center=points=>[0,1].map(i=>(points[1][i]+points[0][i])*.5)
const norm=([x,y])=>{let r=canvas.getBoundingClientRect();return [(x-r.left)/r.width,(y-r.top)/r.height]}
canvas.addEventListener('contextmenu',e=>e.preventDefault())
canvas.addEventListener('pointerdown',e=>{
 canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,pos(e));moved=pointers.size>1
})
canvas.addEventListener('pointermove',e=>{
 if(!pointers.has(e.pointerId))return
 const before=[...pointers.values()],old=pointers.get(e.pointerId),dx=e.clientX-old[0],dy=e.clientY-old[1]
 if(!moved&&Math.abs(dx)+Math.abs(dy)<4)return
 moved=true;pointers.set(e.pointerId,pos(e))
 if(pointers.size>1){
 const after=[...pointers.values()],a=norm(center(before)),b=norm(center(after))
 s.pan=s.pan.map((v,i)=>v+b[i]-a[i])
 zoom(span(after)/Math.max(1,span(before)),b,true)
 }else if(e.buttons===2||e.shiftKey||e.buttons===4){
 s.pan[0]+=dx/canvas.clientWidth;s.pan[1]+=dy/canvas.clientHeight;draw(true)
 }else{
 s.yaw-=dx*.43;s.pitch=Math.max(-89,Math.min(89,s.pitch+dy*.35));s.angle='free';draw(true)
 all('#angles button.on').forEach(b=>b.classList.remove('on'))
 }
})
function release(e){
 if(!pointers.has(e.pointerId))return
 pointers.delete(e.pointerId)
 if(moved||e.type==='pointercancel'||e.button!==0){
 if(!pointers.size){draw();setQuery()}return
 }
 if(s.diagram)return
 const hit=view.pick(...norm(pos(e)))
 if(hit){
 const time=performance.now(),isDouble=lastPart===hit.id&&time-lastTap<430
 lastTap=time;lastPart=hit.id
 if(isDouble)select(s,hit.id,true,true)
 else if(s.selected===hit.id)select(s,'')
 else select(s,hit.id)
 }else select(s,'')
 ui()
}
canvas.addEventListener('pointerup',release)
canvas.addEventListener('pointercancel',release)
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-Math.max(-190,Math.min(190,e.deltaY))*.0015),norm(pos(e)),true)},{passive:false})
build()
s=fromQuery(location.search)
view=viewer(canvas,forced,(...args)=>decorations(s,...args))
new ResizeObserver(()=>draw()).observe(canvas)
const comparisonId=new URLSearchParams(location.search).get('compare')
ui(true)
if(Object.hasOwn(choices,comparisonId)){comparison=comparisonId;compare()}

