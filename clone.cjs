const h=require('fs').readFileSync('TacVeZar-v362.html','utf8'),assert=require('assert/strict')
const {game,act}=Function(h.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act}')()
let count=0
for(let i of [0,1])for(let pos of [11,32])for(let same of [false,true])for(let role=0;role<6;role++)for(let win of [false,true])for(let special of [false,true]){
 let s=game(),p=s.p[i],q=s.p[1-i]
 Object.assign(q,{pos:same?pos:9,hp:67,h:130,role,def:5,a:23,bag:[1,4],worn:[1,4],perks:[0,1],w:3,lvl:3})
 p.pos=pos-1;p.hp=win?100:5;p.a=win?70:10;s.t=i;s.phase='move';s.die=1;s.move={at:0}
 const before=structuredClone(q)
 function tick(){if(s.f)s.f.at=0;act(s,i,'tick')}
 tick();assert.deepEqual(s.f.clone,q);assert.notEqual(s.f.clone.bag,q.bag)
 assert.equal(s.f.y,67);assert.equal(s.f.max[1],130);assert.equal(s.f.b,23)
 if(special)act(s,i,'skill')
 let rng=Math.random;Math.random=()=>.8
 tick();assert.equal(s.f.y,Math.max(0,67-Math.round((p.a*(special?2:1)-5)*(role===1?.85:1))))
 while(s.f){assert.deepEqual(q,before);tick()}
 Math.random=rng;before.g+=role===3?42:35
 assert.deepEqual(q,before);assert.equal(p.pos,win?pos:i*21);assert.equal(p.w,win?1:0)
 count++
}
console.log(count,'clone scenarios OK')
