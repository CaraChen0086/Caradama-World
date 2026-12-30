import type Phaser from 'phaser'
import {save,persist} from '../audio'

export const friends = [
 {id:'ripple',name:'Ripple',home:'Lily pond',x:1169,y:374,glow:'#ff92ad',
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
 {id:'pip',name:'Pip',home:'Under the oak',x:536,y:360,glow:'#ffcb52',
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
 {id:'wisp',name:'Wisp',home:'Wildflowers',x:651,y:495,glow:'#82e7ff',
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
   '..kk...........kk..']}
] as const
export type Friend=typeof friends[number]
export type FriendId=Friend['id']
export type Bag='bag'|FriendId
const palette:Record<string,string>={k:'#412739',w:'#fffbea',p:'#ffa2bd',r:'#dc517e',t:'#8cebe3',b:'#419ccc',v:'#5659a3',o:'#da783b',y:'#ffcf55',a:'#965134',g:'#62943d',l:'#b3ee68'}
export function pixels(friend:Friend,paint:(x:number,y:number,hex:string)=>void){
 friend.art.forEach((row,y)=>[...row].forEach((p,x)=>{if(palette[p])paint(x,y,palette[p])}))
}
export function chooseFriend(id:FriendId|null){
 if(id&&!save.found.includes(id))return
 save.follow=id
 persist()
}

// Only the garden has discoveries. The chosen companion travels in both walking maps.
export class Companions {
 private spots=new Map<Friend,Phaser.GameObjects.Graphics>()
 private follower:Phaser.GameObjects.Graphics
 private chosen:FriendId|null=null
 private fx=0
 private fy=0
 private route: {x:number,y:number}[]=[]
 constructor(private scene:Phaser.Scene, garden:boolean, private open:(bag:Bag)=>void,walk:(to:Friend)=>void){
  if(garden)for(const friend of friends){
   if(save.found.includes(friend.id))continue
   const {x,y}=friend
   const star=scene.add.graphics().setPosition(x,y-12).setDepth(1)
   const color=parseInt(friend.glow.slice(1),16)
   star.fillStyle(color,.22).fillCircle(0,0,13).fillStyle(color,.38).fillCircle(0,0,8)
   for(const [a,b,r] of [[0,0,8],[-10,6,3],[9,-7,3]]){
    for(let j=-r;j<=r;j++){
     const w=Math.floor((1-Math.abs(j)/r)**3*r)
     star.fillStyle(0x673845,.8).fillRect(a-w-1,b+j,2*w+3,2)
    }
    for(let j=-r;j<=r;j++){
     const w=Math.floor((1-Math.abs(j)/r)**3*r)
     star.fillStyle(0xfffbe2).fillRect(a-w,b+j,2*w+1,1)
    }
   }
   star.fillStyle(color).fillRect(-2,-2,5,5).fillStyle(0xffffff).fillRect(-1,-1,3,3)
   scene.tweens.add({targets:star,y:y-18,alpha:.68,duration:840,repeat:-1,yoyo:true})
   const hit=scene.add.zone(x,y-10,42,44).setInteractive({useHandCursor:true})
   hit.on('pointerdown',()=>walk(friend))
   star.once('destroy',()=>hit.destroy())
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
   if(Math.hypot(friend.x-x,friend.y-y)>(friend.id==='ripple'?13:21))continue
   this.scene.tweens.killTweensOf(star)
   star.destroy()
   this.spots.delete(friend)
   if(!save.found.includes(friend.id))save.found.push(friend.id)
   persist()
   this.open(friend.id)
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
