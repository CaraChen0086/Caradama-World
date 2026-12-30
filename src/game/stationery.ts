import {profile} from '../library'
type Pen=CanvasRenderingContext2D
export const message=profile.finale
export const pageAt=(seconds:number)=>Math.min(message.length-1,Math.max(0,Math.floor((seconds-.7)/4.5)))
export const lift=(a:number,small:boolean)=>Math.round((small?182:112)*a*a*(3-2*a))

// Stepped corners keep the brass trim on the same grid as the sprites.
function panel(c:Pen,x:number,y:number,w:number,h:number,fill:string|CanvasGradient,step=4){
 c.fillStyle=fill
 c.fillRect(x+step*3,y,w-6*step,h)
 c.fillRect(x+step,y+step,w-2*step,h-2*step)
 c.fillRect(x,y+3*step,w,h-6*step)
}
function wash(c:Pen,y:number,h:number,colors:string[]){
 const g=c.createLinearGradient(0,y,0,y+h)
 colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
 return g
}
const blossom=[
 '....rr.rr....',
 '...rpwwwpr...',
 '...rwpwppb...',
 '.rrbppwppbrr.',
 'rpwppphhppwpr',
 'rwwpphyghpwwr',
 '.rwwhygyhppb.',
 '..bpphghppb..',
 '..rppphpppr..',
 '.rwwppbppwpr.',
 '.rpwpb.bpprr.',
 '..rrb...bb...',
]
const ink:Record<string,string>={r:'#cb6c62',w:'#fff5d7',p:'#ffb9a5',h:'#e88177',b:'#9c4b40',y:'#ffe392',g:'#ae4e24'}
function flower(c:Pen,x:number,y:number,s:number){
 blossom.forEach((row,j)=>{
  for(let i=0;i<row.length;i++){
   if(row[i]==='.')continue
   c.fillStyle=ink[row[i]];c.fillRect(x+i*s,y+j*s,s,s)
  }
 })
}
function spray(c:Pen,x:number,y:number,sx:number,sy:number){
 c.save();c.translate(x,y);c.scale(sx,sy)
 for(let i=0;i<17;i++){
  c.fillStyle=i%3?'#9a4931':'#b56340'
  c.fillRect(10+3*i,10+Math.round(12*(1-i/16)**2)*3,4,5)
 }
 for(const [a,b] of [[9,54],[49,10],[35,27]]){
  c.fillStyle='#84502e';c.fillRect(a,b,9,4);c.fillRect(a+2,b-3,5,10)
  c.fillStyle='#cea151';c.fillRect(a+2,b,5,3)
 }
 flower(c,10,32,2);flower(c,40,9,2);flower(c,16,10,3)
 c.restore()
}
function pixelHeart(c:Pen,x:number,y:number){
 c.fillStyle='#ffe6b2'
 ;['.xx...xx.','x..x.x..x','x...x...x','x.......x','.x.....x.','..x...x..','...x.x...','....x....'].forEach((row,j)=>{
  for(let k=0;k<row.length;k++)if(row[k]==='x')c.fillRect(x+k*2,y+j*2,2,2)
 })
}
export function stationery(c:Pen,t:number,alpha:number,page:number,small:boolean,quote?:string){
 const w=small?1216:902,h=small?204:142
 const x=(1280-w)/2,y=720-h-14
 c.save()
 c.globalAlpha=alpha
 c.translate(x,y+Math.round((1-alpha)*26))
 panel(c,-4,6,w+8,h+4,'#25122185',6)
 panel(c,0,0,w,h,'#3a1920',6)
 panel(c,3,3,w-6,h-6,wash(c,0,h,['#ffc574','#99502a','#67311d']),6)
 panel(c,6,6,w-12,h-12,'#6f301e',5)
 panel(c,9,9,w-18,h-18,'#f6c884',5)
 panel(c,11,11,w-22,h-22,'#ad6137',4)
 panel(c,13,13,w-26,h-26,wash(c,0,h,['#ffeabc','#fff0cc','#f3dba9','#deb371']),4)
 // Stationary grain and a softly darkened fold around the edges.
 for(let i=0;i<980;i++){
  c.fillStyle=i%2?'#b3733310':'#fffbe829'
  c.fillRect(22+((i*1031+i*i*79)%(w-44)),16+((i*37+i*i*11)%(h-32)),1+i%4,2)
 }
 spray(c,2,2,1,1);spray(c,w-2,2,-1,1)
 spray(c,3,h-3,.8,-.8);spray(c,w-3,h-3,-.8,-.8)
 c.save()
 c.translate(73,small?-37:-25)
 if(small)c.scale(1.38,1.38)
 panel(c,0,3,207,46,'#53251a',3)
 panel(c,0,0,207,46,'#401a1b',3)
 panel(c,3,3,201,40,'#ffc36f',2)
 panel(c,5,5,197,36,wash(c,5,36,['#b95732','#8c3921','#672816']),2)
 c.textAlign='center';c.font='bold 25px Georgia'
 c.fillStyle='#42151a';c.fillText('Baby Cara',91,33)
 c.fillStyle='#ffe7bc';c.fillText('Baby Cara',91,31)
 pixelHeart(c,162,15)
 c.restore()
 c.textAlign='center'
 c.fillStyle='#43211c'
 if(small){
  const line=quote??message[page]
  const cut=line.lastIndexOf(', ')
  const lines=line.length>42&&cut>0?[line.slice(0,cut+1),line.slice(cut+2)]:[line]
  c.font='bold 48px Georgia'
  lines.forEach((line,i)=>c.fillText(line,w/2,110+54*i-27*(lines.length-1),w-160))
 }else{
  c.font='bold 27px Georgia'
  c.fillText(quote??message[page],w/2,76,w-170)
 }
 const dotY=h-(small?37:34)
 for(let i=0;!quote&&i<message.length;i++){
  const cx=w/2+(i-1)*(small?44:27)
  c.beginPath();c.arc(cx,dotY,small?10:7,0,2*Math.PI)
  c.fillStyle=i===page?'#d95b67':'#e4c596';c.fill()
  c.strokeStyle='#813d28';c.lineWidth=2;c.stroke()
  c.fillStyle=i===page?'#ffaba0':'#fff1cd';c.fillRect(cx-3,dotY-4,4,2)
 }
 c.translate(w-75,dotY-10+Math.round(Math.sin(t*3)*3))
 c.fillStyle='#853d22'
 for(let i=0;i<5;i++)c.fillRect(-12+2*i,3*i,24-4*i,3)
 c.restore()
}
