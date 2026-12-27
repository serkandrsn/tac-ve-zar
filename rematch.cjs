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
let a=await post({join:true,code:''}),code=a.code,b=await post({join:true,code}),v=b
let users=[a,b]
for(let u of users)v=await post({code,token:u.token,ready:true})
for(let n=0;n<2000&&v.s.phase!=='end';n++){
let s=v.s,i=s.t
if(s.cue361?.until>Date.now()||s.f||s.move){elapsed+=5000;tick();v=await post({code,token:a.token});continue}
let o=s.owners[s.p[i].pos]
let k={class:'class'+i+'|'+['Serkan','Ece'][i],perk:'perk'+s.options?.[0],roll:'roll',ev:o&&o.i!==i?'battle':'pass',chance:'safe',kristal:'atk'}[s.phase]
v=await post({code,token:users[i].token,k,rev:v.rev})
}
assert.equal(v.s.phase,'end')
elapsed+=6000;const vote=u=>post({code,token:u.token,k:'again',rev:v.rev})
let x=await vote(b);assert.equal(x.s.phase,'end')
assert.equal((await vote(b)).s.phase,'end')
let y=await vote(a);assert.equal(y.s.match,2);assert.equal(y.s.phase,'class')
assert.deepEqual(y.s.series,v.s.series);assert.deepEqual(y.s.names,['Serkan','Ece']);assert.equal(y.s.p[0].g,400)
assert.deepEqual(y.s,(await post({code,token:b.token})).s)
console.log('HTTP full match + two votes + rematch OK');process.exit()
})().catch(e=>{console.error(e);process.exit(1)})
