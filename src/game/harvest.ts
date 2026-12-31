const {sin,cos}=Math
export const wateringTime=8
export const produce=['Apple','Strawberry','Tomato','Carrot','Pepper','Zucchini','Eggplant','Radish','Egg']
export const places=[
 // centre of artwork, reach from the path, radius of tap area
 [280,173,180,425,205,164],[310,387,325,435,172,49],
 [236,608,236,511,85,120],[397,636,397,515,74,112],[551,629,551,511,80,116],
 [1099,624,1099,514,88,117],[1274,626,1274,513,84,110],[1433,632,1433,515,77,112],
 [1360,248,1354,420,225,150],[957,251,923,378,44,70],[1046,244,1046,378,45,72],
 [818,858,818,823,119,73]
]
export const labels=[...produce,'Water flowers','Spread compost','Back to Adam’s']
export type Plot={until:number,bonus:boolean}
export type Farm={plots:Plot[],picked:number[],leaves:number,water:number,compost:number}
const key='story-of-us-garden-v1'
export function readFarm():Farm{
 try{
  const f=JSON.parse(localStorage.getItem(key)??'null')
  if(f?.plots?.length===9&&f?.picked?.length===9){
   if(f.water>Date.now()/1000+wateringTime)f.water=0
   return f
  }
 }catch{}
 return {plots:produce.map(()=>({until:0,bonus:false})),picked:produce.map(()=>0),leaves:0,water:0,compost:0}
}
function persist(f:Farm){
 try{localStorage.setItem(key,JSON.stringify(f))}catch{}
}
export const interval=[120,70,85,58,78,86,79,55,94]
export function growth(f:Farm,i:number,now:number){
 return Math.max(0,Math.min(1,1-(f.plots[i].until-now)/interval[i]))
}
// Short game seasons. Nothing withers or needs attention while Adam is away.
export function tend(f:Farm,i:number,now:number){
 const p=f.plots[i]
 let text=''
 if(i===9){
  if(f.water>now)return 'Watering  ·  '+Math.ceil(f.water-now)+'s'
  f.water=now+wateringTime
  text='Rainwater for the flowers. More bees are visiting!'
 }else if(i===10){
  if(f.compost>now)return 'Fresh compost  ·  The soil is still moist.'
  if(f.leaves<3)return 'Compost  ·  '+f.leaves+'/3 handfuls of leaves'
  f.leaves-=3;f.compost=now+80
  f.plots.slice(0,8).forEach(v=>{if(v.until>now)v.until=Math.max(now,v.until-24)})
  text='Leaf compost spread. The beds hold more moisture.'
 }else{
  if(p.until>now)return (i===8?'Next egg':produce[i])+'  ·  '+Math.ceil(p.until-now)+'s'
  const count=p.bonus?2:1
  f.picked[i]+=count
  if(i!==8)f.leaves=Math.min(9,f.leaves+1)
  const soil=(i!==8&&f.compost>now ? .78 : 1)*(i===1 ? .86 : 1)
  p.until=now+interval[i]*soil
  p.bonus=false
  text='+'+count+'  '+produce[i]+(count===2?'  ·  Thanks, bees!':'')
  if(f.leaves===3&&i!==8)text+='  ·  Compost ready'
  else if(i===1&&count===1)text+='  ·  The apple tree keeps the soil cool.'
 }
 persist(f)
 return text
}
// Each bee visits a bed at the midpoint of its flight out from the border.
export function bee(i:number,t:number){
 const id=[5,1,0,5,1][i]
 const [x,y]=places[id],a=t*.47+2.1*i
 const p=.5-.5*cos(a)
 return {id,x:x+((i%2?65:1588)-x)*p+14*sin(a*6),y:y-(id===5?36:10)+((i%2?630:370)-y)*p+32*sin(a*3),visiting:p<.027}
}
export function pollinate(f:Farm,t:number,now:number){
 for(let i=0;i<(f.water>now?5:2);i++){
  const {id,visiting}=bee(i,t)
  const p=f.plots[id]
  if(visiting&&p.until>now&&!p.bonus&&growth(f,id,now)>.24){
   p.bonus=true
   p.until=Math.max(now,p.until-12)
   persist(f)
  }
 }
}
export function hit(x:number,y:number){
 // Give the fruit underneath the tree priority at the canopy edge.
 return [1,0,2,3,4,5,6,7,8,9,10,11].find(i=>{
  const [a,b,,,w,h]=places[i]
  return Math.abs(x-a)<w&&Math.abs(y-b)<h
 })??-1
}
export function near(x:number,y:number){
 let best=-1,d=105
 places.forEach(([,,a,b],i)=>{
  const dist=Math.hypot(x-a,y-b)
  if(dist<d){best=i;d=dist}
 })
 return best
}
export function inside(x:number,y:number){
 return (x>=77&&x<=1592&&y>=417&&y<=539)||
  (x>=703&&x<=951&&y>=324&&y<=868)||
  (x>545&&x<1110&&y>=348&&y<=449)||
  (x>=115&&x<=1554&&y>=775&&y<=810)
}
