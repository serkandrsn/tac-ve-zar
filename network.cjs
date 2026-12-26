const assert=require('node:assert/strict')
let now=100000,tick
Date.now=()=>now
global.setInterval=f=>tick=f
process.env.HOST='127.0.0.1'
require('./server.cjs')
let code=''
async function post(body,ok=true){
 const r=await fetch('http://127.0.0.1:8080/api',{method:'POST',body:JSON.stringify({code,...body})})
 assert.equal(r.ok,ok);if(ok)return r.json()
}
;(async()=>{
let a=await post({join:true,password:'test',name:'Serkan',icon:4,seconds:30});code=a.code
await post({join:true,password:'bad'},false)
let b=await post({join:true,password:'test',name:'Ece'}),A={token:a.token},B={token:b.token}
await post({...A,ready:true})
let v=await post(B);assert(!v.s.ready)
v=await post({...B,ready:true});assert(v.s.ready);assert.equal(v.lobby.icons[0],4)
let msg=await post({...B,chat:'Merhaba 🎲',rev:v.rev});assert.equal(msg.rev,v.rev);assert.equal(msg.lobby.chat[0].text,'Merhaba 🎲')
await post({...B,k:'class2',rev:v.rev});assert.equal((await post(A)).s.t,0)
now+=31000;tick();assert.equal((await post(B)).s.t,0)
tick();v=await post(B);assert.equal(v.s.t,1);assert(v.lobby.away[0])
let restored=await post({...A,join:true});assert.equal(restored.me,0);assert(!restored.lobby.away[0])
now+=29000;await post(A);await post(B);now+=1500;tick();assert.equal((await post(B)).s.phase,'roll')
console.log('Password, ready, chat, timing, bot, reconnect OK');process.exit()
})().catch(e=>{console.error(e);process.exit(1)})
