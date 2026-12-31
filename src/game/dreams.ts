// Coordinates refer to the objects painted on the 1672 × 941 garage wall.
export const gear=[
 ['goggles',99,185,83,78,'Snow goggles','Perfect visibility. Especially the snow in his face.'],
 ['helmet',180,185,78,78,'Helmet','The trail has a speed limit. It’s a turtle.'],
 ['knit',281,184,123,78,'Wool hats','One for Adam. One for the snowman.'],
 ['down',106,355,102,199,'Down jacket','All zipped up. Still room for a passenger.'],
 ['rain',205,355,95,199,'Rain shell','A terrible forecast. An excellent frog day.'],
 ['trail',300,355,94,199,'Trail jacket','Just a short walk, he said. Hello, Beehive.'],
 ['boots',200,498,282,80,'Hiking boots','Waterproof up to this exact puddle.'],
 ['ski',394,412,64,441,'Skis','One last run. For the seventh time.'],
 ['fish',463,409,68,450,'Fishing rod','Personal best! Size eleven.'],
 ['boat',785,147,692,122,'Kayak','His co-pilot knows a shortcut to the lily pads.'],
 ['hammer',554,310,82,145,'Claw hammer','A two-story home for a one-inch frog.'],
 ['saw',641,310,89,145,'Hand saw','One more plank for our picnic bench.'],
 ['wrench',751,310,130,145,'Wrenches','The squeak is gone. The frog was the squeak.'],
 ['clamp',881,310,129,145,'Bar clamps','The compost bin of his dreams. Finally.'],
 ['drill',1001,290,102,118,'Power drill','Cara, about that very uncomfortable chair…'],
 ['tape',1082,338,55,68,'Tape measure','The zucchini is gaining on him.'],
 ['vise',562,442,117,105,'Bench vise','A new mailbox for the smallest neighbor.'],
 ['fern',681,429,113,107,'Fern','“Just one more plant.”'],
 ['drawer',794,440,91,61,'Parts drawer','The spare screws have started a family.'],
 ['carve',888,442,92,68,'Wood chisels','A tiny wooden turtle for Baby Cara.'],
 ['lamp',982,412,87,116,'Task light','His midnight inspection crew has arrived.'],
 ['chest',1148,517,207,258,'Rolling tool chest','Six drawers. Still looking for the 10 mm.'],
 ['hoe',1414,219,77,210,'Garden hoe','He planted one tomato. One.'],
 ['spade',1485,219,60,210,'Spade','The earthworm would like its roof back.'],
 ['rake',1572,219,105,210,'Leaf rake','Compost delivery. Express shipping by wind.'],
 ['pack',1345,382,112,121,'Expedition pack','Packed light. Only the essentials. And a house.'],
 ['roll',1452,414,99,64,'Sleeping bag','A five-billion-star hotel for two.'],
 ['light',1536,400,67,98,'Camp lantern','He brought one light. They brought fifty.'],
 ['stars',1616,376,91,142,'Telescope','A new constellation. He calls it Cara.'],
 ['cooler',1363,496,155,77,'Cooler','Two hours on the road. Still cold.'],
 ['pot',1549,492,178,74,'Camp stove','Pineapple burgers for two. Just like Malvern.'],
 ['bike',201,704,337,323,'Mountain bike','All this pedaling for one perfect second of air.'],
 ['moto',1460,687,407,282,'Dirt bike','He washed it this morning.']
] as const
export type Gear=typeof gear[number]
type Pen=CanvasRenderingContext2D
const {round,sin,cos,abs,PI,max,min}=Math
const ink='#341e25',wood='#a15731',tan='#f1ad59',cream='#fff6ce',gold='#ffcd40',leaf='#639f31',red='#d74327'
const tau=2*PI
export function imagine(c:Pen,adam:CanvasImageSource,item:Gear,t:number){
 const id=item[0],is=(...names:Gear[0][])=>names.includes(id)
 const night=is('roll','stars','light','lamp'),snow=is('goggles','ski','down','knit')
 const lake=is('boat','fish'),wet=is('rain','boots'),ride=is('helmet','bike','moto')
 const bench=is('hammer','saw','wrench','clamp','drill','vise','carve','drawer','chest')
 const p=(t%5)/5, wave=sin(t*5),swing=.5+.5*sin(6*t),rise=min(1,p*2),jump=max(0,1-((p-.52)*3.6)**2)
 const box=(x:number,y:number,w:number,h:number,col:string)=>{c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))}
 function line(x:number,y:number,u:number,v:number,col:string,w=1){
  const n=max(1,abs(u-x),abs(v-y))
  for(let i=0;i<=n;i++)box(x+(u-x)*i/n-w/2,y+(v-y)*i/n-w/2,w,w,col)
 }
 function oval(x:number,y:number,w:number,h:number,col:string){
  for(let j=-h;j<=h;j++){
   const l=round(w*Math.sqrt(1-j*j/(h+.4)**2))
   box(x-l,y+j,2*l+1,1,col)
  }
 }
 function star(x:number,y:number,s=2,col=cream){
  box(x-s,y,1+2*s,1,col);box(x,y-s,1,1+2*s,col)
 }
 function heart(x:number,y:number){
  ;['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((r,j)=>[...r].forEach((v,i)=>{if(+v)box(x+2*i,y+2*j,2,2,'#ff5865')}))
 }
 function frog(x:number,y:number){
  oval(x,y,9,5,'#23491e');oval(x,y-1,8,4,'#98cb39');box(x-4,y+1,9,2,'#f7ec8a')
  for(const u of [-5,5]){oval(x+u,y-5,3,3,leaf);box(x+u-1,y-6,3,3,ink);box(x+u-1,y-6,1,1,cream)}
 }
 function turtle(x:number,y:number){
  box(x-11,y+1,22,3,ink);oval(x,y,11,7,'#385525');oval(x,y-1,9,5,'#95af37')
  box(x-4,y-4,6,5,leaf);oval(x+11,y,4,3,leaf);box(x+12,y-2,2,2,ink)
  for(const k of [-6,5])box(x+k+wave,y+3,4,3,'#6f951f')
 }
 function boot(x:number,y:number){
  box(x-5,y-12,11,12,ink);box(x-5,y-6,16,7,ink);box(x-4,y-10,8,8,wood);box(x-4,y-5,13,3,tan)
  box(x,y-9,4,1,cream);box(x,y-7,4,1,cream)
 }
 function wheel(x:number,y:number,r:number){
  oval(x,y,r,r,ink);oval(x,y,r-4,r-4,'#9c8c79');oval(x,y,r-5,r-5,'#c79261')
  for(let i=0;i<6;i++){const a=i*PI/3+t*6;line(x,y,x+cos(a)*(r-4),y+sin(a)*(r-4),cream)}
  oval(x,y,3,3,ink)
 }
 function plank(x:number,y:number,w:number,h=6){
  box(x,y,w,h,ink);box(x+1,y+1,w-2,h-2,wood);box(x+1,y+1,w-2,2,tan)
  box(x+3,y+2,1,2,ink);box(x+w-4,y+2,1,2,ink)
 }
 // Pixel bands and parallax ridges keep the scene legible even in a small bubble.
 const sky=night?['#131832','#26254b','#453966','#775581','#fa986f']:wet?['#617783','#7c919f','#9baeb3','#adc5bf','#cdd7c4']:['#62bbee','#79ccf1','#9cdbef','#c6eeef','#fff5cf']
 for(let i=0;i<5;i++)box(0,i*21,320,21,sky[i])
 oval(249,27,16,16,night?cream:'#ffdf75')
 if(night){
  oval(255,22,13,13,sky[1])
  for(let i=0;i<70;i++)star(i*137%320,i*23%66,sin(t*3+i)>.85?1:0)
 }else for(let i=0;i<5;i++){
  const x=(i*143+14+t*5)%395-38,y=14+(i*41)%29
  oval(x,y,26,4,'#fffae7');oval(x+6,y-4,10,7,'#fffae7');oval(x-8,y-3,8,5,'#fffae7')
 }
 const speed=ride||id==='ski'?43:lake&&id==='boat'?15:0
 for(let j=0;j<2;j++)for(let x=0;x<320;x+=2){
  const a=x+t*speed*(.25+j*.5),y=58+j*23+abs(26*sin(a*.029+j*4))+6*sin(a*.103)
  box(x,y,2,110-y,night?j?'#273047':'#594569':snow?j?'#81a5c4':'#a4c4d7':j?'#418777':'#7faca2')
  if(y<68)box(x,y,2,68-y+3*sin(a/4),night?'#aea7b5':'#f8fff0')
 }
 for(let i=0;i<23;i++){
  const x=(i*67+3800-t*speed)%380-30,y=100-i%4,h=10+i*13%31
  box(x-2,y-12,4,18,wood)
  for(let j=0;j<3;j++)for(let k=0;k<9;k++){
   const w=round((k+2)*h/32)+j
   box(x-w,y-h+j*h/5+k*h/17,w*2,3,snow&&k<4?'#eefbff':night?'#141e31':j===0?'#307462':'#215844')
  }
 }
 box(0,100,320,44,night?'#22333c':lake?'#2488a1':snow?'#e3f5ff':'#7eb443')
 box(0,100,320,4,night?'#405050':lake?'#92eeec':snow?'#fff':'#c3df63')
 if(ride||id==='trail')box(0,113,320,31,'#b87d4e')
 for(let i=0;i<70;i++)box((i*53+3600-t*(speed+6))%351-12,106+i*17%39,2+i%12,2,lake?'#7bd7d9':snow?'#b2d7ef':'#311b282e')
 if(lake&&id==='fish')for(let j=0;j<4;j++)plank(-4+j*39,113,40,10)
 if(bench){
  for(let x=0;x<320;x+=16)plank(x,112,16,36)
  for(const x of [156,249])plank(x,89,10,34)
  plank(144,82,129,10)
 }
 if(wet){oval(176,120,105,10,'#367784');oval(176,118,91,8,'#68b9c5')}
 if(is('hoe','rake','spade','fern')){oval(192,119,81,13,'#76432a');oval(192,116,72,10,'#a46538')}
 let x=111,y=116,handX=139,handY=89
 const sliding=is('ski','goggles'),walking=is('boots','trail','pack','rain','down')
 if(ride||sliding){x=71+173*p;y=119-jump*(id==='moto'?20:16)+sin(21*t)*1.4}
 if(walking){x=87+94*p;y=118-abs(wave)*4}
 if(id==='boat'){x=132+30*p;y=107+sin(t*3)*2}
 if(id==='roll'){x=92;y=121}
 const color=night?'#b75738':snow?'#d63937':wet?'#f0ae1e':id==='moto'?'#dc3a1d':ride?'#1879bf':bench?'#468b8d':lake?'#e17629':'#548537'
 const hip=y-(ride?32:sliding?17:24),shoulder=hip-20
 function limb(a:number,b:number,u:number,v:number,col:string,w=7){
  line(a,b,u,v,ink,w+3);line(a,b,u,v,col,w)
 }
 if(ride){
  const ax=x-30,bx=x+39,h=y-18
  wheel(ax,h,18);wheel(bx,h,18)
  limb(ax,h,x,h+3,color,4);limb(ax,h,x-6,h-22,color,4)
  limb(x-6,h-22,x+27,h-25,color,5);limb(x+27,h-25,x,h+3,color,4)
  limb(x+39,h,x+25,h-36,'#baa889',4);box(x+18,h-39,14,4,ink)
  box(x-19,h-26,21,5,ink)
  if(id==='moto'){limb(ax-5,h-22,x+21,h-27,red,8);oval(x+6,h-5,11,9,'#55494b');box(x,h-7,14,4,'#c7c4ae');limb(bx-9,h-22,bx+12,h-22,red,4)}
  for(let i=0;i<12;i++){const v=(t*2+i/12)%1;box(ax-20-v*52,124-57*v*(1-v)-i%4,4,3,id==='moto'?wood:tan)}
  if(id==='helmet')turtle(203-20*p,130)
  handX=x+23;handY=h-37
 }
 if(ride){
  // Far leg rests on the crank, with a second grip beyond the near hand.
  limb(x+4,hip,x+29,handY+3,color,6)
  if(id==='moto'){
   limb(x-7,hip+4,x+20,hip-5,red,8)
   line(x,hip+1,x+14,hip-4,cream,3)
  }
 }
 if(id==='pack'){
  plank(x-42,hip-37,35,42);box(x-38,hip-31,12,14,'#ffdc68');box(x-19,hip-21,8,25,wood)
  for(let i=0;i<17;i++)box(x-25-i,hip-53+i,2*i+1,2,red)
  frog(x-29,hip-58)
 }
 if(id==='roll'){
  for(let j=0;j<61;j++)box(203-j,61+j,j*2,1,j<13?'#ffe3a1':'#d48239')
  for(let j=0;j<42;j++)box(203-j*.48,80+j,j,1,ink)
  frog(202,114+wave)
 }
 if(!is('boat','roll')){
  for(const d of [-1,1]){
   const foot=x+d*(walking?wave*12:8)+(ride?d*cos(6*t)*10:0)
   const level=y-(ride?10+d*sin(6*t)*8:walking?max(0,d*cos(5*t)*7):0)
   const knee=(foot+x)/2+(ride?14:sliding?10:1)
   limb(x+d*4,hip,knee,hip+9,'#344356');limb(knee,hip+9,foot,level-5,'#465866')
   boot(foot,level)
   if(sliding){line(foot-36,level+2,foot+44,level+2,red,3);line(foot+44,level+2,foot+50,level-2,red,3)}
  }
 }
 const lean=ride?9:sliding?7:bench?2+swing*3:0
 const sx=x+lean
 limb(x,hip,sx,shoulder,color,snow?23:20)
 line(sx+6,shoulder-5,x+6,hip+7,cream,2)
 if(snow)for(let j=0;j<3;j++)box(x-10,hip-11+j*7,17,2,'#a61f25')
 line(sx-8,shoulder-4,x-8,hip+6,'#30162766',3)
 line(x-8,hip+5,x+7,hip+5,'#30162777',3)
 if(bench){
  box(x-9,hip-7,10,6,'#254652');box(x-8,hip-7,8,2,tan)
  line(sx+1,shoulder-4,x+5,hip+1,'#804023',3)
 }
 if(id==='roll'){oval(x,112+wave,27,19,'#1e2937');oval(x,111+wave,24,16,'#487871');for(let j=0;j<4;j++)box(x-18,102+wave+j*6,36,2,'#26504b')}
 if(walking){handX=x+7+wave*14;handY=hip}
 if(sliding){handX=x+17;handY=hip-11;line(handX,handY,x-34,y+1,ink,2)}
 const hx=sx+1,hy=shoulder-42+round(sin(t*4))
 c.drawImage(adam,22,194,53,48,hx-25,hy,48,44)
 if(ride||sliding||id==='knit'){
  oval(hx,hy+11,22,13,ink);oval(hx,hy+10,20,11,id==='knit'?red:cream)
  box(hx-20,hy+12,45,5,id==='knit'?'#ff8173':ink)
  if(id==='knit')oval(hx,hy-2,5,5,cream)
  else{box(hx+4,hy+20,19,9,ink);box(hx+6,hy+21,16,5,'#5cc6d8');box(hx+8,hy+21,4,3,cream)
   box(hx-17,hy+21,22,4,ink);box(hx-16,hy+22,17,1,red);box(hx-12,hy+2,9,2,'#fff')}
 }
 if(id==='fish'){
  const a=rise*.96-.33*max(0,p-.7)*3,tip=handX+74*cos(a),top=handY-74*sin(a)
  line(handX,handY,tip,top,ink,3);line(handX,handY,tip,top,tan)
  const u=tip+16*sin(t*3),v=119-rise**3*62
  line(tip,top,u,v,cream);oval(u,v,3,3,red)
  if(rise>.7)boot(u,v+12)
  for(let j=0;j<8;j++)box(u-18+j*6,116+sin(t*4+j)*3,3,2,cream)
  frog(260,111+wave*2)
 }
 if(id==='boat'){
  oval(x+14,113+wave,73,12,ink);oval(x+14,111+wave,72,11,'#ec6115')
  box(x-50,105+wave,130,4,gold);frog(x+46,99+wave)
  handX=x+15;handY=y-27
  line(handX-27,handY-32*wave,handX+27,handY+32*wave,ink,4)
  limb(x+3,hip-14,handX+11,handY+13*wave,color,5)
  for(const d of [-1,1])oval(handX+d*30,handY+d*33*wave,6,9,tan)
  for(let i=0;i<8;i++)box(x-61-i*5,121+sin(t*6+i)*3,6,2,cream)
 }
 if(bench){
  handX=149;handY=69
  if(is('hammer','clamp','vise')){
   const h=id==='clamp'?32:24
   for(let j=0;j<h/8;j++)plank(165,74-8*j,68,8)
   if(id==='clamp'){
    for(let j=0;j<15;j++)oval(172+j*4,46-9*abs(sin(j*3+t)),4,3,j%2?leaf:gold)
    for(const u of [166,226]){box(u,47,6,33,ink);box(u,54,6,18,red)}
    handX=160+swing*5;box(145,67,23,5,ink);box(handX-8,60,6,18,red)
   }else{
    box(190,60,17,22,ink)
    for(let i=0;i<17;i++)box(199-2*i,41+i,4*i+1,2,id==='hammer'?red:'#3e747d')
    frog(199,76-13*jump)
    if(id==='vise'){
     box(168,47,25,19,cream);line(168,47,181,57,red,2);line(181,57,192,47,red,2)
     box(154,74,21,15,'#43425b');box(146,83,35,4,'#b1bac3');handY=83+wave*9
     line(148,handY,148,166-handY,'#39435c',4)
    }else{
     const a=-1.67+swing*1.7
     handY=53+swing*5;const u=handX+24*cos(a),v=handY+24*sin(a)
     limb(handX,handY,u,v,wood,4)
     limb(u-7*sin(a),v+7*cos(a),u+7*sin(a),v-7*cos(a),'#b1b1c1',7)
     if(swing>.88)star(176,51,6,gold)
    }
   }
  }
  if(id==='saw'){
   plank(159,74,90,8);handX=149+12*wave;handY=54+5*wave
   for(let j=0;j<56;j++)box(handX+j,handY+j*.44,1,14-j*.13+2*(j%2),'#c3c9c8')
   plank(handX-5,handY,14,16)
   for(let j=0;j<15;j++)box(179+j*3,77+(t*48+j*7)%35,3,2,tan)
  }
  if(id==='drill'){
   for(const u of [177,214])plank(u,53,7,29)
   plank(176,46,48);plank(213,12,8,36);plank(209,17,18)
   handY=63;handX=145+4*swing
   box(handX-5,47,10,22,ink);box(handX-7,42,24,14,ink);box(handX-5,44,19,10,gold)
   box(handX+16,48,15,4,'#65727e');box(handX+24,48,4,2,cream)
   if(swing>.8)star(179,47,4)
   if(p>.5)heart(184,23+wave)
  }
  if(id==='wrench'){
   wheel(199,54,26);handX=166+sin(t*6)*4;handY=51+12*wave
   limb(handX,handY,199,54,'#b3c8d3',5);oval(199,54,7,7,ink);oval(199,54,5,5,'#99b0bf')
   frog(247,77-33*jump)
  }
  if(id==='carve'){
   plank(161,69,76,13);c.save();c.translate(195,57);c.scale(2,2);turtle(0,0);c.restore()
   handX=154+wave*4;handY=44+wave*3;limb(handX-7,handY-5,handX+16,handY+10,'#c5cec1',4)
   for(let i=0;i<6;i++)box(163+i*3,55+(t*55+i*15)%25,3,3,tan)
  }
  if(is('drawer','chest')){
   for(let j=0;j<4;j++){
    const d=abs(sin(t*2+j))*23
    plank(181-d,34+j*12,64+d,12);box(182-d,35+j*12,62+d,10,id==='chest'?red:wood)
    box(190-d,37+j*12,21,2,cream)
   }
   handX=169-12*wave;handY=60
   for(let j=0;j<19*rise;j++){
    const q=(p*3+j*.32)%1,u=175+j*4,v=40-128*q*(1-q)
    box(u,v,3,9,ink);box(u-2,v-2,7,4,'#cdd7dd')
   }
   if(id==='chest')frog(201,28-jump*20)
  }
 }
 if(is('hoe','spade','rake')){
  handX=136;handY=81-12*swing
  const u=handX+62*cos(.57-wave*.42),v=min(115,handY+62*sin(.57-wave*.42))
  limb(120,handY-9,u,v,tan,4)
  if(id==='spade'){
   oval(u+1,v,8,10,'#546275');oval(u+2,v,6,8,'#a6b7bc')
   for(let j=0;j<30;j++)box(210+j,110+sin(t*4+j*.32)*6,4,4,'#ff967d')
   box(242,108+sin(t*4+9.6)*6,2,2,ink)
  }else if(id==='rake'){
   line(u-11,v,u+11,v,ink,3)
   for(let j=-10;j<=10;j+=4)box(u+j,v,2,9,ink)
   for(let j=0;j<37;j++){const q=(t*.63+j*.211)%1;oval(178+q*118,117-(j%7+1)*31*q*(1-q)*1.7,4,2,[tan,red,gold,leaf][j%4])}
  }else{box(u-5,v-5,9,16,ink);box(u-4,v-4,6,13,'#879196')}
  if(v>108)for(let j=0;j<7;j++)box(u+j*4,114-14*abs(sin(j+t*9)),4,3,wood)
 }
 if(is('hoe','fern')){
  for(let j=0;j<4;j++){
   const u=184+j*24,h=rise*(39+j*10)
   if(id==='fern')plank(u-9,104,22,14)
   line(u,106,u,106-h,leaf,3)
   for(let i=1;i<7;i++){const v=106-h*i/7,a=i%2?1:-1
    oval(u+a*7,v,8,4,i%2?'#477827':'#87bb37')
    if(id==='hoe'&&i%2&&p>.35){oval(u+a*9,v+5,6,6,red);box(u+a*9-3,v+2,3,2,cream)}
   }
  }
  if(id==='fern'){box(137,78,22,16,'#426875');line(154,88,176,74,'#426875',6);for(let j=0;j<7;j++)box(177+j,75+(t*43+j*13)%33,2,4,'#dafcff')}
 }
 if(id==='tape'){
  const w=rise*115
  oval(168+w/2,112,w/2,10,'#28492a');oval(168+w/2,109,max(0,w/2-2),7,leaf)
  box(140,89,w+29,6,gold);for(let i=0;i<w+28;i+=5)box(140+i,89,1,i%10?2:4,ink)
  oval(144,89,10,9,ink);oval(144,89,7,6,gold)
 }
 if(id==='knit'){
  for(let i=0;i<3;i++)oval(213,104-i*26,25-i*5,20-i*3,'#fcffff')
  for(let i=-1;i<=1;i+=2)box(211+i*6,49,3,4,ink)
  box(204,56,10,3,'#ed7824')
  oval(213,40-29*(1-rise),16,10,'#396793');oval(213,30-29*(1-rise),4,4,cream)
 }
 if(snow)for(let i=0;i<100;i++)box((i*107+20*sin(t+i)+330)%320,(i*37+t*36)%144,2,2,'#fff')
 if(id==='down')frog(x+6,hip-4+wave)
 if(wet){
  for(let i=0;i<78;i++){const u=i*71%320,v=(i*91+t*126)%135;line(u,v,u-2,v+5,'#bde9ed')}
  if(id==='rain')frog(x+44,116-37*abs(wave))
 }
 if(sliding||wet){
  const u=x+(wet?7:-24),v=id==='goggles'?88:wet?46:19
  for(let i=0;i<38;i++){const q=(i*.387+t*1.6)%1;box(u-q*48+i%12,119-q*(1-q)*4*v*(.16+i%8/9),4,3,wet?'#aef8ff':'#fff')}
 }
 if(id==='trail'){line(x-19,hip-6,x-9,hip-16,wood,8);plank(235,57,7,64);plank(196,53,83,23);c.font='bold 12px monospace';c.fillStyle=cream;c.fillText('BEEHIVE',209,69)}
 if(is('lamp','light')){
  box(134,76,20,28,ink);box(137,81,14,17,'#ffed93');oval(144,90,4,6,'#fff')
  for(let j=0;j<(id==='lamp'?12:50);j++){
   const u=144+cos(t+j*3)*(29+j*2.4),v=75+sin(t*1.3+j*5)*46
   star(u,v,1+j%2,gold)
   if(id==='lamp'){box(u-5,v-3,4,3,cream);box(u+1,v-3,4,3,cream)}
  }
 }
 if(id==='stars'){
  for(const d of [-1,1])line(152,69,152+21*d,119,tan,4)
  limb(127,52,183,30,'#6a7892',10);line(178,23,186,39,cream,5)
  handY=57
  let last:number[]=[]
  for(let i=0;i<=20*rise;i++){
   const a=i*PI/10,u=230+27*sin(a)**3,v=50-1.6*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))
   if(i)line(last[0],last[1],u,v,'#ff9393')
   star(u,v,2);last=[u,v]
  }
 }
 if(id==='cooler'){
  box(154,83,87,34,'#3e604d');box(150,75,96,10,cream);box(187,80,15,12,tan)
  for(let i=0;i<14;i++){const q=(swing+i*.48)%1;box(158+i*6,72-130*q*(1-q),7,7,'#e8ffff')}
  frog(211,73-jump*32)
 }
 if(id==='pot'){
  box(150,95,104,24,ink);box(158,101,89,13,red)
  line(132,90,252,92,ink,5)
  for(const u of [180,224]){
   oval(u,86,18,5,tan);box(u-18,78,37,6,wood);box(u-19,75,39,4,leaf)
   oval(u,72-36*jump,18,3,gold);oval(u,66-51*jump,18,6,tan)
   for(let i=0;i<6;i++)box(u+i*4-12,64-51*jump+2*sin(i),2,1,cream)
  }
 }
 if(id!=='roll'){
  const elbowX=(sx+handX)/2-4,elbowY=(shoulder+handY)/2+8
  limb(sx-6,shoulder,elbowX,elbowY,color,8);limb(elbowX,elbowY,handX,handY,color,7)
  oval(handX,handY,5,5,ink);oval(handX,handY,4,4,ride||snow?'#624035':'#ffc08f')
 }else if(sin(t*2)>-.35)heart(x+22,40-4*wave)
}
