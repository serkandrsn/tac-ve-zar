const html=require('fs').readFileSync('TacVeZar-v362.html','utf8'),assert=require('assert/strict')
const {game,act}=Function(html.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act}')()
for(let i of [0,1])for(let pos=0;pos<42;pos++)for(let d=1;d<=6;d++)for(let same of [true,false])for(let win of [true,false]){
 let s=game(),p=s.p[i],q=s.p[1-i],tile=s.tiles[pos]
 assert.equal(s.tiles.length,42);assert.equal(s.tiles.filter(x=>x==='arena').length,2)
 assert.equal(s.tiles[11], 'arena');assert.equal(s.tiles[32], 'arena')
 s.t=i;p.pos=(pos+42-d)%42;q.pos=same?pos:(pos+7)%42
 let old=q.pos
 s.phase='move';s.move={at:0};s.die=d
 let tick=()=>{if(s.f)s.f.at=0;act(s,i,'tick')}
 tick();assert.equal(p.pos,pos)
 if(tile==='arena')assert(s.f.clone&&!s.f.duel);else if(same)assert(s.f.duel)
 else if(tile==='canavar')assert.equal(s.f.type,'canavar')
 else if(tile==='ev'){s.owners[pos]={i:1-i,l:1};act(s,i,'battle');assert(!s.f.duel)}
 else if(tile==='kale'&&pos!==i*21)assert.equal(s.f.type,'kuşatma')
 else assert(!s.f)
 if(!s.f)continue
 let duel=s.f.duel
 if(win)s.f.y=1;else{s.f.x=1;s.f.side=1-i}
 if(s.f.species===4)s.f.revived=true;tick();tick()
 assert.equal(q.pos,old);assert.equal(p.pos,win?pos:21*i)
 assert.equal(q.hp,duel&&win?50:100)
 if(!win)assert.equal(p.hp,50)
}
console.log('2016 cases OK')
