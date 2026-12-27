const assert=require('node:assert/strict')
const h=require('fs').readFileSync('TacVeZar-v362.html','utf8')
const {game,act,computer}=Function(h.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act,computer}')()
for(let n=0;n<900;n++){
 let s=game()
 for(let a=0;a<2500&&s.phase!=='end';a++){
 let cmd=computer(s,n%3)
 if(!cmd){assert(s.move||s.f);(s.move||s.f).at=0;cmd='tick'}
 act(s,s.t,cmd)
 }
 assert.equal(s.phase,'end')
 assert.equal(s.weather.length,Math.floor(s.r/5))
 assert.equal(new Set(s.weather).size,s.weather.length)
 for(let i of [0,1])for(let list of [s.missions[i],s.badges[i]])assert.equal(list.length,new Set(list).size)
 let old=JSON.stringify(s.badges)
 act(s,0,'again');act(s,1,'again')
 assert.equal(JSON.stringify(s.badges),old)
 assert.deepEqual(s.missions,[[],[]]);assert.deepEqual(s.weather,[])
}
console.log('900 AI matches, events, rewards & series OK')
