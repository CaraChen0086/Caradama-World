import type Phaser from 'phaser'

// Timber landings sit over the gaps in the riverside railings.
export function boardwalk(scene:Phaser.Scene,harbor:boolean){
 const g=scene.add.graphics()
 const rect=(x:number,y:number,w:number,h:number,color:number,alpha=1)=>g.fillStyle(color,alpha).fillRect(x,y,w,h)
 function lamp(x:number,y:number){
  rect(x-4,y-17,8,19,0x412835)
  rect(x-2,y-17,3,17,0xb06943)
  rect(x-6,y-27,12,13,0x482430)
  rect(x-4,y-25,8,9,0xffaf39)
  rect(x-2,y-24,4,6,0xfff7b9)
  rect(x-7,y-28,14,3,0x392536)
  rect(x-4,y-30,8,2,0x764532)
  rect(x-2,y-32,4,2,0xffc86a)
  const halo=scene.add.graphics().setPosition(x,y-21)
  for(let i=3;i>0;i--)halo.fillStyle(0xffc556,.11).fillCircle(0,0,6*i)
  scene.tweens.add({targets:halo,alpha:.45,duration:960+x%320,yoyo:true,repeat:-1})
 }
 function stairs(x:number,y:number,n:number){
  rect(x-24,y-1,48,n*7+4,0x59382e)
  for(let i=0;i<n;i++){
   rect(x-21,y+i*7,42,6,0xc48655)
   rect(x-21,y+i*7,42,2,0xffcd87)
   rect(x-20,y+i*7+4,40,2,0xa05a37)
  }
  for(const a of [x-24,x+21])rect(a,y,3,n*7+1,0xf2ad6b)
  for(let i=0;i<5;i++)for(const side of [-1,1])rect(x+side*i*2-1,y+12-i*2,3,3,0xffefb2)
 }
 if(harbor){
  for(const x of [447,842,1254])stairs(x,621,7)
  for(const x of [419,475,814,870,1226,1282])lamp(x,673)
  for(let i=0;i<31;i++){
   const light=scene.add.graphics().setPosition((i*313)%1710,777+(i*43)%77)
   light.fillStyle(i%3?0xffda89:0x9bffec,.65).fillRect(0,0,6+i%10,2)
   scene.tweens.add({targets:light,x:light.x+17,alpha:.08,repeat:-1,yoyo:true,duration:900+i%7*170})
  }
  return
 }
 const left=460,y=829
 rect(left-3,y-2,365,33,0x352232)
 for(let i=0;i<40;i++){
  const x=left+i*9
  rect(x,y,9,26,0x734332)
  rect(x,y,8,25,[0xb37550,0xbc8055,0xd38b57,0xc38554][i%4])
  rect(x,y,2,23,0xffc27c,.43)
  rect(x+5,y+i%8,1,8+i%10,0x8c4e36,.58)
  for(const dy of [2,21])rect(x+4,y+dy,2,2,0x694031)
 }
 rect(left,y+24,360,2,0xffc685)
 rect(left,y+28,360,3,0x89503b)
 for(const x of [462,515,570,620,660,710,765,818]){
  rect(x-4,846,8,16,0x482331)
  rect(x-2,846,4,16,0x995334)
  rect(x-4,845,8,3,0xffbc69)
 }
 for(const x of [464,601,679,815])lamp(x,829)
 stairs(639,809,3)
}
