import type Phaser from 'phaser'
import {save,persist,chime} from '../audio'

function mirror(half:string[]){
 return half.map(row=>row+[...row].reverse().join(''))
}
// x,y is a walkable meeting point. A perch can sit on scenery just beyond it.
export const friends = [
 {id:'ripple',region:'Malvern',level:90,name:'Ripple',home:'Pond reeds',x:1116,y:361,perch:[1124,342],glow:'#ff92ad',
  // Lotus petals, a pearly water drop and two little fins
  art:[
   '.........kk........',
   '........kwwk.......',
   '...kk...ktbk...kk..',
   '..kwpk..kbbk..kpwk.',
   '..kpppk.kppk.kpppk.',
   'kkkprpkkrpprkkprpkk',
   'kppprppwwwwwwpprppk',
   '.kprpwwwwwwwwwwprk.',
   '..kkwwwwwwwwwwwwkk.',
   '...ktwwkwwwwkwwtk..',
   '...ktwpkwwwwkpwtk..',
   '....kttwwrrwwttk...',
   '..kkkbttttttttbkkk.',
   '..ktkkbbtwwtbbkktk.',
   '...kk.kttkkttk.kk..',
   '.......kk..kk......']},
 {id:'pip',region:'Malvern',level:85,name:'Pip',home:'Oak bench',x:530,y:369,perch:[533,360],glow:'#ffcb52',
  // Acorn cap, leafy ears and a curled copper tail
  art:[
   '.........kk..kkk....',
   '.........kgkkggk....',
   '..........klglk.....',
   '...kk...kkkkkkk..kk.',
   '..kgykkkaaoooaakkygk',
   '..klkkaooyoyoyoakklk',
   '...kkyyyyyyyyyyyyk..',
   '.kkkkaaaoooooaaakk..',
   'kyookoywwwwwwwyok...',
   'kykokowwkkwwkkwwk...',
   'kyoakoywkkwwkkwyk...',
   '.kyokoywwwakwwwyk...',
   '..kaaaooywwwwyook...',
   '...kkoaooywwyoaok...',
   '.....kkyykakkyyk....',
   '.......kk...kkk.....']},
 {id:'wisp',region:'Malvern',level:89,name:'Wisp',home:'Adam’s curtains',x:301,y:483,perch:[299,505],glow:'#82e7ff',
  // Crescent moon markings and long swallowtail streamers
  art:[
   '.kk....k...k....kk.',
   'kwwkk...k.k...kkwwk',
   'kwtbbkk..k..kkbbtwk',
   'ktbbbvvkkkkkvvbbbtk',
   'kbbyyvvkyyykvvyybbk',
   '.kybbvkywwwykvbbyk.',
   '.kbyyvkwwwwwkvyybk.',
   '..kbvvkwkwkwkvvbk..',
   '...kkvktwwwtkvkk...',
   '..ktbbvkyyykvbbtk..',
   '.ktwwbvktwtkvbwwtk.',
   '.kbttvkkkykkkvttbk.',
   '..kbvk..kkk..kvbk..',
   '..ktk.........ktk..',
   '..kk...........kk..']},
 {id:'coral',name:'Coral',region:'Malvern',home:'Kitchen stool',level:88,x:106,y:291,perch:[82,296],glow:'#ff9675',
  // Reef crab with a tiny pearl crown
  art:mirror([
   '.........k','..kk....kw','..krk..kty','k.krk..kyy','krkrkk..kk','kporrkkkrr','kroorkryoo','.kkkroywww','..kakowkww','...krowkww',
   '.kkkropwwy','krrkkooyyy','kakkkarooo','.k.kkkakkk','..kaaka...','..k..k....'])},
 {id:'marina',name:'Marina',region:'Malvern',home:'Pier lantern',level:91,x:797,y:844,perch:[800,835],glow:'#67f0e0',
  // Little glass jelly with scalloped bells
  art:mirror([
   '........kk','......kktw','.....ktwww','....ktwwtt','...kbttttw','...kbtwtwy','..kbtttttt','..kvbbkwtt','..kvtbkktt','.ktbtbppbt',
   '.kkttkttkk','...kkbkkvk','...kttkkbk','..kttk.kvt','...kk..ktk','........k.'])},
 {id:'zephyr',name:'Zephyr',region:'Malvern',home:'Bus stop flowers',level:90,x:1111,y:840,perch:[1114,825],glow:'#b4eaff',
  // A wind-swift with wing-tip stripes
  art:mirror([
   '.........k','k.......kw','kbk...kkwt','ktbk.kbbtt','ktwwkkvtww','.kbttkvkww','.kwbbkvkwy','..kkbtbpwo','....kkbtwo','...kwttbww',
   '....kkbttw','......kvbb','.....kbbkk','....kttk..','...ktwk...','...kkk....'])},
 {id:'cider',name:'Cider',region:'Baltimore',home:'Maple bench',level:92,x:405,y:544,perch:[405,533],glow:'#ffc349',
  // Amber owl among maple leaves
  art:mirror([
   '...k.....k','...kok..ky','...kyoakoy','..kkyyoooy','...kaooooa','..kaayyaya','..koywkwwo','..koykkwwo','.kaaywkwyo','.koakwwwko',
   'koyaokkkww','kyoakooyww','.kkakoywyw','...kkkoywy','.....kkkkk','.....kyyk.'])},
 {id:'kelp',name:'Kelp',region:'Baltimore',home:'Harbor ropes',level:94,x:101,y:733,perch:[101,736],glow:'#68ffab',
  // Fan-finned ray
  art:mirror([
   '......k...','k.....klk.','kgk...ktgk','klgk..ktll','kltgkkgltt','kltltgtttw','.kltggwwww','.kgltgwkww','..kgglwkwp','...kkgtwwp',
   '....kggttw','...kglkktt','..kgkk..kk','..kk....kb','........kb','.........k'])},
 {id:'clover',name:'Clover',region:'Philly',home:'Theater flowers',level:91,x:1275,y:510,perch:[1276,500],glow:'#acf469',
  // Flower-backed orchard beetle
  art:mirror([
   '.....kk..k','....kllkkp','....kglkpw','.....kkkpy','....kgggkk','...kllgggl','..kkllylgg','.kklgllggw','..kglgwkww','.kkgggwkww',
   'kllkggpwwr','.kkkgkgllw','...kkgkggl','..klkkgkkk','..kk.kgk..','......k...'])},
 {id:'opal',name:'Opal',region:'Philly',home:'Mooring post',level:95,x:983,y:733,perch:[986,735],glow:'#feb1ee',
  // An opaline scallop with a living pearl
  art:mirror([
   '........kk','.....kkkpp','...kkwpkpw','..kwpkwpkp','.kpkwpkwkp','.kpwkrpkpk','..krprkkkk','.kkkrkwwww','kppkkwtkww','krpkwwtkww',
   '.krrktpwwp','..kppktttt','..krppkkkk','...krrpppp','....kkrrrr','......kkkk'])},
 {id:'tango',name:'Tango',region:'Philly',home:'Riverside bench',level:96,x:1539,y:685,perch:[1514,704],glow:'#ff9173',
  // A ribbon-finned lantern fish
  art:mirror([
   '.........k','........ky','...kk...kw','..kyrk...k','.kyrrk.kkk','.kororkryy','..krrokoyw','...krkroww','..krrkwkww','.koyrkwkww',
   'kyrkkkpwwy','.kk.kroyyy','...krrokro','...koykkky','....kk...k','.........k'])},
 {id:'flare',name:'Flare',region:'On the road',home:'Car ride',level:97,x:0,y:0,glow:'#ffab46',
  // A fire-tailed kestrel
  art:mirror([
   'k........k','kyk.....ky','kyok..kkyo','.kyokkooro','k.kyooroyy','kykryoryww','.koyrrwkwy','..krrrwkwo','...kropwwy','....kyroww',
   '...krokkyo','..koykkror','...kkkoykk','....kyok..','...kokk...','...kk.....'])},
 {id:'lagoon',name:'Lagoon',region:'On the road',home:'Turtle ride',level:98,x:0,y:0,glow:'#54fff4',
  // A sea slug with gossamer fins
  art:mirror([
   '....kk....','...kwwk...','...ktyk..k','....kbk.kb','....ktkktt','.kk.kbtttw','kwtkkbttww','ktwbktwkww','.kttbtwkww','..kbktpwwr',
   '.ktbbktttt','ktwkbkbttb','.kkktbbyyb','..kwtktbbt','...kkwkktt','.....k..kk'])},
 {id:'summit',name:'Summit',region:'On the road',home:'Goat ride',level:99,x:0,y:0,glow:'#ffe785',
  // A snow spirit with branching crystal antlers
  art:mirror([
   '...k..k...','.k.kwktk..','.ktktktk..','..ktttk..k','...kkbkkky','..kkktkwww','.kttwkwtww','..kkwwwwyy','....ktwkww','....kbwkww',
   '...kbtpwwt','..ktwbtwww','..kkktbttw','....kttbyy','....kwtkkk','.....kk...'])},
 {id:'nova',name:'Nova',region:'New Year',home:'Baby Cara',level:100,x:720,y:639,glow:'#ffda62',
  // Midnight phoenix, gold streamers and ruby star
  art:mirror([
   '.........k','k..k....ky','kykk...kyw','kwyk.kkkyr','kyrkkvykyy','kyrvvvvyww','.kyrvvwkwy','k.kyrvwkwo','kykkvvpwwy',
   'krypvvryyw','.kryyvyyry','..kkkrykyr','....kyvkyy','...kyvkkkv','...kkk.kyv','.......kk.'])},
 {id:'eevee',name:'Eevee',region:'Malvern',home:'Cara’s sofa',level:97,x:1625,y:405,glow:'#fff4d1',
  // Silver coat and cream ruff, based on the little companion from Adam's sheet.
  art:[
   '.kk.............kk..',
   '.kik..........kkiik.',
   '.kink........kinik..',
   '..knnk......kinnk...',
   '..kinik.kkkkinnk....',
   '...kiikiiiwiiik..kk.',
   '....kiiiiwiiiikkkwwk',
   '...kiiiiiiiiiikwwwik',
   '...kiwkkiiiwkkikwiik',
   '...kiinkiiinkkikiiik',
   '....kpiiikiiipkiiik.',
   '....kkwwwwwwwkkikk..',
   '....kwiwwwwwwiik....',
   '.....kkwiwwiikk.....',
   '.....kikkikkik......',
   '.....kk.kk.kk.......']},
 {id:'aster',name:'Aster',region:'On the road',home:'Beehive peak',level:99,x:528,y:461,glow:'#fface2',
  // Alpine hare with snow-white ear tips and a little mountain flower.
  art:mirror([
   '....kk....','...kwwk...','...kwppk..','...kwppk..','....kwpk..','....kvkkk.',
   '..kwkwyykk','..kwwyppyw','.kwtwkwwww','.kwwwwkwkw','.kwppwkkww','..kwwwtwwr','...ktwwwww','..kwwktvvv','..ktwkkkkk','...kkk....'])}
] as const
export type Friend=typeof friends[number]
export type FriendId=Friend['id']
export type Bag='bag'|FriendId
const palette:Record<string,string>={i:'#d0c9c5',n:'#756575',k:'#412739',w:'#fffbea',p:'#ffa2bd',r:'#dc517e',t:'#8cebe3',b:'#419ccc',v:'#5659a3',o:'#da783b',y:'#ffcf55',a:'#965134',g:'#62943d',l:'#b3ee68'}
export function pixels(friend:Friend,paint:(x:number,y:number,hex:string)=>void){
 friend.art.forEach((row,y)=>[...row].forEach((p,x)=>{if(palette[p])paint(x,y,palette[p])}))
}
export function chooseFriend(id:FriendId|null){
 if(id&&!save.found.includes(id))return
 save.follow=id
 persist()
}

export function findFriend<T extends FriendId>(id:T){
 return friends.find((f):f is Extract<Friend,{id:T}>=>f.id===id)!
}
export function discover(id:FriendId){
 if(save.found.includes(id))return false
 save.found.push(id)
 chime()
 persist()
 return true
}
export function drawPixels(c:CanvasRenderingContext2D,friend:Friend,x:number,y:number,size:number,flip=false){
 c.save()
 c.translate(Math.round(x),Math.round(y))
 c.scale(flip?-size:size,size)
 pixels(friend,(a,b,color)=>{c.fillStyle=color;c.fillRect(a-10,b-16,1,1)})
 c.restore()
}

export class Companions {
 private spots=new Map<Friend,Phaser.GameObjects.Graphics>()
 private follower:Phaser.GameObjects.Graphics
 private chosen:FriendId|null=null
 private fx=0
 private fy=0
 private route: {x:number,y:number}[]=[]
 constructor(private scene:Phaser.Scene, garden:boolean, private open:(bag:Bag)=>void,walk:(to:Friend)=>void){
  for(const friend of friends){
   if(garden?friend.region!=='Malvern':friend.region!=='Baltimore'&&friend.region!=='Philly')continue
   if(!('perch' in friend)||save.found.includes(friend.id))continue
   const [x,y]=friend.perch
   const star=scene.add.graphics().setDepth(1.1)
   const wild=scene.add.graphics().setPosition(x,y).setDepth(1)
   wild.fillStyle(0x30212b,.32).fillEllipse(0,0,17,4)
   pixels(friend,(a,b,hex)=>wild.fillStyle(parseInt(hex.slice(1),16)).fillRect(a-10,b-16,1,1))
   const flying=friend.id==='wisp'||friend.id==='marina'||friend.id==='zephyr'
   if(flying)scene.tweens.add({targets:wild,y:y-2,yoyo:true,repeat:-1,duration:960+x%250,ease:'Sine.InOut'})
   // One small, staggered glint. Leave the larger sparkles for the photographs.
   const color=parseInt(friend.glow.slice(1),16)
   star.setPosition(x+10,y-16)
   star.fillStyle(color,.24).fillCircle(0,0,6)
   star.fillStyle(0xfff6b9).fillRect(-1,-5,2,10).fillRect(-4,-1,8,2)
   star.fillStyle(0xffffff).fillRect(-1,-2,2,4)
   scene.tweens.add({targets:star,alpha:.12,duration:1200+x%570,delay:x%830,repeat:-1,yoyo:true,ease:'Sine.InOut'})
   const hit=scene.add.zone(x,y-9,40,38).setInteractive({useHandCursor:true})
   hit.on('pointerdown',()=>walk(friend))
   star.once('destroy',()=>{scene.tweens.killTweensOf(wild);wild.destroy();hit.destroy()})
   this.spots.set(friend,star)
  }
  this.follower=scene.add.graphics().setVisible(false).setDepth(1.8)
 }
 private draw(friend:Friend){
  const sprite=this.follower.clear()
  sprite.fillStyle(0x392338,.35).fillEllipse(0,0,17,4)
  pixels(friend,(x,y,color)=>sprite.fillStyle(parseInt(color.slice(1),16)).fillRect(x-10,y-18,1,1))
  sprite.fillStyle(0xffef93).fillRect(7,-21,1,5).fillRect(5,-19,5,1)
  sprite.fillStyle(0xffffff).fillRect(7,-19,1,1)
 }
 update(x:number,y:number,time:number,dt:number){
  for(const [friend,star] of this.spots){
   if(Math.hypot(friend.x-x,friend.y-y)>11)continue
   this.scene.tweens.killTweensOf(star)
   star.destroy()
   this.spots.delete(friend)
   if(discover(friend.id))this.open(friend.id)
   return
  }
  const buddy=friends.find(f=>f.id===save.follow&&save.found.includes(f.id))
  if(!buddy){this.follower.setVisible(false);this.chosen=null;return}
  if(this.chosen!==buddy.id||Math.hypot(x-this.fx,y-this.fy)>110){
   this.chosen=buddy.id
   this.draw(buddy)
   this.fx=x-22;this.fy=y+3
   this.route=[{x:this.fx,y:this.fy}]
  }
  const tail=this.route[this.route.length-1]
  if(Math.hypot(x-tail.x,y-tail.y)>2)this.route.push({x,y})
  while(this.route.length>1&&(Math.hypot(x-this.route[0].x,y-this.route[0].y)>21||this.route.length>10))this.route.shift()
  const target=this.route[0],k=1-Math.exp(-dt/65)
  this.fx+=(target.x-this.fx)*k
  this.fy+=(target.y-this.fy)*k
  this.follower.setVisible(true).setPosition(Math.round(this.fx),Math.round(this.fy)+Math.round(1.6*Math.sin(time/230)))
   .setScale(x<this.fx?-1:1,1)
 }
}
