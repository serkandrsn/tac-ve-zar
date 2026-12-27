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

v=await post({code,token:a.token,k:'class0',rev:v.rev})
v=await post({code,token:b.token,k:'class1',rev:v.rev})
v=await post({code,token:a.token,k:'roll',rev:v.rev})
elapsed+=5200;tick()
const one=await post({code,token:a.token}),two=await post({code,token:b.token})
assert(one.s.cue361.until>Date.now())
assert.deepEqual(one.s.cue361,two.s.cue361)
const blocked=await post({code,token:users[one.s.t].token,k:'roll',rev:one.rev})
assert.equal(blocked.rev,one.rev)
assert(one.lobby.until>one.s.cue361.until)
console.log('HTTP shared event, turn lock and timer OK')
process.exit()
})().catch(e=>{console.error(e);process.exit(1)})
