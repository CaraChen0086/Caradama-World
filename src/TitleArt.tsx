import {useEffect,useRef} from 'react'
import {createMeadow} from './game/meadow'
import {cover,customCover} from './library'

export default function TitleArt(){
 const image=useRef<HTMLImageElement>(null)
 const canvas=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
  const bg=image.current,layer=canvas.current
  if(!bg||!layer)return
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
  let frame=0,elapsed=0,previous=-1
  let draw:ReturnType<typeof createMeadow>|undefined
  function animate(now:number){
   if(previous<0)previous=now
   const delta=now-previous
   if(delta>=1000/25){
    elapsed+=Math.min(delta,100)/1000
    previous=now
    draw?.(elapsed)
   }
   frame=requestAnimationFrame(animate)
  }
  function refresh(){
   cancelAnimationFrame(frame)
   previous=-1
   if(!layer||!bg)return
   layer.hidden=reduced.matches
   if(reduced.matches||document.hidden||!bg.complete||bg.naturalWidth!==1672||bg.naturalHeight!==941)return
   if(!draw){
    const c=layer.getContext('2d')
    if(!c)return
    try{draw=createMeadow(c,bg)}catch{return} // Keep the still cover if canvas readback is disabled.
   }
   draw(elapsed)
   frame=requestAnimationFrame(animate)
  }
  bg.addEventListener('load',refresh)
  document.addEventListener('visibilitychange',refresh)
  reduced.addEventListener('change',refresh)
  refresh()
  return ()=>{
   cancelAnimationFrame(frame)
   bg.removeEventListener('load',refresh)
   document.removeEventListener('visibilitychange',refresh)
   reduced.removeEventListener('change',refresh)
  }
 },[])
 return <>
  <img ref={image} src={cover} alt="The Story of Us"/>
  {customCover&&<canvas ref={canvas} width={1672} height={941} aria-hidden="true"/>}
 </>
}
