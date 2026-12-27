const assert=require('node:assert/strict')
const timer=global.setInterval
let tick
global.setInterval=fn=>{tick=fn}
const now=Date.now;let elapsed=0
Date.now=()=>now()+elapsed
require('./server.cjs')
global.setInterval=timer
const post=async obj=>{const r=await fetch('http://127.0.0.1:8080/api',{method:'POST',body:JSON.stringify(obj)});assert(r.ok);return r.json()}
;(async()=>{

for(let bots of [0,2]){
let a=await post({join:true,code:'',cfg:{count:4,bots,map:2,level:2}}),code=a.code,users=[a],v=a
for(let i=1;i<4-bots;i++){v=await post({join:true,code});users.push(v)}
for(let u of users)v=await post({code,token:u.token,ready:true})
assert(v.s.ready);assert.equal(v.s.humans,4-bots)
for(let n=0;n<3600&&v.s.phase!=='end';n++){
 let s=v.s,i=s.t
 if(s.cue361?.until>Date.now()||s.f||s.move||i>=s.humans){elapsed+=5000;tick();v=await post({code,token:a.token});continue}
 let o=s.owners[s.p[i].pos]
 let k={class:'class'+i+'|User'+i,perk:'perk'+s.options?.[0],roll:'roll',ev:o&&o.i!==i?'battle':'pass',chance:'safe',kristal:'atk'}[s.phase]
 v=await post({code,token:users[i].token,k,rev:v.rev})
}
assert.equal(v.s.phase,'end')
elapsed+=6000;let rev=v.rev
for(let u of users)v=await post({code,token:u.token,k:'again',rev})
assert.equal(v.s.match,2);assert.equal(v.s.p.length,4)
assert.equal(v.s.cfg.bots,bots)
console.log('HTTP full game + rematch',users.length,'humans',bots,'bots')
}
process.exit()
})().catch(e=>{console.error(e);process.exit(1)})
