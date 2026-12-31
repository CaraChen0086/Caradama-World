import {littleDoor} from './magnets'
import {cabinet} from './aquarium'
import type {Visit} from '../HomeLife'
import {boardwalk} from './pier'
import {Companions,type Bag} from './companions'
import type {Departure as Route} from './ride'
import {harbor,canWalk as autumnWalk} from './harbor'
import {icons,palette} from './icons'
import Phaser from 'phaser'
import {memories, type Memory} from '../data/memories'

import {maps,walkable,routeTo,width,height,gardenY} from '../data/maps'
const stops={
 fridge:{x:124,y:187,r:22,label:'Fridge magnets'},
 garden:{x:279,y:169,r:32,label:'Back garden'},
 aquarium:{x:197,y:191,r:51,label:'Adam’s Aquarium'},
 garage:{x:127,y:416,r:36,label:'Adam’s Garage'},
 trophy:{x:296,y:224,r:33,label:'Golden trophy'}
}
const visits=Object.keys(stops) as Visit[]
export class WorldScene extends Phaser.Scene {
 private path:ReturnType<typeof routeTo>=[]
 private companions?:Companions
 private adam!:Phaser.GameObjects.Sprite
 private keys!:Record<string,Phaser.Input.Keyboard.Key>
 private facing=1
 private visiting=false
 private destination?:Visit
 private tank?:Phaser.Textures.CanvasTexture
 private nextRipple=0
 private tankBounds?:Phaser.Geom.Rectangle
 private installFridge(){
  if(this.textures.exists('magnets')){
   const surface=this.textures.createCanvas('fridge-door',216,392)
   if(surface){
    littleDoor(surface.getContext(),this.textures.get('magnets').getSourceImage() as HTMLImageElement)
    surface.refresh()
    this.add.image(140*400/768,102*533/1024,'fridge-door').setOrigin(0).setDisplaySize(108*400/768,196*533/1024)
   }
  }
  const gleam=this.add.text(116,59,'✦',{fontSize:'14px',color:'#fff9ba',stroke:'#a45920',strokeThickness:1}).setOrigin(.5).setDepth(1)
  this.tweens.add({targets:gleam,alpha:.1,y:54,duration:1100,yoyo:true,repeat:-1})
  this.add.zone(100,104,57,106).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.approach('fridge'))
 }
 private installTank(){
  if(!this.textures.exists('wetland'))return
  const surface=this.textures.createCanvas('planted-tank',247,156)
  if(!surface)return
  this.tank=surface
  this.tankBounds=new Phaser.Geom.Rectangle(129,75,129,82)
  this.add.image(129,75,'planted-tank').setOrigin(0).setDisplaySize(129,81.2)
   .setInteractive({useHandCursor:true}).on('pointerdown',()=>this.approach('aquarium'))
  this.ripple(0)
 }
 private ripple(time:number){
  if(!this.tank||time<this.nextRipple)return
  this.nextRipple=time+80
  cabinet(this.tank.getContext(),this.textures.get('wetland').getSourceImage() as HTMLImageElement,performance.now()/1000)
  this.tank.refresh()
 }
 private approach(place:Visit){
  if(this.blocked||this.trip)return
  this.walkTo(stops[place])
  this.destination=place
 }
 private enter(place:Visit){
  this.path=[];this.destination=undefined;this.blocked=true
  this.input.keyboard?.resetKeys()
  this.facing=0;this.adam.setFlipX(false).setFrame(0)
  this.visit(place)
 }
 private meetCara(){
  this.path=[];this.visiting=false;this.destination=undefined;this.blocked=true;this.facing=3
  this.adam.setFlipX(false).setFrame(9)
  this.input.keyboard?.resetKeys()
  this.talk()
 }
 
 private carZone?:Phaser.GameObjects.Zone
 private port?:ReturnType<typeof harbor>
 private trip:Route|null=null
 private district:'Baltimore'|'Philadelphia'='Baltimore'
 private depart(route:Route){
 if(this.blocked||this.trip)return
 this.path=[]
 this.trip=route
 this.near=''
 this.hint('')
 this.ride(route)
 }
 land(){
 if(!this.trip||!this.port)return
 const dest=this.trip
 this.trip=null
 this.changeDistrict(dest==='Philadelphia')
 const east=this.district==='Philadelphia'
 this.adam.setPosition(east?1070:dest==='Acadia'?847:790,east?598:dest==='Acadia'?516:574)
 this.input.keyboard?.resetKeys()
 this.overview=false
 this.resize()
 }
 private changeDistrict(east:boolean){
 if(!this.port)return
 this.district=east?'Philadelphia':'Baltimore'
 const cx=east?1004:875
 this.carZone?.setPosition(cx,558)
 this.port.car.setPosition(cx,572).setScale(east?-1:1,1)
 this.port.carLabel.setPosition(cx,540).setText(east?'← Baltimore':'Philly →')
 }
 private walkTo(point:{x:number,y:number}){
  if(this.blocked||this.trip)return
  this.visiting=false;this.destination=undefined
  this.path=routeTo(this.adam,point,this.balt?autumnWalk:walkable)
 }
 private enterNewYear(){
 if(this.blocked||this.trip||this.district!=='Philadelphia')return
 this.blocked=true
 this.midnight()
 }
 private near=''
 private overview=false
 toggleMap(){this.overview=!this.overview;this.resize()}
 private resize=()=>{
 const cam=this.cameras.main
 const fit=Math.min(this.scale.width/width,this.scale.height/height)
 cam.setZoom(this.overview?fit:Math.max(1.1,Math.min(this.scale.width/900,this.scale.height/490),this.scale.width/width,this.scale.height/height))
 if(this.balt){
 if(this.overview)cam.setBounds(0,0,width,height)
 else{
  cam.setBounds(0,302,width,560)
  cam.setZoom(Math.max(this.scale.width/890,this.scale.height/560,1.12))
 }
 }
 if(this.overview)cam.stopFollow().centerOn(width/2,height/2)
 else cam.startFollow(this.adam,true,.14,.14).centerOn(this.adam.x,this.adam.y)
 }
 blocked=false
 constructor(private open:(m:Memory)=>void,private hint:(s:string)=>void,private activeMemories:Memory[]=memories,private balt=false,private ride:(route:Route)=>void=()=>{},private midnight:()=>void=()=>{},private bag:(id:Bag)=>void=()=>{},private talk:()=>void=()=>{},private visit:(place:Visit)=>void=()=>{}){
 super('world')
 }
 preload(){
 if(this.balt)this.load.image('autumn','./assets/autumn.png')
 else{
 this.load.spritesheet('town','./assets/town.png',{frameWidth:768,frameHeight:512})
 this.load.spritesheet('rooms','./assets/rooms.png',{frameWidth:768,frameHeight:1024})
 this.load.image('paths','./assets/paths.png')
 this.load.spritesheet('cara','./assets/cara-looks.png',{frameWidth:144,frameHeight:256})
 this.load.image('magnets','./assets/magnets.png')
 this.load.image('wetland','./assets/aquarium.png')
 this.load.image('home','./assets/home.png')
 }
 this.load.spritesheet('adam','./assets/adam-trail.png',{frameWidth:96,frameHeight:96})
 
 }
 create(){
 this.scale.on('resize',this.resize)
 this.drawTown()
 this.input.on('pointerdown',(pointer:Phaser.Input.Pointer,hits:unknown[])=>{
  if(hits.length)return
  const {x,y}=this.cameras.main.getWorldPoint(pointer.x,pointer.y)
  if((this.balt?autumnWalk:walkable)(x,y))this.walkTo({x,y})
 })
 this.keys=this.input.keyboard!.addKeys('W,A,S,D,LEFT,RIGHT,UP,DOWN,E,SPACE,M,B') as typeof this.keys
 }
 private drawTown(){
 if(this.balt){
 this.port=harbor(this)
 const carZone=this.add.zone(875,558,104,74).setInteractive({useHandCursor:true})
 const dock=this.add.zone(847,414,92,132).setInteractive({useHandCursor:true})
 carZone.on('pointerdown',()=>{
 this.depart(this.district==='Baltimore'?'Philadelphia':'Baltimore')
 })
 dock.on('pointerdown',()=>{
 if(this.district!=='Philadelphia')this.depart('Acadia')
 })
 this.add.zone(1646,577,115,45).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.enterNewYear())
 const note=this.add.text(1681,546,'♫',{fontSize:'21px',color:'#ffed9b',stroke:'#632e15',strokeThickness:3}).setOrigin(.5)
 this.tweens.add({targets:note,y:538,yoyo:true,repeat:-1,duration:850})
 this.carZone=carZone
 }
 else{
 const ground=this.add.graphics()
 ground.fillStyle(0x496939).fillRect(0,0,width,height)
 for(const [area,tile] of Object.entries(maps)){
 const room=area==='cara'||area==='adam',home=area==='home'
 this.add.image(tile.x,tile.y,home?'home':room?'rooms':'town',tile.frame).setOrigin(0).setDisplaySize(home?800:400,room||home?533:266)
 }
 // Plant the two garden borders between the cutaway rooms and the yard.
 for(const left of [400,1260]){
 for(let row=0;row<34;row++)for(let col=0;col<4;col++){
 const x=left+7+15*col,y=7+row*15
 ground.fillStyle(0x28482f).fillEllipse(x,y,20,21)
 ground.fillStyle((row+col)%2?0x678739:0x527735).fillEllipse(x,y-3,17,15)
 ground.fillStyle(0x98ac48).fillEllipse(x-3,y-7,8,5)
 if((row*7+col*3)%5===0)ground.fillStyle(0xffcca5).fillRect(x,y-4,4,4)
 }
 }
 // Painted trails sit above the lawn and below the characters.
 this.add.image(0,0,'paths').setOrigin(0)
 const paving=this.add.graphics()
 for(const x of [400,1320]){
 for(const y of [gardenY-20,gardenY+20]){
 paving.fillStyle(0x643c2b).fillRect(x-5,y-9,10,12)
 paving.fillStyle(0xffcd79).fillRect(x-3,y-8,6,6)
 paving.fillStyle(0xffedc0).fillRect(x-6,y-11,12,3)
 }
 }
 const sign=(x:number,y:number,label:string)=>{
 this.add.text(x,y,label,{fontFamily:'Georgia',fontStyle:'bold',fontSize:'24px',backgroundColor:'#573324',color:'#fff0bb',padding:{x:12,y:6}}).setOrigin(.5).setScale(.52).setDepth(3)
 }
 this.installTank()
 this.installFridge()
 this.add.text(306,45,'Garden ↑',{fontFamily:'Georgia',fontStyle:'bold',fontSize:'23px',backgroundColor:'#452b19',color:'#fff4b4',padding:{x:11,y:7}})
  .setOrigin(.5).setScale(.55).setDepth(1).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.approach('garden'))
 this.add.text(95,417,'← Garage',{fontFamily:'Georgia',fontStyle:'bold',fontSize:'23px',backgroundColor:'#452b19',color:'#fff4b4',padding:{x:11,y:7}})
  .setOrigin(.5).setScale(.55).setDepth(1).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.approach('garage'))
 const glint=this.add.text(380,96,'✦',{fontSize:'14px',color:'#fff9ba',stroke:'#b96810',strokeThickness:1}).setOrigin(.5).setDepth(1)
 this.tweens.add({targets:glint,alpha:.18,y:91,duration:940,yoyo:true,repeat:-1})
 this.add.zone(381,107,38,42).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.approach('trophy'))
 sign(200,471,'Adam’s House')
 sign(1520,471,'Cara’s House')
 sign(860,215,'Malvern')
 sign(755,gardenY-32,'← Adam’s House')
 sign(965,gardenY-32,'Cara’s House →')
 sign(340,547,'↓ Johns Hopkins')
 sign(766,547,'↓ Riverside')
 sign(960,547,'↓ Park & Airport')
 sign(1240,580,'Airport ↓')
 sign(1390,547,'↓ Main Street')
 sign(318,762,'Johns Hopkins')
 sign(1205,788,'Airport ✈')
 sign(1071,712,'Airport ↓')
 this.activeMemories=this.activeMemories.map(m=>({...m,coordinates:{x:maps[m.area].x+m.coordinates.x,y:maps[m.area].y+m.coordinates.y}}))
 }
 boardwalk(this,this.balt)
 this.adam=this.add.sprite(this.balt?388:860,this.balt?567:gardenY,'adam',3).setOrigin(.5,.94).setDepth(2)
 this.adam.setScale(this.balt ? .58 : .51)
 if(!this.balt){
  const cara=this.add.image(1625,405,'cara',0).setOrigin(.5,.96).setScale(.16).setFlipX(true).setDepth(1.7)
  const heart=this.add.text(1625,354,'♥',{fontSize:'13px',color:'#ff8997',stroke:'#6a2e27',strokeThickness:2}).setOrigin(.5).setDepth(2)
  this.tweens.add({targets:heart,y:350,duration:1100,ease:'Sine.InOut',repeat:-1,yoyo:true})
  const visit=()=>{
   if(this.blocked||this.trip)return
   this.walkTo({x:1591,y:407})
   this.visiting=true
  }
  cara.setInteractive({useHandCursor:true}).on('pointerdown',visit)
  heart.setInteractive({useHandCursor:true}).on('pointerdown',visit)
 }
 const openBag=(id:Bag)=>{
  if(this.blocked||this.trip)return
  if(id==='bag'){this.path=[];this.visiting=false;this.destination=undefined}
  this.blocked=true
  this.input.keyboard?.resetKeys()
  this.bag(id)
 }
 this.adam.setInteractive({useHandCursor:true}).on('pointerdown',()=>openBag('bag'))
 this.companions=new Companions(this,!this.balt,openBag,to=>{
  this.walkTo(to)
 })
 this.cameras.main.setBounds(0,0,width,height)
 this.resize()
 for(const m of this.activeMemories){
 if(!m.coordinates)continue
 const {x,y}=m.coordinates
 const box=this.add.graphics()
 if(this.balt){
 box.fillStyle(0x321c2b,.8).fillCircle(x,y-8,16)
 box.lineStyle(1.5,0xffdd87).strokeCircle(x,y-8,16)
 }
 const target=this.add.zone(x,y-14,this.balt?50:29,this.balt?62:32).setInteractive({useHandCursor:true})
 target.on('pointerdown',()=>{if(!this.blocked&&!this.trip){this.blocked=true;this.open(m)}})
 const rows=['..bbbbbbbb..','.bccccccccb.','badddddddacb','badbbbbbdacb','badfffffdacb','badbbbbbdacb','badddddddacb','bbbbbbbbbbbb','.....ba.....','.....ba.....','.....ba.....','.....ba.....']
 if(m.icon==='painted'){box.setVisible(false)}else if(m.icon!=='mail'){
 const grid=icons[m.icon].split('/')
 box.fillStyle(0x281920,.35).fillEllipse(x,y,15,4)
 for(const border of [true,false])grid.forEach((row,j)=>[...row].forEach((c,i)=>{
 if(c!=='.')box.fillStyle(border?0x412632:palette[c]).fillRect(x-7+i*1.5-Number(border),y+(j-grid.length)*1.5-Number(border),border?3.5:1.6,border?3.5:1.6)
 }))
 }else{
 const colors:Record<string,number>={b:0x512f29,c:0xffcc82,a:0xa45837,d:0xdc7242,f:0xffebc1}
 rows.forEach((row,j)=>[...row].forEach((c,i)=>{if(colors[c])box.fillStyle(colors[c]).fillRect(x-6+i,y-12+j,1,1)}))
 }
 if(m.icon==='pot'||m.icon==='meal'||m.icon==='burger'){
 const steam=this.add.text(x,y-14,'〰',{fontSize:'7px'}).setOrigin(.5)
 this.tweens.add({targets:steam,y:y-27,alpha:0,duration:1700,repeat:-1})
 }
 const token=this.add.text(x,this.balt?y-32:y-18,'✦',{fontSize:'17px',color:'#fff391',stroke:'#894624',strokeThickness:2}).setOrigin(.5)
 this.tweens.add({targets:token,alpha:.55,y:this.balt?y-39:y-24,duration:890,yoyo:true,repeat:-1})
 }
 }
 update(time:number,dt:number){
 if(this.blocked||this.trip)return
 const k=this.keys,p=this.adam
 if(this.tankBounds&&Phaser.Geom.Intersects.RectangleToRectangle(this.cameras.main.worldView,this.tankBounds))this.ripple(time)
 if(Phaser.Input.Keyboard.JustDown(k.B)){
  this.path=[];this.visiting=false;this.destination=undefined;this.blocked=true;this.input.keyboard?.resetKeys();this.bag('bag');return
 }
 if(Phaser.Input.Keyboard.JustDown(k.M))this.toggleMap()
 let dx=+(k.RIGHT.isDown||k.D.isDown)- +(k.LEFT.isDown||k.A.isDown)
 let dy=+(k.DOWN.isDown||k.S.isDown)- +(k.UP.isDown||k.W.isDown)
 if(dx||dy){this.path=[];this.visiting=false;this.destination=undefined}
 const target=this.path[0]
 if(target){dx=target.x-p.x;dy=target.y-p.y}
 const canWalk=this.balt?autumnWalk:walkable
 const step=Math.min(target?1:Infinity,Math.min(dt,50)*.148/(Math.hypot(dx,dy)||1))
 if(canWalk(p.x+step*dx,p.y))p.x+=step*dx
 if(canWalk(p.x,p.y+step*dy))p.y+=step*dy
 if(target&&step===1)this.path.shift()
 if(dx||dy)this.facing=dy<0?0:dy>0?1:dx<0?2:3
 p.setFlipX(this.facing===2).setFrame(this.facing*3+(dx||dy?[0,1,0,2][Math.floor(time/135)%4]:0))
 p.setOrigin(.5,.94+(!dx&&!dy&&time%2000<820 ? .012 : 0))
 if(this.port&&p.y>=697&&(p.x>=949)!==(this.district==='Philadelphia')){
  this.changeDistrict(p.x>=949)
 }
 this.companions?.update(p.x,p.y,time,dt)
 if(this.blocked)return
 const distance=(x:number,y:number)=>Math.hypot(x-p.x,y-p.y)
 if(this.port){
 const east=this.district==='Philadelphia'
 if(east&&((p.x>1588&&p.y>549&&p.y<=615)||(p.x>1676&&p.y<=615))){
 if(this.near!=='New Year'){this.hint('New Year');this.near='New Year'}
 if((dx>0&&p.x>1676)||Phaser.Input.Keyboard.JustDown(k.E)||Phaser.Input.Keyboard.JustDown(k.SPACE))this.enterNewYear()
 return
 }
 const atCar=distance(east?1004:875,572)<53
 const atDock=!east&&distance(847,462)<44
 if(atCar||atDock){
 const route=atCar?(east?'Baltimore':'Philadelphia'):'Acadia'
 const label=atCar?'Drive to '+route:'Ride the turtle to Arcadia'
 if(this.near!==label){this.hint(label);this.near=label}
 if(Phaser.Input.Keyboard.JustDown(k.E)||Phaser.Input.Keyboard.JustDown(k.SPACE))this.depart(route)
 return
 }
 }
 if(!this.balt){
  const place=visits.find(id=>distance(stops[id].x,stops[id].y)<stops[id].r)
  if(place){
   const label=stops[place].label
   if(this.near!==label){this.hint(label);this.near=label}
   if((this.destination===place&&!this.path.length)||Phaser.Input.Keyboard.JustDown(k.E)||Phaser.Input.Keyboard.JustDown(k.SPACE))this.enter(place)
   return
  }
 }
 if(!this.balt&&distance(1625,405)<47){
  if(this.near!=='Baby Cara'){this.hint('Baby Cara');this.near='Baby Cara'}
  if((this.visiting&&!this.path.length)||Phaser.Input.Keyboard.JustDown(k.E)||Phaser.Input.Keyboard.JustDown(k.SPACE))this.meetCara()
  return
 }
 const m=this.activeMemories.map(m=>({m,d:distance(m.coordinates.x,m.coordinates.y)})).sort((a,b)=>a.d-b.d).find(o=>o.d<36)?.m
 const label=m?.title||''
 if(label!==this.near){this.near=label;this.hint(label)}
 if(m&&(Phaser.Input.Keyboard.JustDown(k.E)||Phaser.Input.Keyboard.JustDown(k.SPACE))){
 this.blocked=true;this.open(m)
 }
 }
}
