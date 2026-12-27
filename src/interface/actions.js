function forecast(key){
 const p=s.p[s.t],cost=key.startsWith('pick')?180:80
 let ns=key==='short'?[1,2,3]:key==='long'?[4,5,6]:[Number(key[4])]
 return {cost,ns,spots:ns.map(n=>(p.pos+n)%42)}
}
function prediction(x){
 const q=s.p.find((v,n)=>n!==s.t&&v.pos===x&&!truce(s,s.t,n)),t=s.tiles[x]
 if(t==='arena')return 'Rastgele rakip klonu'
 if(q)return 'Düello · '+s.names[s.p.indexOf(q)]+' · '+q.hp+' can'
 if(truce(s,s.t,s.homes.indexOf(x))||t==='ev'&&s.owners[x]&&truce(s,s.t,s.owners[x].i))return 'Anlaşma · Güvenli geçiş'
 if(t==='kale')return x===s.homes[s.t]?'Kendi kalen · İyileşme':'Kuşatma · 90 can · 14 saldırı'
 if(t==='ev'&&s.owners[x]?.i===s.t)return s.owners[x].l<5?'Kendi mülkün · Yükseltme 180':'Kendi hisarın'
 return describeTile(x).split(' · ').slice(1,-1).join(' · ')
}

function style451(button,key,label){
 const id=key.split(/[-0-9]/)[0],n=Number(key.slice(id.length))
 const icon=({gem:'💎',fuse:'⚒',fort:'🏰',herbs:'🌿',merchant:'🎒',ally:'🤝',pact:'🕊',sell:'🪙',swap:'⇄',tree:n?'🛡':'⚔',path:'✦',put:'⚔',forge:'⚒',cashout:'🪙',give:'📨',
 plan:['🗼','🛡','🌊','🪤','🌾','⚒','🐏','🪨','🏰'][n],pet:['🐺','🦅','🦊'][n],rune:['🔥','❄','⚡'][n]})[id]
 if(!icon)return
 const [title,...rest]=label.split(' · ')
 button.className='action451 '+id+'451'
 button.textContent=''
 button.setAttribute?.('aria-label',label)
 part402(button,'span',icon,'icon451')
 part402(button,'strong',title,'name451')
 if(rest.length)part402(button,'span',rest.join(' · '),'info451')
}
function equip451(v,p){
 let box=part402($('actions'),'section','','item451')
 const color=metals450[v.rank]||gold
 box.style.borderLeft='4px solid '+color
 box.append(jewel450(v.slot,v.rank,v.set))
 part402(box,'strong','#'+(p.pack.indexOf(v)+1)+' · '+sets[v.set]+' '+slots[v.slot]+'  +'+v.plus).style.color=color
 part402(box,'span',ranks[v.rank]+(v.on?'  ·  ✓ Kuşanıldı':'  ·  🎒 Çantada'),'info451')
 part402(box,'span',['⚔ Hasar +','🛡 Koruma +','🎯 Kritik %','🪙 Gelir +'][v.stat]+strength(v)*(v.stat===3?10:1),'plus451')
 if(v.gem!=null)part402(box,'span','◆ '+jewels[v.gem],'coin402')
 if(v.curse)part402(box,'span','☠ Lanet · Tur başına −3 can','curse402')
 packCompare450(box,v,p);return box
}

function market(p,a){
 const group403=({bank:'finance',pack:'workshop',pact:'trade'})[shop]||shop
 function heading403(t){
 const head=document.createElement('h3');head.className='group403';head.textContent=t;$('actions').append(head)
 }
 function link(id,title){
 if(group403&&group403!==id)return
 const open=group403===id
 btn((open?'▴ ':'▾ ')+title,()=>{
 const panel=$('actions'),top=panel.getBoundingClientRect?.().top
 preview='';shop=open?'':id;sale={x:null,buyer:null};show()
 if(top!=null&&typeof window!=='undefined'){
 const diff=panel.getBoundingClientRect().top-Math.max(8,top)
 if(Math.abs(diff)>1)window.scrollBy(0,diff)
 }
 })
 const button=$('actions').lastChild
 button.className=open?'active351':'menu351'
 if(button.dataset)button.dataset.market=id
 button.setAttribute?.('aria-expanded',String(open))
 }
 function offer(k,l,ok){a(k,l);let b=$('actions').lastChild;b.disabled=!ok;style451(b,k,l)}
 function line(txt){let el=document.createElement('div');el.className='caption';el.textContent=txt;$('actions').append(el)}
if(p.lvl>=2&&p.path==null)link('path','Uzmanlık seç')
 link('finance','Ekonomi')
link('fort','Kale · Sv '+fort(p))
 link('workshop','Ekipman')
 link('store','Mağaza');link('dice','Özel zar');link('land','Bölgeler')
 link('trade','Diplomasi')
 link('strategy','Taktik · '+stances[s.stance])



 link('tree','Yetenek ağacı · '+branches[p.role]+' · '+(p.lvl-1-p.tree[0]-p.tree[1])+' puan')
 let openRune=p.runes.length<Math.min(2,p.lvl-1)
 link('pet','Yoldaş & Rün'+(p.pet<0||openRune?' ✦':''))
 if(shop==='path'||shop==='tree'){
 line('✦ Ustalık '+mastery(p)+'/5 · '+ult[p.role]+' · '+ultimateInfo[p.role]+' · Ustalık 3, maçta bir kez')
 if(p.path!=null)line(pathText(p,p.path))
 else if(p.lvl>=2)for(let n=0;n<3;n++)offer('path'+n,pathText(p,n),true)
 else line('Uzmanlık seviye 2’de açılır')
 }
 if(group403==='finance'){
 heading403('Şirket ve yatırım')
 line('Arsa fiyatı bölge talebi, piyasa ve tura göre değişir. Şirket vergisi %15.')
 if(!p.firm)offer('firm','Şirket kur · 300 / turda +45 brüt',p.g>=300)
 else if(!p.route)offer('route','Ticaret yolu · 160 / en az iki bölge, ilkinden sonra bölge başına +18',p.g>=160&&routes(s,s.t)>=2)
 else line('Ticaret ağı · '+routes(s,s.t)+' bölge')
 if(p.deposit)line(p.deposit+'. turda 255 altın alacaksın')
 else offer('invest','Vadeli hesap · 200 / üç tur sonra 255',p.g>=200&&s.r+3<=limit(s))
 if(!p.insured)offer('insure','Yenilgi sigortası · 60 / tek kullanımlık',p.g>=60)
 else line('Sigorta aktif')
 if(p.borrow)line('Kalan borç · '+p.borrow.due)
 s.p.forEach((v,b)=>{if(b!==s.t)offer('lend'+b,s.names[b]+' · 200 borç ver / 4 × 55 al',!v.borrow&&!s.traded&&p.g>=200&&s.r+4<=limit(s))})
 }
 if(shop==='fort'){
 if(merchant4(s)&&p.merchant4!==s.r){
 line('Gezgin tüccar · Tur başına bir alışveriş')
 offer('herbs','Şifalı ot · +35 can · 55 altın',p.hp<p.h&&p.g>=55)
 offer('merchant','Nadir donanım · 135 altın',p.pack.length<12&&p.g>=135)
 }
 line('🏰 Dayanıklılık '+p.c+'/'+maxFort(p)+' · Her seviye +10 dayanıklılık ve +4 muhafız canı')
 if(fort(p)<10)offer('fort','Seviye '+(fort(p)+1)+' · '+upgrade(p)+' altın',p.g>=upgrade(p))
 fortPlans.forEach(([name,l,c,desc],n)=>{
 let pre={5:4,7:6,8:2}[n],title=name+' · '+desc
 if(built(p,n))line('✓ '+title)
 else offer('plan'+n,title+' · '+c+' altın / Sv '+l+(pre!=null?' + '+fortPlans[pre][0]:''),allowed(p,n))
 })
 }
if(shop==='store')offer('chart','Hazine haritası · 90 / hemen zindana gir, ikinci kat gizli oda',p.g>=90)
 if(!shop&&s.raid)offer('raid','Titan · '+s.raid.hp+' can · Katıl',!p.sent)
 if(!shop&&p.perks.includes(69))offer('lucky','Şanslı zar',s.r>=(p.lucky||0))
 if(shop==='tree'){
 heading403('✦ Dağıtılabilir puan · '+(p.lvl-1-p.tree[0]-p.tree[1]))
 line(skills[p.role]+' · '+['Eksik canın üçte biri +18 hasar','Bir saldırıyı engelle, sonraki darbeye +10','+32 hasar ve üç yanma','Rakipten en fazla 90 altın, klondan 0','İki kat hasar','Savunmayı aş ve +20 vur','+18 hasar ve +15 can','Rakibi sersemlet','+28 hasar','+35 can','+20 hasar ve yanma','Üç zehir ve +15 hasar'][p.role]+' · 140 altın')
 let ok=p.lvl>1+p.tree[0]+p.tree[1]
 offer('tree0',branches[p.role]+' '+p.tree[0]+' · Aktif +5, iki puanda bekleme −1 tur · '+['Güç +1','Can +8','Güç +2','Altın +100','Güç +1','Zırh +1'][p.role<6?p.role:0]+'',ok)
 offer('tree1','Koruma '+p.tree[1]+' · İlk darbede +5 kalkan',ok)
 line('💎 Kalıntı hasarı +'+(p.relic||0))
 }
 if(group403==='workshop'){
 heading403('Donanım'+' · '+p.pack.length+'/12')
 line('Aynı setten iki parça +4 hasar · Set bonusu +'+setPower(p)+' · Satış için önce çıkar')
 if(!p.pack.length)line('Mağazadan sandık aç veya canavar yen.')
 p.pack.forEach((v,id)=>{
 const box=equip451(v,p);offer('put-'+id,v.on?'Çıkar':'Kuşan',true)
 offer('forge-'+id,'Geliştir · 100',p.g>=100&&v.plus<5)
 if(!v.on){
 s.p.forEach((r,b)=>{if(b!==s.t)r.pack.forEach((z,y)=>{if(!z.on)offer('swap-g-'+id+'-'+b+'-'+y,'Takas · '+s.names[b]+' · '+label(z),!s.traded)})})
 offer('cashout-'+id,'Sat · '+price(v),true)
 s.p.forEach((_,b)=>{if(b!==s.t)offer('give-'+id+'-'+b,s.names[b]+' · 150 teklif et',!s.traded)})}
 if(v.gem==null)jewels.forEach((text,n)=>offer('gem-'+id+'-'+n,text+' · 120',p.g>=120))
 let y=p.pack.findIndex(b=>canFuse(v,b))
 if(y>=0)offer('fuse-'+id+'-'+y,'#'+(y+1)+' tüket · '+ranks[v.rank+1]+' / 80',p.g>=80)
 if(box?.nextElementSibling){
 const tools=document.createElement('div')
 tools.className='tools451'
 while(box.nextElementSibling)tools.append(box.nextElementSibling)
 box.append(tools)
 }
 })
 }
 if(group403==='workshop'){
 heading403('Atölye ve kalıntılar')
 line('🪽 Dönüşüm · '+(form(p)||'Henüz yok')+' / 2 rün ve Sv 4 → Grifon (−4 hasar al) / yeni okul pasifi ve 2 zafer → Ejder (+6 vur, öncelikli)')
 line('💎 Kalıntılar · '+(p.artifacts?.length||0)+'/30 · Bosslardan düşer')
 for(let n of p.artifacts||[])line(relicText(n))
 line('İki kuşanılmamış eşit nadirlikte eşyayı birleştir. İkinci eşya tüketilir. Taşlar kalıcıdır.')
 }
 if(group403==='finance'){
 heading403('Banka ve inşaat')
 offer('loan',p.debt?'Kalan borç '+p.debt:'Kredi +300 · 6 × 60',!p.debt)
 for(let [x,v] of Object.entries(s.owners)){
 let name='#'+(+x+1)+' '+['','Kulübe','Ev','Malikâne','Kule','Kale'][v.l]
 if(v.i===s.t){
 line(name+' · Kira '+rent(s,x))
 if(!v.guard)offer('guard-'+x,'Muhafız tut · 125 altın · +30 can / +4 saldırı',!v.loan&&p.g>=125)
 else line('Muhafız görevde · +30 can / +4 saldırı')
 offer('mort-'+x,v.loan?'İpoteği kaldır · 150':'İpotek +120',!v.loan||p.g>=150)
 offer('build-'+x,'Yükselt · 180',!v.loan&&!s.used&&p.g>=180&&v.l<5)
 }else if(v.l>1)offer('raidland-'+x,name+' sabotaj · 160',!p.sabotage&&p.g>=160&&!truce(s,s.t,v.i))
 }
 }

 if(shop==='strategy'){
  line('Bu hamledeki savaş için seç. Zar atana kadar değiştirebilirsin.')
  offer('stance0','Dengeli · Standart',s.stance!==0)
  offer('stance1','Hücum · Verilen +5 / Alınan +3',s.stance!==1)
  offer('stance2','Savunma · Verilen −3 / Alınan −4',s.stance!==2)
 }
 if(group403==='trade'){
 heading403('🤝 Anlaşma ve ittifak')
  line('Bu tur ve sonraki iki tur boyunca düello, kuşatma, mülk savaşı ve kira yok. Klonlar etkilenmez.')
  s.p.forEach((v,id)=>{
   if(id===s.t)return
   if(truce(s,s.t,id))line(s.names[id]+' · '+s.pacts[pair(s.t,id)]+'. tur sonuna kadar')
   else {
 offer('pact'+id,s.names[id]+' · Barış teklif et',!s.offered)
 offer('ally'+id,s.names[id]+' · İttifak · Tur başına +15 altın, +3 can',!s.offered)
 }
  })
  if(s.offered)line('Bu hamlede teklif yaptın.')
 }
 if(group403==='trade'){
 heading403('⚖ Ticaret')
 const owned=Object.keys(s.owners).map(Number).filter(x=>s.owners[x].i===s.t&&!s.owners[x].loan)
 if(s.traded)line('Bu hamlede teklif yaptın.')
 else if(!owned.length)line('Satış için önce bir mülk edin.')
 else{
 line('Satılacak mülkü seç')
 for(let x of owned)btn((sale.x===x?'✓ ':'')+'#'+(x+1)+' · '+districts[s.zones[x]]+' · Sv '+s.owners[x].l,()=>{sale={x,buyer:null};show()})
 if(owned.includes(sale.x)){
 line('Alıcıyı seç')
 s.p.forEach((v,n)=>{if(n!==s.t)btn((sale.buyer===n?'✓ ':'')+s.names[n]+' · '+v.g,()=>{sale.buyer=n;show()})})
 if(sale.buyer!==null&&sale.buyer!==s.t&&s.p[sale.buyer]){
 line('Teklif göndermek için fiyat seç')
 for(let cost of [120,180,240,360,480])offer('sell-'+sale.x+'-'+sale.buyer+'-'+cost,cost+' altın',s.p[sale.buyer].g>=cost)
 for(let [y,v] of Object.entries(s.owners))if(v.i===sale.buyer&&!v.loan)offer('swap-m-'+sale.x+'-'+sale.buyer+'-'+y,'Takas · #'+(+y+1)+' Sv '+v.l,true)
 }}}
 }
 if(shop==='pet'){
  heading403('🐾 Yoldaş seçimi');line('Ücretsiz seçimler maç boyunca geçerlidir.')
  if(p.pet<0)pets.forEach((pet,n)=>offer('pet'+n,pet+' · '+benefits[n],true))
  else line(['🐺','🦅','🦊'][p.pet]+' '+pets[p.pet]+' · '+benefits[p.pet]);heading403('◆ Rünler · '+p.runes.length+'/2')
  for(let n of p.runes)line(['🔥','❄','⚡'][n]+' '+runes[n]+' · '+powers[n])
  if(openRune)runes.forEach((r,n)=>{
   if(!p.runes.includes(n)){
    let bonus=combos[combo({runes:p.runes.concat(n)})]
    offer('rune'+n,r+' · '+powers[n]+(bonus?' → '+bonus:''),true)
   }
  })
  else line(combos[combo(p)]||'Sonraki rün · Seviye '+(2+p.runes.length))
 }
 if(shop==='store'){
  line('İksirler · Hamle başına bir kez')
  offer('small','♥ +25 · 60',!s.potion&&p.hp<p.h&&p.g>=60)
  offer('big','♥ +50 · 100',!s.potion&&p.hp<p.h&&p.g>=100)
  line('Ekipman ve kale · Birini seç')
  offer('chest','Sandık · 120',!s.used&&p.g>=120&&p.bag.length<8)
  offer('sword','⚔ +4 · 150',!s.used&&p.g>=150)
  offer('wall','Kale +30 · 150',!s.used&&p.g>=150&&p.c<maxFort(p))
 }
 if(shop==='dice'){
  $('actions').classList?.toggle('dice451',true)
  function option(key,title){
   btn(title,()=>{preview=key;show()})
   let b=$('actions').lastChild;b.className=(key===preview?'chosen':'dieChoice')+(key.startsWith('pick')?' pip451':' range451');b.setAttribute?.('aria-pressed',String(key===preview))
  }
  option('short','Kısa · 1–3 · 80');option('long','Uzun · 4–6 · 80')
  line('⚄ Seçimli zar · 180 altın')
  for(let n=1;n<=6;n++)option('pick'+n,String(n))
  if(preview){
   let {ns,spots,cost}=forecast(preview)
   spots.forEach((x,j)=>line(ns[j]+' adım · '+prediction(x)))
   offer(preview,p.g<cost?(cost-p.g)+' altın eksik':'Onayla · '+cost+' altın → Kalan '+(p.g-cost),p.g>=cost)
   $('actions').lastChild.className='confirm'
   btn('Vazgeç',()=>{preview='';show()})
  }
 }
 if(shop==='land'){
  line('Tam bölge başına +40 gelir ve %50 fazla kira')
  s.regions.forEach((pair,d)=>line(districts[d]+' · '+pair.map(x=>'#'+(x+1)+' '+(s.owners[x]?s.names[s.owners[x].i]:'Boş')).join(' / ')+(full(s,s.t,d)?' ✓':'')))
 }
}
let marked=-1,hover36=-1
function describeTile(n){
 const tile=s.tiles[n],o=s.owners[n],kind=s.beasts[n]
 let desc={
 'arena':'Klon arenası · Rakibin kopyasıyla savaş',
 'kale':s.names[s.homes.indexOf(n)]+' kalesi · '+s.p[s.homes.indexOf(n)]?.c+' dayanıklılık',
 'şans':'Şans kartı · Rastgele bir olay',
 'kristal':'Kristal · Can, saldırı veya altın seç',
 'tapınak':'Tapınak · Canını tamamen doldur',
 'sandık':'Sandık · 160 altın ve ekipman',
 'canavar':enemies[kind]+' · '+([60,48,82,95,115,105,130,120][kind]+s.r*5)+' can · '+([6,9,5,12,10,13,9,15][kind]+s.r+(s.climate===1?6:0))+' saldırı'
 }[tile]
 if(tile==='canavar'&&night4(s)&&kind<3)desc=(s.r+n)%3===0?'Ay Yutan · Efsanevi kalıntı':'Gece Avcısı · Zehirli saldırı'
 if(sites[tile])desc=tile+' · '+sites[tile]
 if(tile==='ev')desc='Bölge '+districts[s.zones[n]]+' · '+(o?s.names[o.i]+' · Sv '+o.l+' · Kira '+rent(s,n):'Boş mülk · '+landCost(s,n)+' altın')
 if(n===hazard4(s)&&!s.homes.includes(n))desc+=' · ⚠ '+hazards4[s.cfg.map]
 if(o?.guard)desc+=' · Muhafız +30 can ve +4 saldırı'
 let steps=(n-s.p[s.t].pos+42)%42
 return '#'+(n+1)+' · '+desc+' · '+(steps?steps+' adım':'Buradasın')+'  ×'
}
function unmark(){marked=-1;$('inspect').hidden=true}
$('inspect').onclick=unmark
function pick36(ev){
 if(!mode||cue361()||s.f||s.move||paused||s.phase==='class'||s.phase==='end')return -1
 let box=ev.currentTarget.getBoundingClientRect(),x=(ev.clientX-box.left)*324/box.width-18,y=(ev.clientY-box.top)*378/box.height-72
 let best=ev.pointerType==='touch'?1.38:1.08,selected=-1
 for(let i=0;i<42;i++){let [a,b]=point(i),d=Math.max(Math.abs((x-a)/142+(y+3-b)/(valley407()?124:118))*11,Math.abs((y+3-b)/(valley407()?124:118)-(x-a)/142)*10);if(d<best){best=d;selected=i}}
 return selected
}

function clear36(){hover36=-1;const tip=$('tip36');if(tip)tip.hidden=true}
surface36.onpointerleave=clear36
surface36.onpointermove=ev=>{
 if(ev.pointerType==='touch')return
 const n=pick36(ev),tip=$('tip36')
 if(n<0||!tip)return clear36()
 hover36=n;tip.hidden=false;tip.textContent='◆  '+(n+1)+'   '+describeTile(n)
 tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,ev.clientX+16))+'px'
 tip.style.top=Math.max(6,ev.clientY-tip.offsetHeight-14)+'px'
}
surface36.onclick=ev=>{
 const selected=pick36(ev)
 if(selected<0||selected===marked)return unmark()
 marked=selected;$('inspect').hidden=false;$('inspect').textContent=describeTile(selected)
}
function scorePanel(){
 const end=s.phase==='end',box=$('scores')
 box.hidden=!mode||s.phase==='class'
 if(box.hidden){box.open=false;return}
 if(end)box.open=true
 $('scoreTitle').textContent=(end?'Maç sonucu':'Puan tablosu')+' · '+s.match+'. maç · Seri '+s.series.join(' – ')
 let out=$('results');out.replaceChildren()
 function row(title,l,r,bar=false){
  const div=document.createElement('div');div.className='resultRow'
  for(let v of [l,title,r]){let x=document.createElement('span');x.textContent=v;div.append(x)}
  out.append(div)
  if(bar){
   let strip=document.createElement('div');strip.className='compare'
   for(let n of [l,r]){let b=document.createElement('div');b.style.width=Math.max(0,n/5)+'%';strip.append(b)}
   out.append(strip)
  }
 }
 if(s.p.length>2){
 for(let i of [...s.p.keys()].sort((a,b)=>score(s,b)-score(s,a))){
 row(s.names[i],score(s,i)+' puan',s.p[i].w+' zafer · Ekonomi / Savaş '+points(s,i).join(' / '))
 row('Ekonomi / Savaş',...points(s,i))
 }
 return
 }
 let [a,b]=s.p
 row('Oyuncular',...s.names)
 row('Ekonomi',points(s,0)[0],points(s,1)[0],true)
 row('Savaş',points(s,0)[1],points(s,1)[1],true)
 row('Toplam puan',score(s,0),score(s,1))
 row('Galibiyet',a.w,b.w)
 row('Altın',a.g,b.g)
 row('Mülk seviyesi',level(s,0),level(s,1))
 row('Tam bölge',complete(s,0),complete(s,1))
 row('Kale canı',a.c,b.c)
 if(end){let note=document.createElement('small');note.textContent=s.reason+' · '+s.draws+' beraberlik';out.append(note)}
}
let setup=false,config={count:2,bots:0,map:0,level:1,rule:0},sale={x:null,buyer:null},solo=false,aiTime=0,difficulty=1,paused=0,chooser=false,confirmStart=null
const slot=one=>'tac-zar-v35-'+(one?'solo':'local')
function loadMatch(one,backup=false){
 try{
  const data=JSON.parse(localStorage.getItem(slot(one)+(backup?'-backup':''))??localStorage.getItem('tac-zar-27-'+(one?'solo':'local')+(backup?'-backup':'')))
  if(!data&&!backup)return loadMatch(one,true)
  if(!data||!Array.isArray(data.s?.p)||!data.s.p.every(p=>p&&Array.isArray(p.pack)&&Array.isArray(p.tree)&&Array.isArray(p.perks)&&Number.isFinite(p.hp+p.g+p.h)&&p.h>0)||!data.s.p[data.s.t]||!Array.isArray(data.s.events)||!Array.isArray(data.s.tiles)||![2,3,4].includes(data.s.p.length)||data.s.tiles.length!==42||!data.s.names.every(n=>/^[a-zA-Z0-9çÇğĞıİöÖşŞüÜ _-]{1,12}$/.test(n)))return backup?null:loadMatch(one,true)
  return data
 }catch{return backup?null:loadMatch(one,true)}
}
function saveMatch(){
 if(mode!=='local')return false
 try{
  let key=slot(solo),raw=JSON.stringify({s,difficulty,at:paused||Date.now()})
  let old=localStorage.getItem(key)
  if(old&&old!==raw&&s.phase==='roll'&&!s.f){try{let prev=JSON.parse(old);if(prev.s.tiles.length===42&&prev.s.uid===s.uid)localStorage.setItem(key+'-backup',old)}catch{}}
  localStorage.setItem(key,raw)
  $('savehint').textContent='Otomatik kaydedildi · Bu tarayıcı'
  return true
 }catch{$('savehint').textContent='Kayıt yapılamadı. Tarayıcı depolaması kullanılamıyor.';return false}
}
function shiftTime(at){
 let gap=Math.max(0,Date.now()-at)
 if(s.cue361){
 const c=s.cue361,heard=heard361===s.uid+'-'+c.start
 c.start+=gap;c.until+=gap
 if(heard)heard361=s.uid+'-'+c.start
 }
 if(s.move){
 if(roll362===s.move.start)roll362+=gap
 s.move.start+=gap;s.move.at+=gap
 }
 if(s.f){
 s.f.at+=gap;if(s.f.ultimateAt)s.f.ultimateAt+=gap
 if(s.f.last){
 if(priorHit===s.f.last)priorHit+=gap
 if(seenHit===s.f.last){seenHit+=gap;shownAt+=gap}
 s.f.last+=gap
 }
 if(inBattle36)battleStart36+=gap
 }
}
