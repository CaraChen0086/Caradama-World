import Landing from './Landing'
import {useEffect,useRef,useState} from 'react'
import {byWater,mountain,duration,drawRide,type Route,type Departure,endpoints} from './game/ride'

type Phase=Route|'Boston'|'summit'
type Props={route:Departure,done:()=>void,reading:boolean,showDay:(date:string)=>void}
export default function Ride({route,done,reading,showDay}:Props){
 const canvas=useRef<HTMLCanvasElement>(null)
 const [phase,set]=useState<Phase>(route)
 const stopped=phase==='summit'
 const returning=useRef(false)
 const [failed,fail]=useState(false)
 const latest=useRef({done,showDay})
 latest.current={done,showDay}
 const skip=useRef(()=>{})
 useEffect(()=>{
 if(phase==='Boston')return
 const leg=phase==='summit'?'up':phase
 const sky=new Image(),adam=new Image()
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
 if(last&&!document.hidden)elapsed+=Math.min(.12,(time-last)/1000)
 last=time
 drawRide(pen,sky,adam,leg,stopped?duration(leg):elapsed)
 if(stopped)return
 if(elapsed>=duration(leg))finish()
 else id=requestAnimationFrame(step)
 }
 fail(false)
 sky.src=mountain(leg)?'./assets/beehive.png':byWater(leg)?'./assets/river.png':'./assets/drive.png'
 adam.src='./assets/adam-walk.png'
 Promise.all([sky.decode(),adam.decode()]).then(()=>{if(active)id=requestAnimationFrame(step)}).catch(()=>{if(active)fail(true)})
 return ()=>{active=false;cancelAnimationFrame(id)}
 },[phase,stopped])
 useEffect(()=>{
 if(phase==='Boston')return
 function key(e:KeyboardEvent){
 if(reading||e.repeat)return
 if(e.key==='Escape'&&!stopped)skip.current()
 if(stopped&&e.code==='KeyE')set('down')
 }
 window.addEventListener('keydown',key)
 return ()=>window.removeEventListener('keydown',key)
 },[reading,stopped,phase])
 if(phase==='Boston')return <Landing returning={returning.current} reading={reading} visit={stop=>{
  if(stop==='photos')showDay('2025-10-17')
  else set(stop)
 }}/>
 return <section className="ride" aria-label={stopped?'Arcadia · The Beehive':endpoints[phase].join(' to ')}>
 <div className="routeFrame">
 <canvas key={phase} className="leg" width="1280" height="720" ref={canvas}/>
 {stopped&&<button aria-label="Ride goat down" className="goatTarget peak" onClick={()=>set('down')}>✦</button>}
 </div>
 {failed?<button className="back" onClick={done}>Return to town</button>:stopped?
 <div className="trailActions">
 <button onClick={()=>showDay('2025-10-18')}>Oct 18 · Photos</button>
 <button onClick={()=>set('down')}>Ride down to Boston ↓</button>
 </div>:<button className="back" onClick={()=>skip.current()}>Skip ›</button>}
 </section>
}
