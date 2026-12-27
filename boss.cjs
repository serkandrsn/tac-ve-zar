const h=require('fs').readFileSync('TacVeZar-v362.html','utf8'),assert=require('assert/strict')
const {game,act}=Function(h.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act}')()
for(let n=0;n<100;n++)for(let id of [3,4]){
 let s=game(),p=s.p[0],q=s.p[1]
 assert.equal(Object.values(s.beasts).filter(x=>x>=3).length,2)
 let pos=Number(Object.keys(s.beasts).find(k=>s.beasts[k]===id))
 p.pos=pos-1;s.phase='move';s.die=1;s.move={at:0}
 act(s,0,'tick');assert(s.f.boss);assert.equal(s.f.species,id)
 p.a=1000;s.f.at=0;act(s,0,'tick');s.f.at=0;act(s,0,'tick')
 if(id===4){assert(s.f.revived);assert.equal(s.f.y,35);while(s.f){s.f.at=0;act(s,0,'tick')}}
 assert.equal(p.xp,80);assert.equal(p.g,620);assert(p.bag[0]>=6||p.bag[0]%3>0)
 assert.equal(q.hp,100);assert.equal(q.pos,21)
}
console.log('200 boss checks OK')
