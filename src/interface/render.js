function show(){
 try{render454()}finally{refreshPanels454()}
}
function render454(){
 $('home452').hidden=!mode
 refresh453();prizes455();clear36()
 focusBoard362()
 cueShown361=!!cue361()
 remember30()
 $('guide30').hidden=!!mode
 $('profile30').hidden=!!mode&&s.phase!=='end'

 $('online').hidden=!!mode||!location.protocol.startsWith('http')
 $('lounge').hidden=mode!=='net'
$('pause').hidden=mode!=='local'||s.phase==='end'
$('pause').textContent=paused?'Devam':'Duraklat'
if(mode==='local')saveMatch();if(mode==='local')$('room').textContent=maps[s.cfg.map]+' · '+s.humans+' insan / '+s.cfg.bots+' bot'
if(paused){
 $('actions').replaceChildren()
 $('msg').textContent='Oyun duraklatıldı · Tur '+s.r
 btn('Devam et',pauseGame);btn('Kaydet ve çık',backHome)
 return
}
if(cueShown361){
 document.body.className=''
 const c=cue361()
 if(c){
 $('actions').replaceChildren()
 $('msg').textContent=s.names[c.i]+' · '+cueTitle361(c)
 journal();if(open454==='bag')inventory();if(open454==='goals')goals();if(open454==='scores')scorePanel()
 const key=s.uid+'-'+c.start
 if(key!==heard361){
 heard361=key
 if(c.report){effect(440,660,.22,'sine');effect(660,880,.36,'sine',.17)}else if(c.prize){
 effect(164,43,.18,'triangle');effect(96,34,.19,'triangle',.24)
 effect(240,1180,.32,'sine',.48);effect(1560,1450,.65,'sine',1);effect(2270,2190,.48,'sine',1.13)
 noiseHit362(370,.4,.18,.32);noiseHit362(3200,.18,.095,1.06)
 }else eventSound362(c.kind)
 }
 paint();return
 }
}
goals()
aiTime=Date.now()+700
if(open454==='scores')scorePanel()
unmark()
if(s.phase!=='roll'){shop='';preview='';sale={x:null,buyer:null}}
sounds()
const picking=!!mode&&!(mode==='local'&&s.t>=s.humans)&&s.phase==='class'&&(mode==='local'||s.ready&&me===s.t)
document.body.className=!mode?'lobby':s.phase==='class'?'lobby picking':''
$('banner').hidden=!!mode;studio4(picking)
if(open454==='bag')inventory()
turn453()
paint();if(!real456()) {
$('stats').innerHTML=s.p.map((p,i)=>'<article class="'+(i===s.t?'active':'')+'"><b>'+s.names[i]+(p.out?' · ELENDİ':' · '+score(s,i)+' puan')+'</b><br><small>'+((roles[p.role]||'Sınıf seçimi')+(form(p)?' · '+form(p):''))+' · Sv '+p.lvl+' · '+(p.lvl===8?'MAX':p.xp+' DP')+'</small><br><span class=coins453>'+p.g+' ALTIN</span>　🏰 '+p.c+' (Sv '+fort(p)+')'+'<br>♥ '+p.hp+'/'+p.h+'　⚔ '+p.a+' 🛡 '+p.def+' ⌂ '+level(s,i)+'<div class="life"><div style="width:'+100*p.hp/p.h+'%;background:'+(p.hp/p.h<.3?'#ff7564':'#62dca0')+'"></div></div></article>').join('')
if(typeof Image!=='undefined')Array.from($('stats').children).forEach((box,i)=>{box.style.borderLeft='5px solid '+colors[i];let pic=portrait(Math.max(0,s.p[i].role),i);pic.className='profile';box.prepend(pic)})
if(mobile362.matches&&s.p.length>2){
 const bar=$('stats'),active=bar.children?.[s.t]
 if(active&&bar.scrollWidth>bar.clientWidth)bar.scrollLeft=Math.max(0,active.offsetLeft-bar.offsetLeft-5)
}
}
$('actions').replaceChildren();$('actions').className=s.phase==='perk'?'shine':''
journal()
let m=$('msg'),a=(k,l)=>btn(l,()=>send(k)),p=s.p[s.t],o=s.owners[p.pos]
if(!mode){
m.textContent=(profile30?profile30+' · ':'')+'Kaleni koru, bölgeleri birleştir ve tacı kazan.'
if(confirmStart){
 m.textContent='Yeni oyun bu moddaki eski kaydın üzerine yazılacak.'
 btn('Eski kayda dön',()=>{let c=confirmStart;startMatch(c.one,c.level,loadMatch(c.one))})
 btn('Yeni oyunu başlat',()=>startMatch(confirmStart.one,confirmStart.level))
 btn('İptal',()=>{confirmStart=null;show()});return
}
if(setup){
 m.textContent='Özel masa · '+config.count+' oyuncu · '+(config.count-config.bots)+' insan'
 function cycle(key,options,title){
 btn(title+' · '+options[config[key]],()=>{config[key]=(config[key]+1)%options.length;show()})
 }
 btn('Oyuncu sayısı · '+config.count,()=>{config.count=config.count%4+1;if(config.count===1)config.count=2;config.bots=Math.min(config.bots,config.count-1);show()})
 btn('Bilgisayar · '+config.bots,()=>{config.bots=(config.bots+1)%config.count;show()})
 if(config.bots)cycle('level',difficulties,'Zorluk')
 cycle('map',maps,'Harita');preview450();cycle('rule',modes,'Mod')
 let desc=document.createElement('div');desc.className='caption';desc.textContent=['18 mülk · 8 yaratık','20 mülk · 6 yaratık','14 mülk · 12 yaratık','16 mülk · Orman','12 mülk · Lav','14 mülk · Buz','18 mülk · Çöl'][config.map]+' · '+rules[config.rule]+' · Ayarları değiştirmek için dokun';$('actions').append(desc)
 btn('Bu cihazda başlat',()=>startMatch(config.count-config.bots===1,config.level))
 if(location.protocol.startsWith('http')&&config.count-config.bots>1)btn('Oda oluştur',()=>join(''))
 btn('Geri',()=>{setup=false;show()});return
}
if(chooser){
 m.textContent='Zorluk seç · Her seviyede eşit altın ve aynı zar ihtimalleri'
 ;['Normal · Dengeli oynar','Kolay · Normal zar kullanır, özel vuruş yapmaz','Zor · Altı hedefi ve maliyetleri karşılaştırır'].forEach((title,n)=>btn(title,()=>startMatch(true,[1,0,2][n])))
 btn('Geri',()=>{chooser=false;show()});return
}
btn('Aynı cihazda oyna',()=>startMatch(false,1))
btn('Tek oyuncu · Bilgisayara karşı',()=>{chooser=true;show()})
btn('Özel masa · 2–4 oyuncu',()=>{setup=true;show()})
for(let one of [true,false]){
 const data=loadMatch(one)
 if(data){
 btn((data.s.phase==='end'?'Sonuç ve rövanş':'Devam et')+' · '+(one?difficulties[data.difficulty]:data.s.p.length+' oyuncu')+' · Tur '+data.s.r+' · '+data.s.names.join(' / '),()=>startMatch(one,1,data))
 $('actions').lastChild.className='resume'
 }
}
if(location.protocol.startsWith('http')){
btn('Oda oluştur',()=>join(''));let input=document.createElement('input');input.placeholder='Kod';input.maxLength=6;$('actions').append(input);btn('Katıl',()=>join(input.value.trim().toUpperCase()||'-'))
}else $('room').textContent='ÇEVRİMDIŞI'
return}
if(mode==='net'){
$('room').textContent=code+' • '+s.names[me]
$('invitebox').className=''
if(!s.ready){
 btn(lounge.flags[me]?'Hazırlığı geri al':'Hazırım',()=>request({code,token,ready:!lounge.flags[me]}))
 m.textContent='Oda '+code+' · '+maps[s.cfg.map]+' · '+s.humans+' insan / '+s.cfg.bots+' bot · Oyuncular bekleniyor'
 let url=location.origin+'/?oda='+code
 if(['localhost','127.0.0.1'].includes(location.hostname))m.textContent+=' · Bu bağlantı yalnızca bu bilgisayarda çalışır.'
 btn('Bağlantıyı kopyala',async()=>{try{await navigator.clipboard.writeText(url);m.textContent='Bağlantı kopyalandı · Oda '+code}catch{let b=$('invitebox');b.value=url;b.className='visible';b.select()}})
 if(navigator.share)btn('Paylaş',()=>navigator.share({title:'Taç ve Zar',url}).catch(()=>{}))
 btn('Ana menü',backHome);return}}
if(s.move){m.textContent=s.names[s.t]+' • Hamle yapılıyor…';return}
m.textContent=s.log
if(s.phase==='end'){
 m.textContent=(s.winner<0?'Berabere':'♛ '+s.names[s.winner]+' kazandı')+' · '+s.reason
 if(mode==='local')btn('Rövanş · Yeni tahta',()=>{for(let n=0;n<s.humans;n++)act(s,n,'again');show()})
 else if(s.votes[me])m.textContent+=' · Rakibin yanıtı bekleniyor'
 else a('again',s.votes.some(Boolean)?'Rövanşı kabul et':'Rövanş iste')
 btn('Ana menü',backHome);return}
if(s.t>=s.humans){m.textContent=s.f?'Bilgisayar savaşıyor · '+s.f.type:s.phase==='class'?'Bilgisayar kahramanını seçiyor…':s.log+' · Bilgisayarın sırası';return}
if(mode==='net'&&s.phase==='trade'&&s.offer.seller===me){a('cancel','Teklifi geri çek');return}
if(mode==='net'&&me!==s.t){m.textContent+=' · Sıra '+s.names[s.t]+' oyuncusunda';return}
if(s.phase==='gate'){
 m.textContent='Zindan · 5 kat · Giriş 150 altın. Getiri garanti değil.'
 a('enter',p.g>=150?'Zindana gir · 150 altın':'Yetersiz altın · 150 gerekli');$('actions').lastChild.disabled=p.g<150
 a('leave','Pas geç');return}
if(s.phase==='depth'){
 let d=s.run
 m.textContent='Zindan · '+d.depth+'/5  ◆  Hazine '+d.gold+' altın · '+(d.last||s.log)
 a('deeper','Kat '+(d.depth+1)+(d.depth===4?' · Son boss':' · Keşfet'))
 if(!d.detour&&d.depth<4)a('detour','Gizli mahzen · Güçlü düşman, ek altın şansı')
 a('leave','Ayrıl · '+d.gold+' altın al')
 part402($('actions'),'div','Yenilirsen hazine kaybolur. Kazandığın eşyalar sende kalır.','caption');return}
if(s.phase==='chance'&&s.deal==='curse'){m.textContent=sites.mezarlık;a('safe','Geç');if(p.hp>15)a('risk','Lanetli eşya al');return}
if(s.phase==='chance'&&s.deal){let market=s.deal==='market';m.textContent=sites[market?'kara borsa':'kumarhane'];if(p.g>=(market?80:60))a('risk',market?'Satın al':'Şansını dene');a('safe','Geç');return}
if(s.phase==='chance'){m.textContent='Kayıp sunak · %55 olasılıkla +6 kalıcı hasar, aksi halde −25 can';a('safe','80 altın al');a('risk','Risk al');return}
if(s.phase==='reroll'){m.textContent='Zar '+s.die;a('keep','Koru');a('retry','Tekrar at');return}
if(s.phase==='auction'){m.textContent=s.names[s.t]+' · İhale #'+(s.auction.x+1)+' · Lider '+(s.names[s.auction.best]||'—');if(p.g>=bid(s))a('bid','Teklif '+bid(s));a('fold','Çekil');return}
if(s.phase==='class'||s.phase==='perk'){
 let pick=s.phase==='class'
 m.textContent=pick?s.names[s.t]+' · Bir kart seç, ardından adını ve görünümünü ayarla.':s.log
 for(let n of pick?roles.map((_,n)=>n):s.options){
  let parts=pick?[roles[n],traits[n]]:talents[n].split(' · ')
  if(pick)btn(parts[0],()=>select401(n,true));else a('perk'+n,parts[0])
  let card=$('actions').lastChild;card.className='choice'
  card.textContent=(pick?['⚔','⛨','✦','♜','⚔','➶','☠','♧','刀','✚','⚒','⚗'][n]:['⚔','⛨','♥','♜','✚','◆','⚒','➶','♥'][n]||'✦')+'  '+parts[0]
  if(pick){
  card.setAttribute?.('aria-pressed',String(picked401&&n===preview4))
  card.prepend(portrait(n,s.t))
  let weapon=document.createElement('span');weapon.className='weapon36';weapon.textContent=arms36[n];card.append(weapon)
  card.style.setProperty?.('--accent',hues36[n])
  let stats=document.createElement('span');stats.className='power'
  stats.textContent=['♥ 100   ⚔ 16   🛡 0','♥ 130   ⚔ 12   🛡 1','♥ 100   ⚔ 12   🛡 0','♥ 100   ⚔ 12   🛡 0'][n]
  if(n>=4)stats.textContent="♥ 100   ⚔ 12   🛡 0";card.append(stats)
  }
  let info=document.createElement('small');info.textContent=parts[1];card.append(info)
 }
 return
}
if(s.phase==='trade'){
 if(s.offer.credit){m.textContent=s.log;a('accept','Borç al');a('decline','Reddet');return}
if(s.offer.swap){a('accept','Takas et');a('decline','Reddet');return}
 if(s.offer.pact){m.textContent=s.log+(s.offer.alliance?' · +15 altın ve +3 can/tur':'')+' · Karşılıklı kira ve saldırı yok.';a('accept','Kabul et');a('decline','Reddet');return}
 m.textContent=s.log+' · '+s.names[s.t]+', satın almak istiyor musun?'
 a('accept','Satın al · '+s.offer.price);a('decline','Reddet');return}
if(s.phase==='roll'){
 m.textContent+=' · ⚠ #'+(hazard4(s)+1)+' '+hazards4[s.cfg.map]
 if(merchant4(s)&&p.merchant4!==s.r)m.textContent+=' · Gezgin tüccar kalede'
 if(s.climate>=0)m.textContent+=' · '+climates[s.climate]
 if(s.cfg.rule>0)m.textContent+=' · '+modes[s.cfg.rule]+' · '+(s.cfg.rule===2?complete(s,s.t)+'/2 bölge':s.cfg.rule===3?p.w+'/5 zafer':'10 tur')
 if(shop==='path'&&p.path!=null)shop=''
 $('actions').className=shop?'turn351 focused351':'turn351'
 a('roll',s.names[s.t]+' • Zar at')
 $('actions').lastChild.className='roll451';$('actions').lastChild.disabled=!!preview
market(p,a)}
if(s.phase==='ev'){
 if(!o&&s.p.filter(v=>!v.out&&!v.down456).length>1)a('auction','Açık artırma başlat')
let d=s.zones[p.pos],other=s.regions[d].find(x=>x!==p.pos)
m.textContent+=' · Bölge '+districts[d]+' · Diğer mülk #'+(other+1)+' · '+(s.owners[other]?s.names[s.owners[other].i]:'Boş')
if(o&&o.i!==s.t){a('pay','Kira öde · '+rent(s,p.pos));a('battle','Ele geçir')}
else{if(p.g>=landCost(s,p.pos)&&(!o||!o.loan&&o.l<5))a('buy',o?'Yükselt · 180':'Satın al · '+landCost(s,p.pos));a('pass','Geç')}}
if(s.phase==='kristal'){a('hp','Can +25');a('atk','Saldırı +5');a('cash','Altın +220')}
if(s.f){
 let f=s.f
 m.textContent=(f.clone?'Klon savaşı · Gerçek rakip etkilenmez':f.boss?(f.category||'Boss')+' · '+f.labels[f.target]:f.type.toUpperCase())+' • '+(f.x&&f.y?'Sırayla saldırı.':'Savaş sona erdi.')
 if(!f.x||!f.y)return
 if(f.pending||f.hit){btn(f.pending?'Özel vuruş sırada':'Özel vuruş kullanıldı',()=>{});$('actions').firstChild.disabled=true}
 else {
 a('skill','★ Özel vuruş · '+impact(s,true,true)+' temel hasar · '+COST+' altın')
 if(p.g<COST){$('actions').lastChild.disabled=true;m.textContent+=' · '+(COST-p.g)+' altın eksik'}
 }
  if(!p.spent&&mastery(p)>=3)a('ultimate','✦ '+ult[p.role]+' · '+ultimateInfo[p.role])
if(!f.cast&&p.ready<=s.r&&p.g>=140&&!f.pending)a('cast',skills[p.role]+' · 140')
  else m.textContent+=f.cast?' · Sınıf yeteneği hazır':p.ready>s.r?' · Yetenek '+p.ready+'. turda':''
  if(!f.drunk&&p.g>=90&&p.hp<p.h)a('drink','+35 can · 90')
  if(!s.run&&!f.tried&&f.type==='canavar')a('escape','Kaleye kaç · %45')
  for(let speed of [1,1.5,2])a('speed'+speed,(speed===s.speed?'✓ ':'')+speed+'×')
}
}
async function api(data,epoch){
let r=await fetch('/api',{method:'POST',signal:AbortSignal.timeout(9000),body:JSON.stringify(data)})
if(!r.ok){if(data.join)$('online').open=true;throw Error(await r.text())}
let v=await r.json();if(epoch!==epoch452)return;$('err').textContent=''
if(v.token){$('pass28').value='';token=v.token;code=v.code;me=v.me;mode='net';setup=false;try{sessionStorage.setItem('tz1-'+code,token)}catch{}history.replaceState({},'','/?oda='+code)}
lounge=v.lobby
 if(v.rev>rev){clockDelta=v.now-Date.now();s=v.s;rev=v.rev;show()}
 updateLobby(v.now)}
async function request(data,epoch=epoch452){
if(epoch!==epoch452)return
if(locked){if(data.k||data.join||data.chat||data.ready!==undefined)setTimeout(()=>request(data,epoch),80);return}locked=true
try{await api(data,epoch)}catch(e){if(epoch!==epoch452)return;$('err').textContent=e.name==='TypeError'||e.name==='TimeoutError'?'Bağlantı kesildi · Yeniden deneniyor…':e.message}finally{if(epoch!==epoch452)return;locked=false;if(data.k?.startsWith('class')&&posting401){posting401=false;$('pick4').disabled=false}}}
function join(id){let saved;try{saved=sessionStorage.getItem('tz1-'+id)}catch{}request({join:true,code:id,token:saved,cfg:setup?config:undefined,password:$('pass28').value,name:$('alias28').value,icon:$('icon28').selectedIndex,seconds:Number($('time28').value)})}
function send(k){if(paused||cue361())return;if(mode==='local'){playAction(s,s.t,k);show()}else request({code,token,k,rev})}
show()
let lastPoll=0;let invite=new URLSearchParams(location.search).get('oda');if(location.protocol.startsWith('http')){
 const say=chat=>{if(chat.trim()&&(!watching456(s,me)||s.phase==='end'))request({code,token,chat})}
 $('form28').onsubmit=e=>{e.preventDefault();say($('text28').value);$('text28').value=''}
 for(let emoji of ['👍','🎲','⚔️','😂','🤝','🏆']){let b=document.createElement('button');b.textContent=emoji;b.onclick=()=>say(emoji);$('emoji28').append(b)}
 if(invite){
 $('online').open=true
 let b=document.createElement('button');b.textContent='Davete katıl · '+invite.slice(0,6);b.onclick=()=>join(invite);$('invite28').append(b)
 try{if(sessionStorage.getItem('tz1-'+invite))join(invite)}catch{}
 }
}
setInterval(()=>{if(paused)return
 if(cueShown361&&!cue361())show()
 if(mode==='local'&&cue361())return
 if(mode==='local'&&s.t>=s.humans&&Date.now()>=aiTime){
 let k=computer(s,difficulty);if(k){send(k);return}
}
if(mode==='net'){if(Date.now()-lastPoll>=(document.hidden?4000:s.f||s.move||cue361()?150:600)){lastPoll=Date.now();request({code,token,rev})}}else if(mode==='local'&&Date.now()>=(s.move||s.f)?.at)send('tick')},200)

let prevFrame362=-Infinity
function render362(t){
 try{draw401(t)}catch(err){
 console.error('Çizim durduruldu',err)
 $('msg').textContent='Görüntü çizilemedi. Sayfayı yenileyip kayıtlı oyuna devam edebilirsin.'
 return
 }
 requestAnimationFrame(render362)
}
function draw401(t){
 if(document.hidden||paused)return
 if(mode&&s.phase==='class'){
 if(!$('studio4').hidden&&t-prevFrame362>80){
 prevFrame362=t
 const a=$('anim4').getContext('2d'),m=Math.floor(t/1600)%8,b=sheet4(preview4,m)
 if(b){a.clearRect(0,0,160,144);a.imageSmoothingEnabled=false;a.filter=$('portrait4').style.filter
 a.drawImage(b,Math.floor(t%1600/1600*frames4[m])*80,0,80,72,0,0,160,144)}
 }
 return
 }
 const moving=s.move||s.f||cue361()||s.phase==='end'&&Date.now()-winTime359<1600
 const interval=!mode?83:moving?32:mobile362.matches?90:62
 if(t-prevFrame362<interval)return
 prevFrame362=t;paint()
}
if(typeof requestAnimationFrame==='function')requestAnimationFrame(render362)
else setInterval(()=>{if(!document.hidden&&!paused)paint()},40)

