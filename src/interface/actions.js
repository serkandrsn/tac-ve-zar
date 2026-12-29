function forecast(key){
 const p=s.p[s.t],cost=die6(s,p).cost
 let ns=key==='short'?[1,2,3]:[4,5,6]
 return {cost,ns,spots:ns.map(n=>(p.pos+n)%42)}
}
function prediction(x){
 const q=s.p.find((v,n)=>!v.out&&!v.down456&&n!==s.t&&v.pos===x&&!truce(s,s.t,n)),t=s.tiles[x]
 if(t==='arena')return 'Rastgele rakip klonu'
 if(q)return 'Düello · '+s.names[s.p.indexOf(q)]+' · '+q.hp+' can'
 if(truce(s,s.t,s.homes.indexOf(x))||t==='ev'&&s.owners[x]&&truce(s,s.t,s.owners[x].i))return 'Anlaşma · Güvenli geçiş'
 if(t==='kale'&&s.p[s.homes.indexOf(x)]?.out)return 'Yıkık kale · Güvenli geçiş'
 if(t==='kale')return x===s.homes[s.t]?'Kendi kalen · İyileşme':guardInfo455(s.p[s.t],s.p[s.homes.indexOf(x)])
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
function market(p,a){
 const group403=({bank:'finance',pact:'trade'})[shop]||shop
 function heading403(t){
 const head=document.createElement('h3');head.className='group403';head.textContent=t;$('actions').append(head)
 }
 function link(id,title){
 if(group403&&group403!==id)return
 const open=group403===id
 btn((open?'▴ ':'▾ ')+title,()=>{
 const panel=$('actions'),top=panel.getBoundingClientRect?.().top
 ack453(id);preview='';shop=open?'':id;sale={x:null,buyer:null};show()
 if(top!=null&&typeof window!=='undefined'){
 const diff=panel.getBoundingClientRect().top-Math.max(8,top)
 if(Math.abs(diff)>1)window.scrollBy(0,diff)
 }
 })
 const button=$('actions').lastChild
 button.className=open?'active351':'menu351'
 if(button.dataset)button.dataset.market=id
 button.setAttribute?.('aria-expanded',String(open));mark453(button,id)
 }
 function offer(k,l,ok){a(k,l);let b=$('actions').lastChild;b.disabled=!ok;if(b.dataset){b.dataset.key=k;b.dataset.label=l}if(shop==='store')product453(b,k,l);else style451(b,k,l)}
 function line(txt){let el=document.createElement('div');el.className='caption';el.textContent=txt;$('actions').append(el)}
btn(shop==='dice'?'▴ Özel zar':'⚄ Özel zar',()=>{preview='';shop=shop==='dice'?'':'dice';show()})
 $('actions').lastChild.className='special453';$('actions').lastChild.setAttribute?.('aria-expanded',String(shop==='dice'))
 if(!shop){
 const group=part402($('actions'),'div','','stances453')
 ;['⚖ Dengeli','⚔ Hücum','🛡 Savunma'].forEach((text,n)=>{
 let b=part402(group,'button',text)
 b.setAttribute?.('aria-pressed',String(s.stance===n))
 b.title=['Standart hasar','Verilen +5 · Alınan +3','Verilen −3 · Alınan −4'][n]
 b.onclick=()=>send('stance'+n)
 part402(b,'small',['Standart','Vur +5 / Al +3','Vur −3 / Al −4'][n])
 })
 }
 if(shop&&shop!=='dice')$('actions').classList?.toggle('squares453',true)
 if(shop==='store')$('actions').classList?.toggle('store453',true)
 if(p.lvl>=2&&p.path==null)link('path','Uzmanlık seç')
 link('finance','Ekonomi')
link('fort','Kale · Sv '+fort(p))

 link('store','Mağaza');link('land','Bölgeler')
 link('trade','Diplomasi');link('smith','⚒ Demirci · '+(p.ore||0)+' ◆')




 link('tree','Yetenek ağacı · '+branches[p.role]+' · '+(points455(p))+' puan')
 let openRune=p.runes.length<Math.min(2,p.lvl-1)
 link('pet','Yoldaş & Rün'+(p.pet<0||openRune?' ✦':''))
 if(['smith','fort','land','tree','pet','trade'].includes(shop))vault500(p)
 if(!shop&&catch500(s,s.t))offer('rescue','Dönüş görevi · 3 turda av +220 / kayıp 60',true)
 if(!shop&&p.rescue>0)line('Av görevi · '+(p.rescue-1)+'. tur sonuna kadar')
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
 if(!p.insured)offer('insure','Yenilgi sigortası · 60 altın / canlanınca kaybı iade eder',p.g>=60)
 else line('Sigorta aktif')
 if(p.borrow)line('Kalan borç · '+p.borrow.due)
 s.p.forEach((v,b)=>{if(b!==s.t&&!s.p[b].out&&!v.down456)offer('lend'+b,s.names[b]+' · 200 borç ver / 4 × 55 al',!v.borrow&&!s.traded&&p.g>=200&&s.r+4<=limit(s))})
 }
 if(shop==='fort'){
 if(merchant4(s)&&p.merchant4!==s.r){
 line('Gezgin tüccar · Tur başına bir alışveriş')
 offer('herbs','Şifalı ot · +35 can · 55 altın',p.hp<p.h&&p.g>=55)
 offer('merchant','Nadir donanım · '+traderPrice454(s)+' altın',p.pack.length<12&&p.g>=traderPrice454(s))
 }
 line('🏰 Dayanıklılık '+p.c+'/'+maxFort(p)+' · Her seviye +10 dayanıklılık ve muhafıza +12 can, +2 saldırı, +1 zırh')
 if(fort(p)<10)offer('fort','Seviye '+(fort(p)+1)+' · '+upgrade(p)+' altın',p.g>=upgrade(p))
 fortPlans.forEach(([name,l,c,desc],n)=>{
 let pre={5:4,7:6,8:2}[n],title=name+' · '+desc
 if(built(p,n))line('✓ '+title)
 else offer('plan'+n,title+' · '+planCost6(p,n)+' altın / Sv '+l+(pre!=null?' + '+fortPlans[pre][0]:''),allowed(p,n))
 })
 }

 if(!shop&&s.raid)offer('raid','Gölge Titanı · Evre '+stage500(s.raid)+' · '+s.raid.hp+' can · Karşılık en çok '+[0,3,7,12][stage500(s.raid)]+' · Katıl',!p.sent)
 if(!shop&&p.perks.includes(69))offer('lucky','Şanslı zar',s.r>=(p.lucky||0))
 if(shop==='tree'){
 heading403('✦ Dağıtılabilir puan · '+(points455(p)))
 line(skills[p.role]+' · '+['Eksik canın üçte biri +18 hasar','Bir saldırıyı engelle, sonraki darbeye +10','+32 hasar ve üç yanma','Rakipten en fazla 90 altın, klondan 0','İki kat hasar','Savunmayı aş ve +20 vur','+18 hasar ve +15 can','Rakibi sersemlet','+28 hasar','+35 can','+20 hasar ve yanma','Üç zehir ve +15 hasar'][p.role]+' · 140 altın')
 let ok=points455(p)>0
 offer('tree0',branches[p.role]+' '+p.tree[0]+' · Aktif +5, iki puanda bekleme −1 tur · '+['Güç +1','Can +8','Güç +1','Altın +100','Güç +1','Zırh +1'][p.role<6?p.role:0]+'',ok)
 offer('tree1','Koruma '+p.tree[1]+' · İlk darbede +5 kalkan',ok)
 nodes455.forEach(([name,info,branch,cost,pre],n)=>{
 const need=pre!=null?nodes455[pre][0]:branch?'Koruma':branches[p.role]
 offer('node'+n,name+' · '+info+' · '+(skill455(p,n)?'✓ Açıldı':cost+' puan · Ön koşul '+need),can455(p,n))
 $('actions').lastChild.className='node455'
 })
 line('💎 Kalıntı hasarı +'+(p.relic||0))
 }
 if(group403==='finance'){
 heading403('Banka')
 offer('loan',p.debt?'Kalan borç '+p.debt:'Kredi +300 · 6 × 60',!p.debt)
 }


 if(group403==='trade'){
 heading403('🤝 Anlaşma ve ittifak')
  line('Bu tur ve sonraki iki tur boyunca düello, kuşatma, mülk savaşı ve kira yok. Klonlar etkilenmez.')
  s.p.forEach((v,id)=>{
   if(id===s.t||v.out||v.down456)return
   if(truce(s,s.t,id)){
 const end=s.pacts[pair(s.t,id)]
 line(s.names[id]+' · '+end+'. tur sonuna kadar')
 if(end<limit(s))offer('extend6-'+id,s.names[id]+' · 120 altın ver, '+Math.min(limit(s),end+2)+'. tura kadar uzatmayı öner',!s.offered&&p.g>=120)
 }
   else {
 offer('peace-'+id,s.names[id]+' · 90 altın ver, 3 tur barış öner',!s.offered&&p.g>=90)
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
 s.p.forEach((v,n)=>{if(n!==s.t&&!v.out&&!v.down456)btn((sale.buyer===n?'✓ ':'')+s.names[n]+' · '+v.g,()=>{sale.buyer=n;show()})})
 if(sale.buyer!==null&&sale.buyer!==s.t&&s.p[sale.buyer]){
 line('Teklif göndermek için fiyat seç')
 for(let cost of [120,180,240,360,480,720,960])offer('sell-'+sale.x+'-'+sale.buyer+'-'+cost,cost+' altın',s.p[sale.buyer].g>=cost)
 for(let [y,v] of Object.entries(s.owners))if(v.i===sale.buyer&&!v.loan)offer('swap-m-'+sale.x+'-'+sale.buyer+'-'+y,'Takas · #'+(+y+1)+' Sv '+v.l,true)
 }}}
 }
 if(shop==='pet'){
  heading403('🐾 Yoldaş seçimi');line('Ücretsiz seçimler maç boyunca geçerlidir.')
  if(p.pet<0)pets.forEach((pet,n)=>offer('pet'+n,pet+' · '+benefits[n],true))
  heading403('◆ Rünler · '+p.runes.length+'/2')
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
  line('Sandık, kılıç veya onarım · Birini seç')
  offer('chest','Sandık · 120',!s.used&&p.g>=120&&p.bag.length<8)
  offer('sword','⚔ +4 · 150',!s.used&&p.g>=150)
  offer('wall','Kale +30 · 150',!s.used&&p.g>=150&&p.c<maxFort(p))
  offer('chart','Zindan · 150 altın · 5 kat, kazanç garantisi yok',p.g>=150)
 }
 if(shop==='dice'){
  $('actions').classList?.toggle('dice451',true)
  function option(key,title){
   btn(title,()=>{preview=key;show()})
   let b=$('actions').lastChild;b.className=(key===preview?'chosen':'dieChoice')+' range451';b.setAttribute?.('aria-pressed',String(key===preview))
  }
  const fee=die6(s,p)
  line(fee.wait?'Tekrar kullanım · '+(s.r+fee.wait)+'. tur':'Her '+fee.gap+' turda bir · Tur ve altına göre fiyat')
  for(const [key,text] of [['short','Kısa · 1–3'],['long','Uzun · 4–6']]){option(key,text+' · '+fee.cost+' altın');$('actions').lastChild.disabled=!!fee.wait}
  if(!fee.wait&&['short','long'].includes(preview)){
   let {ns,spots,cost}=forecast(preview)
   spots.forEach((x,j)=>line(ns[j]+' adım · '+prediction(x)))
   offer(preview,p.g<cost?(cost-p.g)+' altın eksik':'Onayla · '+cost+' altın → Kalan '+(p.g-cost),p.g>=cost)
   $('actions').lastChild.className='confirm'
   btn('Vazgeç',()=>{preview='';show()})
  }
 }
 if(shop==='land'){
  line('Tam bölge başına +40 gelir ve %50 fazla kira')
  const owned=pair=>pair.some(x=>s.owners[x]?.i===s.t)
  s.regions.map((pair,d)=>({pair,d})).sort((a,b)=>Number(owned(b.pair))-Number(owned(a.pair))).forEach(({pair,d})=>region454(pair,d))
 }
}
let marked=-1,hover36=-1
function describeTile(n){
 const tile=s.tiles[n],o=s.owners[n],kind=s.beasts[n]
 let desc={
 'arena':'Klon arenası · Rakibin kopyasıyla savaş',
 'kale':s.p[s.homes.indexOf(n)]?.out?'Yıkık kale · Güvenli geçiş':s.names[s.homes.indexOf(n)]+' kalesi · '+s.p[s.homes.indexOf(n)]?.c+' dayanıklılık',
 'şans':'Şans kartı · Rastgele bir olay',
 'kristal':'Kristal · Can, saldırı veya altın seç',
 'tapınak':'Tapınak · Canını tamamen doldur',
 'sandık':'Sandık · 160 altın ve ekipman',
 'canavar':tile==='canavar'?enemyInfo455(s,n):''
 }[tile]
 if(tile==='canavar'&&night4(s)&&kind<3)desc=(s.r+n)%3===0?'Ay Yutan · Efsanevi kalıntı':'Gece Avcısı · Zehirli saldırı'
 if(sites[tile])desc=tile+' · '+sites[tile]
 if(tile==='kale'&&n!==s.homes[s.t]&&s.homes.includes(n)&&!s.p[s.homes.indexOf(n)].out)desc+=' · '+guardInfo455(s.p[s.t],s.p[s.homes.indexOf(n)])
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
 for(let i of [...s.p.keys()].sort((a,b)=>Number(!!s.p[a].out)-Number(!!s.p[b].out)||score(s,b)-score(s,a))){
 row(s.names[i],s.p[i].out?'Elendi':score(s,i)+' puan',s.p[i].w+' zafer · Ekonomi / Savaş '+points(s,i).join(' / '))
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
  migrate455(data.s);return data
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
