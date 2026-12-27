const h=require('fs').readFileSync('TacVeZar-v451.html','utf8'),assert=require('assert/strict')
const {game,act,rent,complete}=Function(h.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act,rent,complete}')()
for(let i of [0,1])for(let g of [0,139,140,400]){
 let s=game(),p=s.p[i];s.t=i;s.phase='move';s.move={at:0};s.die=1;s.tiles[p.pos+1]='canavar';p.g=g
 act(s,i,'tick');act(s,1-i,'skill');assert.equal(p.g,g)
 act(s,i,'skill');act(s,i,'skill')
 assert.equal(p.g,g>=140?g-140:g)
 assert.equal(!!s.f.pending,g>=140)
 s.f.at=0;act(s,i,'tick');act(s,i,'skill')
 assert.equal(p.g,g>=140?g-140:g)
}
for(let k of ['long','short','pick1','pick6','pick7']){
 let s=game();s.phase='roll';let p=s.p[0]
 p.g=79;act(s,0,k);assert.equal(s.phase,'roll')
 p.g=400;act(s,0,k)
 if(k==='pick7'){assert.equal(p.g,400);continue}
 assert.equal(p.g,k.startsWith('pick')?220:320)
 assert(k==='long'?s.die>=4:k==='short'?s.die<=3:s.die===Number(k[4]))
}
let s=game(),[a,b]=s.regions[0];assert.equal(s.regions.length,9)
s.owners[a]={i:0,l:2};s.owners[b]={i:0,l:1}
assert.equal(rent(s,a),270);assert.equal(complete(s,0),1)
s.owners[b].i=1;assert.equal(rent(s,a),180);assert.equal(complete(s,0),0)
console.log('Cost, dice, rent OK')
