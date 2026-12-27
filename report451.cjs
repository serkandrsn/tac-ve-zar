const fs=require('fs'),assert=require('node:assert/strict')
const {game,act,playAction}=Function(fs.readFileSync('src/engine/rules.js','utf8')+';return {game,act,playAction}')()
for(let count=2;count<=4;count++){
 let s=game({count});s.phase='roll'
 s.raid={hp:1,hits:s.p.map((p,i)=>i+1)}
 const start=s.p.map(p=>p.g)
 playAction(s,0,'raid')
 assert.equal(s.cue361.kind,'boss');assert.equal(s.cue361.report.rows.length,count)
 s.cue361.report.rows.forEach(([name,dmg,gold],i)=>{
 assert.equal(name,s.names[i]);assert.equal(dmg,i?i+1:2);assert.equal(s.p[i].g-start[i],gold)
 })
 for(let i=0;i<count;i++){
 s=game({count});s.t=i
 let pos=Number(Object.keys(s.beasts).find(k=>s.beasts[k]===3))
 s.p[i].pos=pos-1;s.phase='move';s.die=1;s.move={at:0}
 act(s,i,'tick');const hp=s.f.y;s.p[i].a=1000
 for(let j=0;j<2;j++){s.f.at=0;playAction(s,i,'tick')}
 const report=s.cue361.report
 assert.equal(report.rows[0][0],s.names[i]);assert.equal(report.rows[0][1],hp);assert.equal(report.rows[0][2],220)
 assert(report.loot.length>=2);assert.equal(report.name,report.rows[1][0])
 assert.equal(s.cue361.until-s.cue361.start,5700)
 }
}
console.log('3 shared boss payouts and 9 individual loot reports OK')
