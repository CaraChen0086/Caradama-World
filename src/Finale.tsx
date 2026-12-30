import Backpack from './Backpack'
import {discover,type Bag} from './game/companions'
import {Album} from './Photo'
import {autumnDays} from './library'
import {newYearPhotos} from './game/harbor'
import {useEffect,useRef,useState} from 'react'
import {mix,start,click,save,persist} from './audio'
import {paint} from './game/midnight'
import {pageAt,message,lift} from './game/stationery'

const clamp=(x:number,min:number,max:number)=>Math.max(min,Math.min(max,x))
export default function Finale({leave}:{leave:()=>void}){
 const canvas=useRef<HTMLCanvasElement>(null)
 const [bag,showBag]=useState<Bag|null>(null)
 const [giftSide,reveal]=useState<null|'left'|'right'>(null)
 function backpack(page:Bag|null){
  const s=state.current
  s.paused=!!page;s.goal=null;s.keys.clear()
  showBag(page)
 }
 const [muted,mute]=useState(save.mute)
 const [photos,setPhotos]=useState<string[]>([])
 const [zoom,enlarge]=useState(false)
 const [error,fail]=useState(false),[attempt,retry]=useState(0)
 const [broken,loadError]=useState(false)
 const [intro,title]=useState(true)
 const [page,setPage]=useState(-1)
 const frameBox=useRef<HTMLDivElement>(null)
 const dialog=useRef({page:-1,manual:false,shift:0,lastLine:0,finish:false})
 function advance(){
  const note=dialog.current
  if(note.page<0)return
  click()
  if(note.page===message.length-1){note.finish=true;return}
  note.manual=true
  note.page++
  setPage(note.page)
 }
 const state=useRef({x:173,y:639,goal:null as null|{x:number,y:number,album:boolean},keys:new Set<string>(),paused:false})
 useEffect(()=>{
  const request=new AbortController()
  autumnDays(request.signal).then(days=>{
    if(request.signal.aborted)return
    const list=newYearPhotos(days)
    setPhotos(list);fail(!list.length)
   }).catch(()=>{if(!request.signal.aborted)fail(true)})
  return ()=>request.abort()
 },[attempt])
 function album(open:boolean){
  const s=state.current
  s.paused=open;s.keys.clear();s.goal=null
  enlarge(open);click()
 }
 useEffect(()=>{
  const bg=new Image(),ctx=canvas.current!.getContext('2d')!,s=state.current
  const cast={formal:new Image(),dir:0,gift:false,ending:0}
  let active=true
  let frame=0,last=0,t=0,still=0,alpha=0
  const held=(a:string,b:string)=>Number(s.keys.has(a)||s.keys.has(b))
  function draw(now:number){
   const dt=last?Math.min(.08,(now-last)/1000):0
   last=now
   if(s.paused){frame=requestAnimationFrame(draw);return}
   t+=dt
   const {goal,x,y}=s
   const dx=goal?goal.x-x:held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')
   const dy=goal?goal.y-y:held('KeyS','ArrowDown')-held('KeyW','ArrowUp')
   const dist=Math.hypot(dx,dy),step=dt*175
   if(goal&&dist<=step){
    s.x=goal.x;s.y=goal.y;s.goal=null
    if(goal.album)album(true)
   }else if(dist){
    s.x=clamp(x+dx*step/dist,88,1190);s.y=clamp(y+dy*step/dist,633,697)
    if(t<6)title(false)
   }
   cast.dir=Math.sign(s.x-x)
   const moving=x!==s.x||y!==s.y
   if(!moving&&!s.paused&&!s.goal&&!s.keys.size&&Math.abs(s.x-720)<79){
    s.goal={x:s.x>720?800:640,y:639,album:false}
   }
   still=!moving&&Math.abs(s.x-720)<115?still+dt:0
   const note=dialog.current
   // Allow a full reading of the last line. Tapping it advances immediately.
   if(!still){
    note.finish=false
    note.lastLine=0
   }else if(note.page===message.length-1&&alpha===1){
    note.lastLine+=dt
    if(note.lastLine>=6)note.finish=true
   }
   cast.ending=note.finish?cast.ending+dt:Math.max(0,Math.min(1.9,cast.ending)-2.8*dt)
   const reading=still>.35&&!note.finish&&cast.ending===0
   alpha=clamp(alpha+dt*(reading?1.4:note.finish?-1.15:-2),0,1)
   const small=canvas.current!.clientWidth<800
   const shift=lift(alpha,small)
   if(note.shift!==shift){
    note.shift=shift
    frameBox.current?.style.setProperty('--pan',(-100*shift/720)+'%')
   }
   if(!alpha)note.manual=false
   const next=alpha===0?-1:note.manual||!reading?note.page:pageAt(still)
   if(next!==note.page){note.page=next;setPage(next)}
   if(alpha===1&&!save.found.includes('nova')&&discover('nova')){
    cast.gift=true
    reveal(s.x<720?'right':'left')
   }else if(next<0&&cast.gift){
    cast.gift=false
    reveal(null)
   }
   paint(ctx,bg,t,s.x,s.y,moving,still,alpha,Math.max(0,next),small,cast)
   frame=requestAnimationFrame(draw)
  }
  const clear=()=>s.keys.clear()
  window.addEventListener('blur',clear)
  cast.formal.src='./assets/evening.png'
  bg.src='./assets/goldnight.png'
  Promise.all([bg.decode(),cast.formal.decode()]).then(()=>{
   if(active)frame=requestAnimationFrame(draw)
  }).catch(()=>{if(active)loadError(true)})
  return ()=>{active=false;cancelAnimationFrame(frame);window.removeEventListener('blur',clear)}
 },[])
 useEffect(()=>{mix('midnight',zoom)},[zoom])
 useEffect(()=>{
  const s=state.current
  function key(e:KeyboardEvent){
   if(bag){
    if(e.key==='Escape'&&!e.repeat){e.preventDefault();backpack(null)}
    return
   }
   if(!zoom&&e.code==='KeyB'&&!e.repeat){backpack('bag');return}
   if(e.key==='Escape'){e.preventDefault();if(!e.repeat){if(zoom)album(false);else leave()}return}
   if(zoom)return
   if(['KeyA','KeyD','KeyW','KeyS','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){
    e.preventDefault();s.goal=null;s.keys.add(e.code)
   }else if(!e.repeat&&dialog.current.page>=0&&['KeyE','Space','Enter'].includes(e.code)){
    if(e.target instanceof HTMLButtonElement&&e.code!=='KeyE'&&!e.target.classList.contains('sceneHit'))return
    e.preventDefault();advance()
   }else if(!e.repeat&&s.x>1010&&['KeyE','Space','Enter'].includes(e.code)){
    if(e.target instanceof HTMLButtonElement&&e.code!=='KeyE')return
    e.preventDefault();album(true)
   }
  }
  const up=(e:KeyboardEvent)=>s.keys.delete(e.code)
  window.addEventListener('keydown',key);window.addEventListener('keyup',up)
  return ()=>{window.removeEventListener('keydown',key);window.removeEventListener('keyup',up)}
 })
 function walk(x:number,y:number){
  const s=state.current
  s.keys.clear()
  if(Math.abs(x-s.x)<35&&y>=s.y-151&&y<=s.y+5){backpack('bag');return}
  if(x>=1025&&y>=446&&y<=645)s.goal={x:1089,y:660,album:true}
  else if(Math.abs(x-720)<60){
   dialog.current.finish=false
   dialog.current.lastLine=0
   s.goal={x:s.x>720?800:640,y:639,album:false}
  }
  else s.goal={x:clamp(x,88,1190),y:clamp(y,633,697),album:false}
 }
 return <main className="night">
 <div className="routeFrame" ref={frameBox}>
 <canvas ref={canvas} width="1280" height="720" onClick={e=>{
  const r=e.currentTarget.getBoundingClientRect()
  walk((e.clientX-r.left)*1280/r.width,(e.clientY-r.top)*720/r.height+dialog.current.shift)
 }} aria-label="Walk with the arrow keys or tap the waterfront. Visit Cara or the sparkling bench."/>
 {broken&&<button className="help" onClick={()=>location.reload()}>Reload the waterfront</button>}
 {giftSide&&save.follow!=='nova'&&<button className={'sceneHit nova '+giftSide} aria-label="Nova joined your backpack" onClick={()=>backpack('nova')}/>}
 <button className="sceneHit bench"  aria-label="December 31 photos" onClick={()=>walk(1135,553)}/>
 <button className="sceneHit cara" aria-label="Stand beside Cara" onClick={()=>walk(720,639)}/>
 {page>=0&&<button className="sceneHit readNote" aria-label="Next line" onClick={advance}/>}
 <span className="spoken" aria-live="polite">{page>=0?'Baby Cara. '+message[page]:''}</span>
 </div>
 <button className="back" onClick={leave}>‹ Our Journey</button>
 <button className="place" onClick={e=>{e.currentTarget.blur();start();save.mute=!save.mute;mute(save.mute);persist();mix('midnight',zoom)}}>{muted?'♫ Off':'♫ On'}</button>
 {intro&&<div className="chapter"><small>PHILADELPHIA　·　MIDNIGHT</small><h1>New Year</h1></div>}
 {bag&&<Backpack page={bag} close={()=>backpack(null)}/>}
 {zoom&&<dialog className="story" ref={d=>{if(d&&!d.open)d.showModal()}} onCancel={e=>{e.preventDefault();album(false)}}>
 <button className="modal-close" onClick={()=>album(false)} aria-label="Close">×</button>
 <h2>December 31, 2025</h2><h3>New Year’s Eve</h3>
 <div className="album">
 {error?<p>Couldn’t open the photos. <button onClick={()=>{setPhotos([]);fail(false);retry(n=>n+1)}}>Try again</button></p>:
 photos.length?<Album photos={photos} title="New Year’s Eve"/>:<div className="paperFrame"><em>Opening album…</em></div>}
 </div>
 <button onClick={()=>album(false)}>Back to the river</button></dialog>}
 </main>
}
