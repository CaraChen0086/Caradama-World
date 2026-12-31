import {useEffect,useRef,useState} from 'react'
import {click} from './audio'
import {magnets,paintFridge,targets} from './game/magnets'

export default function Fridge({leave}:{leave:()=>void}){
 const ref=useRef<HTMLDialogElement>(null)
 const board=useRef<HTMLCanvasElement>(null)
 const buttons=useRef<(HTMLButtonElement|null)[]>([])
 const [images]=useState(()=>[new Image(),new Image()])
 const [ready,loaded]=useState(false)
 const [failed,fail]=useState(false)
 const [selected,select]=useState(14)
 const [hover,lift]=useState(-1)
 const [reading,open]=useState(false)
 const [phone]=useState(()=>window.matchMedia('(max-aspect-ratio: 1/1), (max-width: 630px)'))
 const [narrow,resize]=useState(phone.matches)
 const note=narrow&&reading
 const show=(i:number)=>{
  click()
  select((i+magnets.length)%magnets.length)
  lift(-1)
  open(true)
 }
 function back(){
  if(!note){leave();return}
  open(false)
  requestAnimationFrame(()=>buttons.current[selected]?.focus({preventScroll:true}))
 }
 useEffect(()=>{
  const dialog=ref.current!
  dialog.showModal()
  const sync=()=>resize(phone.matches)
  phone.addEventListener('change',sync)
  let active=true
  images[0].src='./assets/fridge.png'
  images[1].src='./assets/magnets.png'
  Promise.all(images.map(img=>img.decode())).then(()=>{if(active)loaded(true)}).catch(()=>{if(active)fail(true)})
  return ()=>{active=false;dialog.close();phone.removeEventListener('change',sync)}
 },[phone,images])
 useEffect(()=>{
  if(ready)paintFridge(board.current!.getContext('2d')!,images[0],images[1],selected,hover)
 },[images,selected,hover,ready])
 useEffect(()=>{
  function key(e:KeyboardEvent){
   if(e.key==='Escape'){e.preventDefault();if(!e.repeat)back();return}
   if(!ready||e.altKey||e.metaKey||e.ctrlKey)return
   const step=({ArrowRight:1,ArrowLeft:-1,ArrowDown:4,ArrowUp:-4} as Record<string,number>)[e.key]
   if(!step)return
   e.preventDefault()
   if(e.repeat)return
   const focused=buttons.current.findIndex(b=>!!b&&b===document.activeElement)
   const next=((focused<0?selected:focused)+step+magnets.length)%magnets.length
   if(narrow&&!note){select(next);buttons.current[next]?.focus({preventScroll:true});return}
   if(focused>=0)buttons.current[next]?.focus({preventScroll:true})
   show(next)
  }
  window.addEventListener('keydown',key)
  return ()=>window.removeEventListener('keydown',key)
 })
 return <dialog ref={ref} className={'homeLife fridge'+(note?' reading':'')} aria-label="Fridge magnets" onCancel={e=>{e.preventDefault();back()}}>
  <div className="fridgeView">
   <canvas ref={board} width="1536" height="1024" aria-hidden="true"/>
   {ready&&!note&&magnets.map(([name,tag],i)=>
    <button key={name} ref={el=>{buttons.current[i]=el}} className="magnet" style={targets[i]}
     aria-label={name+' · '+tag} aria-pressed={i===selected} onClick={()=>show(i)}
     onPointerEnter={()=>lift(i)} onPointerLeave={()=>lift(-1)} onFocus={()=>lift(i)} onBlur={()=>lift(-1)}/>)}
   {ready&&(!narrow||note)&&<>
    <button className="magnet previous" aria-label="Previous magnet" onClick={()=>show(selected-1)}/>
    <button className="magnet next" aria-label="Next magnet" onClick={()=>show(selected+1)}/>
   </>}
  </div>
  <button className="leaveLife" aria-label={note?'Back to fridge':'Back to Adam’s House'} onClick={back}>{note?'‹':'×'}</button>
  {!ready&&<div className="lifeError">{failed?'Couldn’t load the fridge.':'…'}</div>}
  <span className="magnetNote" role="status">{magnets[selected].join(' ')}</span>
 </dialog>
}
