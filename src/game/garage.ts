import {gear,imagine,sprite,gleam,glow,type Art} from './dreams'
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
function brassPin(c:Pen,x:number,y:number){
 frame(c,x-9,y-9,18,18,8,'#b67137','#572e1d',3)
 c.fillStyle='#ffdf86';c.fillRect(x-5,y-5,9,6)
 c.fillStyle='#8c4925';c.fillRect(x-3,y+4,8,3)
}
function brackets(c:Pen,index:number,t:number){
 const [,x,y,w,h]=gear[index]
 const hx=w/2+3*sin(t*4),hy=h/2+3*sin(t*4)
 for(const sx of [-1,1])for(const sy of [-1,1]){
  c.save();c.translate(x+hx*sx,y+hy*sy);c.scale(-sx,-sy)
  c.beginPath();c.moveTo(0,20);c.lineTo(0,6);c.lineTo(6,6);c.lineTo(6,0);c.lineTo(20,0)
  c.lineWidth=9;c.strokeStyle='#502417';c.stroke()
  c.lineWidth=5;c.strokeStyle='#fff0a6';c.stroke();c.restore()
 }
}
export function paintGarage(c:Pen,room:CanvasImageSource,art:Art,mini:Pen,t:number,index:number,age:number,found:Set<string>,focus=-1,openAge=age,previous?:CanvasImageSource){
 c.save()
 c.imageSmoothingEnabled=true
 c.drawImage(room,0,0)
 for(const x of [417,843,1230])glow(c,x,91,164,'255,176,69',.21+.025*sin(t*2+x))
 // Slow motes in the light from the side window.
 for(let i=0;i<26;i++){
  const x=1250-((t*22+i*37)%575),v=150+(t*9+i*101)%612
  c.globalAlpha=.63*Math.max(0,sin(t*1.3+i))
  c.fillStyle='#fff0af';c.fillRect(x,v+sin(i+t)*8,3+i%3,3+i%3)
 }
 c.globalAlpha=1
 const dim=index>=0?min(1,openAge*4):0
 if(dim){
  c.fillStyle='rgba(35,14,20,'+dim*.51+')';c.fillRect(0,0,1672,941)
 }else{
  for(let j=0;j<3;j++){
   const [id,x,y]=gear[(Math.floor(t*.65)*7+j*11+8)%gear.length]
   const s=sin(PI*(t*.65%1))
   if(!found.has(id)&&s>.15){
    glow(c,x+8,y-15,39,'255,199,83',.55*s)
    spark(c,x+8,y-12-s*12,s*15)
   }
  }
  if(focus>=0)brackets(c,focus,t)
 }
 // Adam at the foot of the thought bubble, full-size artwork from the same sheet.
 const excited=index>=0||focus>=0
 const frameID=excited?14:t%6>5.05?13:12
 const y=907
 c.save();c.fillStyle='#39191880';c.beginPath();c.ellipse(836,y-2,72,13,0,0,PI*2);c.fill();c.restore()
 sprite(c,art,'outfit',frameID,836,y,excited?198:215,excited?.41:.5,.009*sin(t*3))
 if(index<0){c.restore();return}
 const item=gear[index]
 c.globalAlpha=dim
 for(let i=0;i<3;i++){
  const x=936+i*33,v=742-i*33+sin(t*3+i)*3,r=9+6*i
  frame(c,x-r,v-r,2*r,2*r,r,ivory,dark,5)
 }
 c.translate(0,21*(1-dim))
 // A polished cherrywood bezel, inlaid brass and cream enamel.
 frame(c,208,57,1256,595,63,'#492321','#2b1716',12)
 frame(c,208,45,1256,592,63,'#a4542a',dark,9)
 frame(c,217,52,1238,575,54,'#e7a352','#ffda85',4)
 frame(c,225,59,1222,562,48,ivory,'#693222',4)
 c.save()
 frame(c,234,68,1204,523,41,dark,dark,5)
 c.clip()
 imagine(mini,art,item,age%5)
 if(previous&&age<.22){
  mini.save()
  mini.globalAlpha=1-age/.22
  mini.drawImage(previous,0,0)
  mini.restore()
 }
 c.drawImage(mini.canvas,234,68,1204,523)
 const phase=age%5
 if(phase>4.55){
  imagine(mini,art,item,0)
  c.globalAlpha=(phase-4.55)/.45
  c.drawImage(mini.canvas,234,68,1204,523)
 }
 c.restore()
 frame(c,225,555,1222,82,32,ivory,'#6b311a',5)
 for(const x of [272,1400]){brassPin(c,x,596);gleam(c,x-4,589,7)}
 label(c,item[6],836,609,39,1058)
 c.font='bold 31px Georgia,serif'
 const w=c.measureText(item[5]).width/2+65
 frame(c,836-w,18,2*w,63,16,'#9b4a28',dark,7)
 frame(c,842-w,23,2*w-12,51,12,'#6a3220','#efb566',3)
 for(const x of [864-w,808+w])gleam(c,x,48,10,'#ffd780')
 label(c,item[5],836,59,31,w*2-86,ivory)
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
