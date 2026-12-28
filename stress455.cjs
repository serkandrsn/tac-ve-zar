const fs=require('fs'),assert=require('node:assert/strict')
const {game,act,computer}=Function(fs.readFileSync('src/engine/rules.js','utf8')+';return {game,act,computer}')()
let peak=0,ev=0,steps=0,used=[],begin=Date.now()
for(let i=0;i<200;i++){
 const s=game({count:4,bots:3,map:i%7,rule:i%4})
 for(let j=0;j<1800&&s.phase!=='end';j++){
 let key=computer(s,2)
 if(!key){(s.f||s.move).at=0;key='tick'}
 act(s,s.t,key);steps++
 }
 assert.equal(s.phase,'end')
 peak=Math.max(peak,Buffer.byteLength(JSON.stringify(s)))
 ev=Math.max(ev,s.events.length)
 if(i%50===49){global.gc?.();used.push(Math.round(process.memoryUsage().heapUsed/1024))}
}
console.log({steps,ms:Date.now()-begin,maxBytes:peak,maxEvents:ev,heapKB:used})
