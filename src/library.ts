type Profile={
 malvern:{id:string,date:string,title:string}[]
 autumn:Record<string,[string,string,string]>
 finale:string[]
 meetings?:{home:string,summit:string}
}
type Day={date:string,events:string[],photos:string[]}
type Book={profile:Profile,cover:string,spring:Record<string,string[]>,fall:Day[]}
declare const __LOCAL_PROFILE__:Profile
declare const __GIFT__:boolean
declare const __COVER__:string
export const shared=__GIFT__
export let profile:Profile=__LOCAL_PROFILE__
export let cover:string=__COVER__
export const customCover=shared||__COVER__.endsWith('/title.png')
let book:Book
let key:CryptoKey

async function unpack(file:string,signal?:AbortSignal){
 if(!/^[a-zA-Z0-9_-]+$/.test(file))throw Error('Invalid resource')
 const res=await fetch('./book/'+file+'.bin',{signal})
 if(!res.ok)throw Error('File unavailable')
 const packet=new Uint8Array(await res.arrayBuffer())
 return crypto.subtle.decrypt({name:'AES-GCM',iv:packet.slice(0,12),additionalData:new TextEncoder().encode(file)},key,packet.slice(12))
}
export async function openBook(){
 if(__GIFT__){
  const code=location.hash.slice(1)
  if(!/^[A-Za-z0-9_-]{43}$/.test(code))throw Error('This gift needs the complete invitation link.')
  const raw=Uint8Array.from(atob(code.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0))
  key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt'])
  book=JSON.parse(new TextDecoder().decode(await unpack('index')))
  profile=book.profile
  cover=URL.createObjectURL(new Blob([await unpack(book.cover)],{type:'image/png'}))
 }
 document.documentElement.style.setProperty('--cover','url("'+cover+'")')
}
export function autumnDays(signal:AbortSignal):Promise<Day[]>{
 if(__GIFT__)return Promise.resolve(book.fall)
 return fetch('http://127.0.0.1:5189/album/all',{signal}).then(r=>r.json())
}
export function springPhotos(date:string,signal:AbortSignal):Promise<string[]>{
 if(__GIFT__)return Promise.resolve(book.spring[date]??[])
 return fetch('http://127.0.0.1:5188/album/'+date,{signal}).then(r=>r.json())
}
export async function picture(file:string,signal:AbortSignal){
 const bytes=await unpack(file,signal)
 return URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'}))
}
