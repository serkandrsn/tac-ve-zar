const fs=require('fs'),assert=require('node:assert/strict')
const {game,act,migrate455,limit}=Function(fs.readFileSync('src/engine/rules.js','utf8')+';return {game,act,migrate455,limit}')()
function state(count=2,bots=0,rule=0){
 const s=game({count,bots,rule})
 s.phase='roll'
 for(const [n,p] of s.p.entries()){
 p.role=n;p.lvl=8;p.g=413;p.h=121;p.hp=121;p.bag=[0];p.pack=[{slot:3,rank:2,set:0,on:false,plus:0,stat:2}]
 }
 return s
}
function die(s,i=0,x=1,defender=-1){
 const p=s.p[i]
 s.t=i;p.pos=x-1;s.phase='move';s.move={at:0};s.die=1
 if(defender>=0)s.p[defender].pos=x
 s.tiles[x]='canavar';s.beasts[x]=0
 act(s,i,'tick');assert.equal(s.phase,'fight')
 if(defender>=0){assert.ok(s.f.duel);s.f.y=0}else s.f.x=0
 s.f.at=0;act(s,i,'tick')
}
function finish(s){
 assert.equal(s.phase,'roll')
 assert.ok(!s.p[s.t].down456&&!s.p[s.t].out)
 s.phase='kristal';act(s,s.t,'cash')
}
let tests=0
for(let count=2;count<=4;count++)for(let bots=0;bots<count;bots++)for(let rule=0;rule<4;rule++){
 let s=state(count,bots,rule)
 const p=s.p[0]
 p.role=9;p.pet=1;p.perks=[4]
 die(s)
 assert.equal(p.hp,0);assert.equal(p.pos,1);assert.equal(p.g,331);assert.equal(p.down456,3)
 assert.equal(s.ledger453[0].out,82)
 const snapshot=JSON.stringify(s)
 for(const cmd of ['vendor-0','raise-0','roll','chest','forge-0','cashout-0','claim-0','stance1','loan','small','skill','raid','tree1','bid','tick'])act(s,0,cmd)
 for(const cmd of ['lend0','pact0','ally0','give-0-0','swap-g-0-0-0'])act(s,1,cmd)
 assert.equal(JSON.stringify(s),snapshot)
 let turns=0
 while(s.t!==0){
 assert.equal(s.p[0].hp,0);assert.equal(s.p[0].pos,1)
 assert.ok(++turns<15)
 s=JSON.parse(JSON.stringify(s));migrate455(s);finish(s)
 }
 assert.equal(turns,3*(count-1))
 assert.equal(s.events.filter(e=>e.id===0&&e.text.includes('Hamle atlandı')).length,2)
 assert.equal(s.p[0].hp,61);assert.equal(s.p[0].pos,1);assert.ok(!s.p[0].down456)
 act(s,0,'roll');assert.equal(s.phase,'move');tests++
}
{
 const s=state(3)
 die(s,0,1,1);assert.equal(s.t,2);assert.equal(s.p[1].down456,2)
 assert.equal(s.p[1].hp,0);assert.equal(s.p[1].pos,1)
 s.phase='ev';act(s,2,'auction');assert.deepEqual(s.auction.left,[0,2])
}
{
 const s=state()
 s.p[0].insured=true;die(s)
 assert.equal(s.p[0].g,331);assert.equal(s.p[0].refund456,82)
 finish(s);finish(s);assert.equal(s.p[0].hp,0);finish(s)
 assert.equal(s.p[0].hp,61);assert.ok(!s.p[0].refund456);assert.ok(!s.p[0].insured)
}
{
 const s=state()
 die(s);die(s,1,22)
 assert.equal(s.t,0);assert.equal(s.p[0].hp,61);assert.equal(s.p[1].hp,0);assert.equal(s.r,4)
 finish(s);assert.equal(s.p[1].hp,61)
}
{
 const s=state()
 s.r=limit(s);die(s);finish(s);assert.equal(s.phase,'end');assert.equal(s.p[0].hp,0)
}
{
 const s=state()
 s.r=3;s.p[0].lvl=1;s.p[0].xp=99;die(s);assert.equal(s.t,1);assert.equal(s.phase,'roll')
 s.phase='ev';act(s,1,'auction');assert.equal(s.phase,'ev')
}
console.log(tests+' death/restore scenarios + duel, insurance, simultaneous defeats, final round and auction OK')

{
 const s=state(3)
 s.t=0;s.phase='move';s.move={at:0};s.die=1;s.p[1].pos=1
 act(s,0,'tick');assert.ok(s.f.duel)
 s.f.y=0;s.p[1].hp=0;s.f.at=0
 const before=JSON.stringify(s)
 act(s,1,'vendor-0');act(s,1,'raise-0');act(s,1,'cashout-0')
 assert.equal(JSON.stringify(s),before)
 act(s,0,'tick')
 assert.equal(s.p[1].hp,0);assert.equal(s.p[1].down456,2)
 console.log('Fatal hit locks equipment before settlement tick OK')
}
