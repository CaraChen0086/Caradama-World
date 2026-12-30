import type Phaser from 'phaser'
import type {Memory} from '../data/memories'
import {stories} from '../data/autumn'
type Day={date:string,events:string[],photos:string[]}
const sites:Record<string,[number,number]>={
 '09-12':[155,524],'09-13':[316,536],'09-16':[505,515],
 '09-26':[1310,548],'09-27':[1490,521],'10-04':[1377,546],
 '10-23':[604,523],
 '10-31':[1066,559],'11-07':[1175,521],'11-08':[1623,514]
}
const hidden=new Set(['DSC05979.jpeg','DSC05980.jpeg','IMG_2184.jpeg','IMG_2189.jpeg'])
export const atStop=(m:Memory)=>['2025-10-17','2025-10-18'].includes(m.date)
export function newYearPhotos(days:Day[]){
 return (days.find(d=>d.date==='2025-12-31')?.photos??[])
 .filter(p=>!hidden.has(p.split('/').pop()!))
 .sort((a,b)=>Number(b.endsWith('IMG_2181.jpeg'))-Number(a.endsWith('IMG_2181.jpeg')))
}
export function harborDays(days:Day[]):Memory[]{
 return days.filter(d=>d.date!=='2025-12-31').map<Memory>(({date,events,photos},i)=>{
 const key=date.startsWith('2025-')?date.slice(5):''
 const [x,y]=sites[key]??[100+i%20*77,593+Math.floor(i/20)*12]
 const [title,icon,event]=stories[key]??[date,'letter',events.join(' · ')]
 const visible=photos.filter(p=>!hidden.has(p.split('/').pop()!))
 return {date,photos:visible,id:'balt-'+date,area:'river',event,title,icon,coordinates:{x,y}}
 }).filter(m=>m.photos.length)
}
export function canWalk(x:number,y:number){
 // Step aside to investigate the ropes or the bench without blocking through traffic.
 if(y>721&&y<=737&&(Math.abs(x-101)<=16||Math.abs(x-983)<=16))return true
 if(y>=682&&y<697&&Math.abs(x-1539)<=10)return true
 if(y>=697&&y<=721&&x>=41&&x<=1676)return true
 if(x>928&&x<970)return false
 return (x>45&&x<1685&&y>=508&&y<=615) ||
 (x>820&&x<876&&y>450&&y<=515) ||
 ((Math.abs(x-447)<=21||Math.abs(x-842)<=21||Math.abs(x-1254)<=21)&&y>=609&&y<715)
}
export function harbor(scene:Phaser.Scene){
 scene.add.image(0,0,'autumn').setOrigin(0).setDisplaySize(1720,862)
 const sign=(x:number,y:number,label:string)=>{
 scene.add.text(x,y,label,{fontFamily:'Georgia',fontStyle:'bold',fontSize:'28px',backgroundColor:'#492637eb',color:'#fff1c8',padding:{x:14,y:5}}).setOrigin(.5).setScale(.55)
 }
 sign(154,405,'Baltimore')
 sign(506,357,'Cara’s House')
 sign(1174,392,'Philadelphia')
 sign(847,151,'Arcadia')
 sign(846,468,'Arcadia ↑')
 sign(1646,577,'New Year →')
 const car=scene.add.graphics().setDepth(1)
 const rows=[
 '.....kkkkkkkkk......',
 '....krwwkkwwwkk.....',
 '...krlwlkkllwlrk....',
 '..krllllkklllllrkk..',
 '.krrrrrrrrrrrrrrrrk.',
 'kpyrrrrrkkrrrrrrryyk',
 'krrrkkkrrrrrrrkkkrrk',
 'kbbkgwgkbbbbbkgwgkbk',
 '.kkkgkgkkkkkkkgkgkk.',
 '...kkk........kkk...'
 ]
 const paint:Record<string,number>={k:0x281d31,b:0x972844,r:0xe24c35,y:0xffdc86,w:0xfff6d6,l:0x7dc8dc,g:0xb9b9b2,p:0xff9292}
 rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(v!=='.')car.fillStyle(paint[v]).fillRect((x-10)*3,(y-5)*3,3,3)}))
 car.setPosition(875,572)
 const carLabel=scene.add.text(875,540,'Philly →',{fontFamily:'Georgia',fontSize:'24px',color:'#ffefbc',backgroundColor:'#482334',padding:{x:12,y:4}}).setOrigin(.5).setScale(.58)
 for(let i=0;i<42;i++){
 const flake=scene.add.rectangle((i*257)%1720,35+i*149%482,6,3,[0xffbb34,0xf57829,0xffd663][i%3])
 scene.tweens.add({targets:flake,x:flake.x+83,y:flake.y+168,angle:470,alpha:0,duration:3500+i%7*450,delay:i*103,repeat:-1})
 }
 const turtle=scene.add.graphics().setDepth(1)
 const pixels=['......kkk......','.....kvgvk.....','.....kvvvk.....','.kk.kkkkkkk.kk.','kvvkyvvvvvykvvk','kvkyvyyvyvyvkvk','.kkyvyvvvyvykk.','..kvvyvvvyvvk..','..kvvyvvvyvvk..','..kyvyyyyyvvk..','.kvkyvvvvvykvk.','.kvvkyyyy ykvvk.','..kk.kkkkk.kk..','.......v.......']
 const colors:Record<string,number>={k:0x193647,v:0x5aa973,y:0xffcc66,g:0xb9f575}
 pixels.forEach((row,j)=>[...row.replace(' ','y')].forEach((v,i)=>{if(v!=='.')turtle.fillStyle(colors[v]).fillRect((i-7)*3,(j-7)*3,3,3)}))
 turtle.setPosition(847,413)
 scene.tweens.add({targets:turtle,scaleX:1.07,scaleY:.96,yoyo:true,repeat:-1,duration:750})
 return {turtle,car,carLabel}
}
