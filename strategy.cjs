const assert=require('assert/strict'),h=require('fs').readFileSync('TacVeZar-v451.html','utf8')
const {game,act,truce}=Function(h.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act,truce}')()
for(let answer of ['accept','decline']){
 let s=game();s.phase='roll';act(s,0,'stance1');assert.equal(s.stance,1)
 act(s,0,'pact1');act(s,1,answer);assert.equal(truce(s,0,1),answer==='accept')
 s.tiles[1]='ev';s.owners[1]={i:1,l:1};s.p[1].pos=1
 let g=s.p[0].g
 s.phase='move';s.move={at:0};s.die=1;act(s,0,'tick')
 if(answer==='accept'){
 assert(!s.f);assert.equal(s.p[0].g,g);assert.equal(s.stance,0)
 s.r=3;assert(truce(s,1,0));s.t=1;s.phase='ev';act(s,1,'pass');if(s.phase==='perk')act(s,1,'perk'+s.options[0]);assert(!truce(s,0,1))
 }else assert(s.f)
}
for(let rule of [0,1,2,3]){
 let s=game({rule});s.t=1;s.phase='ev';s.r=10
 if(rule===2)for(let x of s.regions.slice(0,2).flat())s.owners[x]={i:0,l:1}
 if(rule===3)s.p[0].w=5
 act(s,1,'pass');assert.equal(s.phase,rule?'end':'roll');if(rule>=2)assert.equal(s.winner,0)
}
