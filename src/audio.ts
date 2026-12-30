import type {FriendId} from './game/companions'
const key='story-of-us-v1'
export const save={version:1,music:35,effects:55,mute:false,seen:[] as string[],found:[] as FriendId[],follow:null as FriendId|null}
try{Object.assign(save,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
export function persist(){try{localStorage.setItem(key,JSON.stringify(save))}catch{}}
let ctx:AudioContext,bus:GainNode,i=0
let theme='title',quietMix=false
let timer:number|undefined
let report:(playing:boolean)=>void=()=>{}
function playbackState(){
 const running=ctx?.state==='running'
 report(running)
 if(running&&timer===undefined){
  tick()
  timer=window.setInterval(tick,480)
 }else if(!running&&timer!==undefined){
  window.clearInterval(timer)
  timer=undefined
 }
}

export function mix(scene:string,quiet=false){
 if(scene!==theme)i=0
 theme=scene;quietMix=quiet
 if(bus)bus.gain.setTargetAtTime(save.mute?0:save.music*(quiet?.002:.01),ctx.currentTime,.25)
}
function note(n:number,length:number,fx=false){
 if(ctx?.state!=='running'||save.mute)return
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
 o.frequency.value=440*2**((n-69)/12)
 o.connect(g).connect(fx?ctx.destination:bus)
 g.gain.setValueAtTime(0,t)
 g.gain.linearRampToValueAtTime(fx?save.effects*.0007:.105,t+.035)
 g.gain.exponentialRampToValueAtTime(.0001,t+length)
 o.start();o.stop(t+length)
}
export function chime(){
 if(ctx?.state!=='running'||save.mute)return
 for(const [i,n] of [76,83,88,92].entries()){
  window.setTimeout(()=>note(n,.45,true),i*85)
 }
}
export function click(){note(79,.22,true)}
export function start(){
 try{
  if(!ctx||ctx.state==='closed'){
   ctx=new AudioContext()
   bus=ctx.createGain();bus.connect(ctx.destination)
   bus.gain.value=0;mix(theme,quietMix)
   ctx.onstatechange=playbackState
  }
  playbackState()
  if(ctx.state!=='running')void ctx.resume().then(playbackState,playbackState)
 }catch{report(false)}
}

// A fresh tab may need its first user gesture before Web Audio can run.
export function welcome(onPlayback:(playing:boolean)=>void){
 report=onPlayback
 const recover=()=>{if(!document.hidden&&ctx?.state!=='running')start()}
 const events=['pointerdown','pointerup','keydown','touchend','click','pageshow','focus','visibilitychange']
 events.forEach(name=>window.addEventListener(name,recover,true))
 start()
 return ()=>{
  report=()=>{}
  events.forEach(name=>window.removeEventListener(name,recover,true))
 }
}

function tick(){
 if(ctx?.state!=='running'||save.mute)return
 if(theme==='midnight'){
 const measure=Math.floor(i/8)%8,beat=i++%8
 const chord=[[48,55,64],[47,55,62],[45,52,60],[41,48,57],[48,55,64],[45,52,60],[41,48,57],[43,50,59]][measure]
 const melody=[[76,79,81,79],[74,71,67,0],[72,76,79,76],[69,0,67,65],[64,67,72,76],[79,76,72,69],[72,69,67,64],[62,67,71,0]][measure]
 if(beat===0)note(chord[0],5)
 if(beat%2)note(chord[beat===3?2:1],2.9)
 else if(melody[beat/2]){note(melody[beat/2],3.3);note(chord[2],2.4)}
 return
 }
 const root=[48,43,45,41][Math.floor(i/8)%4]
 if(i%8===0)note(root,4)
 const pattern=theme==='map'?[12,19,24,19,26,24,19,14]:theme==='game'?[19,12,14,19,24,19,14,12]:[12,19,26,31,26,19,24,19]
 note(root+pattern[i++%8],2.7)
 }
