import {gear,imagine} from './dreams'
type Pen=CanvasRenderingContext2D
const {sin,cos,PI,round,min}=Math
const dark='#45231c',brass='#ffc04c',ivory='#fff3ce'
function spark(c:Pen,x:number,y:number,s:number){
 c.fillStyle='#ffcf60';c.fillRect(x-3,y-s,6,2*s);c.fillRect(x-s,y-3,2*s,6)
 c.fillStyle='#fffede';c.fillRect(x-5,y-5,10,10)
}
function frame(c:Pen,x:number,y:number,w:number,h:number,r:number,fill:string,edge:string,border:number){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()
 c.lineWidth=border;c.strokeStyle=edge;c.stroke()
}
function label(c:Pen,text:string,x:number,y:number,size:number,width:number,color=dark){
 c.fillStyle=color;c.font='bold '+size+'px Georgia, serif';c.textAlign='center';c.fillText(text,x,y,width)
}
export function paintGarage(c:Pen,room:CanvasImageSource,adam:CanvasImageSource,mini:Pen,t:number,index:number,age:number,found:Set<string>){
 c.imageSmoothingEnabled=false
 c.drawImage(room,0,0)
 const dim=index>=0?min(1,age*4):0
 if(dim){
  c.fillStyle='rgba(35,14,20,'+dim*.44+')';c.fillRect(0,0,1672,941)
 }else{
  for(let j=0;j<3;j++){
   const [id,x,y]=gear[(Math.floor(t*.65)*7+j*11+8)%gear.length]
   const s=sin(PI*(t*.65%1))
   if(!found.has(id)&&s>.15)spark(c,x+8,y-12-s*12,s*15)
  }
 }
 const y=684+round(3*sin(t*3))
 c.drawImage(adam,0,96,96,96,712,y,248,248)
 if(index<0)return
 const item=gear[index]
 c.save()
 c.globalAlpha=dim
 for(let i=0;i<3;i++){
  const x=916+i*31,v=728-i*39+sin(t*3+i)*3,r=10+6*i
  frame(c,x-r,v-r,2*r,2*r,r,ivory,dark,5)
 }
 c.translate(0,42*(1-dim))
 frame(c,258,55,1156,576,76,'#381a16b0','#381a16b0',10)
 frame(c,258,43,1156,576,76,ivory,dark,10)
 frame(c,268,53,1136,556,64,ivory,'#d09759',4)
 c.save()
 frame(c,283,67,1106,459,50,dark,dark,5)
 c.clip()
 imagine(mini,adam,item,age%5)
 c.drawImage(mini.canvas,283,67,1106,459)
 // Soften the reset when the next five-second take starts.
 const phase=age%5
 if(phase>4.55){
  imagine(mini,adam,item,0)
  c.globalAlpha=(phase-4.55)/.45
  c.drawImage(mini.canvas,283,67,1106,459)
 }
 c.restore()
 label(c,item[6],836,582,40,1022)
 c.restore()
}
export function paintTrophy(c:Pen,t:number){
 const bg=c.createRadialGradient(450,281,35,450,281,555)
 bg.addColorStop(0,'#f8a62e');bg.addColorStop(.48,'#87381e');bg.addColorStop(1,'#321424')
 c.fillStyle=bg;c.fillRect(0,0,900,780)
 c.save();c.translate(450,271);c.rotate(.06*t)
 for(let i=0;i<24;i++){
  c.rotate(PI/12);c.fillStyle='#ffc34615';c.beginPath();c.moveTo(0,0);c.lineTo(-39,-655);c.lineTo(39,-655);c.fill()
 }
 c.restore()
 for(let i=0;i<34;i++){
  const a=2*PI*i/34,r=193+i*91%175,x=450+cos(a)*r,y=274+sin(a)*r*.66
  if(sin(a*7+t*3)>.25)spark(c,x,y,7+7*sin(a*7+t*3))
 }
 c.save();c.translate(450,105+5*sin(t*2))
 const tile=(x:number,y:number,w:number,h:number,col:string)=>{c.fillStyle=col;c.fillRect(x*7,y*7,w*7,h*7)}
 const deep='#9c4315',shine='#fff6a4'
 for(const d of [-1,1]){
  c.save();c.scale(d,1)
  for(const [s,col] of [[0,dark],[1,brass],[2,shine]] as const){
   tile(14,3+s,9-s,5-2*s,col);tile(19+s,5,5-2*s,10,col);tile(17+s,13,5-2*s,5-s,col)
   tile(11,15+s,9-s,5-2*s,col)
  }
  c.restore()
 }
 tile(-5,22,10,13,dark);tile(-4,23,8,12,brass);tile(-3,23,2,12,shine)
 tile(-7,27,14,4,dark);tile(-6,28,12,2,brass)
 for(let j=0;j<26;j++){
  const w=17-Math.floor((j/26)**2.6*14)
  tile(-w,j,2*w,1,dark);tile(1-w,j,2*w-2,1,deep)
  tile(2-w,j,2*w-6,1,'#ef8812');tile(3-w,j,Math.max(1,2*w-9),1,brass)
  if(j<21)tile(4-w,j,2,1,shine)
 }
 tile(-19,-1,38,6,dark);tile(-18,0,36,4,brass);tile(-17,0,34,2,shine)
 ;['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((r,j)=>[...r].forEach((v,i)=>{if(+v)tile(i*2-7,7+2*j,2,2,j<4?'#e64936':'#ad2c24')}))
 tile(-12,34,24,3,dark);tile(-11,34,22,2,brass)
 frame(c,-143,252,286,94,8,'#713822',dark,10)
 frame(c,-112,268,224,60,4,brass,dark,5)
 label(c,'A D A M',0,311,36,202)
 spark(c,-111,4,16+7*sin(t*4))
 c.restore()
 frame(c,48,501,804,217,29,'#fff2cb',dark,9)
 frame(c,59,512,782,195,21,'#ffeac0','#cb8042',4)
 label(c,'Best Boyfriend Ever',450,601,73,729)
 label(c,'for Baby Cara',450,669,50,650,'#a03029')
 for(const x of [176,724])spark(c,x,650,14)
}
