import {useEffect,useRef} from 'react'
import {profile} from './library'
import {stationery} from './game/stationery'

type Props={place:'home'|'summit',finish:()=>void}

export default function Meeting({place,finish}:Props){
 const canvas=useRef<HTMLCanvasElement>(null)
 const quote=profile.meetings?.[place]??(place==='home'?'Welcome home, Adam.':'Look at that sunset, Adam.')
 useEffect(()=>{
  const pen=canvas.current!.getContext('2d')!
  pen.save()
  pen.translate(-180,-516)
  stationery(pen,0,1,0,false,quote)
  pen.restore()
 },[quote])
 useEffect(()=>{
  function key(e:KeyboardEvent){
   if(e.repeat||!['KeyE','Space','Enter'].includes(e.code))return
   e.preventDefault()
   finish()
  }
  window.addEventListener('keydown',key)
  return ()=>window.removeEventListener('keydown',key)
 },[finish])
 return <dialog className="meeting" ref={d=>{if(d&&!d.open)d.showModal()}}
  aria-label="Baby Cara" onCancel={e=>{e.preventDefault();finish()}}>
  <button autoFocus onClick={finish} aria-label={'Baby Cara. '+quote+' Continue'}>
   <span aria-hidden="true" className={'figure '+place}/>
   <canvas ref={canvas} width="920" height="204"/>
  </button>
 </dialog>
}
