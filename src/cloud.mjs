const encoder=new TextEncoder()
async function digest(value,code){
 if(typeof value!=='string'||value.length>40)throw Error()
 if(!value)return ''
 const key=await crypto.subtle.importKey('raw',encoder.encode(value),'PBKDF2',false,['deriveBits'])
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:encoder.encode('tz480/'+code),iterations:100000,hash:'SHA-256'},key,128)
 return Array.from(new Uint8Array(bits),n=>n.toString(16).padStart(2,'0')).join('')
}
const fail=(msg,status=400)=>new Response(msg,{status})
export default {async fetch(req,env){
 const url=new URL(req.url)
 if(req.method==='GET'&&['/','/index.html'].includes(url.pathname))return new Response(html480,{headers:{'Content-Type':'text/html;charset=utf-8','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'}})
 if(req.method!=='POST'||url.pathname!=='/api')return fail('Bulunamadı',404)
 if(req.headers.has('origin')&&req.headers.get('origin')!==url.origin)return fail('Erişim reddedildi',403)
 let d
 try{
 if(+req.headers.get('content-length')>4096)return fail('Boyut',413)
 const raw=await req.text()
 if(raw.length>4096)return fail('Boyut',413)
 d=JSON.parse(raw)
 if(d.password)d.password=await digest(d.password,d.code)
 if(d.edit?.key==='password')d.edit.value=await digest(d.edit.value,d.code)
 }catch{return fail('Geçersiz istek')}
 const create=d.join&&d.code===''
 if(!create&&!/^[A-F0-9]{6}$/.test(d.code))return fail('Oda bulunamadı veya kapatıldı.')
 const sql=(q,...args)=>env.DB.prepare(q).bind(...args)
 const cutoff=Date.now()-3600000
 if(create)await sql('DELETE FROM rooms480 WHERE touched<?',cutoff).run()
 for(let attempt=0;attempt<6;attempt++){
 const service=roomService457({code:()=>crypto.randomUUID().slice(0,6).toUpperCase(),token:()=>crypto.randomUUID(),lock:x=>x,verify:(v,h)=>v===h})
 const row=create?null:await sql('SELECT * FROM rooms480 WHERE code=? AND touched>?',d.code,cutoff).first()
 let seen=0,rev
 if(row){
 const room=JSON.parse(row.data)
 seen=room.seats.find(p=>p&&p.token===d.token)?.seen||0
 rev=room.rev
 service.rooms.set(d.code,room)
 service.tick()
 }
 let out
 try{out=service.handle(d)}catch(e){return fail(e instanceof TypeError?'Geçersiz işlem':e.message)}
 const code=out.code||d.code,r=service.rooms.get(code)
 if(!create&&r&&r.rev===rev&&!d.join&&!d.chat&&!d.leave&&!d.k&&!d.edit&&!d.start&&d.ready===undefined&&Date.now()-seen<7000)return Response.json(out)
 const write=create?sql('INSERT OR IGNORE INTO rooms480 VALUES (?,1,?,?)',code,r.last,JSON.stringify(r)):r?sql('UPDATE rooms480 SET version=version+1,touched=?,data=? WHERE code=? AND version=?',r.last,JSON.stringify(r),code,row.version):sql('DELETE FROM rooms480 WHERE code=? AND version=?',code,row.version)
 if((await write.run()).meta.changes)return Response.json(out)
 }
 return fail('Oda meşgul. Yeniden dene.',409)
}}
