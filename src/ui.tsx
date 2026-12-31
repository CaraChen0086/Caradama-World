import HomeLife,{type Visit} from './HomeLife'
import TitleArt from './TitleArt'
import Backpack from './Backpack'
import Meeting from './Meeting'
import {discover,type Bag} from './game/companions'
import {Photo,Album} from './Photo'
import {autumnDays,springPhotos,shared,customCover} from './library'
import Ride from './Ride'
import type {Departure as Route} from './game/ride'
import Finale from './Finale'
import {harborDays,atStop} from './game/harbor'
import {start,click,mix,save,persist,welcome} from './audio'
import {useEffect,useRef,useState} from 'react'
import Phaser from 'phaser'
import {memories,type Memory} from './data/memories'
import {WorldScene} from './game/WorldScene'

export default function App(){
 const [playing,playback]=useState(false)
 useEffect(()=>welcome(playback),[])
 const [route,ride]=useState<Route|null>(null)
 const [screen,go]=useState<'title'|'map'|'game'|'midnight'>('title')
 const [memory,setMemory]=useState<Memory|null>(null)
 const [hint,setHint]=useState('')
 const [travel,fly]=useState<'map'|'game'|null>(null)
 const [visit,explore]=useState<Visit|null>(null)
 const [meeting,talk]=useState<'home'|'summit'|null>(null)
 const [bag,showBag]=useState<Bag|null>(null)
 function closeBag(){
  scene.current?.input.keyboard?.resetKeys()
  showBag(null)
 }
 const [settings,show]=useState(false)
 const [ready,setReady]=useState(false)
 const [balt,selectBalt]=useState(false)
 const [offline,setOffline]=useState(false)
 const [albums,setAlbums]=useState<Memory[]>([])
 useEffect(()=>{
 if(screen!=='game'){setReady(false);return}
 const controller=new AbortController()
 setOffline(false)
 if(balt){
 autumnDays(controller.signal).then(days=>{
 if(!controller.signal.aborted){setAlbums(harborDays(days));setReady(true)}
 }).catch(()=>{if(!controller.signal.aborted){setOffline(true);setAlbums([]);setReady(true)}})
 return ()=>controller.abort()
 }
 Promise.all(memories.map(async m=>{
 try{
 return {...m,photos:await springPhotos(m.date,controller.signal)}
 }catch{return m}
 })).then(list=>{if(!controller.signal.aborted){setAlbums(list.filter(m=>m.photos.length));setReady(true)}})
 return ()=>controller.abort()
 },[screen])
 const [,refresh]=useState(0)
 function finish(){if(travel)go(travel);fly(null)}
 useEffect(()=>{
 if(!travel)return
 const duration=travel==='map'?4000:1500
 const a=setTimeout(()=>go(travel),duration*.5)
 const b=setTimeout(()=>fly(null),duration)
 return ()=>{clearTimeout(a);clearTimeout(b)}
 },[travel])
 useEffect(()=>{
 if(screen!=='midnight')mix(screen,!!memory||!!visit)
 if(scene.current)scene.current.blocked=!!(settings||visit||memory||travel||bag||meeting)
 if(memory&&!save.seen.includes(memory.id)){save.seen.push(memory.id);persist()}
 },[screen,settings,memory,travel,bag,meeting,visit])
 useEffect(()=>{
  const world=scene.current
  if(!(memory||visit)||!world?.scene?.isActive())return
  world.scene.pause()
  return ()=>{if(scene.current===world)world.scene.resume()}
 },[!!memory,!!visit])
 const [status,message]=useState('')
 const date=memory?.date
 useEffect(()=>{
 if(!date||balt)return
 const controller=new AbortController()
 message('Opening album…')
 springPhotos(date,controller.signal).then(photos=>{
 if(!controller.signal.aborted){setMemory(m=>m&&({...m,photos}));message('')}
 }).catch(()=>{if(!controller.signal.aborted)message('Photo service unavailable')})
 return ()=>controller.abort()
 },[date])
 const mount=useRef<HTMLDivElement>(null)
 const scene=useRef<WorldScene|null>(null)
 function close(){
 setMemory(null)
 if(scene.current){scene.current.input.keyboard?.resetKeys();scene.current.blocked=false}
 }
 useEffect(()=>{
 if(screen!=='game'||!ready||!mount.current)return
 setHint('')
 const world=new WorldScene(setMemory,setHint,balt?albums.filter(m=>!atStop(m)):albums,balt,ride,()=>go('midnight'),showBag,()=>talk('home'),explore)
 scene.current=world
 const game=new Phaser.Game({parent:mount.current,type:Phaser.AUTO,scene:world,pixelArt:true,roundPixels:true,scale:{mode:Phaser.Scale.RESIZE},backgroundColor:'#234535'})
 return ()=>{scene.current=null;game.destroy(true)}
 },[screen,ready,albums])
 useEffect(()=>{
 const escape=(e:KeyboardEvent)=>{
 if(e.key!=='Escape')return
 if(screen==='midnight'||meeting||visit)return
 if(route&&!memory&&!bag)return
 if(travel)finish()
 else if(bag)closeBag()
 else if(settings)show(false)
 else if(memory)close()
 else go(screen==='game'?'map':'title')
 }
 window.addEventListener('keydown',escape)
 return ()=>window.removeEventListener('keydown',escape)
 },[screen,memory,travel,settings,route,bag,meeting,visit])
 function finishRide(){scene.current?.land();ride(null)}
 if(screen==='midnight')return <Finale leave={()=>go('map')}/>
 return <div onClickCapture={click} className={travel?'trip '+travel+'Trip':''}>
 {screen==='title'?<main className="title">
 {!travel&&(!playing&&!save.mute&&save.music>0?
 <button key="unlock" className="place titleMusic" onClick={start}>♫ Play music</button>:
 <button key="volume" className="place titleMusic" aria-label="Audio settings" onClick={()=>show(true)}>{save.mute||!save.music?'♫ Off':'♫'}</button>)}
 <div className={customCover?"painting":"painting sample"}><TitleArt/><button disabled={!!travel} aria-label="Start Adventure" onClick={()=>{start();fly('map')}}>{!customCover&&'Start Adventure'}</button></div>
 </main>:screen==='map'?<main className="atlas">
 <h1>Our Journey</h1>
 <div className="island" style={balt&&travel==='game'?{transformOrigin:'50% 52%'}:undefined}>
 <button disabled={!!travel} className="pin" onClick={()=>{selectBalt(false);fly('game')}}><span aria-hidden="true">♥</span>Malvern</button><button className="pin" style={{left:'50%'}} disabled={!!travel} title="Between Baltimore and Philly" onClick={()=>{selectBalt(true);fly('game')}}><span aria-hidden="true">♥</span>Balt–Philly</button>
 <button className="pin winter" disabled={!!travel} onClick={()=>{start();go('midnight')}}><span aria-hidden="true">♫</span>New Year</button></div>
 <button className="back" disabled={!!travel} onClick={()=>go('title')}>‹ Title</button>
 </main>:<main className="game" inert={!!route}>
 <div className="mount" ref={mount}/>
 <button className="townMap" onClick={e=>{scene.current?.toggleMap();e.currentTarget.blur()}}>Map · M</button>
 <button className="back" onClick={()=>go('map')}>‹ Our Journey</button>
 {ready&&albums.length>0&&<nav className="snapshots" aria-label="Photo memories">{albums.filter(m=>!balt||!atStop(m)).map(m=>
 <button key={m.id} aria-label={m.date+' · '+m.photos.length+' photos'} onClick={()=>{setMemory(m)}}>
 <Photo src={m.photos[0]} alt=""/>{m.date.slice(5).replace('-','/')}</button>)}</nav>}
 {!shared&&balt&&ready&&!albums.length&&<a className="help" href="http://127.0.0.1:5189/" target="_blank" rel="noreferrer">{offline?'Photo service offline':'Add dates in Photo Manager ↗'}</a>}
 {!balt&&ready&&!hint&&!bag&&!memory&&<div className="instructions gardenHint">WASD / arrows to move　·　Click Adam or press B for backpack</div>}
 {balt&&ready&&albums.length>0&&!hint&&<div className="instructions gardenHint">Walk down the steps to the river　·　B for backpack</div>}
 {hint&&<div className="help">E / Space · {hint}</div>}
 </main>}
 {route&&<Ride route={route} talk={()=>talk('summit')} done={finishRide} reading={!!memory||!!bag||!!meeting} bag={showBag} showDay={day=>{
 const m=albums.find(m=>m.date===day)
 if(m){setMemory(m)}
 }}/>}
 {screen!=='title'&&!travel&&!route&&<button className="place" aria-label="Audio settings" onClick={()=>show(true)}>{save.mute?'♫ ×':'♫'}</button>}
 {travel&&<div className="sky" style={{animationDuration:travel==='map'?'4s':'1.5s'}}><i/><i/><button autoFocus className="back" onClick={finish}>Skip ›</button></div>}
 {visit&&<HomeLife place={visit} leave={()=>{
  scene.current?.input.keyboard?.resetKeys()
  explore(null)
 }}/>}
 {meeting&&<Meeting place={meeting} finish={()=>{
   const id=meeting==='home'?'eevee':'aster'
   scene.current?.input.keyboard?.resetKeys()
   talk(null)
   if(discover(id))showBag(id)
 }}/>}
 {bag&&<Backpack page={bag} close={closeBag}/>}
 {(memory||settings)&&<dialog ref={d=>{if(d&&!d.open)d.showModal()}} onCancel={e=>e.preventDefault()} className={balt&&memory?"story":""} aria-label={memory?.title||'Sound'}>
 <button autoFocus className="modal-close" aria-label="Close" onClick={()=>{show(false);close()}}>×</button>
 {memory?<><h2>{new Date(memory.date+'T12:00').toLocaleDateString('en-US',{dateStyle:'long'})}</h2>
 {balt?<><h3>{memory.title}</h3>{memory.event&&<p className="recall">{memory.event}</p>}</>:<strong>{memory.event}</strong>}
 <div className="album">{memory.photos.length?<Album key={memory.id} photos={memory.photos} title={memory.event||memory.title}/>:<div className="emptyAlbum">{status||'No photos for this date yet.'}
 {!status&&albums.length>0&&<><p>View another date</p>{albums.map(a=><button key={a.id} onClick={()=>{setMemory(a)}}>{new Date(a.date+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})}</button>)}</>}</div>}</div>
 <button onClick={close}>Keep Exploring ›</button>
</>:<>
 <h2>Sound</h2>{(['music','effects'] as const).map(k=><label key={k}>{k}<input type="range" value={save[k]} onChange={e=>{save[k]=Number(e.target.value);mix(screen);persist();refresh(v=>v+1)}}/></label>)}
 <button onClick={()=>{save.mute=!save.mute;start();mix(screen);persist();refresh(v=>v+1)}}>{save.mute?'Unmute':'Mute'}</button></>}
 </dialog>}
 </div>
}
