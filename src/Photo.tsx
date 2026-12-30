import {useCallback,useEffect,useRef,useState} from 'react'
import {picture,shared} from './library'

export function Photo({src,alt,onError}:{src:string,alt:string,onError?:()=>void}){
 if(!shared)return <img crossOrigin="anonymous" src={src} alt={alt} onError={onError}/>
 return <Protected key={src} src={src} alt={alt} onError={onError}/>
}
function Protected({src,alt,onError}:{src:string,alt:string,onError?:()=>void}){
 const [url,set]=useState(''),[attempt,retry]=useState(0)
 useEffect(()=>{
  let objectURL=''
  const c=new AbortController()
  picture(src,c.signal).then(u=>{
   if(c.signal.aborted){URL.revokeObjectURL(u);return}
   objectURL=u;set(u)
  }).catch(()=>{if(!c.signal.aborted){set('error');onError?.()}})
  return ()=>{c.abort();if(objectURL)URL.revokeObjectURL(objectURL)}
 },[src,attempt])
 if(!url)return <em className="loadingPhoto">{alt?'Opening photo…':'✦'}</em>
 if(url==='error')return alt?<button onClick={()=>{set('');retry(a=>a+1)}}>Reload photo</button>:<em>✦</em>
 return <img src={url} alt={alt} onError={()=>{set('error');onError?.()}}/>
}

// Keep each album's object URLs local to the dialog. Previous and next pages
// are decoded in advance, so moving between them does not clear the frame.
function loadPage(src:string){
 const controller=new AbortController()
 let url:string|undefined
 const image=new Image()
 const ready=(async()=>{
  if(!shared)image.crossOrigin='anonymous'
  const value=shared?await picture(src,controller.signal):src
  if(controller.signal.aborted){
   if(shared)URL.revokeObjectURL(value)
   throw new DOMException('Closed','AbortError')
  }
  url=value
  image.src=value
  await image.decode()
  return value
 })()
 function dispose(){
  controller.abort()
  if(shared&&url)URL.revokeObjectURL(url)
 }
 return {ready,dispose}
}
type Page={src:string,url:string,index:number}
type Spread={current?:Page,previous?:Page,direction:number}
export function Album({photos,title}:{photos:string[],title:string}){
 const count=photos.length
 const [{index,direction},select]=useState({index:0,direction:1})
 const [pages,setPages]=useState<Spread>({direction:1})
 const [error,fail]=useState(''),[retry,again]=useState(0)
 const cache=useRef(new Map<string,ReturnType<typeof loadPage>>())
 const current=pages.current,previous=pages.previous
 const wanted=photos[index%count]
 const turn=useCallback((delta:number)=>{
  if(count>1)select(s=>({index:(s.index+delta+count)%count,direction:delta}))
 },[count])
 useEffect(()=>{
  function key(e:KeyboardEvent){
   if(e.repeat||!['ArrowLeft','ArrowRight'].includes(e.code))return
   e.preventDefault()
   turn(e.code==='ArrowLeft'?-1:1)
  }
  window.addEventListener('keydown',key)
  return ()=>window.removeEventListener('keydown',key)
 },[turn])
 useEffect(()=>{
  const items=cache.current
  return ()=>{
   for(const page of items.values())page.dispose()
   items.clear()
  }
 },[])
 useEffect(()=>{
  let active=true
  const items=cache.current
  function get(src:string){
   const old=items.get(src)
   if(old)return old
   const next=loadPage(src)
   items.set(src,next)
   next.ready.catch(()=>{
    if(items.get(src)===next){items.delete(src);next.dispose()}
   })
   return next
  }
  fail('')
  const before=photos[(index+count-1)%count],after=photos[(index+1)%count]
  for(const [src,page] of items){
   if(![wanted,before,after,current?.src,previous?.src].includes(src)){
    items.delete(src);page.dispose()
   }
  }
  get(wanted).ready.then(url=>{
   if(!active)return
   // Let an in-flight fade finish. Rapid taps coalesce to the last requested page.
   if(!previous&&(current?.src!==wanted||current.url!==url||current.index!==index%count)){
    setPages({current:{src:wanted,url,index:index%count},previous:current?.url===url?undefined:current,direction})
   }
   get(after);get(before)
  }).catch(()=>{if(active)fail(wanted)})
  return ()=>{active=false}
 },[photos,index,direction,retry,current,previous,wanted,count])
 useEffect(()=>{
  if(!previous)return
  const id=setTimeout(()=>setPages(s=>({...s,previous:undefined})),300)
  return ()=>clearTimeout(id)
 },[previous])
 return <>
  <div className="paperFrame" aria-busy={current?.src!==wanted&&!error}>
   {previous&&<img crossOrigin={shared?undefined:"anonymous"} key={previous.url} className="lastPrint" src={previous.url} alt="" aria-hidden="true"/>}
   {current&&<img crossOrigin={shared?undefined:"anonymous"} key={current.url} className={previous?(pages.direction>0?'nextPrint':'priorPrint'):''}
    src={current.url} alt={title+' '+(current.index+1)}/>}
   {!current&&!error&&<em>Opening photo…</em>}
   {error===wanted&&<button className="retryPrint" onClick={()=>again(n=>n+1)}>Reload photo</button>}
  </div>
  {count>1&&<div className="pageButtons">
   <button aria-label="Previous photo" onClick={()=>turn(-1)}>◀</button>
   <span aria-live="polite">{(current?.index??0)+1} / {count}</span>
   <button aria-label="Next photo" onClick={()=>turn(1)}>▶</button>
  </div>}
 </>
}
