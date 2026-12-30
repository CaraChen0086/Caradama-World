import Fullscreen from './Fullscreen'
import React from 'react'
import {createRoot} from 'react-dom/client'
import {openBook,shared} from './library'
import './style.css'

const root=createRoot(document.getElementById('root')!)
async function boot(){
 try{
  await openBook()
  const {default:App}=await import('./ui')
  root.render(<React.StrictMode><App/><Fullscreen/></React.StrictMode>)
 }catch{
  root.render(<main className="unlock"><section><h1>The Story of Us</h1>
   <p>{shared?'Please open the complete invitation link, including the part after #.':'Couldn’t load the game.'}</p>
   <button onClick={()=>location.reload()}>Try again</button></section></main>)
 }
}
if(shared)window.addEventListener('hashchange',()=>location.reload())
void boot()
