const html=require('fs').readFileSync('TacVeZar-v454.html','utf8'),assert=require('assert/strict')
const {game,act,clash}=Function(html.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act,clash}')()
function encounter(id,final=false){
 const s=game(),p=s.p[0]
 const x=Number(Object.keys(s.beasts)[0])
 s.beasts[x]=id;p.pos=x-1;s.phase='move';s.die=1;s.move={at:0}
 act(s,0,'tick');assert.equal(s.f.species,id)
 if(final)s.run={depth:5,gold:100}
 return s
}
function tick(s){s.f.at=0;act(s,0,'tick')}
for(let id=0;id<8;id++){
 let s=encounter(id),f=s.f
 f.y=23;f.side=1;tick(s)
 assert.equal(f.y,23);assert(!s.history[0].effects.some(x=>x.includes('Can çalma')))
 s.p[0].a=1000;tick(s);assert.equal(f.y,0);assert.equal(s.history[0].after,0)
 tick(s);assert(!s.f)
}
let s=encounter(7,true),f=s.f,p=s.p[0]
p.role=3;p.a=15;f.y=Math.floor(f.max[1]/2)+1
let initial=f.y,max=f.max[1]
tick(s);assert.equal(f.stage,2);assert.equal(f.max[1],max);assert.equal(f.y,initial-s.history[0].damage)
const remain=f.y;tick(s);assert.equal(f.y,remain)
p.a=1000;tick(s);assert.equal(f.y,0);tick(s);assert(!s.run&&p.bossWin&&s.report451.rows[0][2]>=100)
s=encounter(7);p=s.p[0];p.perks=[70];p.hp=s.f.x=30
clash(s,s.f,p,s.p[1],true,false,20,[])
assert(p.hp>30)
console.log('8 species, no drain or revival, dungeon phase, loot and player lifesteal OK')
