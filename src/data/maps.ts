export type Area='home'|'cara'|'street'|'adam'|'shops'|'river'|'park'
type Rect=[number,number,number,number]
type Tile={x:number,y:number,frame:number,paths:Rect[]}
export const width=1720,height=862
export const maps:Record<Area,Tile>={
 adam:{x:0,y:0,frame:1,paths:[[96,165,300,234],[102,205,228,433],[64,318,203,442],[171,413,320,490],[208,229,281,264],[182,475,218,550]]},
 home:{x:460,y:0,frame:0,paths:[[48,255,630,480],[617,342,714,391],[112,472,623,507],[361,476,437,548]]},
 cara:{x:1320,y:0,frame:0,paths:[[114,165,285,221],[115,207,235,422],[65,302,186,446],[162,394,330,495],[265,411,340,446],[182,475,218,550]]},
 street:{x:0,y:596,frame:0,paths:[[25,160,425,186],[214,119,234,177],[177,176,218,256],[46,181,168,205],[119,198,168,243],[312,176,379,198],[367,188,421,239]]},
 river:{x:440,y:596,frame:2,paths:[[-25,138,426,162],[38,155,115,171],[180,154,212,253],[25,188,377,204],[27,236,375,256],[208,159,375,168],[125,124,143,151],[213,126,239,144]]},
 park:{x:880,y:596,frame:3,paths:[[-25,141,425,166],[116,111,142,159],[176,145,211,256],[61,184,187,230],[109,160,161,205],[215,138,331,152],[180,233,370,258],[365,150,390,252]]},
 shops:{x:1320,y:596,frame:1,paths:[[-25,160,380,184],[83,139,120,177],[198,139,232,180],[286,143,335,172],[170,175,207,258],[206,241,235,255]]}
}
export const streets=[420,860,1300]
// Cross the garden below the pond and enter both living rooms clear of furniture.
export const gardenY=429
export const gardenPaths:Rect[]=[[308,gardenY-16,860,gardenY+16],[860,gardenY-16,1400,gardenY+16]]
const paths:Rect[]=[...gardenPaths,[18,538,1702,590],...streets.map((x):Rect=>[x-17,570,x+17,846])]
for(const tile of Object.values(maps)){
 for(const [l,t,r,b] of tile.paths)paths.push([tile.x+l,tile.y+t,tile.x+r,tile.y+b])
}
export function walkable(x:number,y:number){
 return paths.some(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b)
}

// Shortest walk to a sparkle, using the same collision map as keyboard movement.
type Point={x:number,y:number}
export function routeTo(start:Point,goal:Point,canEnter=walkable){
 const step=6
 const queue=[{x:start.x,y:start.y,parent:-1}]
 const visited=new Set<number>()
 for(let i=0;i<queue.length;i++){
  const {x,y}=queue[i]
  if(Math.hypot(goal.x-x,goal.y-y)<9){
   const path:Point[]=[]
   for(let j=i;j>0;j=queue[j].parent)path.push(queue[j])
   return path.reverse()
  }
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){
   const nx=x+u*step,ny=y+v*step,key=Math.round(ny)*width+Math.round(nx)
   if(visited.has(key)||!canEnter(nx,ny))continue
   if(u&&v&&(!canEnter(nx,y)||!canEnter(x,ny)))continue
   visited.add(key)
   queue.push({x:nx,y:ny,parent:i})
  }
 }
 return []
}
