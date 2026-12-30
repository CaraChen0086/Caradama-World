import {useEffect,useRef,useState} from 'react'
import {drawLanding,hill,mountAt,nearby,stops,type Stop} from './game/landing'
type Props={returning:boolean,reading:boolean,visit:(stop:Stop)=>void}
export default function Landing({returning,reading,visit}:Props){
 const canvas=useRef<HTMLCanvasElement>(null)
 const [failed,fail]=useState(false)
 const latest=useRef({reading,visit})
 latest.current={reading,visit}
 const move=useRef((x:number,action:Stop|null)=>{})
 useEffect(()=>{
  const c=canvas.current!.getContext('2d')!,bg=new Image(),adam=new Image()
  let active=true,id=0,t=0,last=0,ready=false
  let d=returning?hill:74,goal:number|null=returning?mountAt:302
  let action:Stop|null=null,mounted=returning
  const keys=new Set<string>()
  const clear=()=>keys.clear()
  function perform(stop:Stop){
   clear();goal=null;action=null
   if(stop==='up'){
    if(d===mountAt){mounted=true;goal=hill}
    else{goal=mountAt;action='up'}
   }
   else if(stop==='dock'){goal=74;action='dock'}
   else latest.current.visit(stop)
  }
  move.current=(x,stop)=>{
   if(mounted||latest.current.reading)return
   clear();goal=x;action=stop
  }
  function draw(now:number){
   const dt=last?Math.min(.08,(now-last)/1000):0
   last=now
   if(latest.current.reading){clear();id=requestAnimationFrame(draw);return}
   t+=dt
   const prev=d
   const forward=['ArrowRight','KeyD','ArrowUp','KeyW'].some(k=>keys.has(k))
   const back=['ArrowLeft','KeyA','ArrowDown','KeyS'].some(k=>keys.has(k))
   const step=dt*(mounted?235:167)
   if(goal!==null){
    if(Math.abs(goal-d)<=step){
     d=goal;goal=null
     if(mounted){
      if(d===hill){latest.current.visit('up');return}
      mounted=false;goal=stops.up
     }else if(action==='dock'&&d===74){latest.current.visit('dock');return}
     else if(action)perform(action)
    }else d+=Math.sign(goal-d)*step
   }else d=Math.max(stops.dock,Math.min(stops.up,d+(Number(forward)-Number(back))*step))
   drawLanding(c,bg,adam,t,d,Math.sign(d-prev),mounted)
   id=requestAnimationFrame(draw)
  }
  function key(e:KeyboardEvent){
   if(!ready||latest.current.reading||mounted)return
   if(['ArrowRight','KeyD','ArrowLeft','KeyA','ArrowUp','KeyW','ArrowDown','KeyS'].includes(e.code)){
    e.preventDefault();goal=null;action=null;keys.add(e.code)
   }
   const stop=nearby(d)
   if(stop&&!e.repeat&&['KeyE','Space','Enter'].includes(e.code)){
    if(e.target instanceof HTMLButtonElement&&e.code!=='KeyE')return
    e.preventDefault();move.current(stops[stop],stop)
   }
  }
  const up=(e:KeyboardEvent)=>keys.delete(e.code)
  window.addEventListener('keydown',key);window.addEventListener('keyup',up);window.addEventListener('blur',clear)
  bg.src='./assets/cabin.png';adam.src='./assets/adam-trail.png'
  Promise.all([bg.decode(),adam.decode()]).then(()=>{if(active){ready=true;id=requestAnimationFrame(draw)}}).catch(()=>{if(active)fail(true)})
  return ()=>{active=false;cancelAnimationFrame(id);window.removeEventListener('keydown',key);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear)}
 },[returning])
 return <section className="ride landing" aria-label="Outside Boston">
 <div className="routeFrame">
 <canvas width="1280" height="720" ref={canvas} onClick={e=>{
  const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)*1280/r.width
  move.current(Math.max(stops.dock,Math.min(stops.up,x)),null)
 }} aria-label="Follow the path between the dock, cabin and mountain goat"/>
 <button className="sceneHit water" aria-label="Turtle to Baltimore" onClick={()=>move.current(stops.dock,'dock')}/>
 <button className="sceneHit hut" aria-label="Oct 17 photos" onClick={()=>move.current(stops.photos,'photos')}/>
 <button className="sceneHit slope" aria-label="Ride goat up" onClick={()=>move.current(stops.up,'up')}/>
 </div>
 {failed&&<button className="back" onClick={()=>visit('dock')}>Return to Baltimore</button>}
 </section>
}
