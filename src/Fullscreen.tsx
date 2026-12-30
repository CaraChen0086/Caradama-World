import {useEffect,useState} from 'react'

export default function Fullscreen(){
 const [full,setFull]=useState(!!document.fullscreenElement)
 const [hint,showHint]=useState(false)
 const toggle=async()=>{
  try{
   if(document.fullscreenElement)await document.exitFullscreen()
   else await document.documentElement.requestFullscreen()
  }catch{showHint(true)}
 }
 useEffect(()=>{
  const sync=()=>{setFull(!!document.fullscreenElement);showHint(false)}
  function key(e:KeyboardEvent){
   if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||document.querySelector('dialog[open]'))return
   // Keep Escape from also leaving a scene or skipping a ride.
   if(e.key==='Escape'&&document.fullscreenElement){
    e.stopImmediatePropagation()
    return
   }
   if(e.code!=='KeyF'||e.repeat||e.target instanceof HTMLInputElement)return
   e.preventDefault()
   void toggle()
  }
  document.addEventListener('fullscreenchange',sync)
  window.addEventListener('keydown',key,{capture:true})
  return ()=>{
   document.removeEventListener('fullscreenchange',sync)
   window.removeEventListener('keydown',key,{capture:true})
  }
 },[])
 useEffect(()=>{
  if(!hint)return
  const timer=window.setTimeout(()=>showHint(false),5000)
  return ()=>window.clearTimeout(timer)
 },[hint])
 const label=full?'Exit fullscreen':'Enter fullscreen'
 return <>
  <button className="place fullscreen" title={label+' · F'} aria-label={label}
   onClick={e=>{e.currentTarget.blur();void toggle()}}>
   <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" stroke="currentColor" strokeWidth="3" fill="none">
    <path d={full?'M2 8H8V2 M16 2V8H22 M22 16H16V22 M8 22V16H2':'M3 10V3H10 M14 3H21V10 M21 14V21H14 M10 21H3V14'}/>
   </svg>
  </button>
  {hint&&<div className="screenHint" role="status">Full screen unavailable here. Open the invitation in your browser and try its full screen option.</div>}
 </>
}
