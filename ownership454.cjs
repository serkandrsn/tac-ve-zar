const assert=require('node:assert/strict')
require('./server.cjs')
const post=async obj=>{const r=await fetch('http://127.0.0.1:8080/api',{method:'POST',body:JSON.stringify(obj)});assert(r.ok);return r.json()}
;(async()=>{
let tests=0
for(let count=2;count<=4;count++)for(let bots=0;bots<count;bots++){
 const a=await post({join:true,code:'',cfg:{count,bots}}),code=a.code,users=[a]
 let v=a
 for(let i=1;i<count-bots;i++)users.push(await post({join:true,code}))
 for(const u of users)v=await post({code,token:u.token,ready:true})
 for(let i=0;i<users.length;i++)v=await post({code,token:users[i].token,k:'class'+i+'|User'+i,rev:v.rev})
 for(let n=0;n<120&&v.s.phase==='class';n++){await new Promise(r=>setTimeout(r,90));v=await post({code,token:a.token})}
 assert.equal(v.s.phase,'roll')
 const rev=v.rev
 if(users[1])assert.equal((await post({code,token:users[1].token,k:'chest',rev})).rev,rev)
 const first=await post({code,token:a.token,k:'chest',rev})
 assert.equal(first.rev,rev+1)
 await post({code,token:a.token,k:'chest',rev})
 for(const u of users){
 const view=await post({code,token:u.token})
 assert.deepEqual(view.s.p.map(p=>p.pack.length+p.bag.length),[1,...Array(count-1).fill(0)])
 tests++
 }
}
console.log(tests,'HTTP client inventory checks');process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})
