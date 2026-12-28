// Same lobby state machine for the Node host and standalone tabs.
function roomService457(auth){
 const rooms=new Map(),now=()=>Date.now()
 function check(ok,msg='Geçersiz oda ayarı.'){if(!ok)throw Error(msg)}
 function nick(v){
  const name=typeof v==='string'?v.normalize('NFC').trim():''
  check(/^[a-zA-Z0-9çÇğĞıİöÖşŞüÜ _-]{1,12}$/.test(name),'1–12 karakterlik bir oyuncu adı gir.')
  return name
 }
 const away=(p)=>!!p&&!p.bot&&now()-p.seen>30000
 function reset(r){r.until=r.cfg.seconds?now()+r.cfg.seconds*1000:0}
 function changed(r){
  for(const p of r.seats)if(p&&!p.bot)p.ready=false
  r.version++;r.rev++
 }
 function step(r,k,i=r.s.t){
  const s=r.s,prev=JSON.stringify(s),who=s.t,phase=s.phase
  if(s.cue361?.until>now())return
  if(phase==='class'&&k.startsWith('class'))k=k.split('|')[0]+'|'+r.seats[i].name+'|'+(k.split('|')[2]||'000')
  playAction(s,i,k)
  if(JSON.stringify(s)===prev)return
  r.rev++
  if(s.t!==who||phase!==s.phase){reset(r);r.aiTime=now()+800}
  if(s.cue361){if(r.until)r.until+=s.cue361.until-now();r.aiTime=s.cue361.until+800}
 }
 function tick(){
  for(const [id,r] of rooms){
   if(now()-r.last>3600000){rooms.delete(id);continue}
   const s=r.s
   if(!s.ready){
    for(const p of r.seats)if(away(p)&&p.ready){p.ready=false;r.rev++}
    continue
   }
   if(s.phase==='end'||r.seats.every(p=>p.bot||away(p))||s.cue361?.until>now())continue
   if(s.f||s.move)step(r,'tick')
   if(s.phase==='end')continue
   if((s.t>=s.humans||away(r.seats[s.t])||r.until&&now()>=r.until)&&now()>=r.aiTime){
    const k=computer(s,r.seats[s.t].level??s.cfg.level)
    if(k){step(r,k);r.aiTime=now()+750}
   }
  }
 }
 function configure(r,c){
  const {key,value,index}=c
  check(typeof key==='string')
  if(key==='count'){
   check([2,3,4].includes(value))
   check(!r.seats.slice(value).some(Boolean),'Önce son koltuğu boşalt.')
   while(r.seats.length<value)r.seats.push(null)
   r.seats.length=value
  }else if(key==='release'){
   check(Number.isInteger(index)&&index>0&&away(r.seats[index]),'Oyuncu bağlı.')
   r.seats[index]=null
  }else if(key==='password'){
   check(typeof value==='string'&&value.length<=40)
   r.secret=value?auth.lock(value):null
  }else if(key==='bot'){
   check(Number.isInteger(index)&&index>0&&index<r.seats.length)
   const p=r.seats[index]
   check(!p||p.bot,'Koltuk dolu.')
   if(value===null)r.seats[index]=null
   else{
    const name=nick(value.name)
    check([0,1,2].includes(value.level))
    check(!r.seats.some((a,i)=>a?.name===name&&i!==index),'Bu ad kullanılıyor.')
    r.seats[index]={name,bot:true,level:value.level,ready:true}
   }
  }else{
   check((Object.hasOwn(rules500,key)&&rules500[key].includes(value))||['map','rule','seconds'].includes(key)&&({map:[0,1,2,3,4,5,6],rule:[0,1,2,3],seconds:[0,30,60,90]})[key].includes(value))
   r.cfg[key]=value
  }
  changed(r)
 }
 function handle(data){
  check(data&&typeof data==='object'&&typeof data.code==='string'&&(!data.token||typeof data.token==='string')&&(!data.join||data.join===true))
  let {join,token,code,k,rev,password='',name,icon,chat,ready,edit,start,leave,version}=data
  check(typeof password==='string'&&password.length<=40)
  if(join&&code===''){
   check(rooms.size<500,'Oda kapasitesi doldu.')
   nick(name)
   do{code=auth.code()}while(rooms.has(code))
   rooms.set(code,{s:game(),cfg:{map:0,rule:0,seconds:60},seats:[null,null],chat:[],version:0,rev:0,last:now(),aiTime:0})
  }
  const r=rooms.get(code)
  check(r,'Oda bulunamadı veya kapatıldı.')
  let me=token?r.seats.findIndex(p=>p?.token===token):-1
  if(join&&me<0){
   check(!r.s.ready,'Maç başladı.')
   check(!r.secret||auth.verify(password,r.secret),'Oda şifresini kontrol et.')
   me=r.seats.indexOf(null)
   check(me>=0,'Oda dolu.')
   name=nick(name)
   check(!r.seats.some(p=>p?.name===name),'Bu ad kullanılıyor.')
   token=auth.token()
   r.seats[me]={name,token,icon:[0,1,2,3,4,5].includes(icon)?icon:me,seen:now(),ready:false}
   changed(r)
  }
  check(me>=0,'Oturum geçersiz.')
  const player=r.seats[me]
  r.last=player.seen=now()
  if(leave&&!r.s.ready){
   if(!me)rooms.delete(code)
   else{r.seats[me]=null;changed(r)}
   return {left:true}
  }
  if(edit||start||typeof ready==='boolean'){
   check(!r.s.ready,'Maç başladı.')
   check(version===r.version,'Ayarlar değişti. Tekrar kontrol et.')
   if(edit||start)check(me===0,'Yalnızca oda sahibi bu işlemi yapabilir.')
   if(edit)configure(r,edit)
   else if(start){
    check(r.seats.every(p=>p?.ready&&!away(p)),'Tüm koltuklar dolu ve herkes hazır olmalı.')
    // The engine uses a contiguous human prefix. Preserve identities and chat across the remap.
    const seats=[...r.seats].sort((a,b)=>Number(!!a.bot)-Number(!!b.bot))
    const s=game({...r.cfg,count:seats.length,bots:seats.filter(p=>p.bot).length})
    s.names=seats.map(p=>p.name);s.ready=true
    r.seats=seats;r.s=s;reset(r);r.rev++
   }else{player.ready=ready;r.rev++}
  }
  const s=r.s
  if(typeof chat==='string'&&chat.trim()&&(!s.ready||!watching456(s,me)||s.phase==='end')){
   r.chat.push({name:player.name,icon:player.icon,text:chat.trim().slice(0,160)});r.chat=r.chat.slice(-50)
  }
  if(s.ready&&typeof k==='string'&&k!=='tick'&&k.length<=80){
   if(k==='again'&&s.phase==='end'&&rev<=r.rev&&rev>=r.rev-s.humans+1)step(r,k,me)
   else if(!watching456(s,me)&&rev===r.rev&&(me===s.t||/^(forge|cashout|raise|vendor)-[0-9]{1,2}$/.test(k)||k==='cancel'&&s.offer?.seller===me))step(r,k,me)
  }
  const seats=r.seats.map(p=>p&&({name:p.name,icon:p.icon,level:p.level,bot:!!p.bot,ready:p.ready,away:away(p)}))
  const lobby={seats,config:r.cfg,version:r.version,protected:!!r.secret,flags:seats.map(p=>!!p?.ready),icons:seats.map(p=>p?.icon),away:seats.map(p=>!!p?.away),chat:r.chat,seconds:r.cfg.seconds,until:r.until}
  return {now:now(),code,me,token:join?token:undefined,rev:r.rev,s:rev===r.rev&&!join?undefined:s,lobby}
 }
 return {handle,tick,rooms}
}
