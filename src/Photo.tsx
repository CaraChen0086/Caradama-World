import {useEffect,useState} from 'react'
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
