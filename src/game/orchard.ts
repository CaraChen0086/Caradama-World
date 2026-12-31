import {wateringTime,bee,growth,places,type Farm} from './harvest'
type Pen=CanvasRenderingContext2D
const {round,sin,cos,abs,PI}=Math
const colors:Record<string,string>={
 k:'#39202a',d:'#27401b',g:'#498124',l:'#9ccc30',m:'#d1ed55',r:'#c9281f',a:'#ff4b26',o:'#ff8e22',y:'#ffda52',w:'#fffad5',c:'#f2c68d',h:'#944a28',b:'#68311a',p:'#632c83',v:'#a95ac7',u:'#e8beff',t:'#134939',s:'#258447',f:'#5bc361'
}
function box(c:Pen,x:number,y:number,w:number,h:number,color:string){
 c.fillStyle=colors[color]||color;c.fillRect(round(x),round(y),round(w),round(h))
}
function pixel(c:Pen,rows:string[],x:number,y:number,size:number,flip=false){
 const width=rows[0].length
 rows.forEach((row,j)=>{
  for(let i=0;i<row.length;){
   const v=row[i]
   let e=i+1
   while(row[e]===v)e++
   if(colors[v])box(c,x+((flip?width-e:i)-width/2)*size,y+(j-rows.length/2)*size,size*(e-i),size,v)
   i=e
  }
 })
}
const fruit=[
 ['.....b...dd.','.....hb.gml.','..kk.kdggd..','.raarrrraak.','rawwaaaaaark','rawaaaaaaark','raaaaaaaarrk','kraaaaaaarbk','kraaaaaarrrk','.krrarrrrbk.','..kbbrrbbk..','...kk..kk...'],
 ['...g.d..g..','.dlgglggld.','..ardgdrak.','.awyaraayrk','raaaaayarrk','kayaraaaark','.raaaayark.','.kayaraark.','..krarark..','...krrbk...','....kkk....'],
 ['.....d......','..ggdg.gg...','..rllggdrk..','.radggdgark.','rawaadaaaark','raawaaaaaark','raaaaaaaarrk','kraaaaaaarrk','kraaaaaarrbk','.krrrrrrrbk.','..kkbbbbkk..'],
 ['......g.l.g','.....glgggd','....k.ggld.','...kooydggg','..koyyook..','..kyoohok..','.koyoooh...','.kohooh....','kooooh.....','koohh......','hohh.......','hh.........'],
 ['.....gd....','....gd.....','..kkggkkk..','.oyyyoyyok.','kywyyyoyyok','kywyyyoyyok','kyyyoyoyyok','koyyoyoyyok','koyyoyoyook','.hoyoooooh.','.khhh.hhhk.'],
 ['.........gdd','.......dsflg','......tfsfsg','.....tfsfst.','....tfsfst..','...tfsfst...','..tfsfsst...','.tfsfsst....','tfsfsst.....','tsfsst......','tssst.......','.ttt........'],
 ['.......dd.','......ggd.','.....glggd','....pgdgdp','...pvuvpgk','..pvuvvppk','.pvuuvvppk','kpvvvvppk.','kpvvvpppk.','kppppppk..','.kkpppk...','...kkk....'],
 ['...g.d.gg..','..llgggmlg.','...dgglgd..','..rrrggrk..','.rawaaaaak.','kawaaaaarrk','kraaaaarrrk','kccrrrrrcck','.kwwwwwwck.','..kcwwcck..','....kkck...','......c....'],
 ['....kkk....','...kwwwk...','..kwwwwwk..','..kwwwwck..','.kwwwwwwck.','.kwwwwwwck.','kwwwwwwwcck','kwwwwwwwcck','kcwwwwwccck','kccwwwccchk','.kcccccchk.','..kkhhhkk..','....kkk....']
]
export function harvestIcon(c:Pen,i:number,x:number,y:number,size:number){pixel(c,fruit[i],x,y,size)}
const leaf=['.......dd','....dggld','..dglmmld','.dglmlgld','dggglgld.','dgglggd..','dgsgdd...','ddd......']
const petal=['..ww..','wwcwww','wwyycw','.wyww.','.cwcc.','..ww..']
function bed(c:Pen,i:number,t:number,stage:number,compost:boolean){
 const x=places[i][0],base=674
 const big=[2,4,6].includes(i)
 const level=.29+.71*Math.min(1,stage*1.5)
 if(i===2||i===4){
  for(const a of [-45,45]){
   box(c,x+a-3,545,8,138,'b');box(c,x+a,546,3,132,'c')
  }
  for(const a of [566,609]){box(c,x-57,a,114,6,'h');box(c,x-55,a,111,2,'c')}
 }
 for(let j=0;j<35;j++){
  const a=x+sin(j*79)*64,b=base+cos(213*j)*29
  box(c,a,b,9,5,'#411d1899')
  if(compost&&j%2)box(c,a,b,8,2,'#c5974b')
 }
 // Layer darker leaves below the sunlit tops, then hang the crop in front.
 for(let k=0;k<3;k++){
  const px=x+[-39,39,0][k],py=base+(k===2?22:-12)
  const high=big?105:50
  const h=round(high*level*(k===2 ? .7 : 1))
  box(c,px-3,py-h,6,h,'d');box(c,px-1,py-h,2,h,'l')
  for(let j=0;j<(big?6:4);j++){
   const dx=(j%2?1:-1)*(11+7*sin(j+px))*level
   const dy=py-h*(.15+.16*j)
   const sway=round(2*sin(t*1.8+px+j))
   pixel(c,leaf,px+dx+sway,dy,stage<.32?2:i===5?5:big?4:3,j%2===0)
   if(stage>.36&&j===2)pixel(c,petal,px+dx+7,dy-12,2)
  }
  if(stage>=1)harvestIcon(c,i,px+(k===2?7:0),py-(big?46:19),i===5?4:3)
 }
}
const hen=[
 '.............rr.r..','............raarar.','...k.......kwwwrrk.','..kwk.....kwwwwwwk.',
 '.kwwck...kwwwwwkwko','kccwwckkkwwwwwwwwoy','kkcwwwwwwwwwwwwcro.','.kcwwwwwwwwwcccrr..',
 '..kwwwccccwwwwwrk..','..kcwwwwwwccwwwck..','...kccwwwccwwwcck..','....kccccwwwwcck...',
 '.....khcccccckk....','.......kkkkkk......','........o..o.......','.......oy..oy......'
]
const chick=['...rr....','..kyyk...','..kykyo..','.kkwyyo..','kyyyyyk..','kyyyyok..','.kookk...','..o.o....']
function chickens(c:Pen,t:number,eggs:boolean){
 for(let i=0;i<3;i++){
  const a=t*(.63+i*.12)+i*3
  const x=[1246,1442,1350][i]+[45,58,78][i]*sin(a)
  const y=[281,267,302][i]+11*cos(a*2)
  box(c,x-25,y-3,50,7,'#5e281a70')
  c.save();c.translate(round(x),round(y-abs(sin(a*9))*4))
  c.rotate((cos(a)>0?1:-1)*.33*Math.max(0,sin(2.7*t+i))**8)
  pixel(c,i===2?chick:hen,0,i===2?-12:-30,4,cos(a)<0)
  c.restore()
 }
 for(let j=0;j<14;j++)box(c,1506+24*sin(6*j),297+9*cos(j),16,5,j%2?'h':'y')
 if(eggs)for(const [dx,dy] of [[0,0],[17,-4],[28,2]])harvestIcon(c,8,1501+dx,284+dy,2)
}
const honey=['..ww.ww..','.wccwccw.','..wccww..','.kkykykk.','kykykykwk','kkkykykkk','..kkkkk..']
function pollinators(c:Pen,t:number,wet:boolean){
 for(let i=0;i<(wet?5:2);i++){
  const {x,y}=bee(i,t)
  pixel(c,honey,x,y,3,cos(t+i)>0)
  if(sin(25*t+i)>0)box(c,x-6,y-13,13,6,'w')
 }
 for(let i=0;i<4;i++){
  const x=(i%2?1572:85)+45*sin(t+i*4),y=210+i*170+42*cos(t*1.3+i)
  const span=round(4+8*abs(sin(t*6+i)))
  for(const side of [-1,1]){
   box(c,x+side*span-5,y-8,11,14,'k')
   box(c,x+side*span*.6-5,y,10,12,'k')
   box(c,x+side*span-3,y-3,7,9,i%2?'#ff9c49':'#76d4ff')
   box(c,x+side*span*.65-3,y+5,7,5,'w')
  }
  box(c,x-2,y,4,11,'k')
 }
 // A ladybird patrols the leaf tips, reaching each little green aphid.
 const x=228+45*sin(t*.7)
 for(const a of [200,243,265])if(abs(a-x)>16)box(c,a,623,5,6,'m')
 pixel(c,['.kkk.','krark','krkrk','kakak','.kkk.'],x,621+sin(t*3)*4,3)
}
export type Gardener={x:number,y:number,row:number,step:boolean}
export function drawGarden(c:Pen,bg:CanvasImageSource,adam:CanvasImageSource,f:Farm,p:Gardener,t:number,now:number){
 c.imageSmoothingEnabled=false
 c.drawImage(bg,0,0,1672,941)
 for(const [x,y] of [[124,175],[192,115],[235,207],[318,123],[410,199],[471,147],[366,64],[146,223]]){
  if(growth(f,0,now)===1)harvestIcon(c,0,x+2*sin(t*1.4+x),y,3)
  else if(growth(f,0,now)>.2)pixel(c,petal,x,y,3)
 }
 for(let i=0;i<6;i++){
  pixel(c,petal,203+i*42,376+(i%2)*13,2)
  if(growth(f,1,now)===1)harvestIcon(c,1,189+i*46,394-10*(i%2),2)
 }
 for(let i=2;i<8;i++)bed(c,i,t,growth(f,i,now),f.compost>now)
 chickens(c,t,growth(f,8,now)===1)
 pollinators(c,t,f.water>now)
 if(f.water>now){
  box(c,920,174,74,14,'#422b21')
  box(c,923,177,68*(f.water-now)/wateringTime,8,'#76eafa')
 }
 if(f.water>now)for(const x of [98,1576])for(let j=0;j<22;j++){
  const a=(t*1.25+j*.347)%1
  box(c,x+sin(j*25)*68,485+165*a+cos(j*38)*82,5,10,'#aff5ff')
 }
 for(let i=0;i<places.length-1;i++){
  if(i===10?f.leaves<3||f.compost>now:i===9?f.water>now:growth(f,i,now)<1)continue
  const [x,y]=places[i],v=sin(i*1.3+t*2.7)
  if(v<.1)continue
  const u=x+(i===8?145:20),h=y-(i===8?6:40)
  box(c,u-2,h-10*v,4,20*v,'w');box(c,u-9*v,h-2,18*v,4,'w');box(c,u-3,h-3,6,6,'y')
 }
 const x=round(p.x),y=round(p.y)
 c.fillStyle='#51252062';c.beginPath();c.ellipse(x,y-3,29,8,0,0,2*PI);c.fill()
 c.save();c.translate(x,y)
 if(p.row===2)c.scale(-1,1)
 const col=p.step?[0,1,0,2][Math.floor(t*9)%4]:0
 c.drawImage(adam,col*96,p.row*96,96,96,-60,-113,120,120);c.restore()
}
