// A single miniature wetland, shared by the room and the close-up.
type Pen=CanvasRenderingContext2D
const {sin,cos,PI,round,abs}=Math
const turn=PI*2
const clamp=(v:number)=>Math.max(0,Math.min(1,v))
export type Feeding={x:number,start:number}
function rect(c:Pen,color:string,x:number,y:number,w:number,h:number){
 c.fillStyle=color;c.fillRect(round(x),round(y),w,h)
}
function sprite(rows:string[],colors:Record<string,string>){
 // Precompute the horizontal colour runs for the small animated sprites.
 const runs:[string,number,number,number][]=[]
 rows.forEach((row,y)=>{
  for(let x=0;x<row.length;){
   const color=colors[row[x]]
   let end=x+1
   while(row[end]===row[x])end++
   if(color)runs.push([color,x,y,end-x])
   x=end
  }
 })
 return(c:Pen,x:number,y:number)=>{
  for(const [color,u,v,w] of runs)rect(c,color,x+u,y+v,w,1)
 }
}
const pond={k:'#12343a',d:'#285343',s:'#53813d',g:'#92bc34',l:'#c8e54d',h:'#f3ff91',b:'#e5993d',y:'#ffda6a',c:'#fff4bf',w:'#ffffff',o:'#172428',r:'#da6635'}
const frog=sprite([
 '....kkk.......kkk....',
 '...klhlk..kk.klhlk...',
 '..klyyykggllgkyyylk..',
 '..kyoowyglllgwooylk..',
 '..kyoooklhlglkoooyk..',
 '..kgyyygggggggyyygk..',
 '..kgggggdgggdggggsk..',
 '...dsgggggggggggsd...',
 '.kggdkdddddddddkdgsk.',
 'kglsgkycccccccykgslgk',
 'kgldsgcyyyyyyycgsdlgk',
 'kgsskggcbyyybcggkssgk',
 '.kddklgdddddddglkddk.',
 '..kgsglgk...kglgsgk..',
 '.kgkgkgkgk.kgkgkgkgk.'
],pond)
function sit(c:Pen,t:number,x:number,y:number,size:number){
 c.save();c.translate(x,y);c.scale(size,size)
 const lift=round(Math.max(0,sin(t*2.2))**2)
 frog(c,-10,-14-lift)
 if(lift)rect(c,pond.y,-2,-3,5,1)
 const blink=t%5.7
 if(blink<.16||blink>3.16&&blink<3.25)for(const a of [-7,3]){
  rect(c,pond.g,a,-12-lift,5,4);rect(c,pond.d,a,-10-lift,5,1)
 }
 c.restore()
}
const diver=sprite([
 '........kkk..kkk.',
 '.......kghlkkglgk',
 '....kkkglgywogygk',
 '..kglglgggyooggsk',
 '.kgllggsggggggddk',
 'ksggsddggyycccyk.',
 'ksgssdgggcyyyyk..',
 '.kdsdggdbybbdk...',
 '..kkddddkkkkk....'
],pond)
function swimFrog(c:Pen,t:number){
 const a=t*.44+.55
 const kick=Math.max(0,sin(t*3.1))**2
 const y=77+41*sin(a)-4*kick
 c.save();c.translate(round(632+108*sin(a+.35)),round(y))
 c.scale(cos(a+.35)>0?2:-2,2);c.rotate(.26*cos(a))
 for(const offset of [-3,3]){
  const dx=round(6*kick)
  rect(c,pond.d,-14-dx,offset,10+dx,3)
  rect(c,pond.g,-13-dx,offset,8+dx,1)
  rect(c,pond.g,-15-dx,offset-1,3,4)
  rect(c,pond.s,-16-dx,offset+1,3,1)
 }
 diver(c,-7,-4);rect(c,pond.l,3,2,2,5);rect(c,pond.g,4,6,4,1)
 c.restore()
}
const shell=sprite([
 '.........kkkkkkkk.........',
 '......kkkllllggggkkk......',
 '....kkhgggdgggggdgggkk....',
 '...khgggggdgsssgdgggsgk...',
 '..khgssssdsgsssgdgsdsssk..',
 '.kggsddddlgggsgglgddssssk.',
 '.ksddgggdlsggggldgggsddgk.',
 'kdggdgsdsggddddggdsdssgdsk',
 'ksgsdsssdsgsgssdsgsssdsdsk',
 'kdssdsssdssdddsdssdddsssdk',
 'kddddddddddddddddddddddddk',
 '.kbyyybbbyyyybbbyyybbbbbk.',
 '..kkbbyyybbyyyyybbbbbbkk..',
 '....kkkbbbbbbbbbbbdkkk....',
 '.......kkkkkkkkkkkk.......'
],pond)
const head=sprite([
 '..kkkkkkkk...',
 '.kglygggggkk.',
 'kglgsggywoglk',
 'ksgddrgbookyk',
 'kdygggggggggk',
 'kgssddgggddk.',
 'dgyyyyddyyyk.',
 'dssbbbybbkk..',
 'ssddkkkkk....'
],pond)
function turtle(c:Pen,t:number,small:boolean){
 const a=t*.245+2.34,phase=t*3
 const x=557+202*sin(a),y=267+42*sin(.46*t+1.1)+5*sin(phase*.5)
 c.save();c.translate(round(x),round(y))
 const scale=small?3.2:2.7
 c.scale(scale*(cos(a)>0?1:-1)*(.57+.43*abs(Math.tanh(6*cos(a)))),scale)
 c.rotate(.07*sin(t*.39))
 function foot(ax:number,ay:number,p:number){
  c.save();c.translate(ax,ay);c.rotate(.68*sin(p))
  rect(c,pond.k,-3,-1,6,7);rect(c,pond.d,-4,3,6,5)
  rect(c,pond.s,-3,1,4,5);rect(c,pond.g,-2,1,1,4)
  for(let i=0;i<3;i++)rect(c,pond.y,i*2-4,7,1,1)
  c.restore()
 }
 foot(-7,1,phase);foot(7,1,phase+PI)
 rect(c,pond.d,-17,1,6,2);rect(c,pond.g,-15,1,4,1)
 head(c,10,-5+round(sin(phase*.5)))
 shell(c,-13,-9)
 foot(-8,1,phase+PI);foot(9,1,phase)
 c.restore()
}
const warm={k:'#723438',o:'#da3d1e',r:'#ff6726',g:'#ffac31',y:'#ffe17c',c:'#fff5ca',w:'#ffffff',b:'#282735',l:'#ff9965'}
const gold=sprite([
 '......rrro..........',
 '.....rggrro.........',
 '....oyyggooo........',
 '..orgccyycgggoo.....',
 '.oggyccgyrccrggo....',
 'krygrcyrrrccyrrrok..',
 'kgyrwbygoogccrrrookk',
 'rggrbbgroorrccrooo..',
 '.oggyyrggrroccook...',
 '..oyyycccyyyyook....',
 '...kgyyyyygggok.....',
 '....kkooggrook......',
 '.......korrro.......',
 '.........oorro......'
],warm)
const tetra=sprite([
 '.......lll......',
 '....kkkdddk.....',
 '..ktllllllldk...',
 '.kwwtttttttttk..',
 'tybwttttttttttdk',
 '.kcccyyrrrrrookk',
 '...kccrroooook..',
 '.....kkkllkk....',
 '.........l......'
],{...warm,t:'#48edff',d:'#2659ab',k:'#15365d',l:'#6cb0ed'})
function fish(c:Pen,x:number,y:number,dir:number,t:number,large:boolean,size:number){
 c.save();c.translate(round(x),round(y))
 c.scale(size*(dir<0?-1:1)*(.48+.52*abs(dir)),size)
 const wiggle=sin(t*(large?6:9))
 const fin=large?'#ff8434':'#ee4732'
 const edge=large?'#ffd05a':'#ff9676'
 const u=large?8:7
 for(let j=0;j<(large?9:5);j++){
  const bend=round(wiggle*j*.26)
  const r=round(j*.53)+1
  rect(c,fin,u+j,-r+bend,1,r*2+1)
  rect(c,edge,u+j,-r+bend,1,1)
  if(j>3)rect(c,large?'#e34519':'#a72a36',u+j,bend,1,1)
 }
 if(large){
  gold(c,-10,-7)
  rect(c,warm.g,-2,1,4,2);rect(c,warm.y,0,2+wiggle,3,1)
 }else tetra(c,-8,-4)
 c.restore()
}
const shrimp=sprite([
 '....rrrrr......',
 'k..rycccrrr....',
 '.kroyrrrccrr...',
 'k.rrrrrrooorry.',
 '..r..okkkkrobw.',
 '......r.r.r.rrr',
 '.....r.r..r....'
],warm)
function bottom(c:Pen,t:number,age:number,target:number){
 const cleanup=clamp((age-5)/3)*clamp((14-age)/4)
 if(age<9){
  for(let j=0;j<5;j++){
   const f=age-.7-j*.18
   if(f<0)continue
   rect(c,'#ffd574',375+j*5+8*sin(f+j)+(target-385)*clamp(1-f/6.65),Math.min(411,16+f*59),3,3)
  }
 }
 for(const [x,y,d] of [[192,378,1],[319,412,-1],[561,389,1]]){
  c.save();c.translate(x+sin(t*.6+x)*7+(x===319?44*cleanup:0),y+sin(t*4+x));c.scale(1.75*d,1.75)
  shrimp(c,0,0)
  c.fillStyle='#ffdb8f';c.fillRect(14,3,3,1);c.fillRect(17,round(1.5+sin(t*4)),3,1)
  c.restore()
 }
 // A tiny striped ramshorn snail inches along the sand.
 c.save();c.translate(round(441+53*sin(t*.09)),426);c.scale(cos(t*.09)>0?1.5:-1.5,1.5)
 snail(c,-8,-12);c.restore()
}
const snail=sprite([
 '...kkkkkk.......',
 '..kbggyyyk......',
 '.kbygkkkgyk.....',
 'kbykkbyykgbk....',
 'kygkbyykkgyk....',
 'kygkbbkkbyyk.k.k',
 'kbygkkkbygbk.k.k',
 '.kbgyyyggbk.kyyk',
 '..kkbbbbkkkkyybk',
 '.kbbbbbbbbbbbbk.',
 'kkkkkkkkkkkkkk..'
],{...pond,g:'#fdab48',b:'#9c4932'})
function bubbles(c:Pen,t:number){
 for(let i=0;i<47;i++){
  const start=[207,642,302,750][i%4]
  const depth=[366,307,256,266][i%4]
  const p=(i*.37563+t/(5.8+i%6))%1
  const x=start+sin(4*t+i)*4+cos(5*p+i*3)*17
  const y=(1-p)*depth+10
  const r=i%6===0?4:2
  c.globalAlpha=clamp((1-p)*10)*(.65+.25*sin(i+t))
  c.strokeStyle='#b9fbff';c.beginPath();c.arc(round(x),round(y),r,0,turn);c.stroke()
  rect(c,'#ffffff',x-r/2,y-r,2,2)
 }
 c.globalAlpha=1
}
function grazers(c:Pen,t:number,age:number,target:number){
 // Shrimp pick at the moss while a snail works along the gravel.
 for(let i=0;i<44;i++){
  const x=399+i*2.2
  if(abs(441+53*sin(t*.09)-x)>17)rect(c,'#70863a99',x,428-4*abs(sin(i)),3,3)
 }
 bottom(c,t,age,target)
}
export function water(c:Pen,bg:CanvasImageSource,t:number,food?:Feeding,small=false){
 c.save()
 c.imageSmoothingEnabled=true
 c.drawImage(bg,0,0,888,444)
 c.imageSmoothingEnabled=false
 for(let i=0;i<6;i++){
  const x=96+i*42+12*sin(t*.65+i)
  const light=c.createLinearGradient(0,0,0,370)
  light.addColorStop(0,'#feffc128');light.addColorStop(1,'#faffe000')
  c.fillStyle=light;c.beginPath();c.moveTo(x,0);c.lineTo(x+30,0);c.lineTo(x+250,364);c.lineTo(x+167,364);c.fill()
 }
 bubbles(c,t)
 for(let i=0;i<32;i++){
  c.globalAlpha=.6*abs(sin(t*1.5+i*.4))
  rect(c,'#ceffff',i*127%870+12*sin(t+i),i*13%29+6,5+i%12,2)
 }
 c.globalAlpha=1
 const age=food?t-food.start:100
 const amount=clamp(age/2.8)*clamp((9-age)/3.5)
 const target=food?.x??444
 if(age<6.2){
  for(let i=0;i<15;i++){
   const f=age-i*.045
   if(f<0||f>3.2+.2*i)continue
   const x=target+sin(i*18)*(34+f*6),y=f*(21+i%5*2)+12
   rect(c,'#9a4829',x,y,5,4);rect(c,'#ffd78d',x,y,4,2)
  }
  c.strokeStyle='#defaff';c.globalAlpha=clamp(1-age*.6)
  c.beginPath();c.ellipse(target,17,age*68,age*8,0,0,turn);c.stroke();c.globalAlpha=1
 }
 swimFrog(c,t)
 const zoom=small?1.29:1
 // Followers turn in sequence. A shoal briefly rises to a pinch of food.
 for(let i=0;i<9;i++){
  const a=t*.31+1.02-i*.044
  const large=i>6
  const phase=large?t*.24+i*2.6:a
  const x=large?432+258*sin(phase):404+207*sin(a)+(i-3)*33
  const y=large?150+48*(i-7)+47*sin(t*.59+i*8):123+16*i+14*sin(t*1.7+i*2.5)
  const tx=target+(i%2?1:-1)*(large?89:23+i*7)
  const ty=39+i*10+7*sin(i+t*3)
  const blend=amount*amount*(3-2*amount)
  const follow=age<2.8?1:age>5.5?-1:0
  const dir=follow&&amount>.03&&abs(tx-x)>48?Math.sign(x-tx)*follow:-Math.tanh(7*cos(phase))
  fish(c,x+(tx-x)*blend,y+(ty-y)*blend,dir,t+i,large,(large?2.45:1.5+i%2*.25)*zoom)
 }
 sit(c,t,178,282,small?3.4:2.7)
 turtle(c,t,small)
 grazers(c,t,age,target)
 for(let n=0;n<3;n++){
  const x=82+n*361
  for(let i=0;i<8;i++){
   const h=18+27*abs(sin(i+4*n)),u=x+i*7
   for(let k=0;k<h;k+=2){
    const dx=(k/h)**2*(sin(t*1.5+i*.36)*6+(i-4)*4)
    rect(c,k>h*.6?'#76b72a':'#3a8327',u+dx,442-k,round(6-k/h*5),3)
   }
  }
 }
 c.restore()
}

// Wood trim, glass highlights and a shallow plinth in place of the old sink.
export function cabinet(c:Pen,bg:CanvasImageSource,t:number){
 rect(c,'#311b1d',0,0,247,156)
 rect(c,'#a05332',2,2,243,152)
 rect(c,'#e19957',3,2,241,2)
 rect(c,'#602320',3,6,241,146)
 rect(c,'#192f30',3,7,241,124)
 c.save();c.translate(5,9);c.scale(237/888,118/444)
 water(c,bg,t,undefined,true);c.restore()
 rect(c,'#cdfcff88',5,9,237,2)
 rect(c,'#cdfcff60',5,11,3,113)
 rect(c,'#d3faff60',239,11,2,115)
 rect(c,'#ffd290',1,131,245,2)
 rect(c,'#813827',1,133,245,5)
 for(const x of [6,85,164]){
  rect(c,'#35181a',x,139,77,14)
  rect(c,'#883e28',x+2,140,73,10)
  rect(c,'#b36836',x+3,141,71,1)
  rect(c,'#311d20',x+29,143,19,5)
  rect(c,'#efbd7b',x+30,143,17,2)
 }
}
