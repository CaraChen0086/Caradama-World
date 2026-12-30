import {turtle,goat,panel} from './ride'
import {glint,promptAt} from './glint'

export const stops={dock:158,photos:649,up:868}
export type Stop=keyof typeof stops
export function nearby(x:number):Stop|null{
 if(x<=245)return 'dock'
 if(Math.abs(x-stops.photos)<84)return 'photos'
 if(x>=800)return 'up'
 return null
}
// The same curve is followed in reverse on the way down to the dock.
const path=[[74,505],[158,495],[275,496],[649,518],[785,507],[868,484],[928,446],[936,408],[910,355],[916,315],[964,289],[1031,259],[1049,227],[1005,186]]
function position(x:number){
 if(x<=868){
  for(let i=1;i<=5;i++){
   const [a,b]=path[i-1],[u,v]=path[i]
   if(x<=u)return {x,y:b+(v-b)*(x-a)/(u-a),left:false}
  }
 }
 const f=Math.min(7.999,(x-868)/52)
 const i=5+Math.floor(f),w=f%1
 const [a,b]=path[i],[u,v]=path[i+1]
 return {x:a+w*(u-a),y:b+w*(v-b),left:u<a}
}
export const mountAt=946,hill=1284
export function drawLanding(c:CanvasRenderingContext2D,bg:CanvasImageSource,adam:CanvasImageSource,t:number,d:number,dir:number,mounted:boolean){
 c.imageSmoothingEnabled=false
 c.drawImage(bg,0,0,1280,720)
 for(let i=0;i<52;i++){
  const y=309+(i*73+t*16)%300,x=(i*43)%103
  c.fillStyle='rgba(231,255,222,'+(.37+.29*Math.sin(3*t+i))+')'
  c.fillRect(x,y,10,2)
 }
 for(let i=0;i<30;i++){
  const a=(t*.11+i*.37)%1
  c.fillStyle=['#ffb52b','#ffd263','#e36223'][i%3]
  c.globalAlpha=.88*Math.sin(a*Math.PI)
  c.fillRect(i*153%1280+40*a+14*Math.sin(i+t*2),155+400*a,7,3)
 }
 c.globalAlpha=1
 c.save();c.translate(69,508+3*Math.sin(t*2));c.scale(.62,.62)
 turtle(c,0,0,t,false,.13,adam,false)
 c.restore()
 const {x,y,left}=position(d)
 if(mounted){
  c.save();c.translate(x,y)
  const scale=1-.00088*(d-868)
  c.scale(scale,scale)
  goat(c,adam,0,0,t,dir<0?!left:left,true,true)
  c.restore()
 }else{
  goat(c,adam,932,427,t,true,false,false)
  c.save();c.translate(Math.round(x),Math.round(y))
  c.fillStyle='#48271265';c.beginPath();c.ellipse(0,0,29,6,0,0,7);c.fill()
  if(dir<0)c.scale(-1,1)
  const row=dir?3:1
  const col=dir?[0,1,0,2][Math.floor(t*9)%4]:0
  c.drawImage(adam,96*col,96*row,96,96,-48,-90+(dir?0:Math.round(Math.sin(t*3))),96,96)
  c.restore()
 }
 panel(c,'Outside Boston',640,62)
 glint(c,649,338,t)
 if(!mounted){
  glint(c,69,425,t+.3)
  glint(c,944,303,t+.8)
  const target=nearby(d)
  if(target==='photos')promptAt(c,649,286,'E  ·  Oct 17 photos')
  if(target==='dock')promptAt(c,107,370,'E  ·  Baltimore')
  if(target==='up')promptAt(c,948,249,'E  ·  The Beehive')
 }
}
