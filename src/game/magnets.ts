// Each row matches a row of the transparent magnet atlas. No album or player photos.
export const magnets=[
 ['The Invincibles','Arsenal  ·  2003/04','Premier League champions.','26 wins, 12 draws, no defeats.'],
 ['Arsenal','Premier League  ·  2025/26','After 22 years, the title','came back to North London.'],
 ['Declan Rice','Arsenal  ·  No. 41','Men’s Player of the Season','2024/25 and 2025/26.'],
 ['Argentina','World Cup  ·  2022','World champions in Qatar.','A third star for Argentina.'],
 ['Tokyo','Japan','Omakase for two.',''],
 ['Suzhou','China','A walk through the gardens.',''],
 ['Chengdu','China','We went to see the giant pandas.',''],
 ['Shanghai','China','The skyline after dark.',''],
 ['The Beehive','Acadia  ·  Maine','We climbed the Beehive.','And we saw an amazing sunset.'],
 ['The Narrows','Zion  ·  Utah','We waded through the Virgin River','between the canyon walls.'],
 ['Angels Landing','Zion  ·  Utah','We made it to the top.',''],
 ['Bryce Canyon','Utah','Rows and rows of orange hoodoos.',''],
 ['Grand Canyon','Arizona','The Colorado River, far below.',''],
 ['Sedona','Arizona','Red rocks and desert skies.',''],
 ['Adam & Cara','The Story of Us','Two smiles, one frame.',''],
 ['New Year’s Eve','The Story of Us','You, me and the fireworks.','']
] as const
type Pen=CanvasRenderingContext2D
// Avoid borrowing a pixel from the adjacent die cut when the atlas scales down.
const cells=[
 [19,15,296,301],[326,0,286,316],[624,15,311,299],[940,0,312,314],
 [0,349,314,267],[315,319,309,308],[625,325,305,298],[931,316,323,308],
 [0,627,314,317],[326,628,280,314],[619,626,312,316],[932,626,322,315],
 [0,951,313,303],[314,945,309,309],[626,945,297,308],[940,945,306,308]
]
const poses=[
 [171,179,162,-10],[352,162,155,4],[518,190,165,-5],[700,174,171,9],
 [166,370,169,5],[351,388,158,-6],[517,372,149,8],[699,380,165,-4],
 [168,597,167,-5],[347,578,167,6],[514,598,170,-7],[698,578,162,5],
 [168,793,175,6],[334,792,158,-7],[514,797,175,7],[701,791,172,-6]
]
export const targets=poses.map(([x,y])=>({left:(x-86)/15.36+'%',top:(y-89)/10.24+'%',width:172/15.36+'%',height:178/10.24+'%'}))
const ink='#542e24',berry='#a44539',gold='#ca833c'
function sticker(c:Pen,sheet:CanvasImageSource,i:number,x:number,y:number,size:number,angle:number){
 const [sx,sy,w,h]=cells[i],scale=size/Math.max(w,h)
 c.save()
 c.translate(x,y);c.rotate(angle*Math.PI/180)
 c.shadowColor='#321c1866';c.shadowBlur=size*.032;c.shadowOffsetY=size*.035;c.shadowOffsetX=size*.009
 c.drawImage(sheet,sx,sy,w,h,-w*scale/2,-h*scale/2,w*scale,h*scale)
 c.restore()
}
// At house scale, preserve the handles and the plant hanging over the freezer.
export function littleDoor(c:Pen,sheet:CanvasImageSource){
 const pins=[
  [0,27,38],[1,24,72],[2,26,102],
  [3,61,19],[4,87,19],[5,61,46],[6,87,46],
  [7,61,73],[8,87,73],[9,61,101],[10,87,101],
  [11,17,149],[12,43,150],[13,73,149],[14,32,177],[15,62,177]
 ]
 c.save();c.scale(2,2)
 // The atlas replaces the old ball and snapshot on the right-hand panel.
 const metal=c.createLinearGradient(50,0,104,0)
 metal.addColorStop(0,'#ad9185');metal.addColorStop(.55,'#d9b9a4');metal.addColorStop(1,'#ac8a78')
 c.fillStyle=metal;c.fillRect(53,8,51,110)
 c.fillStyle='#ffe7c634';c.fillRect(83,8,9,110)
 for(const [i,x,y] of pins)sticker(c,sheet,i,x,y,i>=14?28:24,poses[i][3])
 c.restore()
}
function star(c:Pen,x:number,y:number,r:number,color:string){
 c.fillStyle=color
 for(let i=-r;i<=r;i+=2){
  const w=Math.max(1,Math.round(r*(1-Math.abs(i)/r)**3))
  c.fillRect(x-w,y+i,2*w,2)
 }
}
function line(c:Pen,x:number,y:number,w:number,col:string){
 c.fillStyle=col;c.fillRect(x,y,w,2)
}
function title(c:Pen,str:string,x:number,y:number,font:string,color:string,w:number){
 c.fillStyle=color;c.font=font;c.textAlign='center';c.fillText(str,x,y,w)
}
export function paintFridge(c:Pen,bg:CanvasImageSource,sheet:CanvasImageSource,index:number,focus=-1){
 c.save()
 c.imageSmoothingEnabled=true
 c.imageSmoothingQuality='high'
 c.drawImage(bg,0,0,1536,1024)
 poses.forEach(([x,y,size,angle],i)=>{
  if(i===index||i===focus){
   star(c,x+72,y-77,17,'#fffed8')
   star(c,x-69,y+60,10,'#fffed8')
   star(c,x+72,y-77,6,gold)
  }
  sticker(c,sheet,i,x,y-(i===focus?6:0),size*(i===focus?1.065:1),i===focus?angle/2:angle)
  c.shadowBlur=0
 })
 const [name,tag,a,b]=magnets[index],cx=1163
 title(c,tag.toUpperCase(),cx,204,'bold 27px Georgia,serif',berry,440)
 sticker(c,sheet,index,cx,399,338,0)
 star(c,950,315,14,gold);star(c,1377,484,14,gold)
 star(c,976,292,6,gold);star(c,1351,510,6,gold)
 title(c,name,cx,641,'bold 56px Georgia,serif',ink,498)
 line(c,964,667,174,'#d5a16b');line(c,1188,667,174,'#d5a16b')
 title(c,'♥',cx,677,'24px Georgia,serif',berry,27)
 title(c,a,cx,b?715:735,'32px Georgia,serif',ink,493)
 if(b)title(c,b,cx,756,'32px Georgia,serif',ink,495)
 title(c,String(index+1).padStart(2,'0')+'  /  '+magnets.length,cx,836,'bold 26px monospace',berry,164)
 for(const d of [-1,1]){
  const x=cx+124*d
  for(let i=0;i<5;i++){
   c.fillStyle=ink
   c.fillRect(x+d*(8-i*4)-4,820-i*4,9,6)
   c.fillRect(x+d*(8-i*4)-4,820+i*4,9,6)
  }
 }
 c.restore()
}
