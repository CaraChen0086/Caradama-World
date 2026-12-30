import {Portrait} from './Backpack'
import {discover,findFriend,type Bag} from './game/companions'
import {save} from './audio'
import Landing from './Landing'
import {useEffect,useRef,useState} from 'react'
import {byWater,mountain,encounterPoint,duration,drawRide,type Route,type Departure,endpoints} from './game/ride'

type Phase=Route|'Boston'|'summit'
type Props={route:Departure,talk:()=>void,done:()=>void,reading:boolean,showDay:(date:string)=>void,bag:(id:Bag)=>void}
export default function Ride({route,talk,done,reading,showDay,bag}:Props){
 const canvas=useRef<HTMLCanvasElement>(null)
 const [phase,set]=useState<Phase>(route)
 const stopped=phase==='summit'
 const target=useRef<HTMLButtonElement>(null)
 const friend=findFriend(phase==='Boston'||stopped||mountain(phase)?'summit':byWater(phase)?'lagoon':'flare')
 const visible=useRef(false)
 function collect(){
  if(reading||!visible.current||!discover(friend.id))return
  visible.current=false
  if(target.current)target.current.hidden=true
  bag(friend.id)
 }
 const returning=useRef(false)
 const [failed,fail]=useState(false)
 const latest=useRef({done,showDay,reading})
 latest.current={done,showDay,reading}
 const skip=useRef(()=>{})
 useEffect(()=>{
 visible.current=false
 if(phase==='Boston')return
 const leg=phase==='summit'?'up':phase
 const sky=new Image(),adam=new Image(),cara=new Image()
 const pen=canvas.current!.getContext('2d')!
 let id=0,elapsed=0,last=0,active=true
 const finish=()=>{
 if(!active||stopped)return
 active=false
 if(leg==='Acadia'||leg==='down'||leg==='up'){
 const top=leg==='up'
 returning.current=leg==='down'
 set(top?'summit':'Boston')
 if(top)latest.current.showDay('2025-10-18')
 }else latest.current.done()
 }
 skip.current=finish
 const step=(time:number)=>{
 if(!active)return
 if(latest.current.reading&&!stopped){last=time;id=requestAnimationFrame(step);return}
 if(last&&!document.hidden)elapsed+=Math.min(.12,(time-last)/1000)
 last=time
 drawRide(pen,sky,adam,leg,stopped?duration(leg):elapsed,cara)
 if(stopped)return
 const point=save.found.includes(friend.id)?null:encounterPoint(leg,elapsed)
 visible.current=!!point
 if(target.current){
  target.current.hidden=!point
  if(point){
   target.current.style.left='clamp(48px,'+point.x/12.8+'%,100% - 48px)'
   target.current.style.top=point.y/7.2+'%'
  }
 }
 if(elapsed>=duration(leg))finish()
 else id=requestAnimationFrame(step)
 }
 fail(false)
 sky.src=mountain(leg)?'./assets/beehive.png':byWater(leg)?'./assets/river.png':'./assets/drive.png'
 adam.src='./assets/adam-trail.png'
 if(stopped)cara.src='./assets/cara-looks.png'
 Promise.all([sky.decode(),adam.decode(),stopped?cara.decode():null]).then(()=>{if(active)id=requestAnimationFrame(step)}).catch(()=>{if(active)fail(true)})
 return ()=>{active=false;cancelAnimationFrame(id)}
 },[phase,stopped])
 useEffect(()=>{
 function key(e:KeyboardEvent){
 if(reading||e.repeat)return
 if(e.code==='KeyB'){bag('bag');return}
 if(phase==='Boston')return
 if(!stopped&&visible.current&&e.code==='KeyE'){e.preventDefault();collect();return}
 if(e.key==='Escape'&&!stopped)skip.current()
 if(stopped&&(e.code==='KeyE'||e.code==='Space'&&!(e.target instanceof HTMLButtonElement))){e.preventDefault();talk()}
 }
 window.addEventListener('keydown',key)
 return ()=>window.removeEventListener('keydown',key)
 },[reading,stopped,phase,talk])
 if(phase==='Boston')return <Landing returning={returning.current} reading={reading} visit={stop=>{
  if(stop==='photos')showDay('2025-10-17')
  else set(stop)
 }}/>
 return <section className="ride" aria-label={stopped?'Arcadia · The Beehive':endpoints[phase].join(' to ')}>
 <div className="routeFrame">
 <canvas key={phase} className="leg" width="1280" height="720" ref={canvas}/>
 {!stopped&&!save.found.includes(friend.id)&&<button key={'spot-'+phase} hidden ref={target} className="rideFriend" aria-label={'Collect '+friend.name} onPointerDown={e=>{if(e.button===0)collect()}} onClick={collect}>
 <Portrait friend={friend}/><span>✦　E · Collect</span>
 </button>}
 {stopped&&<button aria-label="Talk to Cara on the summit" className="sceneHit summitCara" onClick={talk}>♥</button>}
 {stopped&&<button aria-label="Ride goat down"  className="goatTarget peak" onClick={()=>set('down')}>✦</button>}
 </div>
 {failed?<button className="back" onClick={done}>Return to town</button>:stopped?
 <div className="trailActions">
 <button onClick={()=>showDay('2025-10-18')}>Oct 18 · Photos</button>
 <button onClick={talk}>Talk to Cara · E</button>
 <button onClick={()=>set('down')}>Ride down to Boston ↓</button>
 </div>:<button className="back" onClick={()=>skip.current()}>Skip ›</button>}
 </section>
}
