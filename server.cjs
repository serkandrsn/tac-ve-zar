const http=require('node:http'),crypto=require('node:crypto'),fs=require('node:fs')
const html=fs.readFileSync(__dirname+'/TacVeZar-v456.html','utf8')
const {game,playAction,computer,watching456}=Function(html.split('<script id="engine">')[1].split('</script>')[0]+';return {game,playAction,computer,watching456}')()
const rooms=new Map()
const away=(r,i)=>Date.now()-r.seen[i]>30000
function reset(r){r.until=r.seconds?Date.now()+r.seconds*1000:0}
function step(r,k,i=r.s.t){
 let s=r.s,prev=JSON.stringify(s),who=s.t,phase=s.phase
 if(s.cue361?.until>Date.now())return
 playAction(s,i,k)
 if(JSON.stringify(s)!==prev){
 r.rev++
 if(s.t!==who||phase!==s.phase){reset(r);r.aiTime=Date.now()+800}
 if(s.cue361){let gap=s.cue361.until-Date.now();if(r.until)r.until+=gap;r.aiTime=s.cue361.until+800}
 }
}
setInterval(()=>{for(let [id,r] of rooms){
 let s=r.s
 if(Date.now()-r.last>3600000){rooms.delete(id);continue}
 if(!s.ready||s.phase==='end'||r.seen.every((_,i)=>away(r,i)))continue
 if(s.cue361?.until>Date.now())continue
 if(s.f||s.move)step(r,'tick')
 if(s.phase==='end')continue
 if((s.t>=s.humans||away(r,s.t)||r.until&&Date.now()>=r.until)&&Date.now()>=r.aiTime){
 let k=computer(s,s.cfg.level)
 if(k){step(r,k);r.aiTime=Date.now()+750}
 }
}},150)
http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 if(req.method==='GET'){res.setHeader('Content-Type','text/html;charset=utf-8');return res.end(html)}
 function fail(m){res.statusCode=400;res.end(m)}
 try{
 let body='';req.setEncoding('utf8');for await(let b of req){body+=b;if(body.length>3000)return fail('İstek çok uzun')}
 let {join,token,code,k,rev,cfg,password='',seconds,name,icon,chat,ready}=JSON.parse(body)
 if(typeof password!=='string'||password.length>40)return fail('Şifre en fazla 40 karakter')
 if(join&&code===''){
 do{code=crypto.randomBytes(3).toString('hex').toUpperCase()}while(rooms.has(code))
 let salt=crypto.randomBytes(16)
 rooms.set(code,{s:game(cfg||{}),salt,hash:password?crypto.scryptSync(password,salt,32):null,seconds:[0,30,60,90].includes(seconds)?seconds:60,keys:[],icons:[],flags:[],seen:[],chat:[],rev:0,last:Date.now(),aiTime:0})
 }
 let r=rooms.get(code);if(!r)return fail('Oda bulunamadı.')
 let me=r.keys.indexOf(token),s=r.s
 if(join&&me<0){
 if(r.hash&&!crypto.timingSafeEqual(r.hash,crypto.scryptSync(password,r.salt,32)))return fail('Oda şifresini kontrol et.')
 if(r.keys.length>=s.humans)return fail('Oda dolu.')
 token=crypto.randomUUID();me=r.keys.push(token)-1
 r.flags.push(false);r.icons.push([0,1,2,3,4,5].includes(icon)?icon:me)
 if(typeof name==='string')s.names[me]=name.replace(/[^a-zA-Z0-9çÇğĞıİöÖşŞüÜ _-]/g,'').trim().slice(0,12)||s.names[me]
 s.ready=false;r.rev++
 }
 if(me<0)return fail('Oturuma geri dönmek için davet bağlantısını aç.')
 r.last=r.seen[me]=Date.now()
 if(typeof ready==='boolean'&&!s.ready){
 r.flags[me]=ready;s.ready=r.keys.length===s.humans&&r.flags.every((v,n)=>v&&!away(r,n));r.rev++
 if(s.ready)reset(r)
 }
 if((!watching456(s,me)||s.phase==='end')&&typeof chat==='string'&&chat.trim()){r.chat.push({me,text:chat.trim().slice(0,160)});r.chat=r.chat.slice(-50)}
 if(s.ready&&typeof k==='string'&&k!=='tick'&&k.length<=80){
 if(k==='again'&&s.phase==='end'&&rev<=r.rev&&rev>=r.rev-s.humans+1)step(r,k,me)
 else if(!watching456(s,me)&&rev===r.rev&&(me===s.t||/^(forge|cashout|raise|vendor)-[0-9]{1,2}$/.test(k)||k==='cancel'&&s.offer?.seller===me))step(r,k,me)
 }
 let lobby={flags:r.flags,icons:r.icons,away:r.seen.map((_,n)=>away(r,n)),chat:r.chat,seconds:r.seconds,until:r.until}
 res.setHeader('Content-Type','application/json')
 res.end(JSON.stringify({now:Date.now(),code,me,token:join?token:undefined,rev:r.rev,s:rev===r.rev&&!join?undefined:s,lobby}))
 }catch{fail('Bağlantı hatası')}
}).listen(Number(process.env.PORT)||8080,process.env.HOST||'127.0.0.1',()=>console.log('Taç ve Zar v4.5.6 hazır'))
