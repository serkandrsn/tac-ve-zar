import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const path=process.argv[2]
const worker=(await import(path+'/dist/server/index.js')).default
const db=new DatabaseSync(':memory:')
db.exec(fs.readFileSync(path+'/drizzle/0000_rooms.sql','utf8'))
const DB={prepare:q=>({bind:(...a)=>({first:()=>db.prepare(q).get(...a),run:()=>({meta:db.prepare(q).run(...a)})})})}
async function post(data,status=200){
const r=await worker.fetch(new Request('https://example.test/api',{method:'POST',body:JSON.stringify(data)}),{DB})
assert.equal(r.status,status,r.status===status?'':await r.text())
if(status===200)return r.json()
}
let a=await post({join:true,name:'Ali',code:''}),code=a.code
const host={code,token:a.token}
a=await post({...host,edit:{key:'password',value:'sifre'},version:a.lobby.version})
await post({join:true,code,name:'Can'},400)
let b=await post({join:true,code,name:'Can',password:'sifre'})
const guest={code,token:b.token},version=b.lobby.version
await post({...guest,version,edit:{key:'count',value:3}},400)
await Promise.all([host,guest].map(p=>post({...p,version,ready:true})))
a=await post({...host,version,start:true})
assert.ok(a.s.ready)
b=await post({...guest,join:true})
assert.equal(b.me,1)
assert.ok(b.s.ready)
await post({code,token:'invalid'},400)
console.log('room + password + permissions + concurrent ready + start + reconnect OK')
