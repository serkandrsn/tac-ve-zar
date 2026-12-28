const assert=require('node:assert/strict'),fs=require('fs')
const engine=fs.readFileSync('TacVeZar-v456.html','utf8').split('<script id="engine">')[1].split('</script>')[0]
let seed=454
const rng=Object.create(Math)
rng.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const {game,act,computer,contractRows454}=Function('Math',engine+';return {game,act,computer,contractRows454}')(rng)
let games=0,actions=0,loot=0
const seen=new Set()
for(let count=2;count<=4;count++)for(let bots=0;bots<count;bots++)for(let map=0;map<7;map++)for(let rule=0;rule<4;rule++)for(let level=0;level<3;level++){
 const s=game({count,bots,map,rule,level})
 assert.equal(s.humans,count-bots)
 assert.equal(s.cfg.map,map);assert.equal(s.cfg.rule,rule)
 for(let n=0;n<1500&&s.phase!=='end';n++){
 const i=s.t,p=s.p[i]
 assert(!p.out)
 let k=computer(s,level)
 if(!k){assert(s.move||s.f);(s.move||s.f).at=0;k='tick'}
 seen.add(k.split(/[0-9|-]/)[0])
 const before=s.p.map(v=>[v.bag.length,v.pack.length,v.artifacts?.length||0])
 act(s,i,k);actions++
 for(const [j,v] of s.p.entries()){
 assert(Number.isFinite(v.g+v.hp+v.h+v.a+v.c));assert(v.pack.length<=12&&v.bag.length<=8)
 assert(v.worn.every(b=>b<0||v.bag.includes(b)))
 const on=v.pack.filter(x=>x.on).map(x=>x.slot)
 assert.equal(on.length,new Set(on).size);for(const slot of on)assert(!(v.worn[slot]>=0))
 let delta=v.bag.length+v.pack.length+(v.artifacts?.length||0)-before[j].reduce((a,b)=>a+b)
 if(delta>0){loot+=delta;assert.equal(i,j,'Reward credited to a different player: '+k)}
 }
 }
 assert.equal(s.phase,'end',JSON.stringify([s.cfg,s.r,s.t,s.phase,computer(s,level)]))
 for(let j=0;j<count;j++){
 const book=s.ledger453?.[j];assert.equal(s.p[j].g,400+(book?.in||0)-(book?.out||0))
 }
 games++
}
console.log({games,actions,loot,commands:[...seen].sort().join(',')})
