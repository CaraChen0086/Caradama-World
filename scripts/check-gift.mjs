// Exercise the browser reader against each encrypted release file without printing the invitation.
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import {join} from 'node:path'
import {strict as assert} from 'node:assert'
import {transpile,ModuleKind,ScriptTarget} from 'typescript'
import {randomBytes} from 'node:crypto'
const key=readFileSync('.private/invitation.key')
const base='work/gift'
const reader=transpile(readFileSync('src/library.ts','utf8'),{module:ModuleKind.CommonJS,target:ScriptTarget.ES2022})
function client(token){
 const m={}
 const read=async path=>new Response(readFileSync(join(base,path)))
 new Function('exports','__GIFT__','__COVER__','__LOCAL_PROFILE__','fetch','location','document',reader)(m,true,'',{},read,{hash:'#'+token},{documentElement:{style:{setProperty(){}}}})
 return m
}
await assert.rejects(client('').openBook())
await assert.rejects(client(randomBytes(32).toString('base64url')).openBook())
const lib=client(key.toString('base64url'))
await lib.openBook()
const spring=await Promise.all([...new Set(lib.profile.malvern.map(d=>d.date))].map(date=>lib.springPhotos(date)))
const fall=await lib.autumnDays()
let count=0
for(const f of [...spring.flat(),...fall.flatMap(d=>d.photos)]){
 const url=await lib.picture(f)
 const bytes=new Uint8Array(await (await fetch(url)).arrayBuffer())
 assert.equal(bytes[0],255);assert.equal(bytes[1],216)
 URL.revokeObjectURL(url)
 count++
}
assert(count>0)
assert.equal(readdirSync(join(base,'book')).length,count+2)
for(const name of readdirSync(base,{recursive:true})){
 const path=join(base,name)
 if(!/\.(css|js|html|png|bin|txt)$/.test(path))continue
 const data=readFileSync(path)
 if(data.includes(key)||data.includes(key.toString('base64url')))throw Error('Key found in published files')
 if(name.endsWith('.js')||name.endsWith('.css')){
  const txt=data.toString()
  assert(!txt.includes('127.0.0.1:518'))
  for(const m of txt.matchAll(/assets\/[a-z\-]+\.png/g))assert(existsSync(join(base,m[0])),m[0])
  for(const line of [...lib.profile.finale,...Object.values(lib.profile.meetings??{})])if(line&&txt.includes(line))throw Error('Unsealed story')
 }
}
console.log('Invitation check passed, verified',count,'protected photos and asset references.')
