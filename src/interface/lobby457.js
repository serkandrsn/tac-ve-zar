const offline457=location.protocol==='file:'
let joining457=false,pending457=false,localHost457,roomBus457,heartbeat457
const diceCode457=()=>Array.from(crypto.getRandomValues(new Uint8Array(3)),b=>b.toString(16).padStart(2,'0')).join('').toUpperCase()
function stopHost457(){
 clearInterval(heartbeat457);roomBus457?.close();roomBus457=localHost457=null
}
// A file opened directly can host a table between tabs in the same browser.
// For other computers all requests go through the included HTTP host.
async function offlineRequest457(data){
 if(data.join&&data.code===''){
  stopHost457()
  localHost457=roomService457({code:diceCode457,token:()=>crypto.randomUUID(),lock:v=>v,verify:(v,w)=>v===w})
  const v=localHost457.handle(data)
  if(typeof BroadcastChannel==='function'){
   roomBus457=new BroadcastChannel('tz457-'+v.code)
   roomBus457.onmessage=({data:{id,payload}})=>{
    if(!payload||payload.code!==v.code)return
    try{roomBus457.postMessage({id,result:localHost457.handle(payload)})}catch(e){roomBus457.postMessage({id,error:e.message})}
   }
  }
  heartbeat457=setInterval(localHost457.tick,150)
  return structuredClone(v)
 }
 if(localHost457)return structuredClone(localHost457.handle(data))
 return new Promise((resolve,reject)=>{
  const ch=new BroadcastChannel('tz457-'+data.code),id=crypto.randomUUID()
  const timeout=setTimeout(()=>{ch.close();reject(Error('Oda bulunamadı veya kapatıldı.'))},2600)
  ch.onmessage=({data:v})=>{
   if(v.id!==id||v.payload)return
   clearTimeout(timeout);ch.close();if(v.error)reject(Error(v.error));else resolve(v.result)
  }
  ch.postMessage({id,payload:data})
 })
}
function leave457(){
 if(mode==='net'&&!s.ready){
  const d={code,token,leave:true}
  if(offline457){if(!localHost457)offlineRequest457(d).catch(()=>{})}
  else fetch('/api',{method:'POST',body:JSON.stringify(d),keepalive:true}).catch(()=>{})
  try{sessionStorage.removeItem('tz1-'+code)}catch{}
 }
 stopHost457();joining457=false;pending457=false
}
const add457=(parent,label,fn,disabled=false)=>{
 const b=part402(parent,'button',label);b.type='button';b.onclick=fn;b.disabled=disabled;return b
}
function select457(parent,title,items,value,change,values=items.map((_,n)=>n)){
 const label=part402(parent,'label',title),el=part402(label,'select','')
 el.setAttribute('aria-label',title)
 items.forEach((item,i)=>part402(el,'option',item).value=values[i])
 el.value=value;el.disabled=!change
 if(change)el.onchange=()=>change(Number(el.value))
 return el
}
function enter457(id){
 if(pending457)return
 pending457=true
 join(id)
}
function home457(){
 const a=$('actions'),msg=$('msg'),field=$('alias28')
 a.className='front457'
 if(setup){
  msg.textContent='Aynı cihazda oyna'
  const settings=part402(a,'div','','settings457')
  select457(settings,'Oyuncu sayısı',[2,3,4],config.count,v=>{config.count=v;config.bots=Math.min(config.bots,v-2);show()},[2,3,4])
  select457(settings,'Bot sayısı',Array.from({length:config.count-1},(_,i)=>i),config.bots,v=>{config.bots=v;show()})
  if(config.bots)select457(settings,'Zorluk',difficulties,config.level,v=>config.level=v)
  map457(a,config,(key,value)=>{config[key]=value;show()})
  add457(a,'Bu cihazda başlat',()=>startMatch(false,config.level)).className='gold457'
  add457(a,'Geri',()=>{setup=false;show()});return
 }
 msg.textContent='Oyuncu adı'
 const nameBox=part402(a,'div','','identity457')
 nameBox.append(field);field.placeholder='Oyuncu adın';field.required=true
 const error=part402(nameBox,'small','','invalid457');error.id='invalid457';error.setAttribute('role','alert')
 field.setAttribute('aria-describedby',error.id)
 field.oninput=()=>{error.textContent='';field.removeAttribute('aria-invalid')}
 function valid(fn){
  return ()=>{
   const name=field.value.normalize('NFC').trim()
   if(!/^[a-zA-Z0-9çÇğĞıİöÖşŞüÜ _-]{1,12}$/.test(name)){
    error.textContent=!name?'Oyuncu adı boş bırakılamaz.':'1–12 karakter kullan. Harf, rakam, boşluk, - ve _ geçerli.'
    field.setAttribute('aria-invalid','true');field.focus();return
   }
   $('err').textContent='';profile30=field.value=name;persist30('tz30name',name);fn()
  }
 }
 add457(a,'Aynı cihazda oyna',valid(()=>{setup=true;config={count:2,bots:0,level:1,map:0,rule:0};show()}))
 add457(a,'Tek oyunculu bilgisayara karşı',valid(()=>{chooser=true;show()}))
 add457(a,'Oda oluştur',valid(()=>{$('pass28').value='';enter457('')})).className='gold457'
 add457(a,'Kod girip odaya katıl',valid(()=>{joining457=!joining457;show();$('code457')?.focus()}))
 if(new URLSearchParams(location.search).get('oda')&&!joining457)part402(a,'small','Davet kodun hazır. Adını yazıp “Kod girip odaya katıl” seçeneğini aç.','notice457')
 if(joining457){
  const row=part402(a,'div','','join457')
  $('pass28').placeholder='Oda şifresi (isteğe bağlı)'
  const field=part402(row,'input','');field.id='code457';field.placeholder='Oda kodu';field.maxLength=6;field.setAttribute('aria-label','Oda kodu')
  field.value=(new URLSearchParams(location.search).get('oda')||'').slice(0,6)
  row.append($('pass28'),$('icon28'))
  const enter=valid(()=>{
   const id=field.value.trim().toUpperCase()
   if(!/^[A-F0-9]{6}$/.test(id)){$('err').textContent='6 karakterlik oda kodunu gir.';field.focus();return}
   enter457(id)
  })
  add457(row,'Katıl',enter);row.onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')enter()}
 }
 for(const one of [true,false]){
  const data=loadMatch(one)
  if(data)add457(a,(data.s.phase==='end'?'Sonuç ve rövanş':'Devam et')+' · '+(one?difficulties[data.difficulty]:data.s.p.length+' oyuncu')+' · Tur '+data.s.r+' · '+data.s.names.join(' / '),valid(()=>startMatch(one,1,data))).className='resume'
 }
}
function map457(a,c,edit){
 const row=part402(a,'div','','settings457')
 select457(row,'Harita',maps,c.map,edit&&((v)=>edit('map',v)))
 select457(row,'Mod',modes,c.rule,edit&&((v)=>edit('rule',v)))
 const desc=part402(a,'section','','mode457')
 part402(desc,'strong',modes[c.rule]);part402(desc,'span',rules[c.rule]);if(c.rounds)part402(desc,'small','Özel tur sınırı · '+c.rounds)
 part402(desc,'small',maps[c.map]+' · '+[18,20,14,16,12,14,18][c.map]+' mülk · '+[8,6,12,10,14,12,8][c.map]+' yaratık')
}
function wait457(){
 const a=$('actions'),host=me===0,{seats,config:c,version}=lounge
 const submit=d=>request({code,token,version,...d})
 const edit=host?(key,value,index)=>submit({edit:{key,value,index}}):null
 a.className='front457 room457'
 $('msg').textContent='Oda kodu · '+code
 $('room').textContent=host?'Oda sahibi':seats[me].name
 const share=part402(a,'div','','share457')
 const url=offline457?code:location.origin+'/?oda='+code
 function copy(text,b){navigator.clipboard?.writeText(text).then(()=>b.textContent='Kopyalandı').catch(fallback)??fallback()
  function fallback(){const box=$('invitebox');box.value=text;box.className='visible';box.select()}}
 add457(share,'Kodu kopyala',e=>copy(code,e.currentTarget))
 if(!offline457)add457(share,'Davet bağlantısını kopyala',e=>copy(url,e.currentTarget))
 if(!offline457&&navigator.share)add457(share,'Paylaş',()=>navigator.share({title:'Taç ve Zar',url}).catch(()=>{}))
 if(offline457||['localhost','127.0.0.1'].includes(location.hostname))part402(a,'small',offline457?'Bu dosya aynı tarayıcıdaki sekmeler içindir. Başka cihazlar için ağ sunucusunu kullan.':'Bu adres bu bilgisayara özel. Diğer cihazlarda sunucunun ağ adresini aç.','notice457')
 const seatsHead=part402(a,'div','','seatHead457')
 if(host)add457(seatsHead,'−',()=>edit('count',seats.length-1),seats.length<=2||!!seats.at(-1)).setAttribute('aria-label','Oyuncu sayısını azalt')
 part402(seatsHead,'strong','Oyuncular · '+seats.filter(Boolean).length+' / '+seats.length)
 if(host)add457(seatsHead,'+',()=>edit('count',seats.length+1),seats.length>=4).setAttribute('aria-label','Oyuncu sayısını artır')
 const grid=part402(a,'div','','seats457')
 seats.forEach((p,n)=>{
  const box=part402(grid,'section','','seat457'+(!p?' empty457':''))
  box.style.setProperty('--color',colors[n])
  if(!p){
   part402(box,'strong','Boş koltuk '+(n+1))
   if(host)add457(box,'Bot ekle',()=>{let id=n+1;while(seats.some(q=>q?.name==='Bot '+id))id++;edit('bot',{name:'Bot '+id,level:1},n)})
   else part402(box,'small','Oyuncu bekleniyor')
  }else if(p.bot){
   part402(box,'small','Bilgisayar · Hazır')
   if(host){
    const field=part402(box,'input','');field.value=p.name;field.maxLength=12;field.setAttribute('aria-label','Bot adı '+(n+1))
    const save=()=>edit('bot',{name:field.value,level:p.level},n)
    field.oninput=()=>{const dirty=Array.from(grid.querySelectorAll('input')).some(e=>e.value.trim()!==e.defaultValue);for(const b of a.querySelectorAll('.commit457'))b.disabled=dirty||b.dataset.blocked==='true'}
    field.defaultValue=p.name
    field.onkeydown=e=>{if(e.key==='Enter')e.preventDefault(),save()}
    add457(box,'Adı kaydet',save)
    select457(box,'Zorluk',difficulties,p.level,v=>edit('bot',{name:field.value,level:v},n))
    add457(box,'Botu kaldır',()=>edit('bot',null,n))
   }else{part402(box,'strong',p.name);part402(box,'span',difficulties[p.level])}
  }else{
   part402(box,'strong',faces[p.icon]+' '+p.name+(n===me?' · Sen':''))
   part402(box,'small',n===0?'Oda sahibi':'Oyuncu')
   if(host&&p.away)add457(box,'Koltuğu boşalt',()=>edit('release',null,n))
   part402(box,'span',p.away?'Çevrimdışı':p.ready?'✓ Hazır':'Hazır değil',p.ready?'ready457':'')
  }
 })
 part402(a,'h3',host?'Oda ayarları':'Oda ayarları · Sadece görüntüleme')
 map457(a,c,edit)
 const settings=part402(a,'div','','settings457')
 for(const [key,title,initial] of [['gold','Başlangıç altını',400],['rounds','Tur sınırı',0],['loss','Ölümde altın kaybı',20],['rest','Bekleme süresi',2],['events','Dünya olayları',2]]){
 const values=rules500[key];select457(settings,title,values.map(v=>key==='loss'?'%'+v:key==='rounds'&&!v?'Moda göre':key==='events'?(v?v+' turda bir':'Kapalı'):key==='gold'?v+' altın':v+' tur'),c[key]??initial,host?v=>edit(key,v):null,values)
 }
 select457(settings,'Hamle süresi',['Sınırsız','30 sn','60 sn','90 sn'],c.seconds,host?(v)=>edit('seconds',v):null,[0,30,60,90])
 if(host){
  const pass=part402(settings,'div','','pass457')
  pass.append($('pass28'));$('pass28').placeholder=lounge.protected?'Yeni şifre':'Oda şifresi (isteğe bağlı)'
  add457(pass,lounge.protected?'Şifreyi değiştir':'Şifre koy',()=>{if($('pass28').value)edit('password',$('pass28').value)})
  if(lounge.protected)add457(pass,'Şifreyi kaldır',()=>edit('password',''))
 }else part402(settings,'span',lounge.protected?'Şifreli oda':'Şifresiz oda')
 const ready=seats.every(p=>p?.ready&&!p.away)
 part402(a,'small',ready?'Herkes hazır. Oda sahibi oyunu başlatabilir.':'Kadro veya ayar değişince herkes yeniden hazır vermeli.','notice457')
 add457(a,seats[me].ready?'Hazırlığı geri al':'Hazırım',()=>submit({ready:!seats[me].ready})).className='gold457 commit457'
 if(host){const begin=add457(a,'Oyunu başlat',()=>submit({start:true}),!ready);begin.className='commit457';begin.dataset.blocked=String(!ready)}
 add457(a,host?'Odayı kapat':'Odadan ayrıl',backHome)
}
