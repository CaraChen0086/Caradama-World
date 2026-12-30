// Artwork coordinates are the native pixels of The Story of Us cover.
type Pen=CanvasRenderingContext2D
const W=1672,H=941
const {sin,cos,PI,round}=Math
const tau=PI*2
const clamp=(v:number)=>Math.min(1,Math.max(0,v))
function surface(w:number,h:number){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 const p=c.getContext('2d')!
 p.imageSmoothingEnabled=false
 return p
}
function path(p:Pen,points:number[]){
 p.beginPath()
 for(let i=0;i<points.length;i+=2)p.lineTo(points[i],points[i+1])
 p.closePath()
}
function oval(p:Pen,x:number,y:number,w:number,h:number,color:string){
 p.fillStyle=color;p.beginPath();p.ellipse(x,y,w,h,0,0,tau);p.fill()
}
function line(p:Pen,x:number,y:number,u:number,v:number,width:number,color:string){
 p.lineWidth=width;p.strokeStyle=color;p.beginPath();p.moveTo(x,y);p.lineTo(u,v);p.stroke()
}
function piece(bg:CanvasImageSource,shape:number[]){
 const xs=shape.filter((_,i)=>!(i%2)),ys=shape.filter((_,i)=>i%2)
 const x=Math.min(...xs),y=Math.min(...ys)
 const p=surface(Math.max(...xs)-x+1,Math.max(...ys)-y+1)
 p.translate(-x,-y);path(p,shape);p.clip();p.drawImage(bg,0,0)
 return (c:Pen,dx=0,dy=0)=>c.drawImage(p.canvas,x+round(dx),y+round(dy))
}
// The trail only needs to extend a few pixels under the moving silhouettes.
function trail(p:Pen,bg:CanvasImageSource){
 function patch(shape:number[],dx:number,dy:number){
  p.save();path(p,shape);p.clip();p.drawImage(bg,dx,dy);p.restore()
 }
 patch([344,489,360,470,380,466,401,471,416,487,412,506,407,526,353,522,344,506],-193,-8)
 patch([451,558,461,512,480,499,500,499,516,513,518,519,529,519,529,535,518,537,524,569,534,591,455,571],-98,-13)
 patch([458,557,526,578,548,624,548,643,522,655,462,658,449,626,406,635,344,635,320,613,319,569,347,522,381,525,413,531,433,571,451,578],-240,-78)
 patch([338,530,364,519,398,533,353,594,323,571],45,13)
 patch([448,562,471,558,461,590,440,596],-176,-51)
 patch([328,597,341,600,328,697,318,697],17,9)
 patch([346,607,408,616,408,687,357,671],-212,-40)
 patch([455,632,525,636,517,721,469,706],-114,-9)
 patch([353,658,387,664,407,681,403,722,361,715],-57,-22)
 patch([467,694,515,717,511,756,469,750],56,22)
 patch([534,635,545,635,539,738,528,739],-21,-7)
 patch([417,599,435,607,448,597,462,582,462,625,442,636,417,635],-157,-26)
}
function hikers(bg:CanvasImageSource){
 const adam=piece(bg,[324,597,322,577,331,562,340,536,350,525,367,522,395,526,410,534,407,558,401,582,410,608,410,618,351,619,346,607,341,611,326,609])
 const curls=piece(bg,[349,511,345,502,345,491,350,490,349,483,358,475,362,476,365,468,374,470,379,467,387,469,393,474,401,472,406,477,406,481,413,487,414,500,406,507,406,520,400,527,394,528,384,524,361,524,354,518])
 const cara=piece(bg,[462,580,475,550,521,566,527,575,531,594,539,610,540,618,546,619,547,638,533,643,522,635,522,648,458,649,457,626])
 const cap=piece(bg,[463,531,464,513,480,500,499,500,513,511,516,521,525,521,528,526,526,532,518,535,499,538,465,537])
 const hair=piece(bg,[465,530,518,532,514,546,516,561,523,564,521,573,511,567,508,577,503,582,499,591,490,589,489,596,477,594,476,590,467,596,459,584,449,584,445,577,453,556,459,550,457,545])
 const hands=piece(bg,[395,541,405,537,414,544,428,574,433,598,435,610,445,603,450,591,454,575,472,584,464,612,457,624,446,630,436,629,434,633,423,632,419,626,416,614,409,609,401,583])
 const bootA=piece(bg,[376,689,396,690,397,701,400,704,400,716,395,719,374,719,371,714,371,704,375,700])
 const bootC=piece(bg,[486,718,504,718,505,731,508,732,508,746,504,750,485,750,482,745,482,734,485,732])
 function pole(c:Pen,x:number,y:number,drift:number,bob:number,phase:number,dir:number){
  const lift=Math.max(0,sin(phase))
  const ax=x+drift,ay=y+bob,bx=round(x+dir*(8+8*cos(phase))),by=round(y+93-13*lift)
  line(c,ax,ay,bx,by,5,'#362221')
  line(c,ax+1,ay+8,bx+1,by-5,2,'#96603e')
  c.fillStyle='#292029';c.fillRect(bx-2,by-4,4,8)
 }
 function leg(c:Pen,girl:boolean,sign:number,phase:number,dx:number,bob:number){
  const belt=girl?643:612
  const x=(girl?490:378)+sign*11
  const swing=sign*sin(phase),rise=Math.max(0,sign*cos(phase))
  const hip=x+dx,knee=x+sign*2+dx+round(rise*3)
  const ankle=x+round(2*swing)+sign*2
  const floor=belt+101+round(5*swing)
  const foot=floor-round(14*rise)
  const ky=belt+50+bob-round(rise*9)
  const [seam,shade,cloth,sun]=girl?['#302021','#846745','#b3945f','#d4b17b']:['#17161e','#222431','#353847','#525362']
  oval(c,ankle,floor,14-4*rise,4,'#49303c55')
  // The ankle lifts clear of the ground on the return stroke; the planted foot stays put.
  for(const [w,color] of [[26,seam],[20,shade]] as const){
   line(c,hip,belt+bob,knee,ky,w,color)
   line(c,knee,ky,ankle,foot-21,w-3,color)
  }
  line(c,hip+3,belt+bob,knee+3,ky,13,cloth)
  line(c,knee+3,ky,ankle+3,foot-24,12,cloth)
  line(c,hip+8,belt+8+bob,knee+8,ky-6,3,sun)
  line(c,knee+8,ky+4,ankle+7,foot-28,3,sun)
  c.fillStyle=shade;c.fillRect(knee-6,ky-3,9,4);c.fillRect(knee+1,ky+3,7,3)
  c.fillStyle=seam;c.fillRect(ankle-12,foot-29,24,4)
  c.fillStyle=girl?'#edd6ad':'#926744';c.fillRect(ankle-8,foot-27,17,5)
  if(girl)bootC(c,ankle-494,foot-750)
  else bootA(c,ankle-385,foot-719)
  if(rise>.3){
   c.fillStyle='#301c19';c.fillRect(ankle-11,foot-6,22,6)
   c.fillStyle='#6d4733';c.fillRect(ankle-8,foot-6,15,2)
  }
 }
 return (c:Pen,t:number,wind:number)=>{
  const phase=t*tau/1.44
  const step=(a:number)=>round(-4*sin(a)**2)
  const b=step(phase),f=step(phase-.25),dx=round(2*cos(phase)),cx=round(2*cos(phase-.25))
  c.save();c.lineCap='round'
  pole(c,334,604,dx,b,phase,-1);pole(c,541,635,cx,f,phase+PI-.25,-1)
  for(const sign of [-1,1]){
   leg(c,false,sign,phase,dx,b)
   leg(c,true,sign,phase-.25,cx,f)
  }
  adam(c,dx,b);cara(c,cx,f)
  hands(c,(dx+cx)/2,(b+f)/2)
  curls(c,dx,b+sin(phase*2-.3))
  hair(c,cx-wind*3,f)
  cap(c,cx,f)
  c.restore()
 }
}

// A gust moves down the slope from the sunlit side. Each stalk responds
// a little later than its neighbour, with a small elastic return.
function breeze(t:number,x:number){
 const a=t+x*.0028
 return .23+.22*sin(a*2.6)+.48*Math.max(0,sin(a*.97-1.1))**2+.08*sin(a*4.2)
}
function wildflowers(still:Pen){
 // Rectangles enclose individual blooms. Separate the bright petals
 // from the underlying greens once, before the first frame.
 const beds=[
  [107,604,46,105,12],[162,628,44,96,10],[347,795,44,91,11],[395,781,54,132,14],
  [212,678,49,32,6],[255,706,25,25,4],[212,795,36,27,6],[251,790,55,38,8],
  [224,873,64,53,7],[313,851,50,37,6],[1058,871,53,35,6],[1105,844,42,34,8],
  [1134,829,42,31,7],[1145,883,38,28,6],[1177,856,44,36,7],[1210,891,59,45,7],
  [1275,843,36,25,5],[1422,871,41,32,6],[591,669,25,22,4],[624,681,31,25,5],
 ]
 const bloom=beds.map(([x,y,w,h,reach],index)=>{
  const layer=surface(w,h)
  const pixels=still.getImageData(x,y,w,h),data=pixels.data
  const petals=layer.createImageData(w,h)
  const violet=index<4
  const mask=new Uint8Array(w*h)
  for(let i=0;i<w*h;i++){
   const [r,g,b]=[data[i*4],data[i*4+1],data[i*4+2]]
   if(violet?b>g+13&&b>76:r>203&&g>111&&r>=g-7){
    for(let k=-1;k<=1;k++)for(let j=-1;j<=1;j++)if((i%w)+j>=0&&(i%w)+j<w)mask[i+k*w+j]=1
   }
  }
  for(let i=0;i<w*h;i++)if(mask[i]){
   const z=i*4
   petals.data.set(data.subarray(z,z+4),z)
   // Continue nearby foliage behind the flower, varying sample depth.
   let from=-1
   for(let k=2;k<w&&from<0;k++){
    const row=Math.min(h-1,Math.max(0,Math.floor(i/w)+(k%5)-2))*w
    for(const col of [i%w-k,i%w+k]){
     if(col>=0&&col<w&&!mask[row+col]&&data[4*(row+col)+1]>data[4*(row+col)+2]){from=4*(row+col);break}
    }
   }
   if(from<0)data.set([92,115,45,255],z)
   else data.copyWithin(z,from,from+4)
  }
  layer.putImageData(petals,0,0);still.putImageData(pixels,x,y)
  const len=violet?h+38:h+(w<32?22:46)
  const pivot=x+w/2
  return(c:Pen,t:number)=>{
   const sway=-reach*(breeze(t,x)+.13*sin(3.7*t+index*5))
   const tip=pivot+sway,root=y+len
   c.save()
   c.beginPath();c.moveTo(pivot,root)
   c.quadraticCurveTo(pivot+.25*sway,root-len*.55,tip,y+h*.5)
   c.strokeStyle=violet?'#425b2b':'#577023';c.lineWidth=4;c.stroke()
   line(c,pivot-1,root-10,pivot-1+sway*.48,y+h*.8,1.7,'#899936')
   c.translate(pivot,root);c.rotate(sway/len)
   c.drawImage(layer.canvas,-w/2,-len)
   c.restore()
  }
 })
 return(c:Pen,t:number)=>{for(const sway of bloom)sway(c,t)}
}
function birds(c:Pen,t:number){
 const flight=(t+2.8)%21
 if(flight>15)return
 for(const [i,[offset,height,size]] of [[0,0,1],[64,-21,.84],[111,5,.72],[162,-12,.57]].entries()){
  const x=round(1650-131*flight+offset)
  const y=round(305+height+13*sin(flight*.75+i*.4)+4*sin(flight*2+i))
  if(x<120||x>W+26)continue
  c.globalAlpha=.9*clamp((x-120)/140)
  // Alternate short beats and longer glides. Stepped feathers keep the
  // silhouettes legible even against the light part of the clouds.
  const beat=sin(12*t+i*2.3)*clamp(.65+1.2*sin(t*2.4+i))-.35
  const unit=2.6*size
  c.fillStyle='#244468'
  for(const side of [-1,1])for(let j=0;j<7;j++){
   const v=round(unit*(j*.56*beat-1.1*sin(PI*j/6)))
   c.fillRect(x+round(side*j*unit),y+v,Math.ceil(unit)+1,round(unit*(j<4?1.75:1.1)))
  }
  c.fillRect(x-4,y+2,round(10*size),3)
  c.globalAlpha=1
 }
}
function light(c:Pen,t:number){
 const phase=t*.68
 c.save()
 c.translate(1540+24*sin(phase),48)
 c.rotate(.69+.03*sin(phase))
 const halo=c.createRadialGradient(0,0,12,0,0,635)
 halo.addColorStop(0,'#fffcd773');halo.addColorStop(.42,'#ffe8a52b');halo.addColorStop(1,'#ffeaae00')
 c.globalAlpha=.65+.26*cos(phase*1.9)
 c.fillStyle=halo;c.fillRect(-635,-635,1270,1270)
 for(const [i,[a,w,len]] of [[-.25,43,980],[-.13,105,1200],[.04,30,1000],[.2,90,1130]].entries()){
  c.save();c.rotate(a)
  const ray=c.createLinearGradient(0,0,0,len)
  ray.addColorStop(0,'#fffed300');ray.addColorStop(.3,'#fff5c6');ray.addColorStop(1,'#ffeba700')
  c.fillStyle=ray;c.globalAlpha=.038+.031*sin(phase*2+i)
  path(c,[-8,0,13,0,w,len,-w,len]);c.fill();c.restore()
 }
 c.restore()
}
function spark(c:Pen,x:number,y:number,size:number){
 const r=round(size)
 if(r<1)return
 c.fillStyle='#ffe99155';c.fillRect(x-r-3,y-2,2*r+7,5);c.fillRect(x-2,y-r-4,5,2*r+9)
 c.fillStyle='#fffddc';c.fillRect(x-r,y-1,2*r+1,3);c.fillRect(x-1,y-r-1,3,2*r+3)
 if(r>5)c.fillRect(x-2,y-2,5,5)
}
function air(c:Pen,t:number){
 // Leaves detach from the overhanging branch in pairs after a gust.
 for(const [i,[x,y]] of [[248,29],[211,48],[175,169],[148,184]].entries()){
  const z=((t+15-[1,1.7,8,8.4][i])%15)/5.8
  if(z>1)continue
  const drift=42*sin(PI*z*2.8-i*.25)
  c.save()
  c.globalAlpha=clamp(z*7)*clamp((1-z)*6)
  c.translate(round(x-189*z+drift),round(y+z*336+12*sin(z*14+i)))
  c.rotate(1.2*sin(z*15+i))
  const fold=round(3*cos(23*z+i))
  c.fillStyle='#738638';c.fillRect(-7,-1,14,3)
  c.fillStyle='#bcce43';c.fillRect(-5,fold-2,9,4)
  c.fillStyle='#f2e973';c.fillRect(0,fold-2,4,2)
  c.restore()
 }
 for(const [i,[x,y]] of [[421,178],[1269,179],[851,61],[328,239],[667,352],[976,400],[1379,407],[262,799],[1138,855],[164,572],[724,703],[1458,715],[115,625],[948,871],[1211,845],[317,537],[1495,837],[417,830]].entries()){
  const pulse=Math.max(0,cos(t*tau/(5.5+i%3)+i*2.4))
  spark(c,x,y,8*pulse**17)
 }
 // Dappled motes and occasional little leaves curling in the updraft.
 for(let i=0;i<53;i++){
  const z=(t/(5+i%7)+i*.618)%1
  const x=round(((i*503)%1950)-345*z)
  const y=round(440+x*.225+i*43%344-65*z+15*sin(z*9+i))
  if(y<480||y>H||x<0||x>W||(x>623&&x<1055&&y>724&&y<842))continue
  c.globalAlpha=sin(z*PI)**2*(.52+.32*sin(3*t+i))
  if(i%7===0){
   c.save();c.translate(x,y);c.rotate(.83*sin(t*2+i))
   c.fillStyle='#939f38';c.fillRect(-7,-1,13,3)
   c.fillStyle='#d3dc59';c.fillRect(-4,-round(4*cos(t*3+i)),8,4);c.restore()
  }else{
   c.fillStyle='#ffffc8';c.fillRect(x,y,3+i%3,3+i%2)
  }
 }
 c.globalAlpha=1
}
export function createMeadow(c:Pen,bg:CanvasImageSource){
 const still=surface(W,H)
 still.drawImage(bg,0,0)
 trail(still,bg)
 const pair=hikers(bg),flowers=wildflowers(still)
 c.imageSmoothingEnabled=false
 return(t:number)=>{
  c.drawImage(still.canvas,0,0)
  flowers(c,t)
  pair(c,t,breeze(t,470))
  birds(c,t)
  light(c,t)
  air(c,t)
 }
}
