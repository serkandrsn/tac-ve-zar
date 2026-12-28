const assert=require('node:assert/strict')
const rng=Object.create(Math)
const {game,act,contractRows454}=Function('Math',require('fs').readFileSync('src/engine/rules.js','utf8')+';return {game,act,contractRows454}')(rng)
function start(count=4,bots=0){
 const s=game({count,bots});s.p.forEach((v,i)=>{v.role=i;v.g=3000});s.phase='roll';return s
}
const items=p=>JSON.stringify([p.bag,p.pack,p.worn,p.artifacts])
let seats=0
for(let count=2;count<=4;count++)for(let bots=0;bots<count;bots++)for(let i=0;i<count;i++){
 const s=start(count,bots),p=s.p[i],before=s.p.map(items)
 s.t=i;act(s,i,'chest');assert.equal(p.bag.length,1);assert.equal(p.pack.length,0)
 s.phase='move';s.tiles[1]='sandık';p.pos=0;s.die=1;s.move={at:0}
 rng.random=()=>.66;act(s,i,'tick');delete rng.random
 assert.equal(s.t,(i+1)%count);assert.equal(p.pack.length,1)
 for(let j=0;j<count;j++)if(i!==j)assert.equal(items(s.p[j]),before[j])
 if(i===count-1){
 assert.equal(s.climate,5);const gold=s.p[0].g,saved=items(p)
 act(s,0,'merchant');act(s,0,'merchant');assert.equal(s.p[0].g,gold-85)
 assert.equal(s.p[0].pack.length,1);assert.equal(items(p),saved)
 }
 seats++
}
{
 const s=start(),p=s.p[0]
 s.regions[0].forEach(x=>s.owners[x]={i:0,l:5,guard:true})
 Object.assign(p,{fort:4,w:5,clear454:true,lvl:7,destroyed:true,moves454:3})
 s.p[1].moves454=3;act(s,1,'claim-8');assert.equal(s.p[1].pack.length,0)
 act(s,0,'mort-'+s.regions[0][0]);act(s,0,'mort-'+s.regions[0][0])
 act(s,0,'mort-'+s.regions[0][0])
 for(const t of contractRows454(s,0)){
 assert(t.ready,t.title)
 act(s,0,'claim-'+t.n);act(s,0,'claim-'+t.n)
 assert.equal(p.pack.length,1+t.n);assert.equal(p.pack.at(-1).rank,t.rank)
 assert(!p.pack.at(-1).on&&!p.pack.at(-1).curse)
 }
 p.w++;p.moves454=6
 act(s,0,'claim-8');act(s,0,'claim-9');assert.equal(p.pack.length,12)
 p.moves454=9;act(s,0,'claim-8');assert(contractRows454(s,0)[8].ready)
 p.pack.pop();act(s,0,'claim-8');assert.equal(p.claims454[8],3)
 assert.equal(s.p[1].pack.length,0)
 const prize=p.pack[0]
 act(s,0,'give-0-1');act(s,1,'accept')
 assert.equal(p.pack.length,11);assert.equal(s.p[1].pack[0],prize)
 assert.deepEqual(s.events.at(-1).people,[0,1])
}
{
 const s=start(),x=s.regions[0][0];s.owners[x]={i:0,l:1}
 act(s,0,'guard-'+x);act(s,0,'build-'+x);assert.equal(s.owners[x].l,2)
 act(s,0,'mort-'+x);s.used=false;act(s,0,'build-'+x);assert.equal(s.owners[x].l,2)
 act(s,0,'mort-'+x);s.p[0].pos=x;s.phase='ev';act(s,0,'buy')
 assert.equal(s.owners[x].l,3);assert(s.owners[x].guard)
 act(s,1,'raidland-'+x);assert.equal(s.owners[x].l,2);assert.deepEqual(s.events.at(-1).people,[1,0])
 s.p[1].pos=x;s.phase='ev';act(s,1,'pay')
 assert.deepEqual(s.events.find(e=>e.text.includes('kira ödedi')).people,[1,0])
}
console.log('OK',seats,'seats, store, loot, trader, claims, trade, property management and rent')
