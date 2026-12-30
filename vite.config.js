import fs from 'node:fs'
export default ({mode})=>{
 const gift=mode==='gift'
 const expected=['malvern','autumn','finale']
 const data=!gift&&expected.every(k=>fs.existsSync('src/data/'+k+'.json'))
  ? Object.fromEntries(expected.map(k=>[k,JSON.parse(fs.readFileSync('src/data/'+k+'.json','utf8'))]))
  : JSON.parse(fs.readFileSync('src/example.json','utf8'))
 if(!gift&&fs.existsSync('src/data/meetings.json'))data.meetings=JSON.parse(fs.readFileSync('src/data/meetings.json','utf8'))
 return {
  base:'./',
  define:{__GIFT__:gift,__LOCAL_PROFILE__:JSON.stringify(data),__COVER__:JSON.stringify(!gift&&fs.existsSync('public/assets/title.png')?'./assets/title.png':'./assets/mainland.png')},
  server:{host:'127.0.0.1',fs:{deny:['.env','.env.*','*.{crt,pem,key}','**/.git/**','**/photo-inbox/**','**/.albums/**','**/.private/**','**/outputs/**','**/work/**','**/.venv/**']},watch:{ignored:['**/photo-inbox/**','**/.albums/**','**/.private/**','**/outputs/**','**/work/**','**/.venv/**']}},
  build:{outDir:gift?'work/gift':'dist',emptyOutDir:true,copyPublicDir:!gift}
 }
}
