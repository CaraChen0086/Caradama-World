import {save} from '../audio'
import {findFriend,drawPixels} from './companions'
import {lift,stationery,pageAt} from './stationery'
import {glint,promptAt} from './glint'
// The promenade is drawn at a fixed resolution so each sprite pixel stays square.
type Pen=CanvasRenderingContext2D
const colors:Record<string,string>={
 k:'#1c152d',h:'#302036',a:'#51354a',b:'#713e32',c:'#ad6038',s:'#ffca9f',t:'#e9977a',
 p:'#f4828d',w:'#fff4db',g:'#c6bfd0',l:'#82768d',r:'#a33c2e',o:'#dc6341',d:'#592436',y:'#ffe293'
}
const cara=[
 '......kkkkkkkk......',
 '....kkhhhhhhhhkk....',
 '...khhaahhhhhhhh k...',
 '..khhaahhhahhhhhh k..',
 '..khahhhhhsahhhhhk..',
 '.khhhhhhhssthhhhh hk.',
 '.khhhhshsssshshhhhk.',
 '.khhhsshsssshsshhhk.',
 '.khhssssssssssssh hk.',
 '.khskkkssssskkkshhk.',
 '.khsskkssssskksshhk.',
 '.khstppssssspptshhk.',
 '.khhtsssppssssthhhk.',
 '.khhhkttsssstkhhhhk.',
 '.khhhhgwwwwgghhhhhk.',
 'khhhhwwgwwggwwhhhhhk',
 'khhhgw wwgwwgwwghhhhk',
 'khhhgw wwgwwgwwghhhhk',
 'khhgkw wwgwwgwwgkhhhk',
 'khhwkwgggggggwgkwhhk',
 '.kgwkw wwgwwgwwgkwgk.',
 '.kgwkw wwgwwgwwgkwgk.',
 '.kggkwgggggggwgkggk.',
 '..ktkw wwgwwgwwgktk..',
 '..kkkggggggggggkkk..',
 '....kkkkkkkkkkkk....'
]
const adam=[
 '......kkk..kkk......',
 '....kkccckkbbbk.....',
 '...kcbccbbbcbbkkk...',
 '..kbcbbbccbbbcbbbk..',
 '..kbbbhbbbhbbbbcbk..',
 '.kcbbhbbbhhbcbbbhhk.',
 '.kbbhhbhbthhbhbbhhk.',
 '..khhtshsssshhsshhk.',
 '..khstsssssssssshhk.',
 '..ksskkksssskkksskk.',
 '..ksskksssssskkssk..',
 '..kstppsssssspptsk..',
 '...ktssssppsssstk...',
 '...kdkttsssstkddk...',
 '..kordwggwwggdr o k...',
 '..koodrwgggwrdoork..',
 '.kroordowgwodroorrk.',
 '.krrkroodgd oorkorrk.',
 '.korkrooogooorkoork.',
 '.korkrrrrdrrrrkrork.',
 '.korkrooogooorkoork.',
 '.krrkrooogooorkrrrk.',
 '.kddkrrrrdrrrrkdddk.',
 '..ktkrooogooorktk...',
 '..kkkddddddddddkk...',
 '....kkkkkkkkkkkk....'
]
function person(c:Pen,x:number,y:number,girl:boolean,t:number,walk:boolean){
 const step=walk?Math.round(Math.sin(9*t)*2):0
 c.save()
 c.translate(Math.round(x),Math.round(y));c.scale(3,3)
 c.fillStyle='#150f2fa1';c.beginPath();c.ellipse(0,0,13,2,0,0,Math.PI*2);c.fill()
 for(const side of [-1,1]){
 const leg=side*(3+step)-2
 c.fillStyle=colors.k;c.fillRect(leg,-9,5,9)
 c.fillStyle=girl?colors.l:'#3e3850';c.fillRect(leg+1,-8,3,5)
 c.fillStyle=colors.k;c.fillRect(leg+(girl?-1:0),-2,6,2)
 c.fillStyle=girl?colors.w:colors.c;c.fillRect(leg+1,-2,3,1)
 }
 const bob=(walk?Math.abs(step)===2:Math.sin(t*2+(girl?1:0))>.7)?1:0
 ;(girl?cara:adam).forEach((line,j)=>{
 const row=line.split(' ').join('')
 for(let i=0;i<row.length;i++){
 if(row[i]==='.')continue
 const blink=j>=9&&j<=10&&(t+(girl?1.5:0))%4<.13
 c.fillStyle=girl&&row[i]==='w'?'#ffabb4':girl&&row[i]==='g'?'#d36379':colors[blink&&row[i]==='k'&&i>3&&i<16?'s':row[i]]
 c.fillRect(i-10,j-32+bob,1,1)
 }
 })
 c.restore()
}
const bursts=[
 [320,208,118,0],[924,164,135,1],[636,142,91,2],[200,132,87,3],[784,235,114,0],[473,172,134,2],[1080,200,96,1]
]
const palette=['#ffb666','#ff8cac','#ffe7ab','#ffc986']
function firework(c:Pen,x:number,y:number,r:number,color:string,t:number,heart:boolean){
 if(t<0||t>2.55)return
 c.save()
 c.globalCompositeOperation='lighter'
 if(t<.48){
 for(let i=0;i<14;i++){c.globalAlpha=1-i/14;c.fillStyle='#ffce70';c.fillRect(x,y+(410-y)*(1-t/.48)+i*4,3,4)}
 }else{
 const age=t-.48,fade=Math.max(0,1-(age/2.07)**1.5)
 const bloom=c.createRadialGradient(x,y,1,x,y,r)
 bloom.addColorStop(0,color+'66');bloom.addColorStop(1,color+'00')
 c.globalAlpha=fade*fade;c.fillStyle=bloom;c.fillRect(x-r,y-r,2*r,2*r)
 for(let i=0;i<96;i++){
 const a=i*2*Math.PI/96
 const speed=heart?1:.36+.64*(i%3===0?1:Math.abs(Math.sin(i*i*7.19)))
 const vx=heart?Math.sin(a)**3:Math.cos(a)
 const vy=heart?-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16:Math.sin(a)
 for(let j=0;j<10;j++){
 const u=age-j*.046
 if(u<0)continue
 const distance=r*speed*(1-Math.exp(-u*2.35))
 const px=x+vx*distance,py=y+vy*distance+u*u*18
 c.globalAlpha=fade*(1-j/10)*(.77+.22*Math.cos(i+u*19))
 c.fillStyle=j===0&&i%3===0?'#ffefb8':color
 const size=j===0?4:3
 c.fillRect(Math.round(px/2)*2,Math.round(py/2)*2,size,size)
 }
 }
 }
 c.restore()
}
export function paint(c:Pen,bg:HTMLImageElement,t:number,x:number,y:number,walk:boolean,together:number,opacity:number,page=pageAt(together),small=false){
 c.imageSmoothingEnabled=false
 const shift=lift(opacity,small)
 c.save();c.translate(0,-shift)
 c.drawImage(bg,0,0,1280,720)
 if(shift){
  // Follow the couple down to the foreground without covering them or the bridge.
  const rows=68
  for(let i=0;i<shift;i+=rows){
   const sourceY=(720-rows)*Number(bg.height)/720
   c.drawImage(bg,0,sourceY,Number(bg.width),Number(bg.height)-sourceY,0,720+i,1280,rows)
  }
  const shadow=c.createLinearGradient(0,660,0,720+shift)
  shadow.addColorStop(0,'#210e1900');shadow.addColorStop(1,'#231221cf')
  c.fillStyle=shadow;c.fillRect(0,660,1280,60+shift)
 }
 for(let i=0;i<70;i++){
  c.globalAlpha=.32+.32*Math.sin(t*2.4+i*65)
  c.fillStyle='#ffdda7';c.fillRect((i*241)%1280,433+i*43%79,3+i%10,2)
 }
 c.globalAlpha=1
 c.save();c.beginPath();c.rect(0,0,1280,423);c.clip();c.translate(0,Math.round(shift*.58))
 bursts.forEach(([bx,by,r,col],i)=>firework(c,bx,by,r,palette[col],(t+6.09-i*.87)%6.09,false))
 if(together>0)firework(c,640,190,146,'#ff879a',together%4,true)
 c.restore()
 glint(c,1135,553,t)
 const nova=findFriend('nova')
 if(!save.found.includes(nova.id)){
  const [nx,ny]=nova.perch
  const wave=1.5*Math.sin(t*2.1)
  c.save()
  c.globalAlpha=1-opacity
  const glow=c.createRadialGradient(nx,ny-17,3,nx,ny-17,35)
  glow.addColorStop(0,'#ffda7066');glow.addColorStop(1,'#ff9c2400')
  c.fillStyle=glow;c.fillRect(nx-57,ny-82,114,114)
  drawPixels(c,nova,nx,ny+wave,2)
  c.translate(nx+18,ny-35);c.scale(.36,.36);glint(c,0,0,t)
  c.restore()
 }
 if(x>1010)promptAt(c,1135,487,'E  ·  Photos')
 if(save.follow&&save.found.includes(save.follow)){
  const buddy=findFriend(save.follow)
  if(buddy){
   const left=x<720
   const px=x+(left?-57:57)
   drawPixels(c,buddy,px,y*(1-opacity)+639*opacity+3*Math.sin(3*t),2,!left)
  }
 }
 person(c,720,639,true,t,false)
 // Walk around Cara, leaving room to stand shoulder to shoulder on either side.
 const bend=Math.max(0,1-Math.abs(x-720)/61)
 person(c,x,Math.max(y,633+65*bend)*(1-opacity)+639*opacity,false,t,walk)
 c.fillStyle='#fff0b0';c.font='bold 30px Georgia';c.textAlign='center';c.fillText('♫',720,524+4*Math.sin(t*2))
 c.restore()
 if(opacity>0)stationery(c,t,opacity,page,small)
}
