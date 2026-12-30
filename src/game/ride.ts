export type Departure='Baltimore'|'Philadelphia'|'Acadia'
export type Route=Departure|'dock'|'up'|'down'
export const mountain=(r:Route)=>r==='up'||r==='down'
export const byWater=(route:Route)=>route==='Acadia'||route==='dock'
export const duration=(route:Route)=>route==='up'?17:route==='down'?22:byWater(route)?18:13
export const endpoints:Record<Route,[string,string]>={
 Baltimore:['Philadelphia','Baltimore'],Philadelphia:['Baltimore','Philadelphia'],
 Acadia:['Baltimore','Outside Boston'],dock:['Outside Boston','Baltimore'],
 up:['Outside Boston','The Beehive'],down:['The Beehive','Outside Boston']
}
type Pen=CanvasRenderingContext2D
const palette:Record<string,string>={k:'#291b30',w:'#fff4d5',l:'#86cede',r:'#e34134',o:'#ff8053',j:'#8e2835',g:'#737789',a:'#f7c589',d:'#3e2532',b:'#7f452f',y:'#ffcc66',v:'#69bf82',f:'#256958',s:'#154755',m:'#b8e076'}
function pixel(c:Pen,lines:string[],dy=0){
 lines.forEach((row,j)=>[...row].forEach((v,i)=>{
 if(v!=='.'){c.fillStyle=palette[v];c.fillRect(i-Math.floor(row.length/2),j+dy,1,1)}
 }))
}
function car(c:Pen,x:number,y:number,t:number,reverse:boolean){
 c.save();c.translate(x,y);c.scale(reverse?-5:5,5)
 c.fillStyle='#321e365e';c.beginPath();c.ellipse(0,0,24,1.75,0,0,7);c.fill()
 c.save();c.translate(0,Math.round(.55*Math.sin(t*13)))
 pixel(c,[
 '..........kkkkkkkkkkkkkkkkk.............',
 '........kkooooooooooooooooork...........',
 '.......krlllllllllkllbbbblllkk..........',
 '......krllwwllllllklbbbbbblwlrk.........',
 '.....krllwllllllllklbbaakallwlrk........',
 '....krllwlllllllllklbbaaaalllwlrk.......',
 '...krrkkkkkkkkkkkkkkkkkkkkkkkkkkk.......',
 '..kroooooooooooooooooooooooooooorrrrkk..',
 '.krrrrrrrrrrrrrrrrjrrwwrrrrrrrrrrrrrrrk.',
 '.kyyrrrrrrrrrrrrrrjrrrrrrrrrrrrrrrrryyyk',
 '.kjjrrrkkkkkrrrrrrjrrrrrrrrrkkkkkrrryyyk',
 '.krrrkkgggggkkrrrrjrrrrrrrkkgggggkkrrrrk',
 'kgggkkgggggggkkggggggggggkkgggggggkkgggk',
 'kwwkkgggggggggkkwwwwwwwwkkgggggggggkkwwk',
 '.kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.'
 ],-18)
 c.restore()
 for(const wx of [-11,10]){
 c.save();c.translate(wx,-4)
 for(const [r,color] of [[4.2,'#281b2c'],[2.65,'#a6a0a3'],[1.2,'#413046']] as const){
 c.fillStyle=color;c.beginPath();c.arc(0,0,r,0,7);c.fill()
 }
 c.rotate(13*t);c.fillStyle='#fff1bd';c.fillRect(-.4,-2.4,.8,1.6);c.fillRect(-.4,.8,.8,1.6);c.restore()
 }
 c.restore()
}
export function turtle(c:Pen,x:number,y:number,t:number,reverse:boolean,angle:number,adam:CanvasImageSource,rider=true){
 c.save();c.translate(Math.round(x),Math.round(y));c.rotate(angle+(reverse?Math.PI:0))
 for(let i=0;i<7;i++){
 const a=(i/7+t*.83)%1
 c.strokeStyle='rgba(231,255,255,'+(.74*(1-a))+')';c.lineWidth=2
 c.beginPath();c.ellipse(0,30+135*a,33+a*46,10+a*14,0,.1,Math.PI-.1);c.stroke()
 }
 c.save();c.scale(8,8)
 for(const side of [-1,1]){
 c.save();c.scale(side,1);c.translate(7,-2)
 c.rotate(.6*Math.sin(4*t))
 pixel(c,['...ssss','..svmmvs','.svvvvs','svvvvs','sfffs','ssss'],-3)
 c.restore()
 }
 pixel(c,[
 '......sss......','.....svmvs.....','.....skvks.....','.....svvvs.....','....ssfffss....', 
 '...syyyyyyys...','..syfffyfffys..','..syfyyyyyfys..','..syfyvvvyfys..','..syfyvvvyfys..','..syffyyyffys..','..syyyfyyyyys..','...sfyyyyyfs...','..svfsssssfvs..','..ss...s...ss..'
 ],-8)
 c.restore();c.restore()
 if(rider)c.drawImage(adam,0,reverse?96:0,96,96,Math.round(x)-36,Math.round(y)-42+Math.round(2*Math.sin(t*4)),72,72)
}
// River center in artwork pixels, sampled every 100 pixels downriver.
const bends=[443,540,570,443,325,266,261,309,397,469,512,459,313,269,319,445,519,488,407]
function channel(y:number){
 const n=Math.floor(y/100),u=y/100-n
 const a=bends[n-1]??bends[n],b=bends[n],c=bends[n+1],d=bends[n+2]??c
 return b+.5*u*((c-a)+u*(2*a-5*b+4*c-d+u*(3*b-a-3*c+d)))
}
export function panel(c:Pen,text:string,x:number,y:number){
 c.font='bold 25px Georgia'
 const w=c.measureText(text).width+56
 c.fillStyle='#301d2ee6';c.fillRect(x-w/2,y-26,w,52)
 c.strokeStyle='#f7ce83';c.lineWidth=2;c.strokeRect(x-w/2+4,y-22,w-8,44)
 c.textAlign='center';c.fillStyle='#fff2c9';c.fillText(text,x,y+9)
}
// The trail follows the switchbacks. Distance interpolation keeps the pace even on long traverses.
const trail=[
 [435,1710],[436,1660],[417,1616],[361,1584],[248,1544],[184,1503],[160,1460],[172,1424],
 [211,1395],[310,1366],[477,1333],[602,1300],[678,1263],[706,1234],[709,1208],[687,1182],
 [645,1157],[540,1126],[307,1072],[165,1034],[117,1006],[108,979],[125,950],[169,926],[265,898],
 [428,864],[519,838],[554,817],[559,786],[531,756],[467,725],[303,671],[234,639],[214,611],
 [226,587],[269,560],[342,536],[511,502],[583,480],[606,458],[610,432],[596,409],[550,382],[504,352],[500,317]
]
const lengths=[0]
for(let i=1;i<trail.length;i++){
 const [x,y]=trail[i-1]
 lengths.push(lengths[i-1]+Math.hypot(trail[i][0]-x,trail[i][1]-y))
}
function trailPoint(p:number){
 const target=p*lengths[lengths.length-1]
 let i=1
 while(i<lengths.length-1&&lengths[i]<target)i++
 const [x,y]=trail[i-1],dx=trail[i][0]-x,dy=trail[i][1]-y
 const f=(target-lengths[i-1])/(lengths[i]-lengths[i-1])
 return {x:x+f*dx,y:y+f*dy,left:dx<0}
}
export function goat(c:Pen,adam:CanvasImageSource,x:number,y:number,t:number,left:boolean,moving:boolean,rider:boolean){
 const gait=moving?Math.sin(14*t):0
 c.save()
 c.translate(Math.round(x),Math.round(y))
 c.scale(left?-1:1,1)
 c.fillStyle='#40221255'
 c.beginPath();c.ellipse(0,0,60,10,0,0,7);c.fill()
 c.scale(4,4)
 for(const [i,l] of [-10,-7,6,9].entries()){
 const offset=Math.round(gait*(i===0||i===3?3:-3))
 const lift=offset>0?1:0
 c.fillStyle='#402019';c.fillRect(l+Math.round(offset*.5),-8,3,5)
 c.fillRect(l+offset,-5-lift,3,5)
 c.fillStyle=i%2?'#eed5aa':'#a87c54';c.fillRect(l+offset+1,-6-lift,1,4)
 }
 c.translate(0,Math.round(Math.abs(gait)*1.5))
 c.fillStyle='#48261d'
 c.fillRect(-12,-15,24,10)
 c.fillRect(-10,-16,18,12)
 c.fillStyle='#fff1cf'
 c.fillRect(-11,-14,21,7);c.fillRect(-9,-15,16,9)
 c.fillRect(-14,-16,3,4)
 c.fillStyle='#c88a5e';c.fillRect(-10,-7,17,2)
 c.fillStyle='#943b27';c.fillRect(-7,-16,12,7)
 c.fillStyle='#f8b04d';c.fillRect(-7,-10,12,1)
 c.save();c.translate(13,-4)
 pixel(c,[
 '...kk...........','..kbk...kk......','..kak..kbk......','...kak.kak......','kk.kkakaak......',
 'kwkkwwwwwkk.....','.kwwwwwwwwwk....','..kwwwwkkwwkk...','..kwwwwkkwwwwkk.','..kwwwwwwwwaakk.',
 '.kwwwwwwwwwwkk..','.kwwwwwwkkkk....','kwwwwwkwk.......','kwwwwk.kk.......','krryrk..........','kwwwwk..........','kwwwk...........'
 ],-20)
 c.restore()
 if(rider){
 c.drawImage(adam,0,288,96,72,-13,-30,22,17)
 c.fillStyle='#38414b';c.fillRect(-3,-15,6,3);c.fillRect(1,-13,3,4)
 c.fillStyle='#352423';c.fillRect(1,-10,5,2)
 }
 c.restore()
}
export function drawRide(c:Pen,bg:CanvasImageSource,adam:CanvasImageSource,route:Route,t:number,cara?:CanvasImageSource){
 const water=byWater(route),reverse=route==='Baltimore'||route==='dock'||route==='down'
 const p=Math.min(1,t/duration(route)),q=reverse?1-p:p
 c.imageSmoothingEnabled=false
 const stopped=p===1&&(route==='up'||route==='Acadia')
 if(mountain(route)){
 const {x,y,left}=trailPoint(q)
 const offset=Math.max(-1840,Math.min(0,427-y*1280/887))
 c.drawImage(bg,0,Math.round(offset),1280,2560)
 const px=x*1280/887,py=offset+y*1280/887
 if(stopped){
  goat(c,adam,766,430,t,true,false,false)
  c.save();c.translate(622,461);c.scale(-1,1)
  c.drawImage(adam,0,288,96,96,-75,-141,150,150)
  c.restore()
  if(cara)c.drawImage(cara,144,0,144,256,493,342,70,124)
 }else goat(c,adam,px,py,t,reverse?!left:left,true,true)
 }else if(water){
 const y=1660-1010*q,x=channel(y)+90*Math.max(0,(q-.91)/.09)**2
 const angle=Math.atan((channel(y-8)-channel(y+8))/16)
 const offset=Math.max(-1840,Math.min(0,360-y*1280/887))
 c.drawImage(bg,0,Math.round(offset),1280,2560)
 for(let i=0;i<92;i++){
 const sy=(i*151+24*t)%1774,dx=(i*77)%179-89
 const sx=(channel(sy)+dx)*1280/887
 c.fillStyle='rgba(255,255,206,'+(.32+.3*Math.sin(i+4*t))+')'
 c.fillRect(sx,offset+sy*1280/887,9,3)
 }
 turtle(c,x*1280/887,y*1280/887+offset,t,reverse,angle,adam)
 }else{
 const left=-Math.round(840*q)
 c.drawImage(bg,left,-250,2120,1060)
 car(c,118+q*1044,reverse?516:555,t,reverse)
 for(let i=0;i<19;i++){
 const sx=((i*513+2550+(reverse?1:-1)*t*247)%1500+1500)%1500-100
 c.fillStyle=['#a63b28','#ffba34','#d57126'][i%3]
 c.fillRect(sx,645+40*Math.sin(i+t),9,5)
 }
 }
 panel(c,stopped?(route==='up'?'Arcadia · The Beehive':'Outside Boston'):endpoints[route].join('   →   '),640,68)
 if(stopped)return
 const mins=Math.min(120,Math.round(120*p*1.06))
 const caption=water||mountain(route)?'':Math.floor(mins/60)+'h '+String(mins%60).padStart(2,'0')+'m  /  2h'
 if(caption)panel(c,caption,640,633)
 c.fillStyle='#201229aa';c.fillRect(0,710,1280,10)
 c.fillStyle='#ffda8f';c.fillRect(0,710,1280*p,10)
 if(route==='up'||route==='Acadia')return
 c.fillStyle='rgba(14,27,37,'+Math.max(0,1-1.6*(duration(route)-t))+')';c.fillRect(0,0,1280,720)
}

// Place the encounter just ahead of the rider, following the same camera.
export function encounterPoint(route:Route,t:number){
 const p=t/duration(route)
 if(p<.21||p>.84)return null
 const reverse=route==='Baltimore'||route==='dock'||route==='down'
 const q=reverse?1-p:p
 const float=10*Math.sin(3*t)
 if(byWater(route)){
  const y=1660-1010*q
  return {x:channel(y)*1280/887+120*Math.sin(t*.45),y:(reverse?513:206)+float}
 }
 if(mountain(route)){
  const ahead=trailPoint(q+(reverse?-.024:.024))
  return {x:Math.max(170,Math.min(1110,ahead.x*1280/887)),y:234+float}
 }
 return {x:118+q*1044+(reverse?-152:152),y:337+float}
}
