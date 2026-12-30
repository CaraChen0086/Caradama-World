import {save} from './audio'
import {friends,pixels,chooseFriend,type Bag,type Friend,type FriendId} from './game/companions'

function Portrait({friend}:{friend:Friend}){
 const dots:React.ReactNode[]=[]
 pixels(friend,(x,y,fill)=>dots.push(<rect key={y*24+x} x={x} y={y} width={1} height={1} fill={fill}/>))
 return <svg aria-hidden="true" shapeRendering="crispEdges" viewBox="0 0 20 16">{dots}</svg>
}
export default function Backpack({page,close}:{page:Bag,close:()=>void}){
 const found=friends.find(f=>f.id===page)
 const carry=(id:FriendId|null)=>{chooseFriend(id);close()}
 return <dialog className="backpack" aria-label="Adam’s backpack" ref={d=>{if(d&&!d.open)d.showModal()}}
  onCancel={e=>e.preventDefault()} onClick={e=>{if(e.target===e.currentTarget)close()}}>
  <button autoFocus className="modal-close" aria-label="Close backpack" onClick={close}>×</button>
  {found?<section>
   <small>✦　{found.home}　✦</small>
   <div className="friendGlow" style={{background:'radial-gradient('+found.glow+'99,transparent 68%)'}}><Portrait friend={found}/></div>
   <h2>You found {found.name}!</h2>
   <p>Click Adam or press B to open your backpack.</p>
   <div className="friendActions"><button onClick={()=>carry(found.id)}>Walk together</button><button onClick={close}>Keep in bag</button></div>
  </section>:<section>
   <small>✦　Malvern　·　{save.found.length} / 3　✦</small>
   <h2>Adam’s backpack</h2>
   <div className="friendSlots">{friends.map(f=>{
    const has=save.found.includes(f.id),walking=save.follow===f.id
    return <button key={f.id} disabled={!has} aria-pressed={walking} onClick={()=>carry(walking?null:f.id)}>
     {has?<Portrait friend={f}/>:<span aria-hidden="true">?</span>}
     <b>{has?f.name:f.home}</b>
     {has&&<em>{walking?'Hide':'Follow'}</em>}
    </button>
   })}</div>
   <p>{save.found.length?'Choose a friend to walk with you.':'Walk to the colored sparkles in Malvern.'}</p>
   <button onClick={close}>Keep exploring</button>
  </section>}
 </dialog>
}
