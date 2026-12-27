const fs=require('fs'),assert=require('assert/strict'),{game,act,playAction}=Function(fs.readFileSync('src/engine/rules.js','utf8')+';return {game,act,playAction}')()
let runs=0,high=0,clump=0,bossNear=0,uneven=0
for(let count=2;count<=4;count++)for(let map=0;map<7;map++){
 const seen=new Set()
 for(let i=0;i<100;i++){
 let s=game({count,map});assert.equal(s.tiles.length,42)
 const arcs=s.homes.map(h=>{let a=[];for(let x=h+1;x<42&&!s.homes.includes(x);x++)a.push(s.tiles[x]);return a})
 for(let t of new Set(s.tiles)){
 let freq=arcs.map(a=>a.filter(x=>x===t).length);assert(Math.max(...freq)-Math.min(...freq)<=1)
 let e=arcs.map(a=>a.slice(0,6).filter(x=>x===t).length)
 if(Math.max(...e)-Math.min(...e)>1)uneven++
 if(['ev','canavar'].includes(t))high=Math.max(high,Math.max(...e)-Math.min(...e))
 }
 if(arcs.some(a=>a.some((t,j)=>t===a[j+1]&&t===a[j+2])))clump++
 if(s.homes.some(h=>[1,2,3].some(n=>s.tiles[n+h]==='canavar'&&s.beasts[n+h]>=3)))bossNear++
 seen.add(s.tiles.join());runs++
 }
 assert(seen.size>96)
}
console.log({runs,high,clump,bossNear,uneven})
assert.equal(clump+uneven+high,0)
