// Build on the owner's computer. No password or key is stored in the published tree.
import {readFileSync,writeFileSync,mkdirSync,copyFileSync,existsSync} from 'node:fs'
import {createCipheriv,randomBytes} from 'node:crypto'
import {join,basename} from 'node:path'
const read=p=>JSON.parse(readFileSync(p,'utf8'))
const dest='work/gift'
const dir=join(dest,'book')
mkdirSync(dir,{recursive:true})
mkdirSync('.private',{recursive:true,mode:0o700})
const localKey='.private/invitation.key'
if(!existsSync(localKey))writeFileSync(localKey,randomBytes(32),{flag:'wx',mode:0o600})
const key=readFileSync(localKey)
if(key.length!==32)throw Error('Invalid local key')
const pack=(bytes,name=randomBytes(16).toString('hex'))=>{
 const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',key,iv)
 cipher.setAAD(Buffer.from(name))
 const ciphertext=Buffer.concat([iv,cipher.update(bytes),cipher.final(),cipher.getAuthTag()])
 writeFileSync(join(dir,name+'.bin'),ciphertext,{flag:'wx'})
 return name
}
const profile={
 malvern:read('src/data/malvern.json').map(({id,date,title})=>({id,date,title})),
 autumn:read('src/data/autumn.json'),
 meetings:read('src/data/meetings.json'),
 finale:read('src/data/finale.json')
}
const allowed=new Set(profile.malvern.map(m=>m.date))
const spring={}
for(const {date,id} of read('.albums/index.json')){
 if(!allowed.has(date)||!/^[0-9a-f]{64}$/.test(id))continue
 const bytes=readFileSync(join('.albums',date,id+'.jpg'))
 ;(spring[date]??=[]).push(pack(bytes))
}
const skip=new Set(['DSC05979.jpeg','DSC05980.jpeg','IMG_2184.jpeg','IMG_2189.jpeg'])
const fall=[]
const rows=read('.albums/balt/days.json')
for(const day of [...Object.keys(profile.autumn),'12-31']){
 const date='2025-'+day
 const playable=rows.filter(r=>r.date===date&&basename(r.name)===r.name&&!skip.has(r.name))
 if(day==='12-31')playable.sort((a,b)=>Number(b.name==='IMG_2181.jpeg')-Number(a.name==='IMG_2181.jpeg'))
 const photos=playable.map(r=>pack(readFileSync(join('.albums/balt','image'+r.name))))
 if(photos.length)fall.push({date,photos,events:[]})
}
const cover=pack(readFileSync('public/assets/title.png'))
pack(Buffer.from(JSON.stringify({profile,cover,spring,fall})),'index')
for(const art of ['adam-trail','aquarium','garage','fridge','magnets','orchard','cara-looks','autumn','beehive','cabin','drive','evening','goldnight','home','island','mainland','paths','river','rooms','town']){
 copyFileSync('public/assets/'+art+'.png',join(dest,'assets',art+'.png'))
}
for(const sheet of ['mountain','homestead','outfit','craft','field','sport','keepsakes']){
 const name='dream-'+sheet+'.webp'
 copyFileSync(join('public/assets',name),join(dest,'assets',name))
}
writeFileSync(join(dest,'.nojekyll'),'')
writeFileSync(join(dest,'robots.txt'),'User-agent: *\nDisallow: /\n')
console.log('Protected pictures:',Object.values(spring).flat().length,fall.flatMap(d=>d.photos).length)
