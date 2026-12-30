type Pen=CanvasRenderingContext2D
export function glint(c:Pen,x:number,y:number,t:number){
 c.save()
 c.translate(x,Math.round(y+4*Math.sin(t*2)))
 const halo=c.createRadialGradient(0,0,1,0,0,44)
 halo.addColorStop(0,'#fff5ac');halo.addColorStop(.42,'#ffbc39a1');halo.addColorStop(1,'#ff7e1800')
 c.fillStyle=halo;c.fillRect(-44,-44,88,88)
 function star(x:number,y:number,size:number){
  c.save();c.translate(x,y);c.scale(size,size)
  c.beginPath();c.moveTo(0,-22)
  for(let i=0;i<4;i++){c.lineTo(5,-5);c.lineTo(18,0);c.rotate(Math.PI/2)}
  c.closePath();c.strokeStyle='#934823';c.lineWidth=4;c.stroke()
  c.fillStyle='#fffada';c.fill();c.restore()
 }
 star(0,0,.91+.15*Math.sin(4*t));star(-23,10,.34+.08*Math.sin(3*t));star(20,-16,.4-.1*Math.sin(4*t))
 c.restore()
}
export function promptAt(c:Pen,x:number,y:number,text:string){
 c.save();c.font='bold 21px Georgia';c.textAlign='center'
 const w=c.measureText(text).width+32
 c.fillStyle='#341f1cf2';c.fillRect(x-w/2,y-20,w,40)
 c.strokeStyle='#f7cb86';c.lineWidth=2;c.strokeRect(x-w/2+3,y-17,w-6,34)
 c.fillStyle='#fff1c7';c.fillText(text,x,y+7);c.restore()
}
