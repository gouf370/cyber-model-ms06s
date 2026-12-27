// Each camera faces the printed surface with the part installed in neutral pose.
// Site links use the object keys rather than the translated labels.
export const prints = {
 all:['整机','',[-43,11],'在下方选一个部位，再切换转印贴与标记贴。拖动模型查看各面。'],
 shield:['右盾','shield',[-94,15],'B2 的 ① 包含两行白字和翼徽。下方是两排 ⑩，每排 5 枚，盾牌底部留空。'],
 front:['右肩正面','right-arm',[-4,0],'C8 正面的 ⑮ 为 A12 编号和机师名，靠近下沿的是 ㉓。','right-arm-c8'],
 back:['右肩背面','right-arm',[176,0],'C8 背面的 ⑥ 为金色徽章和 MS-06 编号，下沿另有 ㉓。','right-arm-c8'],
 spikes:['左肩刺甲','spikes',[88,15],'B12 外侧的 ③ 由白色 ZEON 字样和金色徽章组成，贴合肩甲曲面。'],
 pack:['背包','pack',[179,8],'L2 的 ⑯ 为机型号，下方 ⑰ 为机师铭文。旋转背包可看到侧面的黄黑警示带。'],
 head:['头部','head',[145,10],'B5 后方是黄黑警示带，转到面部可见 B9 的小字和 A6 的粉色单眼贴。'],
 body:['胸腹','body',[32,5],'左右两块红色胸甲上的机型字样不同。转至背面，查看拆下背包后露出的 ㉑。'],
 arm:['手臂','left-arm',[98,11],'上臂内外侧分用 ⑦ 和 ⑧。肘甲上的弧形 ④ 沿圆周排列。'],
 waist:['裙甲','waist',[-32,3],'前裙和侧裙有成对的白色标识。旋转到后侧可查看挂架附近的细字。'],
 leg:['腿甲','left-leg',[108,9],'小腿前方两侧的喷口分用 ⑱ 和 ⑲。转到后方可见三枚喷口之间的 ㉖。'],
 foot:['足部','left-foot',[34,16],'D9 上沿为 ㉙ 黄色三角，下方为黑色小字。鞋底侧面为白色标记。'],
 frame:['腿部内架','left-leg',[111,12],'卸下外甲后，H20 与 I18 上分别有十字形 ㉔ 和白字 ⑨。右腿的小腿内架用 I19。'],
 drum:['机枪弹鼓','machine',[90,89],'J8 上的 ⑳ 为口径和弹数，红色三角 ㉘ 标出方向。','machine-j8'],
 cannon:['火箭筒','bazooka',[179,4],'靠近尾部的是 ⑪ 口径铭文。前段左右两面都有红色三角 ㉘。'],
 lift:['升降台','service',[0,86],'I10 踏板左右各有一处 ㉒ KEEP OUT。','service-i10'],
 core:['动力炉','body',[0,87],'F19 顶部使用黄色「む」。说明书允许换成转印贴 ②，本站选择前者。','body-f19']
}
export const printModes={plain:'素组',transfer:'转印贴',sticker:'标记贴',guide:'全部'}
export function currentMode(s){return s.decals?s.inkMode:'plain'}
export function chooseInk(s,mode){
 if(!Object.hasOwn(printModes,mode))return
 s.decals=mode!=='plain'
 s.inkMode=s.decals?mode:'guide'
}
export function markView(s,key){
 if(!Object.hasOwn(prints,key))return
 const [,focus,iso,,markPart='']=prints[key]
 Object.assign(s,{mark:key,focus,iso,markPart,frame:key==='frame',wire:false,machine:false,only:'',selected:'',explode:0})
}
export const sealId=code=>typeof code==='number'?String.fromCodePoint((code>20?0x323c:0x245f)+code):code
export const sealCodes=p=>Array.from(new Set((p.seals||[]).map(i=>sealId(i.code)))).join(' · ')

export const choices={
 shield:['盾牌','B2 上缘改成连续弯板。① 重绘了两行衬线字和翼徽，⑩ 分成两排，每排 5 枚。','shield'],
 hero:['全身','收窄大腿和小腿，重新划分胸甲与肩甲的边缘。观察两臂与腰间的空隙，以及腿部动力管的走向。','all'],
 torso:['上身','头盔下沿、面罩、肩甲和胸口增加了折面。盾牌改用板状截面，右肩正面补上 A12 与下方铭文。','front'],
 shoes:['下身','胫甲开口和脚背甲改为分段折面。D9 上增加 ㉙ 黄色三角和下缘小字。','foot'],
 front:['正面','对比肩、胸、膝、踝的分件线和外轮廓。腿甲收窄，前裙的折线与脚背的凹口更清楚。','body'],
 side:['右侧','检查右侧盾牌的弯折、印刷留白和腿部喷口。每条小腿后侧装 3 枚 I22，前方左右各装 1 枚 I23。','leg'],
 rear:['背面','对照背包的 ⑯、⑰ 和右肩背面的 ⑥。小腿后侧补齐中央喷口，安装在同一圈后甲上。','pack']
}
