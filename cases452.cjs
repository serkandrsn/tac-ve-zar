const assert=require('node:assert/strict'),{game,act,equip}=Function(require('fs').readFileSync('src/engine/rules.js','utf8')+';return {game,act,equip}')()
function init(count){let s=game({count}); s.p.forEach((p,i)=>{p.role=0;p.pos=2+i;p.a=1000;p.g=1000;p.lvl=8});s.phase='roll';s.t=0;return s}
function kill(s){s.f.y=0;s.f.at=0;act(s,s.t,'tick')}
function siege(s,id,v){assert.equal(s.t,id);s.p[v].c=1;s.p[id].pos=(s.homes[v]+41)%42;s.die=1;s.move={at:0};s.phase='move';act(s,id,'tick');assert.equal(s.f.type,'kuşatma');kill(s);assert(s.p[v].out)}
for(let count of [2,3,4]){
 let s=init(count);assert.equal(s.p.length,count);s.t=count-1
 siege(s,count-1,0)
 for(let i=1;i<count-1;i++){assert.notEqual(s.phase,'end');siege(s,i,i===count-2?count-1:i+1);if(count===4)break}
 if(count===4)siege(s,3,1)
 assert.equal(s.phase,'end');assert.equal(s.winner,count===3?1:count-1)
}
let s=init(3),p=s.p[1];p.bag=[0,1];equip(p,1);act(s,1,'vendor-1');assert(p.bag.includes(1));act(s,1,'raise-0');assert.equal(p.g,900);act(s,1,'vendor-0');assert(!p.bag.includes(0));assert.equal(s.t,0)
let low=0,combat=0
for(let n=0;n<500;n++){
 let s=init(2),p=s.p[0];act(s,0,'chart');assert.equal(p.g,850)
 for(let d=1;d<=5;d++){act(s,0,'deeper');if(s.f){if(d===1)combat++;kill(s)}}
 assert(!s.run);if(p.g<1000)low++
}
assert(low>0&&low<500&&combat>0&&combat<500);console.log({low,combat})
