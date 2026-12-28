const fs=require('fs'),assert=require('node:assert/strict')
const h=fs.readFileSync(fs.readdirSync('.').find(n=>n.endsWith('.html')),'utf8')
const {game,act,roles,paths,fort,landCost,sets,slots,artifact,talents,form,computer,points,drawItem,stone,crest,mastery}=Function(h.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act,roles,paths,fort,landCost,sets,slots,artifact,talents,form,computer,points,drawItem,stone,crest,mastery}')()
let s,p,q
function go(k){act(s,s.t,k)}
function init(r=0){s=game();go('class'+r);go('class1');[p,q]=s.p}
function tick(){(s.move||s.f).at=0;go('tick')}
function move(n){s.phase='move';s.move={at:0};s.die=1;p.pos=n-1;tick()}
assert.equal(roles.length,12);assert.equal(new Set(paths.flat()).size,36)
for(let r=0;r<12;r++)for(let n=0;n<3;n++){
 init(r);go('path0');assert.equal(p.path,undefined)
 p.lvl=5;go('path'+n);go('path'+((n+1)%3));assert.equal(p.path,n)
 move(11);let other=structuredClone(q);go('ultimate');assert(p.spent);let old=JSON.stringify(s);go('ultimate');assert.equal(JSON.stringify(s),old)
 go('cast');tick();assert.equal(p.g,r===3?440:260);assert.deepEqual(q,other);assert(Number.isFinite(s.f.y))
}
console.log('36 paths, 12 ultimates and clone isolation OK')
init();p.g=3000;go('firm');go('invest');go('insure')
let [a,b]=s.regions[0];assert.equal(landCost(s,b),180);s.owners[a]={i:0,l:1};assert(landCost(s,b)>180)
s.owners[s.regions[1][0]]={i:0,l:1};go('route');assert(p.route)
go('lend1');go('accept');assert.equal(q.borrow.due,220)
for(let j=0;j<8;j++){s.phase='ev';s.p[s.t].pos=0;go('pass');if(s.phase==='perk')go('perk'+s.options[0])}
assert(!q.borrow&&!p.deposit);assert(s.events.some(e=>e.text.includes('Vergi')))
init();p.g=6000
for(let j=0;j<11;j++)go('fort')
assert.equal(fort(p),10)
for(let n=0;n<9;n++)go('plan'+n)
assert.equal(p.buildings.length,9)
q.pos=22;q.buildings=[0,1,2,3];move(21);assert.equal(p.hp,85);assert.equal(s.f.y,113);assert.equal(s.f.b,19)
s.f.y=0;tick();assert.equal(q.c,47)
console.log('Loan, tax, deposit, routes, fort and siege OK')
init();p.g=1000;go('chart');assert.equal(p.g,850);s.run.rooms[0]=2;go('deeper');s.f.y=0;tick();const found=s.run.gold;go('leave');assert.equal(p.g,850+found)
init();p.a=1000;go('chart');let stage=false
for(let j=0;j<40&&s.run;j++){if(s.f){tick();if(s.f?.stage)stage=true}else go('deeper')}
assert(!stage&&!s.run&&p.bossWin&&(p.artifacts||[]).length<=1)
init();go('insure');go('chart');s.run.rooms[0]=2;go('deeper');s.f.x=0;tick();assert(!s.run&&!p.insured);assert.equal(p.g,152);assert.equal(p.refund456,38)
assert.equal(talents.length,156);assert.equal(new Set(talents).size,156);assert.equal(sets.length*slots.length,110)
for(let j=0;j<30;j++)artifact(p)
assert.equal(new Set(p.artifacts).size,30)
init();drawItem(p);p.pack[0].on=false;p.pack[0].rank=1;p.pack.push(structuredClone(p.pack[0]));p.g=400;s.phase='roll';s.t=0
go('fuse-0-1');assert.equal(p.pack.length,1);assert.equal(p.pack[0].rank,2);go('gem-0-1');go('put-0');assert.equal(stone(p,1),3)
p.lvl=4;p.runes=[0,2];assert.equal(form(p),'Grifon');p.perks=[72];p.w=2;assert.equal(form(p),'Ejder')
console.log('Dungeon, insured defeat, 156 talents, 110 equipment types, 30 relics, gems, fusion, forms OK')
let totals=[0,0],w=0,cap=[0,0]
for(let n=0;n<700;n++){
 s=game({map:n%7})
 for(let j=0;j<3000&&s.phase!=='end';j++){let k=computer(s,1);if(k)go(k);else tick()}
 assert.equal(s.phase,'end')
 if(s.winner>=0){w++;points(s,s.winner).forEach((v,i)=>{totals[i]+=v;cap[i]+=v===500})}
}
console.log('Winners',w,'means',totals.map(x=>x/w),'caps',cap)


