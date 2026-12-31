import {useEffect,useRef,useState} from 'react'
import {chime,click} from './audio'
import {gear,pages,type Art} from './game/dreams'
import {paintGarage,paintTrophy} from './game/garage'

const book='story-of-us-garage-v1'
function read(){
 try{return new Set<string>(JSON.parse(localStorage.getItem(book)||'[]'))}catch{return new Set<string>()}
}
export default function Garage({trophy,leave}:{trophy:boolean,leave:()=>void}){
 const ref=useRef<HTMLDialogElement>(null),canvas=useRef<HTMLCanvasElement>(null)
 const [found]=useState(read)
 const [hover,hint]=useState(''),[selected,select]=useState(-1)
 const focus=useRef(-1)
 const [ready,setReady]=useState(trophy),[failed,fail]=useState(false)
 const active=useRef({index:-1,since:0})
 const last=useRef<HTMLButtonElement|null>(null)
 function highlight(i:number){focus.current=i;hint(gear[i]?.[5]??'')}
 const title=trophy?'Best Boyfriend Ever for Baby Cara':'Adam’s Garage'
 function choose(i:number){
  const index=(i+gear.length)%gear.length
  last.current=ref.current?.querySelectorAll<HTMLButtonElement>('.equipment')[index]??null
  const id=gear[index][0]
  if(!found.has(id)){
   found.add(id)
   try{localStorage.setItem(book,JSON.stringify([...found]))}catch{}
   if(found.size===gear.length)chime()
  }
  click()
  active.current={index,since:performance.now()/1000};select(index)
 }
 function back(){
  if(selected<0){leave();return}
  active.current.index=-1;select(-1);highlight(-1)
  requestAnimationFrame(()=>last.current?.focus({preventScroll:true}))
 }
 useEffect(()=>{
  const dialog=ref.current!,c=canvas.current!.getContext('2d')!
  dialog.showModal()
  const mini=document.createElement('canvas')
  mini.width=768;mini.height=336
  const pen=mini.getContext('2d')!
  pen.imageSmoothingEnabled=true
  // Keep the frame and room still when browsing between dreams.
  const previous=document.createElement('canvas')
  previous.width=mini.width;previous.height=mini.height
  const hold=previous.getContext('2d')!
  let shown=-1,opened=0,blend=false
  let id=0,last=-100,start=performance.now(),mounted=true
  const room=new Image(),art={} as Art
  function draw(now:number){
   if(now-last>=1000/32){
    const t=(now-start)/1000,a=active.current
    if(trophy)paintTrophy(c,t)
    else{
     if(a.index!==shown){
      blend=shown>=0&&a.index>=0
      if(blend)hold.drawImage(mini,0,0)
      else opened=a.since
      shown=a.index
     }
     paintGarage(c,room,art,pen,t,a.index,Math.max(0,now/1000-a.since),found,focus.current,
      Math.max(0,now/1000-opened),blend?previous:undefined)
    }
    last=now
   }
   id=requestAnimationFrame(draw)
  }
  if(trophy){chime();draw(start)}
  else{
   room.src='./assets/garage.png'
   const sheets=pages.map(async page=>{
    const image=new Image()
    image.src='./assets/dream-'+page+'.webp'
    await image.decode()
    art[page]=image
   })
   Promise.all([room.decode(),...sheets]).then(()=>{
    if(mounted){setReady(true);start=performance.now();draw(start)}
   }).catch(()=>{if(mounted)fail(true)})
  }
  return ()=>{mounted=false;cancelAnimationFrame(id);dialog.close()}
 },[trophy,found])
 useEffect(()=>{
  function key(e:KeyboardEvent){
   if(e.key==='Escape'){e.preventDefault();if(!e.repeat)back();return}
   if(trophy||!ready||e.altKey||e.metaKey||e.ctrlKey)return
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault()
    if(!e.repeat)choose(selected<0?e.key==='ArrowRight'?0:gear.length-1:selected+(e.key==='ArrowRight'?1:-1))
   }
  }
  window.addEventListener('keydown',key)
  return ()=>window.removeEventListener('keydown',key)
 })
 const current=gear[selected],next=gear.findIndex(([id])=>!found.has(id))
 return <dialog ref={ref} className={'homeLife '+(trophy?'award':'garage')} aria-label={title} onCancel={e=>{e.preventDefault();back()}}>
 <div className="habitat">
 <canvas ref={canvas} width={trophy?900:1672} height={trophy?780:941} aria-label={current?.[6]||title} onClick={()=>{if(trophy||current)back()}}/>
 <button className="leaveLife" aria-label={current?'Back to the garage':'Back to Adam’s House'} onClick={back}>×</button>
 {!ready&&<span className="lifeError">{failed?'Couldn’t load the garage.':'Opening the garage…'}</span>}
 {!trophy&&ready&&gear.map(([id,x,y,w,h,name],i)=><button key={id} className="equipment" hidden={!!current}
  aria-label={name} style={{left:(x-w/2)/16.72+'%',top:(y-h/2)/9.41+'%',width:w/16.72+'%',height:h/9.41+'%'}}
  onFocus={()=>highlight(i)} onBlur={()=>highlight(-1)} onPointerEnter={()=>highlight(i)} onPointerLeave={()=>highlight(-1)} onClick={()=>choose(i)}/>)}
 {current&&<div className="dreamNav">
  <button aria-label="Previous" onClick={()=>choose(selected-1)}>‹</button>
  <button aria-label="Next" onClick={()=>choose(selected+1)}>›</button>
 </div>}
 </div>
 {!trophy&&<footer><b>{title}</b>
 <span role="status">{current?current[5]:hover||'Pick a piece of gear'}</span>
 <button disabled={!ready} onClick={()=>choose(next<0?Math.floor(Math.random()*gear.length):next)}>{next<0?'Surprise me':'Find next'} · {found.size}/{gear.length}</button>
 </footer>}
 </dialog>
}
