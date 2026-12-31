// Coordinates refer to the objects painted on the 1672 × 941 garage wall.
export const gear=[
 ['goggles',99,185,83,78,'Snow goggles','Perfect visibility. Especially the snow in his face.'],
 ['helmet',180,185,78,78,'Helmet','The trail has a speed limit. It’s a turtle.'],
 ['knit',281,184,123,78,'Wool hats','One for Adam. One for the snowman.'],
 ['down',106,355,102,199,'Down jacket','All zipped up. Still room for a passenger.'],
 ['rain',205,355,95,199,'Rain shell','A terrible forecast. An excellent frog day.'],
 ['trail',300,355,94,199,'Trail jacket','Just a short walk, he said. Hello, Beehive.'],
 ['boots',200,498,282,80,'Hiking boots','Waterproof up to this exact puddle.'],
 ['ski',394,412,64,441,'Skis','One last run. For the seventh time.'],
 ['fish',463,409,68,450,'Fishing rod','Personal best! Size eleven.'],
 ['boat',785,147,692,122,'Kayak','His co-pilot knows a shortcut to the lily pads.'],
 ['hammer',554,310,82,145,'Claw hammer','A two-story home for a one-inch frog.'],
 ['saw',641,310,89,145,'Hand saw','One more plank for our picnic bench.'],
 ['wrench',751,310,130,145,'Wrenches','The squeak is gone. The frog was the squeak.'],
 ['clamp',881,310,129,145,'Bar clamps','The compost bin of his dreams. Finally.'],
 ['drill',1001,290,102,118,'Power drill','Cara, about that very uncomfortable chair…'],
 ['tape',1082,338,55,68,'Tape measure','The zucchini is gaining on him.'],
 ['vise',562,442,117,105,'Bench vise','A new mailbox for the smallest neighbor.'],
 ['fern',681,429,113,107,'Fern','“Just one more plant.”'],
 ['drawer',794,440,91,61,'Parts drawer','The spare screws have started a family.'],
 ['carve',888,442,92,68,'Wood chisels','A tiny wooden turtle for Baby Cara.'],
 ['lamp',982,412,87,116,'Task light','His midnight inspection crew has arrived.'],
 ['chest',1148,517,207,258,'Rolling tool chest','Six drawers. Still looking for the 10 mm.'],
 ['hoe',1414,219,77,210,'Garden hoe','He planted one tomato. One.'],
 ['spade',1485,219,60,210,'Spade','The earthworm would like its roof back.'],
 ['rake',1572,219,105,210,'Leaf rake','Compost delivery. Express shipping by wind.'],
 ['pack',1345,382,112,121,'Expedition pack','Packed light. Only the essentials. And a house.'],
 ['roll',1452,414,99,64,'Sleeping bag','A five-billion-star hotel for two.'],
 ['light',1536,400,67,98,'Camp lantern','He brought one light. They brought fifty.'],
 ['stars',1616,376,91,142,'Telescope','A new constellation. He calls it Cara.'],
 ['cooler',1363,496,155,77,'Cooler','Two hours on the road. Still cold.'],
 ['pot',1549,492,178,74,'Camp stove','Pineapple burgers for two. Just like Malvern.'],
 ['bike',201,704,337,323,'Mountain bike','All this pedaling for one perfect second of air.'],
 ['moto',1460,687,407,282,'Dirt bike','He washed it this morning.']
] as const
export type Gear=typeof gear[number]
type Pen=CanvasRenderingContext2D
export const pages=['mountain','homestead','outfit','craft','field','sport','keepsakes'] as const
export type Art=Record<typeof pages[number],CanvasImageSource>
type Sheet=Exclude<keyof Art,'homestead'|'mountain'>
type Box=[number,number,number,number]
const {sin,cos,max,min,round,floor,PI,abs}=Math
const tau=PI*2
// Sprite bounds in the native artwork, without the space between poses.
const atlas:Record<Sheet,Box[]>={
 outfit:[[88,20,138,265],[405,20,134,266],[719,21,139,265],[1033,20,133,266],[80,332,146,267],[397,333,143,268],[708,333,149,265],[1019,336,181,269],[86,637,147,284],[388,645,187,276],[702,645,151,276],[1015,646,164,275],[88,960,138,269],[400,961,139,267],[701,962,186,267],[975,964,250,265]],
 craft:[[55,16,220,282],[347,14,256,284],[667,12,245,286],[983,19,241,279],[66,328,181,283],[373,331,188,280],[645,339,261,273],[999,328,200,286],[45,643,202,282],[346,648,248,277],[663,643,234,282],[979,639,245,286],[43,978,236,261],[343,974,259,266],[662,967,224,272],[977,956,227,286]],
 sport:[[37,77,263,276],[391,43,275,284],[717,90,342,270],[26,394,302,343],[408,381,273,355],[735,425,313,312],[21,788,315,333],[390,764,306,358],[742,802,312,318],[15,1167,316,251],[363,1163,329,233],[734,1169,332,236]],
 field:[[56,9,206,297],[345,39,240,267],[681,26,188,282],[983,25,251,286],[59,368,191,247],[365,368,205,247],[676,324,231,292],[993,324,232,292],[46,657,208,272],[350,659,235,269],[642,651,282,274],[962,684,275,234],[62,962,213,274],[356,964,218,272],[675,964,216,273],[984,962,209,275]],
 keepsakes:[[34,48,182,180],[267,47,240,174],[528,78,207,136],[773,27,205,216],[1031,23,195,218],[15,272,225,229],[264,309,238,167],[517,273,219,222],[765,284,219,203],[1044,272,156,223],[15,575,232,129],[272,516,197,221],[503,524,245,215],[767,529,214,201],[1024,512,196,228],[24,761,207,220],[264,756,229,225],[511,782,222,185],[751,803,239,152],[1004,799,239,157],[21,1013,217,224],[275,1024,225,208],[512,1008,223,227],[774,1011,204,225],[1033,1007,202,229]],
}
const clamp=(x:number)=>min(1,max(0,x))
function smooth(t:number){const u=clamp(t);return u*u*(3-2*u)}
const arc=(q:number)=>4*clamp(q)*(1-clamp(q))
// Draw at a ground contact. Keep pivots stable as tool positions and poses change.
export function sprite(c:Pen,art:Art,page:Sheet,i:number,x:number,y:number,h:number,anchor=.5,angle=0){
 const [a,b,w,k]=atlas[page][i],d=round(h*w/k)
 c.save();c.translate(round(x),round(y));if(angle)c.rotate(angle)
 c.drawImage(art[page],a,b,w,k,-round(d*anchor),-round(h),d,round(h))
 c.restore()
}
function shade(c:Pen,x:number,y:number,r:number,opacity=.45){
 c.save();c.translate(x,y);c.scale(1,.17)
 const g=c.createRadialGradient(0,0,0,0,0,r)
 g.addColorStop(0,'rgba(50,20,22,'+opacity+')');g.addColorStop(1,'rgba(56,29,27,0)')
 c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);c.restore()
}
export function glow(c:Pen,x:number,y:number,r:number,rgb:string,power:number){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'rgba('+rgb+','+power+')');g.addColorStop(1,'rgba('+rgb+',0)')
 c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
}
export function gleam(c:Pen,x:number,y:number,size:number,color='#fff6be'){
 if(size<1)return
 c.fillStyle=color
 const w=round(size)
 for(let i=-w;i<=w;i+=2){
  const h=max(1,round(w*(1-abs(i)/w)**3))
  c.fillRect(round(x-h),round(y+i),2*h,2)
 }
}
function ripple(c:Pen,x:number,y:number,r:number,amount:number){
 c.save();c.globalAlpha=amount;c.strokeStyle='#fff9cb';c.lineWidth=1.6
 for(const a of [0,PI]){
  c.beginPath();c.ellipse(x,y,r,r*.16,0,a+.24,a+2.81);c.stroke()
 }
 c.restore()
}
function spray(c:Pen,x:number,y:number,t:number,color:string,direction=1,energy=1){
 if(energy<=0)return
 c.save()
 for(let j=0;j<39;j++){
  const p=(t*1.9+.7236*j)%1
  c.globalAlpha=clamp((1-p)*1.7)*energy
  const w=2+j%5
  c.fillStyle=j%4?color:'#fff6d3'
  c.fillRect(round(x+(15+82*abs(cos(j*36)))*p*direction),round(y-arc(p)*(11+48*abs(sin(j*5)))*energy),w,w*.8)
 }
 c.restore()
}
function weather(c:Pen,mode:'snow'|'rain'|'dust'|'light',t:number){
 const rain=mode==='rain',dust=mode==='dust',fire=mode==='light'
 c.save()
 for(let i=0;i<(dust?27:fire?50:rain?100:76);i++){
  const x=(794+i*117.71+sin(t*1.6+i)*18-(rain?t*110:0))%790-10
  const y=fire?170+sin(i*64+t*1.6)*73+cos(i*4+t)*45:(31.39*i+t*(rain?412:dust?10:33+i%45))%360-12
  const l=.5+.5*sin(i+t*2.8)
  c.globalAlpha=.19+l*(rain?.28:.68)
  c.fillStyle=fire||dust?'#ffed9c':'#fff'
  if(rain){for(let j=0;j<4;j++)c.fillRect(round(x-j),round(y+j*4),1.5,5)}
  else{
   const d=1+i%3
   if(fire)glow(c,x,y,7+l*12,'248,235,74',.93)
   c.fillRect(round(x),round(y),d,d)
   if(l>.91&&i%3===0)gleam(c,x,y,45*(l-.9),fire?'#ffffba':'#fff')
  }
 }
 c.restore()
}
type Kind=Gear[0]
const scene:Record<Kind,number>={
 ski:0,goggles:0,knit:1,down:1,fish:2,boat:3,rain:4,boots:4,trail:5,
 hammer:6,saw:6,clamp:6,vise:6,drawer:6,carve:6,wrench:7,drill:7,lamp:7,chest:7,
 hoe:8,spade:8,rake:8,fern:8,tape:8,stars:9,roll:9,light:9,
 helmet:10,bike:10,moto:10,pack:5,cooler:11,pot:11
}
export function imagine(c:Pen,art:Art,item:Gear,t:number){
 const id=item[0],room=scene[id],bg=room%6
 const phase=t/5,bob=sin(t*PI*2),beat=.5-.5*cos(t*tau)
 const is=(...k:Kind[])=>k.includes(id)
 c.save()
 c.imageSmoothingEnabled=true
 const speed=is('ski','goggles','bike','moto')?1:is('helmet','boat','trail','boots','pack','rain')?.45:0
 const span=108*speed
 const w=764-span,h=w*336/768
 c.drawImage(room<6?art.mountain:art.homestead,(bg%2)*768+2+phase*span,floor(bg/2)*341.33+3+(335-h)*.66,w,h,0,0,768,336)
 const prop=(i:number,x:number,y:number,h:number,angle=0)=>{
  const [,,sw,sh]=atlas.keepsakes[i]
  shade(c,x,y,sw/sh*h*.56,.36)
  sprite(c,art,'keepsakes',i,x,y,h,.5,angle)
 }
 const pose=(sheet:Sheet,i:number,x:number,y:number,h:number,a=.5,angle=0)=>{
  shade(c,x,y,68);sprite(c,art,sheet,i,x,y,h,a,angle)
 }
 const heart=(x:number,y:number,q:number)=>{
  c.save();c.globalAlpha=clamp(q)
  const rows=['0110110','1111111','1111111','0111110','0011100','0001000']
  rows.forEach((row,j)=>[...row].forEach((on,i)=>{
   if(+on){c.fillStyle=j>2?'#ae2931':'#ff6151';c.fillRect(x+i*4,y+j*4,4,4)}
  }))
  c.fillStyle='#ffe6c6';c.fillRect(x+5,y+4,4,4);c.restore()
 }
 const jumpFrog=(x:number,y:number,q:number)=>{
  const a=arc(q)
  shade(c,x,y,34)
  sprite(c,art,'keepsakes',a>.15?1:0,x,y-64*a,44)
 }
 // Footprints, landings and props share coordinates with the illustrated ground.
 if(is('ski','goggles','bike','moto','helmet')){
  const skiing=room===0,moto=id==='moto',slow=id==='helmet'||id==='goggles'
  const u=(phase-.29)/.39,height=slow?0:arc(u)*(skiing?75:64)
  const x=slow?145+phase*255:107+phase*563,y=273
  const offset=slow?0:u<0?0:u<1?1:u<1.45?2:0
  const frame=skiing?(id==='goggles'&&phase>.4?2:offset):(moto?6:3)+offset
  const h=skiing?[184,178,168][frame]:[188,201,171,184,198,177][frame-3]
  const dust=clamp(1-height/14)
  shade(c,x,y,113,.22+.3*dust)
  spray(c,x-65,y,t,skiing?'#e8f6ff':'#844626',-1,dust*(offset===2||moto?1:.57))
  sprite(c,art,'sport',frame,x,y-height+2*sin(15*t)*dust,h,frame===2?.59:.5)
  if(id==='helmet')prop(2,538+31*phase,281,56)
  if(id==='goggles'&&phase>.42)spray(c,x+76,y-90,t,'#eefbff',-1,max(0,sin((phase-.42)*6)))
 }
 if(id==='knit'){
  prop(3,473,276,159)
  const cap=smooth((t-1.18)/1.12)
  const reach=t>1.05&&t<2.62
  pose('outfit',reach?9:8,305,279,217,reach?.38:.5)
  sprite(c,art,'keepsakes',4,386+77*cap,179-40*cap-79*arc(cap),80,.5,-.24+.34*cap)
  if(t>2.24)gleam(c,501,71,15*arc((t-2.24)/1.1))
 }
 if(id==='down'){
  pose('outfit',t<1.55?10:11,381,291,259,t<1.55?.5:.46,.014*bob)
  if(t>1.55)heart(471,151-36*smooth(t-1.55)+4*bob,t-1.55)
 }
 if(is('trail','boots','rain','pack')){
  const wet=room===4,pack=id==='pack'
  const cycle=floor(t*5.6)%4,step=wet?[4,5,7,5][cycle]:[0,1,2,3][cycle]
  const x=155+phase*(pack?309:365),y=275-abs(sin(t*2.8*PI))*5
  if(wet){
   for(let j=0;j<4;j++){
    const p=(t*1.4+j/4)%1
    ripple(c,x-36*p-18,274+8*(j%2),26*p,1-p)
   }
   spray(c,x+51,y,t,'#9fdfff',1,(cycle===2?.65:.15)*(id==='boots'?1:.55))
  }
  if(pack)pose('outfit',15,x,y,201,.54,.038*sin(t*10))
  else if(id==='trail'&&t>3.48)pose('outfit',1,409,275,204)
  else pose('outfit',step,x,y,204,step===7?.42:.5)
  if(id==='rain')jumpFrog(289+72*floor(t)+72*smooth((t%1)*1.65),282,t%1*1.65)
  if(pack)sprite(c,art,'keepsakes',0,x-69,y-191-4*sin(10*t),40)
  if(id==='trail'){
   for(let i=0;i<4;i++){
    const a=531+44*i-37*t,b=52+26*sin(t*.7+i),f=sin(t*6+i)
    c.beginPath();c.moveTo(a-9,b-4*f);c.lineTo(a,b);c.lineTo(a+9,b-4*f)
    c.lineWidth=2.5;c.strokeStyle='#4b3431';c.stroke()
   }
  }
 }
 if(id==='fish'){
  const stage=t<1.56?0:t<2.07?1:t<3.33?2:3
  const x=305,y=213,h=186
  const angle=stage===0?.052*bob:stage===1?-.082*sin((t-1.56)*6.1):0
  pose('craft',stage,x,y,h,[.38,.45,.37,.37][stage],angle)
  const waterX=544+3*bob,waterY=249+2*cos(t*5)
  if(stage<2){
   const k=smooth((t-1.65)/.42)
   const u=waterX-126*k,v=waterY-159*k*k
   c.strokeStyle='#fffae2';c.lineWidth=1.4
   c.beginPath();c.moveTo(stage?395:392+7*bob,stage?31:69+5*bob)
   c.quadraticCurveTo(486-60*k,67,u,v);c.stroke()
   c.fillStyle='#ff4c35';c.fillRect(u-5,v-8,10,9)
   c.fillStyle='#fff6cd';c.fillRect(u-5,v-2,10,4)
  }
  for(let j=0;j<3;j++)ripple(c,waterX,waterY,(t*45+26*j)%79,.45)
  spray(c,waterX,waterY,t,'#b9faff',-1,arc((t-1.68)/.72))
  sprite(c,art,'keepsakes',0,615,262+3*bob,45)
  ripple(c,615,259+3*bob,39,.9)
  if(stage>1)for(let j=0;j<4;j++){
   const q=(t*2+j*.25)%1
   c.fillStyle='#bde6ff';c.fillRect(441+6*sin(j),128+135*q*q,3,6)
  }
 }
 if(id==='boat'){
  const x=170+410*phase,y=252+3*bob,k=floor(t*3)%4
  const frame=[9,10,11,10][k]
  for(let j=0;j<5;j++){
   const q=(t+j*.2)%1
   ripple(c,x-113-59*q,y-12+q*9,68*q,1-q)
  }
  shade(c,x,y-8,176)
  sprite(c,art,'sport',frame,x,y,frame===9?207:191,.5,.014*bob)
  ripple(c,x,y-5,145,.8)
  if(k%2===0)spray(c,x-71,y-2,t,'#8ae7dc',-1,.36)
 }
 if(room===6){
  const work=(i:number,x:number,h:number,a:number,tilt=0)=>pose('craft',i,x,282,h,a,tilt)
  if(id==='hammer'){
   const q=(t*1.05)%1,done=t>3.43
   const frame=done?7:q<.27?4:q<.43?5:q<.76?6:5
   const hit=frame===6
   prop(5,474,283+(hit?2:0),132)
   work(frame,327,231,[.44,.42,.36,.41][frame-4])
   if(hit)spray(c,425,224,t,'#efb85e',1,.59)
   if(done)jumpFrog(478+97*smooth((t-3.43)*1.4),284,(t-3.43)*1.4)
  }
  if(id==='saw'){
   if(t<3.18){
    prop(19,463,284,100)
    const push=sin(10*t)
    work(push>0?9:8,335+8*push,226,push>0?.34:.41,.05*push)
    spray(c,417,263,t,'#d5903a',1,.44)
   }else{
    prop(6,512,287,156);work(7,310,231,.41);gleam(c,558,143,12*beat)
   }
  }
  if(id==='clamp'){
   prop(8,487,288,168)
   work(t<3.3?12:7,320,t<3.3?177:228,.39,t<3.3?.035*bob:0)
   for(let j=0;j<6;j++){
    const q=(t*.7+j/6)%1
    c.save();c.globalAlpha=sin(q*PI);c.translate(473+15*j+12*sin(t*4+j),42+q*101);c.rotate(q*4+j)
    c.fillStyle=j%2?'#ed983a':'#d16128';c.fillRect(-7,-3,14,6);c.fillStyle='#fccc57';c.fillRect(-3,-4,7,8);c.restore()
   }
  }
  if(id==='drawer'){
   prop(13,521,184,121)
   work(11,319,225,.37,.04*bob)
   for(let j=0;j<13;j++){
    const q=(t*.71+j*.473)%1
    c.save();c.translate(495+sin(j)*56,172-52*arc(q));c.rotate(5*q)
    c.fillStyle='#46404a';c.fillRect(-4,-7,8,17);c.fillRect(-6,-7,12,5)
    c.fillStyle='#dfecf5';c.fillRect(-4,-6,8,3);c.fillRect(-2,-3,3,11);c.restore()
   }
  }
  if(id==='vise'){
   prop(11,479,283,157)
   work(12,339,192,.41,.038*bob)
   jumpFrog(615-69*smooth(t-1),282,t-1)
   if(t>2)heart(537,216-10*beat,t-2)
  }
  if(id==='carve'){
   const finish=t>2.62
   work(finish?15:14,342,finish?236:187,.4,finish?0:.041*sin(9*t))
   if(!finish)spray(c,427,276,t,'#e2ac6c',1,.38)
   else heart(446,80-10*beat,t-2.62)
   prop(19,609,182,56)
  }
 }
 if(room===7){
  if(id==='wrench'){
   const spin=7*(1-Math.exp(-.9*t))
   shade(c,485,286,100)
   c.save();c.translate(485,199);c.rotate(spin);sprite(c,art,'keepsakes',7,0,88,175);c.restore()
   pose('craft',11,306,284,230,.37,.052*bob)
   jumpFrog(498+127*smooth((t-2.1)*1.28),282,(t-2.1)*1.28)
  }
  if(id==='drill'){
   prop(9,471,285,204)
   const finished=t>3.45
   pose('craft',finished?7:10,343+(finished?0:6*sin(t*9)),285,226,.36,finished?0:.01*sin(t*55))
   if(finished)heart(480,64-10*beat,t-3.45)
   else if(beat>.52)spray(c,458,169,t,'#ffd688',1,.32)
  }
  if(id==='chest'){
   prop(15,528,286,212)
   prop(13,537,74,54)
   const looking=floor(t*.9)%2===0
   pose('craft',looking?12:11,341,286,looking?175:221,.38,.035*bob)
   sprite(c,art,'keepsakes',23,633,285,46,.5,.68)
   gleam(c,652,254,10*beat)
  }
  if(id==='lamp'){
   prop(14,510,283,186)
   pose('craft',14,296,285,202,.41,.017*bob)
   glow(c,461,177,154,'255,174,43',.48+.07*bob)
   for(let j=0;j<6;j++){
    const x=442+97*sin(j*8+t*2),y=171+49*cos(j*4+t*3),a=cos(t*25+j)
    c.fillStyle='#ffe6af';c.fillRect(x-7,y-4*a,6,6);c.fillRect(x+1,y-4*a,6,6)
    c.fillStyle='#b67542';c.fillRect(x-1,y,3,6)
   }
  }
 }
 if(room===8){
  if(id==='tape'){
   const h=46+99*smooth(t*.28)
   prop(10,365+h*.77,291,h)
   pose('craft',13,276,293,192,.35,.017*bob)
   if(t>3)gleam(c,588,180,10*beat)
  }
  if(id==='fern'){
   for(let j=0;j<4;j++)prop(12,434+69*j,278+7*(j%2),64+38*smooth(t-j*.41))
   pose('field',t<3.3?6:7,299,285,227,t<3.3?.32:.38,.024*bob)
   if(t<3.3)for(let j=0;j<8;j++){
    const q=(t*2.7+j*.21)%1
    c.fillStyle='#80dfff';c.fillRect(416+q*29+4*sin(j),217+q*q*54,3,6)
   }
  }
  if(id==='hoe'){
   const strike=t%1>.32
   for(let j=0;j<3;j++){
    const s=smooth((t-.35-.73*j)*1.5)
    if(s>.03)prop(16,449+86*j,280+5*j,s*(141+j*14),.05*sin(t+j))
   }
   const frame=t>3.24?5:strike?1:0
   pose('field',frame,279,291,frame===5?176:frame===0?234:210,frame===0?.5:.36)
   if(frame===1)spray(c,391,282,t,'#9b5731',1,arc((t%1-.32)*2))
  }
  if(id==='spade'){
   const dug=t>1.62
   pose('field',dug?4:2,305,288,dug?186:226,.46,dug?bob*.015:sin(t*6)*.11)
   if(dug)prop(17,444,286,84*smooth((t-1.62)*2)+3,.034*sin(t*9))
   else spray(c,352,289,t,'#874428',1,.64)
  }
  if(id==='rake'){
   prop(8,597,281,137);prop(18,418,290,82-25*phase)
   pose('field',3,282+9*bob,284,223,.33,.052*bob)
   for(let i=0;i<28;i++){
    const q=(t*.72+i*.163)%1
    c.save();c.translate(397+q*198,258-(54+i%7*13)*arc(q)-q*112)
    c.rotate(8*q+i)
    c.fillStyle=['#c74812','#ffab23','#ffd363'][i%3];c.fillRect(-7,-4,14,8);c.fillRect(-4,-6,8,12)
    c.fillStyle='#833215';c.fillRect(-1,-3,2,9);c.restore()
   }
  }
 }
 if(room===9){
  for(let i=0;i<49;i++)gleam(c,60+(i*127)%674,19+(i*337)%109,4*sin(3*t+i))
  if(id==='roll'){
   const sleep=t>1.7
   pose('field',sleep?11:8,302,289,sleep?150:191,.48,.011*sin(3*t))
   sprite(c,art,'keepsakes',0,436,288,42)
   if(sleep)heart(390,152-22*beat,t-1.7)
   const m=smooth((t-1)/1.38)
   if(m>0&&m<1){
    c.strokeStyle='#fff6cb';c.lineWidth=2;c.beginPath();c.moveTo(588-318*m,12+89*m);c.lineTo(588-370*m,12+104*m);c.stroke()
    gleam(c,588-370*m,12+104*m,6)
   }
  }
  if(id==='light'){
   glow(c,414,201,168,'255,161,35',.51+.08*bob)
   pose('field',9,341,291,218,.44,.014*bob)
   glow(c,413,209,58,'255,206,102',.48+.16*bob)
   weather(c,'light',t)
  }
  if(id==='stars'){
   pose('field',10,273,288,185,.38)
   const n=22*smooth(t*.31)
   c.beginPath();c.strokeStyle='#ffdda2';c.lineWidth=1.4
   for(let i=0;i<=n;i++){
    const a=i*tau/22,x=486+68*sin(a)**3,y=102-4*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))
    c.lineTo(x,y);gleam(c,x,y,5+1.8*sin(5*t+i))
   }
   c.stroke()
   if(t>3)glow(c,486,102,105,'255,134,95',.21*beat)
  }
 }
 if(id==='pot'){
  prop(21,446,288,105)
  const flip=arc((t-1.26)*.84)
  if(t<2.48)sprite(c,art,'keepsakes',22,432-73*smooth((t-1.26)*.84),201-flip*104,73)
  pose('field',t<2.48?12:13,286,283,209,.4,.018*bob)
  prop(22,575,286,82)
  if(t>2.48)gleam(c,379,151,11*beat)
 }
 if(id==='cooler'){
  prop(20,479,285,147)
  pose('field',t<2?14:15,282,286,201,t<2?.39:.5,.022*bob)
  for(let i=0;i<7;i++)gleam(c,422+i*18,221+11*cos(i),8*sin(5*t+i))
  if(t>2)gleam(c,342,127,13*beat)
 }
 if(room<2)weather(c,'snow',t)
 if(room===4)weather(c,'rain',t)
 if([5,6,7,8,10,11].includes(room))weather(c,'dust',t)
 c.restore()
}
