import {JSDOM} from 'jsdom'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
const offline=process.argv.includes('--offline')
const html=fs.readFileSync(offline?'artifacts/viewer.html':'dist/index.html','utf8')
const dom=new JSDOM(html,{runScripts:'outside-only',url:offline?'file:///kits/viewer.html?engine=software':'https://example.test/?engine=software'})
const app=offline?dom.window.document.querySelector('script').textContent:fs.readFileSync('dist/lab.js','utf8')
function expectUrl(includes){if(!offline)assert(dom.window.location.search.includes(includes),'URL does not include '+includes)}
const {window:w}=dom,d=w.document
let frame,buf,errs=[],mobile=false
w.addEventListener('error',e=>{errs.push(e.error);console.error(e.error)})
w.ResizeObserver=class {observe(){}}
w.matchMedia=()=>({matches:mobile})
w.requestAnimationFrame=fn=>(frame=fn,1)
w.cancelAnimationFrame=()=>{}
w.HTMLElement.prototype.scrollIntoView=()=>{}
w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
w.HTMLDialogElement.prototype.close=function(){this.open=false}
w.HTMLCanvasElement.prototype.getContext=()=>({putImageData:(im)=>buf=im})
w.ImageData=class{constructor(data,width,height){Object.assign(this,{data,width,height})}}
const $=s=>d.querySelector(s)
const find=(act,val)=>d.querySelector('[data-act="'+act+'"]'+(val!==undefined?'[data-val="'+val+'"]':''))
const click=(act,val)=>{const b=find(act,val);assert(b,act+' '+val);b.click()}
const canvas=$('#canvas')
Object.defineProperties(canvas,{clientWidth:{get:()=>mobile?370:840},clientHeight:{get:()=>mobile?490:570}})
canvas.getBoundingClientRect=()=>({left:0,top:0,width:canvas.clientWidth,height:canvas.clientHeight})
canvas.setPointerCapture=()=>{}
function type(el,v){el.value=v;el.dispatchEvent(new w.Event('input',{bubbles:true}));el.dispatchEvent(new w.Event('change',{bubbles:true}))}
function check(s){assert(d.body.textContent.includes(s),'Missing text '+s)}
function snap(name){frame();assert(buf.data.some(v=>v));fs.writeFileSync('artifacts/'+name+'.png',PNG.sync.write({width:buf.width,height:buf.height,data:Buffer.from(buf.data)}))}
function pointer(x,y,type,id=1){const e=new w.MouseEvent('pointer'+type,{bubbles:true,clientX:x,clientY:y,button:0});Object.defineProperty(e,'pointerId',{value:id});canvas.dispatchEvent(e)}
try{
w.eval(app)
check('322 个单元')
snap('entry')
console.log('Entry',buf.width,buf.height)
 assert.equal(d.querySelectorAll('.hotspot').length,4)
 assert($('#overlay [data-val=shield]'))
 if(offline)assert($('.thumb img').src.startsWith('data:image/png;base64,'))
 assert.equal(d.querySelectorAll('img[src]').length,17)
pointer(420,173,'down');pointer(420,173,'up')
assert(!$('#selected').hidden,'3D picking')
click('deselect')
pointer(33,88,'down');pointer(122,93,'move');pointer(122,93,'up')
pointer(30,80,'down');pointer(250,80,'down',2);pointer(258,78,'move',2);pointer(258,78,'up',2);pointer(30,80,'up')
click('fit')
for(const a of ['front','side','rear','iso'])click('angle',a)
for(const n of [50,100,0]){type($('#explode'),n);assert.equal($('#exploder output').textContent,n+'%');if(n)snap('explode'+n)}
click('reset')
type($('#search'),'B11')
assert.equal(d.querySelectorAll('#list .part').length,3)
click('result','spikes-b11-0')
check('顶部尖刺');click('remove');check('装回');click('remove')
click('isolate');expectUrl('only=1');snap('spike');click('isolate')
click('hide','spikes-b11-0');click('hide','spikes-b11-0');click('restoreGroup')
click('return')
for(const b of Array.from(d.querySelectorAll('.row [data-act=focus].group'))){click('focus',b.dataset.val);assert($('#list .part'));click('return')}
type($('#search'),'#10')
assert.equal(d.querySelectorAll('#list .part').length,1)
click('result','shield-b2')
check('贴纸 ① · ⑩')
click('sealinfo','shield-b2');check('战果标记 · 上排 5 枚');check('战果标记 · 下排 5 枚')
click('close');click('deselect');click('return')
type($('#search'),'#1')
assert.equal(d.querySelectorAll('#list .part').length,1)
type($('#search'),'#み')
assert.equal(d.querySelectorAll('#list .part').length,1)
type($('#search'),'B6');check('普通型头盔')
type($('#search'),'K4');check('弹簧动力管')
type($('#search'),'')
click('focus','head');click('variant','stabilizer');type($('[data-slider=turn]'),50);expectUrl('motion=50');snap('turn')
click('return');click('mode','wire');snap('wire');click('mode','frame');snap('inner');click('mode','solid')
click('settings')
for(let t of ['metal','decals','gear','axe','service','machine','bazooka']){click('toggle',t);click('toggle',t)}
click('settings')
click('tab','steps')
for(let i=0;i<16;i++){click('lesson',String(i));expectUrl('step='+(i+1))}
snap('boarding')
click('lesson','13');click('drum','rear');expectUrl('drum=rear');click('drum','gun')
click('lesson','12');type($('[data-slider=sight]'),30);type($('[data-slider=cover]'),76)
click('lesson','14');type($('[data-slider=lift]'),0);type($('[data-slider=lift]'),100)
click('tab','process')
for(let i=0;i<7;i++){click('lesson',String(i));expectUrl('process='+(i+1))}
click('lesson','0');click('boards');assert.equal(d.querySelectorAll('.codes button').length,243);click('find','B11')
assert.equal(d.querySelectorAll('#list .part').length,3);click('tab','process')
click('lesson','2');click('study','seat');type($('[data-slider=seat]'),50);expectUrl('study=seat');snap('cockpit');click('study','all')
click('lesson','3');snap('profile')
assert.equal(d.querySelectorAll('#overlay polyline').length,36)
for(let k of [1,10,19]){type($('#explode'),k);frame();assert.equal($('#exploder output').textContent,k+'/19');assert($('#overlay text').textContent.includes(k+' of 19'))}
click('form','shell');type($('#explode'),9);frame();assert($('#overlay text').textContent.includes('9 of 19'))
click('form','');assert.equal($('#explode').max,'100');snap('pieces')
click('lesson','4');click('mark','shield');expectUrl('process=5&mark=shield')
click('ink','plain');expectUrl('decals=plain');snap('plain-shield');const plain=Buffer.from(buf.data)
click('ink','sticker');expectUrl('decals=sticker');check('盾牌只用转印贴');frame();assert(plain.equals(Buffer.from(buf.data)))
click('ink','transfer');expectUrl('decals=transfer');snap('transfer-shield')
const transfer=Buffer.from(buf.data);assert(!transfer.equals(plain))
click('ink','guide');frame();assert(transfer.equals(Buffer.from(buf.data)))
for(const m of ['front','back','spikes','pack','head','body','arm','waist','leg','foot','frame','drum','cannon','lift','core']){
 click('mark',m);expectUrl('mark='+m)
}
click('mark','shield');click('angle','rear');click('reset');expectUrl('mark=shield')
click('lesson','5');click('compare');check('上一版');expectUrl('compare=shield')
for(let side of ['front','side','rear','hero','torso','shoes','shield']){
 click('compare',side)
 expectUrl('compare='+side)
 assert.equal(d.querySelectorAll('.pair img').length,2)
 for(let img of d.querySelectorAll('.pair img')){
 const src=img.getAttribute('src')
 if(offline)assert(src.startsWith('data:image/png;base64,'));else assert(fs.existsSync('dist/'+src))
 }
}
$('#modal [data-act=mark]').click()
assert(!$('#modal').open)
expectUrl('process=5&mark=shield')
click('compare','shield')
check('同机位修订对照')
click('close')
if(!offline)assert(!w.location.search.includes('compare='))
click('help');check('如何使用拆解台');click('sources');check('资料与建模记录');click('close')
mobile=true
click('home');click('mark','shield');assert(!d.body.classList.contains('draweropen'))
$('#note [data-act=ink]').click();expectUrl('decals=plain')
$('#note [data-act=ink]').click();assert($('#note [data-val=plain]'))
click('drawerShow');assert(d.body.classList.contains('draweropen'))
click('mark','back');assert(!d.body.classList.contains('draweropen'));snap('narrow-shoulder')
click('home');click('drawer');assert(d.body.classList.contains('draweropen'))
click('focus','body');assert(!d.body.classList.contains('draweropen'))
type($('[data-slider=hatch]'),100);snap('narrow')
assert.equal(errs.length,0)
console.log(offline?'Offline':'Served asset layout','DOM simulations passed. No physical browser or native layout engine used.')
}finally{w.close()}
