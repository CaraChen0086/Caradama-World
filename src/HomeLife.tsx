import {useEffect,useRef,useState} from 'react'
import {chime} from './audio'
import {water,type Feeding} from './game/aquarium'
import {readFarm,produce,places,labels,hit,inside,near,tend,pollinate,type Farm} from './game/harvest'
import {drawGarden,harvestIcon,type Gardener} from './game/orchard'

import Garage from './Garage'
import Fridge from './Fridge'
export type Visit='garden'|'aquarium'|'garage'|'trophy'|'fridge'
type Props={place:Visit,leave:()=>void}
function Basket({farm,close}:{farm:Farm,close:()=>void}){
 return <section className="gathered" aria-label="Harvest basket">
 <h2>Harvest basket</h2>
 <div>{produce.map((name,i)=><span key={name}>
 <canvas width="52" height="52" ref={c=>{if(c)harvestIcon(c.getContext('2d')!,i,26,26,3)}}/>
 {name}<b>× {farm.picked[i]}</b>
 </span>)}</div>
 <p>Every three handfuls of leaves make one batch of compost.</p>
 <strong>Leaves · {farm.leaves}　 Compost · {Math.floor(farm.leaves/3)}</strong>
 <button autoFocus onClick={close}>Back to the garden</button>
 </section>
}
function gardenControls(f:Farm,leave:()=>void,notify:(s:string)=>void){
 const p:Gardener={x:818,y:714,row:0,step:false}
 const keys=new Set<string>()
 let route:number[][]=[],goal=-1,lastLabel='',until=0
 function show(s:string){if(s!==lastLabel){lastLabel=s;notify(s)}}
 function stop(){keys.clear();route=[];goal=-1;p.step=false}
 function perform(i:number){
  stop()
  if(i===11){leave();return}
  const text=tend(f,i,Date.now()/1000)
  if(text.startsWith('+'))chime()
  show(text);until=performance.now()+2050
  p.row=i>1&&i<8?1:0
 }
 // Both the kitchen gate and the beds are connected by an open cross path.
 function walk(x:number,y:number){
  stop()
  goal=hit(x,y)
  if(goal>=0&&near(p.x,p.y)===goal){perform(goal);return}
  if(goal>=0)[,,x,y]=places[goal]
  else if(!inside(x,y))return
  if(p.y>=775)route.push([818,p.y])
  if(p.y>=539||p.y<=417)route.push([p.y>=539?818:p.x,475])
  if(y>=539)route.push([818,475],[818,y])
  else route.push([x,475])
  route.push([x,y])
 }
 function key(code:string){
  if(['KeyE','Enter','Space'].includes(code)){
   const i=near(p.x,p.y)
   if(i>=0)perform(i)
  }else{route=[];goal=-1;keys.add(code)}
 }
 function step(dt:number,now:number){
  const move=(a:string,b:string)=>Number(keys.has(a)||keys.has(b))
  let dx=move('KeyD','ArrowRight')-move('KeyA','ArrowLeft')
  let dy=move('KeyS','ArrowDown')-move('KeyW','ArrowUp')
  if(route.length){dx=route[0][0]-p.x;dy=route[0][1]-p.y}
  const dist=Math.hypot(dx,dy),speed=dt*385
  const m=Math.min(route.length?1:Infinity,speed/(dist||1))
  if(inside(p.x+dx*m,p.y))p.x+=dx*m
  if(inside(p.x,p.y+dy*m))p.y+=dy*m
  p.step=dist>.01
  if(p.step)p.row=abs(dx)>abs(dy)?dx<0?2:3:dy<0?0:1
  if(route.length&&dist<=speed){
   route.shift()
   if(!route.length&&goal>=0){perform(goal);return}
  }
  if(now>until){
   const i=near(p.x,p.y)
   const left=Math.ceil(f.water-Date.now()/1000)
   show(i===9&&left>0?'Watering  ·  '+left+'s':i>=0?'E  ·  '+labels[i]:'')
  }
 }
 return {p,step,key,keys,walk,stop}
}
const {abs}=Math
export default function HomeLife({place,leave}:Props){
 if(place==='fridge')return <Fridge leave={leave}/>
 if(place==='garage'||place==='trophy')return <Garage trophy={place==='trophy'} leave={leave}/>
 return <Habitat place={place} leave={leave}/>
}
function Habitat({place,leave}:Props){
 const garden=place==='garden'
 const [farm]=useState(readFarm)
 const [hint,notify]=useState('')
 const [basket,open]=useState(false)
 const [ready,setReady]=useState(false)
 const [failed,fail]=useState(false)
 const latest=useRef(leave)
 latest.current=leave
 const [controls]=useState(()=>gardenControls(farm,()=>latest.current(),notify))
 const [food]=useState<{meal?:Feeding}>(()=>({}))
 const canvas=useRef<HTMLCanvasElement>(null)
 const ref=useRef<HTMLDialogElement>(null)
 const [assets]=useState(()=>[new Image(),new Image()])
 function back(){if(basket)open(false);else latest.current()}
 function feed(x:number){
  const start=performance.now()/1000
  if(!food.meal||start-food.meal.start>9)food.meal={x:Math.min(775,Math.max(113,x)),start}
 }
 useEffect(()=>{
  const dialog=ref.current!
  dialog.showModal()
  let active=true
  assets[0].src=garden?'./assets/orchard.png':'./assets/aquarium.png'
  if(garden)assets[1].src='./assets/adam-trail.png'
  Promise.all(assets.slice(0,garden?2:1).map(img=>img.decode())).then(()=>{if(active)setReady(true)}).catch(()=>{if(active)fail(true)})
  return ()=>{active=false;dialog.close()}
 },[assets,garden])
 useEffect(()=>{
  function key(e:KeyboardEvent){
   if(e.key==='Escape'){e.preventDefault();if(!e.repeat)back();return}
   if(!ready||e.metaKey||e.altKey||e.ctrlKey)return
   if(garden&&e.code==='KeyB'){if(!e.repeat)open(!basket);return}
   if(basket||e.target instanceof HTMLButtonElement&&['Space','Enter'].includes(e.code))return
   if(!['KeyA','KeyD','KeyW','KeyS','ArrowLeft','ArrowRight','ArrowDown','ArrowUp','KeyE','Enter','Space'].includes(e.code))return
   e.preventDefault()
   if(e.repeat)return
   if(garden)controls.key(e.code)
   else if(['KeyE','Enter','Space'].includes(e.code))feed(444)
  }
  const up=(e:KeyboardEvent)=>controls.keys.delete(e.code)
  window.addEventListener('keydown',key)
  window.addEventListener('keyup',up)
  window.addEventListener('blur',controls.stop)
  let id=0,last=0,lastNote=''
  const c=canvas.current!.getContext('2d')!
  function render(now:number){
   if(now-last>=1000/32){
    const t=now/1000
    if(garden){
     controls.step(Math.min(.07,(now-last)/1000),now)
     const epoch=Date.now()/1000
     pollinate(farm,t,epoch)
     drawGarden(c,assets[0],assets[1],farm,controls.p,t,epoch)
    }else{
     water(c,assets[0],t,food.meal)
     const age=food.meal?t-food.meal.start:15
     const message=age<4?'A little snack for the shoal':age<9?'Cherry shrimp gather the crumbs':age<13?'The snail grazes on algae':''
     if(message!==lastNote){notify(message);lastNote=message}
    }
    last=now
   }
   id=requestAnimationFrame(render)
  }
  if(ready&&!basket)id=requestAnimationFrame(render)
  return ()=>{
   controls.stop();cancelAnimationFrame(id)
   window.removeEventListener('keydown',key);window.removeEventListener('keyup',up)
   window.removeEventListener('blur',controls.stop)
  }
 },[ready,basket])
 const title=garden?'Adam’s Garden':'Adam’s Aquarium'
 return <dialog className={'homeLife '+place} ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();back()}}>
 <div className="habitat">
 <canvas ref={canvas} width={garden?1672:888} height={garden?941:444} tabIndex={0} aria-label={garden?'Walk with arrows. E to harvest. B for basket.':'Tap the water to feed the fish.'}
 onClick={e=>{
  if(!ready||basket)return
  const el=e.currentTarget,r=el.getBoundingClientRect(),x=(e.clientX-r.left)*el.width/r.width
  if(garden)controls.walk(x,(e.clientY-r.top)*el.height/r.height)
  else feed(x)
 }}/>
 {garden&&!basket&&<button className="basketKey" onClick={()=>open(true)}>Basket · B</button>}
 {!basket&&<button className="leaveLife" aria-label="Back to Adam’s House" onClick={back}>×</button>}
 {basket&&<Basket farm={farm} close={()=>{open(false);canvas.current?.focus()}}/>}
 {(!ready||failed)&&<span className="lifeError">{failed?'Couldn’t load this view.':'…'}</span>}
 </div>
 <footer><b>{title}</b><span role="status">{garden?hint||'Tap to gather  ·  Arrows + E':hint||'Tap the water to feed the fish'}</span></footer>
 </dialog>
}
