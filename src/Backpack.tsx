import {save} from './audio'
import {friends,pixels,chooseFriend,type Bag,type Friend,type FriendId} from './game/companions'
import {useState} from 'react'

export function Portrait({friend}:{friend:Friend}){
 const dots:React.ReactNode[]=[]
 pixels(friend,(x,y,fill)=>dots.push(<rect key={y*24+x} x={x} y={y} width={1} height={1} fill={fill}/>))
 return <svg aria-hidden="true" shapeRendering="crispEdges" viewBox="0 0 20 16">{dots}</svg>
}
const groups=['Malvern','Baltimore','Philly','On the road','New Year']
export default function Backpack({page,close}:{page:Bag,close:()=>void}){
 const found=friends.find(f=>f.id===page)
 const [shelf,see]=useState('All')
 const carry=(id:FriendId|null)=>{chooseFriend(id);close()}
 const count=friends.filter(f=>save.found.includes(f.id)).length
 return <dialog className={'backpack '+(found?'discovery':'collection')} aria-label="Adam’s backpack" ref={d=>{if(d&&!d.open)d.showModal()}}
  onCancel={e=>e.preventDefault()} onClick={e=>{if(e.target===e.currentTarget)close()}}>
  <button autoFocus className="modal-close" aria-label="Close backpack" onClick={close}>×</button>
  {found?<section>
   <small>✦　{found.region} · {found.home}　✦</small>
   <div className="friendGlow" style={{background:'radial-gradient('+found.glow+'99,transparent 68%)'}}><Portrait friend={found}/></div>
   <div className="starBand">✦　{found.level===100?'Mythic':found.level>=95?'Legendary':'Rare'}　·　Lv. {found.level}　✦</div>
   <h2>You found {found.name}!</h2>
   <p>{count===friends.length?'You found every friend on our journey!':count+' of '+friends.length+' friends found'}</p>
   <div className="friendActions"><button onClick={()=>carry(found.id)}>Walk together</button><button onClick={close}>Keep in bag</button></div>
  </section>:<section>
   <small>✦　{count} / {friends.length}　✦</small>
   <h2>Adam’s backpack</h2>
   <div className="shelves">{['All',...groups].map(g=><button key={g} aria-pressed={shelf===g} onClick={()=>see(g)}>{g}</button>)}</div>
   <div className="friendSlots" key={shelf}>{friends.filter(f=>shelf==='All'||f.region===shelf).map(f=>{
    const has=save.found.includes(f.id),walking=save.follow===f.id
    return <button key={f.id} disabled={!has} aria-pressed={walking} onClick={()=>carry(walking?null:f.id)}
     title={f.region+' · '+f.home} aria-label={has?(walking?'Hide ':'Follow ')+f.name:f.region+' · '+f.home}>
     <span className={has?'owned':'silhouette'}><Portrait friend={f}/></span>
     <b>{has?f.name:f.home}</b>
     <em>{has?'Lv. '+f.level+(walking?' · Hide':''):f.region}</em>
    </button>
   })}</div>
   <p>{count?'Choose a friend to follow you. Tap again to hide.':'Look for sparkles in town and on the way.'}</p>
   <button onClick={close}>Keep exploring</button>
  </section>}
 </dialog>
}
