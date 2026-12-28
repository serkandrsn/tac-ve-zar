const fs=require('fs'),assert=require('node:assert/strict')
const {game,act,computer}=Function(fs.readFileSync('TacVeZar-v456.html','utf8').split('<script id="engine">')[1].split('</script>')[0]+';return {game,act,computer}')()
for(let n of [2,3,4])for(let map of [0,1,2])for(let m=0;m<30;m++){
let s=game({count:n,map,bots:n-1})
assert.equal(s.tiles.length,42);assert.equal(s.homes.length,n)
for(let a=0;a<3500&&s.phase!=='end';a++){
 let k=computer(s,m%3)
 if(!k){assert(s.f||s.move);(s.f||s.move).at=0;k='tick'}
 act(s,s.t,k)
 assert(s.p.every(x=>[x.hp,x.g,x.c,x.pos].every(Number.isFinite)))
}
assert.equal(s.phase,'end')
act(s,0,'again');assert.equal(s.match,2);assert.equal(s.cfg.count,n)
}
let s=game({count:4});s.phase='roll';s.owners[5]={i:0,l:2}
act(s,0,'sell-5-3-240');act(s,1,'accept');assert.equal(s.owners[5].i,0);act(s,3,'accept');assert.equal(s.owners[5].i,3);assert.equal(s.t,0);assert.equal(s.p[3].g,160);assert.equal(s.p[0].g,640)
s.phase='move';s.die=1;s.move={at:0};s.p[3].pos=1;act(s,0,'tick');assert.equal(s.f.target,3);s.f.y=1;s.f.at=0;act(s,0,'tick');s.f.at=0;act(s,0,'tick');assert.equal(s.t,1);assert.equal(s.p[3].hp,0);assert.equal(s.p[3].down456,3)
console.log('270 matches, trade and turn order OK')
