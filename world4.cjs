const fs=require('fs'),assert=require('assert/strict')
const h=fs.readFileSync('TacVeZar-v454.html','utf8')
const {game,act,hazard4,fort}=Function(h.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act,hazard4,fort}')()
let s
function go(k){act(s,s.t,k)}
function start(){s=game();go('class2|Mavi|321');go('class1');assert.deepEqual(s.p[0].look4,{skin:3,flag:2,crest:1})}
function land(n){s.p[0].pos=n-1;s.die=1;s.move={at:0};s.phase='move';go('tick')}
start();go('ally1');go('accept');assert.equal(s.allies4['0-1'],3)
let pos=s.tiles.indexOf('ev');s.owners[pos]={i:0,l:1};go('guard-'+pos);assert(s.owners[pos].guard)
go('guard-'+pos);assert.equal(s.p[0].g,275)
s.r=2;go('merchant');assert.equal(s.p[0].pack.length,1);go('merchant');assert.equal(s.p[0].pack.length,1)
start();go('chart');go('detour');assert(s.run.detour&&s.f&&s.run.gold===0&&s.f.boss&&s.run.side)
start();s.r=16;s.tiles[2]='canavar';s.beasts[2]=0;land(2);assert(s.f.legend4);s.p[0].lvl=8;go('ultimate');assert(s.f.ultimateAt)
start();s.p[0].w=2;pos=s.tiles.indexOf('ev');s.owners[pos]={i:0,l:2};s.tiles[2]='tapınak';land(2);assert(s.p[0].quest4)
for(let map=0;map<7;map++)for(let round=1;round<=20;round++){s=game({map,count:4});s.r=round;assert(!s.homes.includes(hazard4(s)))}
console.log('Cosmetics, alliance, guard cost, merchant, detour, legend, ultimate, quest and 140 hazard placements OK')
