
const ROLL_MS=950,SPIN=ROLL_MS+800,STEP=380,PAUSE=750
const roles=['Barbar','Şövalye','Büyücü','Tüccar','Suikastçı','Okçu']
const traits=['Can azaldıkça güçlenir · Öfke','%15 az hasar · Siper','%20 güçlü özel · Meteor','%16 fazla gelir · Altın çal','%20 kritik · Çift darbe','%15 kaçınma · Delici ok']
const talents=['Keskin çelik · +3 saldırı','Demir deri · +1 savunma','Yaşam kökü · +20 can','Lonca · Sıra geliri +20','Şifa · Sıra başında +12 can','Hazine · +230 altın','Yıkım · Kuşatmada +25 kale hasarı','Avcı · Canavarlara +6 hasar','Kan bağı · Zaferde +20 can']
const skills=['Öfke','Siper','Meteor','Yankesici','Çift darbe','Delici ok']
const branches=['Kan hiddeti','Çelik sur','Yıldız ateşi','Kervan','Pusu','Rüzgâr']
const slots=['Silah','Zırh','Miğfer','Yüzük','Kolye'],sets=['Kül','Ay','Sis','Kuzey','Güneş','Tufan','Fırtına','Yılan','Şafak','Boşluk']
const ranks=['Sıradan','Nadir','Destansı','Efsanevi']
const sites={'kara borsa':'80 altına rastgele eşya','kumarhane':'60 altın yatır, yarı şansla 150 kazan','zindan':'Beş kat ve gizli odalar. Son boss yarı canda ikinci evreye geçer.','portal':'Boş bir hazine veya şifa karesine git','şifa':'Tam iyileş ve +10 azami can','hazine':'220 altın ve nadir eşya','demirci':'En iyi eşyanı geliştir','mezarlık':'15 can karşılığı lanetli eşya'}
const climates=['Altın yağmuru · +150 altın','İstila · Canavar gücü +6','Kira iki kat','Kıtlık · Sıra geliri yarım','Kanlı ay · Hasar +4','Gezgin tüccar · Kalede nadir eşya 85 altın','Kriz · Kiralar yarım','İnşaat patlaması · Mülk başına 40 altın','Meteor yağmuru · −8 can, +3 cevher','Altın çağı · +60 sıra geliri','Usta ustalar · +4 cevher','Tahkimat · +20 kale canı','Hasat · Aktif mülk seviyesi başına +15 altın']
const effects=['Saldırı +2','Savunma +1','Azami can +15','Gelir +25','Şifa +8/tur','Kritik +6%','Kaçınma +4%','Vampir +8%','Kira +15%','Zafer +55 altın','Kalkan +10','Boss hasarı +5']
const families=['Kor','Dalgalar','Orman','Gölge','Yıldız']
const marks=['Kılıç','Siper','Kök','Sikke','Pınar','Pençe','Tüy','Diş','Mühür','Taç','Kubbe','Av']
for(let a=0;a<5;a++)for(let b=0;b<12;b++)talents.push(families[a]+' '+marks[b]+' · '+effects[b]+' / '+['yanma','donma','zehir','can çalma','sersemletme'][a])
talents.push('Şanslı zar · Üç turda bir ücretsiz tekrar','Vampir · %15 can çalma','Altın kral · Kira +%30')
function countOf(p,b){return p.perks.filter(n=>n>=9&&n<69&&(n-9)%12===b).length}
function school(p,a){return p.perks.filter(n=>Math.floor((n-9)/12)===a).length}
function drawItem(p,rare=false,curse=false,depth=0){
 if(p.pack.length>=12){p.g+=75;return 'Çanta dolu · +75 altın'}
 let set=Math.floor(Math.random()*sets.length),slot=Math.floor(Math.random()*5)
 let rank=Math.min(3,Math.floor(Math.random()**2*4)+(rare?1:0))
 if(depth){
 const roll=Math.random()+.105*(depth-1)
 rank=roll<.53?0:roll<.81?1:roll<.95?2:3
 }
 let it={set,slot,rank,plus:0,curse:curse||Math.random()<.09,stat:[0,1,1,2,3][slot],on:!(p.worn[slot]>=0)&&!p.pack.some(v=>v.on&&v.slot===slot)}
 if(it.curse)it.on=false;p.pack.push(it);return label(it)
}
function gearCost600(rank,level){return 100+10*rank+Math.round(level**2*(50+rank*2)/5)*5}
function temperCost600(v){return 100+60*v.rank+25*v.plus}
function strength(v){return v.rank+1+v.plus+(v.curse?3:0)}
function label(v){return sets[v.set]+' '+slots[v.slot]+' · '+stat452(v)+(v.curse?' · −3 can/tur':'')+(v.gem!=null?' · '+jewels[v.gem]:'')}
function active(p){return p.pack.filter(x=>x.on)}
function bonusOf(p,n){return active(p).reduce((a,v)=>a+(v.stat===n?strength(v):0),0)}
function setPower(p){return sets.reduce((a,_,j)=>a+Math.floor(active(p).filter(x=>x.set===j).length/2)*4,0)}
function price(v){return 45+15*v.rank+30*v.plus}
function bid(s){return (s.auction.amount||60)+20}
function newClass(p){return p.tree[0]||0}
function addRaid(s,i,dmg,note){
 let raid=s.raid,v=Math.min(raid.hp,dmg);raid.hp-=v;raid.hits[i]+=v;const player=s.p[i];player.dealt=(player.dealt||0)+v;raid.max??=s.p.length*75
 if(raid.hp){let stage=stage500(raid),loss=Math.min(Math.max(0,player.hp-1),[0,3,7,12][stage]);player.hp-=loss;note('Gölge Titanı · '+['','Gölge oku','Karanlık dalga','Kıyamet'][stage]+' −'+loss+' can','savaş',i)}
 note(s.names[i]+' → Dünya bossu · '+v+' hasar · '+raid.hp+' can')
 if(!raid.hp){
 s.report451={source:'world',name:'Gölge Titanı',rows:raid.hits.map((damage,n)=>[s.names[n],damage,damage*3]),loot:[]}
 s.p.forEach((p,n)=>{let gain=Math.round(raid.hits[n]*3);p.g+=gain;if(gain)note(s.names[n]+' · Katkı ödülü +'+gain+' altın','ekonomi',n)});const leader=raid.hits.indexOf(Math.max(...raid.hits));const gift=drawItem(s.p[leader],true);s.report451.loot.push(s.names[leader]+' · '+gift);note(s.names[leader]+' · Katkı lideri · '+gift,'ekonomi',leader);s.raid=null}
}
function clash(s,f,p,q,atk,hit,damage,fx){
 let src=atk?p:f.clone||(f.duel?q:null),dst=atk?f.clone||(f.duel?q:null):p
 let side=atk?'x':'y',other=atk?'y':'x',turn=f.hits[atk?0:1]+1
 let ability=atk?f.cast:false
 if(ability)f.cast=false
 if(f.skip===side){fx.push('Sersemledi');f.skip=null;return 0}
 if(src){
 let r=src.role
damage+=strike500(s,f,src,atk,turn,fx)
damage+=stone(src,0)+relicBonus(src,0)
 if(src.lvl>=5&&(r===4||r===5)&&turn%2===0)damage+=2
 if(turn===1)damage+=6*crest(src,0)
 if(f[other]<.3*f.max[atk?1:0])damage+=8*crest(src,1)
 if(turn%3===0)damage+=7*crest(src,2)
 if(f.type==='kuşatma')damage+=9*crest(src,3)
 if(f.duel)damage+=6*crest(src,4)
 if(f.boss)damage+=7*crest(src,5)
 if(form(src)==='Ejder'){damage+=6;if(turn===1)fx.push('Ejder formu +6')}
 if(crest(src,0)&&crest(src,6)&&turn===1){damage+=12;fx.push('Gizli birleşim · Şafak +12')}
if(r===6)damage+=Math.min(10,src.w*2)+2
 if(src.lvl>=3&&[2,3,6,7,9,11].includes(r)&&turn%2===0)damage+=Math.min(4,1+Math.floor(src.lvl/2))
  if(r===10&&f[side]*2<src.h)damage+=7
 if(src.path===0)damage+=2+r%3
 if(src.path!=null)damage+=mastery(src)-1
 if(atk&&f.finisher){f.finisher=false;fx.push(ult[r]);damage+=[45,0,25,0,damage*2,32,24+6*p.w,0,20+Math.floor((f.max[1]-f.y)/2),0,p.h-f.x,0][r]}
 damage+=bonusOf(src,0)+setPower(src)+(src.relic||0)+(atk&&f.boss?5*countOf(src,11):0)
 if(r===0)damage+=Math.floor((1-f[side]/src.h)*10)
 if(r===2&&hit)damage=Math.round(damage*1.2)
 if(Math.random()<Math.min(.65,(r===4?.2:.04)+.06*countOf(src,5)+bonusOf(src,2)/100+crest(src,6)*.06+relicBonus(src,4)/100)){damage*=2;fx.push('Kritik')}
 if(ability){
 fx.push(skills[r]);damage+=newClass(src)*5
 if(r===0)damage+=18+Math.floor((p.h-f.x)/3)
 if(r===1){f.block=true;damage+=Math.min(12,src.def*2)}
 if(r===2){damage+=32;f.burn=3}
 if(r===3){let g=Math.max(0,Math.min(90,f.duel?q.g:f.clone?0:60));if(f.duel)q.g-=g;p.g+=g;damage+=Math.floor(g/5);fx.push('+'+g+' altın')}
 if(r===4)damage=Math.round(damage*1.75)
 if(r===5)damage+=20+(dst?.def||0)
if(r===6||r===9){
 const healing=r===6?15:35,overflow=Math.max(0,f.x+healing-p.h)
 f.x=p.hp=Math.min(p.h,f.x+healing)
 if(r===6)damage+=18
 if(overflow){const burst=Math.ceil(overflow*.7);damage+=burst;fx.push('Taşan şifa +'+burst)}
 }
 if(r===7){f.skip='y';if(!dst){damage+=14;fx.push('Yaban kökü +14')}}
 if(r===8){damage+=28;if(turn===1){damage+=5;fx.push('İaido açılışı +5')}}
 if(r===10){damage+=20;f.burn=2}
 if(r===11){damage+=15;f.toxy=3;if(f.armor){f.armor=Math.max(0,f.armor-2);fx.push('Asit · Zırh −2')}}
 }
 if(turn%3===0){
 if(school(src,0))f['fire'+other]=2
 if(school(src,2))f['tox'+other]=3
 if(school(src,1)||school(src,4)){f.skip=other;fx.push(school(src,1)?'Donma':'Sersemletme')}
 }
 if(school(src,2)&&school(src,3)){damage+=4;fx.push('Gizli birleşim · Zehirli kan +4')}
 if(school(src,0)&&school(src,1)){damage+=5;fx.push('Gizli birleşim · Termal şok +5')}
 }
 if(!atk&&f.species>=0&&f.species<3){
  const stance=p.stance??s.stance
  if(f.species===0&&turn===1&&stance!==2){damage+=5;fx.push('Pusu +5')}
  if(f.species===1&&turn%3===0&&stance!==2){damage+=4;fx.push('Kemik yağmuru +4')}
  if(f.species===2&&turn%3===0&&stance!==1){damage+=7;fx.push('Yer sarsıntısı +7')}
 }
 if(!atk&&f.species===5)f.toxx=3
 if(!atk&&f.species===3)f.firex=3
 if(!atk&&f.grade){const periodic=f.grade===1?turn%3===0:f.grade===2?turn%2===0:turn%3===1;if(periodic){const strike=[0,3,5,9][f.grade];damage+=strike;fx.push(['','Ağır darbe','Çifte pençe','Alev patlaması'][f.grade]+' +'+strike);if(f.grade===3)f.firex=Math.max(f.firex||0,2)}}
 if(!atk&&f.boss&&turn%3===0){const move=bossMove480(f,s.r);damage+=move.damage;fx.push('Kıyamet darbesi · '+move.title+' +'+move.damage);if(move.burn)f.firex=Math.max(f.firex||0,move.burn);if(move.poison)f.toxx=Math.max(f.toxx||0,move.poison)}
 if(atk&&f.armor&&!(ability&&p.role===5)){
 const armor=Math.max(0,f.armor-(skill455(p,4)?2:0))
 if(armor){damage-=armor;fx.push('Zırh −'+armor)}
 }
 if(src&&skill455(src,0)&&turn===1)damage+=5
 if(dst&&skill455(dst,1)&&turn%3===0)damage-=4
 if(src&&skill455(src,5)&&turn===3)f[side]=src.hp=Math.min(src.h,f[side]+9)
 if(f.burn&&atk){damage+=7;f.burn--;fx.push('Meteor +7')}
 for(let k of ['fire','tox'])if(f[k+other]){damage+=5;fx.push(k==='fire'?'Yanma +5':'Zehir +5');f[k+other]--}
 if(s.climate===4)damage+=4
 if(dst){
damage-=block500(dst,turn)
damage-=stone(dst,1)+relicBonus(dst,2)+(turn===1?12*crest(dst,7):0)
 if(form(dst)==='Grifon'){damage-=4;if(turn===1)fx.push('Grifon formu −4')}
 if(!(ability&&p.role===5))damage-=Math.ceil(bonusOf(dst,1)/2)
 if(dst.role===1){dst.riposte=Math.max(0,Math.round(damage*.075))+(dst.focus===0?5:0);damage*=.85}
 if(Math.random()<Math.min(.45,(dst.role===5?.15:0)+countOf(dst,6)*.04)){fx.push('Kaçındı');return 0}
 if(!atk&&f.guard){f.guard--;fx.push('Nihai kalkan');return 0}
if(!atk&&f.block){f.block=false;fx.push('Siper ve karşı saldırı');f.counter=10;return 0}
 if(turn===1){let shield=10*countOf(dst,10)+dst.tree[1]*5;if(shield){damage-=shield;fx.push('Kalkan '+shield)}}
 }
 if(atk&&f.counter){damage+=f.counter;f.counter=0;fx.push('Karşı saldırı +10')}
 damage=Math.max(1,Math.round(damage))
 let rate=src?.perks?(countOf(src,7)*.08+school(src,3)*.05+(src.perks.includes(70)?.15:0)):0
 let heal=Math.min(f.max[atk?0:1]-f[side],Math.ceil(Math.min(damage,f[other])*Math.min(.35,rate)))
 if(heal>0){f[side]+=heal;if(src)src.hp=f[side];fx.push('Can çalma +'+heal)}
 return damage
}

const gear=['Bakır kılıç','Ay kılıcı','Güneş kılıcı','Deri yelek','Çelik gömlek','Ejder zırhı','Günışığı','Dağ Yüreği']
const rarity=['Yaygın','Nadir','Destansı']
const pets=['Kurt','Anka','Tilki']
const benefits=['Her üçüncü vuruşta +10 hasar','Saldırı zaferinde +20 can','Sıra başında +20 altın']
const runes=['Ateş','Buz','Yıldırım']
const powers=['+2 vuruş hasarı','Gelen hasar −2','İlk vuruşta +8 hasar']
const combos={'01':'Buhar · İlk darbeyi 8 azaltır','02':'Plazma · Her üçüncü vuruş +12','12':'Kırağı · İkinci vuruş +14'}
function combo(p){return p.runes.slice().sort().join('')}
function slotOf(n){return n<3||n===6?0:1}
function tier(n){return n<0?0:n>=6?4:n%3+1}
function item(n,p={}){return gear[n]+' · +'+base452(p,n)+(slotOf(n)?' savunma':' hasar')}
function unbase455(p,slot){
 const n=p.worn[slot]
 if(n>=0){p[slot?'def':'a']-=base452(p,n);p.worn[slot]=-1}
}
function migrate455(s){
 for(const v of [...s.p.flatMap(p=>p.pack||[]),s.auction?.lot,...(s.events||[]).map(e=>e.prize455?.item)])if(v?.rank===ranks.length)v.rank=ranks.length-1
 if(!s.p.every(p=>Array.isArray(p.worn)&&p.worn.length===2&&Array.isArray(p.bag)&&p.bag.every(n=>Number.isInteger(n)&&gear[n])&&p.pack.every(v=>v&&Number.isInteger(v.slot)&&slots[v.slot]&&sets[v.set]&&ranks[v.rank]&&Number.isFinite(v.plus))&&(!p.nodes455||Array.isArray(p.nodes455)&&p.nodes455.every(n=>Number.isInteger(n)&&nodes455[n]))))throw Error('Geçersiz envanter kaydı')
 for(const p of s.p){
 for(let slot=0;slot<2;slot++){const n=p.worn[slot];if(n>=0&&(!p.bag.includes(n)||slotOf(n)!==slot))unbase455(p,slot)}
 const worn=new Set()
 for(const v of p.pack)if(v.on){
 if(!Number.isInteger(v.slot)||!slots[v.slot]||worn.has(v.slot)||p.worn[v.slot]>=0)v.on=false
 else worn.add(v.slot)
 }
 }
 const p=s.p[s.t]
 p.stance??=s.stance||0
 s.stance=p.stance
}
function equip(p,n){
 if(!gear[n]||!p.bag.includes(n))return
 for(const v of p.pack)if(v.slot===slotOf(n))v.on=false
 const slot=slotOf(n),old=p.worn[slot],diff=base452(p,n)-base452(p,old)
 if(slot)p.def+=diff;else p.a+=diff
 p.worn[slot]=n
}
function impact(s,special,attacker,effects=[]){
 const f=s.f,p=s.p[s.t],q=f.clone||s.p[f.target]
 const enemy=f.clone||(f.duel?q:null),src=attacker?p:enemy,dst=attacker?enemy:p
 let count=f.hits[attacker?0:1]+1
 let value=attacker?p.a*(special?(p.role===2?3:2):1)+(f.type==='canavar'&&p.perks.includes(7)?6:0)-((f.duel||f.clone)?q.def:0):f.b-p.def
 function mod(name,n){value+=n;effects.push(name+' '+(n>0?'+':'')+n)}
 if(enemy?.stance===1)mod('Rakip hücum',attacker?3:5)
 if(enemy?.stance===2)mod('Rakip savunma',attacker?-4:-3)
 if((p.stance??s.stance)===1)mod('Hücum',attacker?5:3)
 if((p.stance??s.stance)===2)mod('Savunma',attacker?-3:-4)
 if(src){
  if(src.pet===0&&count%3===0)mod('Kurt',10)
  if(src.runes.includes(0))mod('Ateş',2)
  if(src.runes.includes(2)&&count===1)mod('Yıldırım',8)
  if(combo(src)==='02'&&count%3===0)mod('Plazma',12)
  if(combo(src)==='12'&&count===2)mod('Kırağı',14)
 }
 if(dst){
  if(dst.runes.includes(1))mod('Buz',-2)
  if(combo(dst)==='01'&&count===1)mod('Buhar',-8)
 }
 return Math.max(1,value)

}
const enemies=['Goblin','İskelet','Golem','Kadim Ejderha','İskelet Kral','Örümcek Kraliçe','Taş Muhafız','Şeytan Lordu']
const COST=140
const districts='ABCDEFGHIJ'
function full(s,i,d){return !!s.regions[d]&&s.regions[d].every(x=>s.owners[x]?.i===i&&!s.owners[x].loan)}
function complete(s,i){return s.regions.filter((_,d)=>full(s,i,d)).length}
function rent(s,x){let o=s.owners[x],p=s.p[o.i];return o.loan?0:Math.round(o.l*(full(s,o.i,s.zones[x])?135:90)*(s.climate===2?2:s.climate===6?.5:1)*(1+(o.guild===0?.25:0)+.12*crest(p,10)+relicBonus(p,5)/100+.15*countOf(p,8)+(p.perks.includes(71)?.3:0)))}
const quests=[['İki mülk edin',2,110],['Üç savaş kazan',3,150],['İki rün birleştir',2,90]]
const badges=['İlk galibiyet','Boss avcısı','Bölge sahibi','Efsanevi eşya','Kaleyi yıkan','Maç galibi']
const world=['Hasat · Her oyuncuya 100 altın','Şifalı yağmur · En fazla 30 can yenilenir','Usta demirci · Her oyuncuya +2 saldırı','Kervan · Her oyuncuya 120 altın','Kale onarımı · En fazla 25 dayanıklılık yenilenir','Kutsama · Her oyuncuya +1 savunma']
function progress(s,i){
 const p=s.p[i]
 return [Object.values(s.owners).filter(o=>o.i===i).length,p.w,p.runes.length]
}
const difficulties=['Kolay','Normal','Zor']
function style480(p){return [0,2,0,1,0,2,0,2,0,2,0,1][p.role]??1}
function bossMove480(f,round){
 const id=f.species,damage=4+Math.min(8,round>>1),title=['Pusu','Kemik yağmuru','Yer sarsıntısı','Kor nefesi','Kraliyet laneti','Zehir ağı','Fay kırığı','Cehennem mührü'][id]||'Kıyamet'
 const burn=id===7&&f.rage?2:0,poison=id===5?3:0
 return {title,damage:damage+(f.rage&&(id===4||id===6)?2:0)-(burn?3:0),burn,poison}
}
function die6(s,p){
 const stage=Math.min(2,Math.floor(3*(s.r-1)/limit(s)))
 const cost=[120,220,340][stage]+Math.min(300,Math.floor(Math.max(0,p.g-800)/500)*40)
 return {cost,wait:Math.max(0,(p.nextDie6||0)-s.r),gap:stage===2?3:2}
}
function planCost6(p,n){return Math.round(fortPlans[n][2]*(1+.1*(p.buildings?.length||0))/5)*5}
function tactic(s){
 const p=s.p[s.t],style=style480(p),opponents=s.p.filter(a=>a!==p&&!a.out)
 const values=Array.from({length:6},(_,n)=>{
  const x=(p.pos+n+1)%42,t=s.tiles[x],o=s.owners[x]
  const foe=s.p.find((v,id)=>v!==p&&!v.out&&!v.down456&&v.pos===x&&!truce(s,s.t,id))
  const duel=q=>p.hp*Math.max(1,p.a+bonusOf(p,0)-q.def)>=q.hp*Math.max(1,q.a+bonusOf(q,0)-p.def)?(style===0?130:80):-240
  if(t==='arena'&&opponents.length)return opponents.reduce((n,q)=>n+duel(q),0)/opponents.length
  if(foe)return duel(foe)
  if(t==='kale'&&x!==s.homes[s.t]){
   const home=s.homes.indexOf(x);if(!s.p[home]||s.p[home].out||truce(s,s.t,home))return 20
   const g=guard455(p,s.p[home]),cost=Math.max(0,Math.ceil(g.hp/Math.max(1,p.a-g.armor))-1)*Math.max(1,g.atk-p.def)
   return p.hp>cost?(s.p[s.homes.indexOf(x)].c<=50?1600:380):-260
  }
  if(t==='tapınak'||t==='kale')return (p.h-p.hp)*3
  if(t==='sandık')return 235
  if(t==='kristal')return 225
  if(t==='ev'){
   if(o)return o.i!==s.t?-Math.min(rent(s,x),180):25
   const cost=landCost(s,x),pair=s.regions[s.zones[x]].some(z=>s.owners[z]?.i===s.t)
   return p.g<cost?0:pair&&p.g>=cost+180?(s.cfg.rule===2?620:390):style===1?130:75
  }
  if(t==='canavar'){
   const {hp,atk,armor,id}=beast455(s,x,undefined,p),hits=Math.ceil(hp/Math.max(1,p.a+bonusOf(p,0)-armor+(p.perks.includes(7)?6:0)))-1
   return p.hp>hits*Math.max(1,atk-p.def)?(id>=3?330:125)+(s.cfg.rule===3?150:style===0?35:0):-200
  }
  return 55
 })
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length
 const opts=[['roll',avg(values)]]
 const {cost,wait}=die6(s,p)
 if(!wait&&p.g>=cost)opts.push(['short',avg(values.slice(0,3))-cost],['long',avg(values.slice(3))-cost])
 return opts.sort((a,b)=>b[1]-a[1])[0][0]
}

roles.push('Nekromansır','Druid','Samuray','Rahip','Viking','Simyacı')
skills.push('Ruh sökümü','Kök sarmaşığı','İaido','Kutsama','Balta yağmuru','Asit şişesi')
traits.push('+2 temel, zafer başına +2 hasar (en çok +10) · Ruh sökümü','Her tur +8 can · Kök sarmaşığı','İlk darbe +8 · İaido','Sıra başında +12 can · Kutsama','Yarı can altında +7 hasar · Balta yağmuru','Turda +15 altın · Asit şişesi')
branches.push('Öte dünya','Yaban','Bushido','İnanç','Kuzey','İksir')
const paths=['Cellat Dağlı Yağmacı','Düellocu Paladin Sancaktar','Alev Buz Kehanet','Korsan Kervancı Sarraf','Gölge Sis Hırsız','Avcı Gözcü İzci','Kemik Hayalet Ruhçu','Diken Meşe Hasat','Ronin Daimyo Hatamoto','Engizisyon Mabet Adak','Berserker Jarl Denizci','Barut Panzehir Damıtım'].map(x=>x.split(' '))
const ult=['Yıkım','Kale yemini','Süpernova','Hazine filosu','Ölüm işareti','Ok fırtınası','Ruh ordusu','Bahar','Son kesik','Mucize','Ragnarök','Büyük dönüşüm']
const ultimateInfo=['+45 hasar','İki darbeyi engelle','+25 hasar ve 4 yanma','+180 altın','Sonraki darbe ×3','+32 hasar ve sersemlet','Zafer başına +6 hasar ve +24','Tam iyileş','Eksik düşman canının yarısı +20 hasar','+50 can ve kalkan','Eksik can kadar hasar','+25 azami can ve +3 güç']
function mastery(p){return Math.min(5,1+Math.floor((p.lvl-1+p.w)/2))}
function pathText(p,n){return paths[p.role][n]+' · '+['Hasar +'+(2+p.role%3),'Can +'+(20+p.role%4*5),'Tur geliri +'+(25+p.role%5*4)][n]}
function ultimate(p,f){
 let r=p.role
 if(r===1)f.guard=2
 else if(r===2)f.burn=4
 else if(r===3)p.g+=180
 else if(r===5)f.skip='y'
 else if(r===7)p.hp=p.h
 else if(r===9){p.hp=Math.min(p.h,p.hp+50);f.guard=1}
 else if(r===11){p.h+=25;p.hp+=25;p.a+=3;f.max[0]=p.h}
 f.x=p.hp;f.finisher=true;p.spent=true
}


function landCost(s,x){
 if(s.owners[x])return 180
 let n=s.regions[s.zones[x]]?.filter(y=>s.owners[y]).length||0
 return Math.max(140,180+30*n+(s.climate===7?20:s.climate===6?-20:0)-Math.floor(s.r/5)*10)
}
function routes(s,i){return new Set(Object.keys(s.owners).filter(x=>s.owners[x].i===i&&!s.owners[x].loan).map(x=>s.zones[x])).size}
function balanceSheet(s,i){
 let p=s.p[i]
 return (p.deposit?200:0)-(p.borrow?.due||0)+s.p.reduce((v,a)=>v+(a.borrow?.from===i?a.borrow.due:0),0)
}

const fortPlans=[
 ['Gözetleme kulesi',1,110,'Muhafız gücü +3'],
 ['Kışla',2,130,'Muhafız canı +40'],
 ['Hendek',3,140,'Kale hasarı −12'],
 ['Dikenli tuzak',4,120,'Kuşatmacıya girişte 15 hasar'],
 ['Değirmen',2,160,'Her tur +25 altın'],
 ['Dökümhane',5,200,'Her tur +35 altın'],
 ['Koçbaşı',3,150,'Kuşatma hasarı +15'],
 ['Mancınık',6,220,'Muhafız canı −35'],
 ['İç sur',8,240,'Her tur +8 kale canı']]
function fort(p){return p.fort||1}
function maxFort(p){return 150+10*(fort(p)-1)}
function built(p,n){return !!p.buildings?.includes(n)}
function upgrade(p){return 75+15*fort(p)}
function allowed(p,n){return fort(p)>=fortPlans[n][1]&&!built(p,n)&&p.g>=planCost6(p,n)&&(![5,7,8].includes(n)||built(p,{5:4,7:6,8:2}[n]))}


const chambers=['Şifa odası','Lanetli oda','Nöbetçi','Kadim bekçi','Son mühür','Boş oda','Gizli hazine','Yeraltı tüccarı']
function following452(s,i){
 for(let n=1;n<=s.p.length;n++){
 const j=(i+n)%s.p.length
 if(!s.p[j].out)return j
 }
 return i
}
function eliminate452(s,n){
 const v=s.p[n]
 v.out=true
 delete v.down456;delete v.refund456
 for(let [x,o] of Object.entries(s.owners))if(o.i===n)delete s.owners[x]
 for(let list of [s.pacts,s.allies4])if(list)for(let key of Object.keys(list))if(key.split('-').includes(String(n)))delete list[key]
 for(let p of s.p)if(p.borrow?.from===n)delete p.borrow
}
const dungeonFee452=150
function delve(s){
 let rooms=[]
 for(let i=0;i<4;i++){
 const x=Math.random()
 rooms.push(x<.05?5:x<.13?6:x<.20?7:x<.28?0:x<.35?1:x<.95-i*.07?2:3)
 }
 rooms.push(4)
 s.phase='depth';s.run={depth:0,gold:0,rooms,boss6:3+Math.floor(Math.random()*5),entry:150,last:'Giriş −150 altın'}
 s.log='Zindan · Giriş −150 altın'
}
function purse452(depth){
 return Math.floor(Math.random()**1.45*(26+depth*22))
}
function stat452(v){
 return '+'+(v.stat===1?Math.ceil(strength(v)/2):strength(v)*(v.stat===3?10:1))+[' hasar',' savunma','% kritik',' altın/tur'][v.stat]
}
function base452(p,n){return n==null||n<0?0:tier(n)*(slotOf(n)?1:2)+(p.improve?.[n]||0)}
// A fatal hit can precede the settlement tick by the duration of its animation.
function watching456(s,i){
 const f=s.f
 return !!(s.p[i]?.down456||f&&(s.t===i&&f.x===0||f.duel&&f.target===i&&f.y===0))
}
function spare452(s,i,k){
 const p=s.p[i]
 if(!p||p.out||watching456(s,i)||['class','end','trade','auction'].includes(s.phase))return false
 const m=/^(forge|cashout|raise|vendor)-(\d{1,2})$/.exec(k)
 if(!m)return false
 const id=+m[2],base=m[1]==='raise'||m[1]==='vendor',v=p.pack[id]
 const worn=base?p.worn.includes(id):v?.on
 if(base?!p.bag.includes(id):!v)return false
 if(worn&&(!['raise','forge'].includes(m[1])||s.phase!=='roll'||i!==s.t))return false
 const name=base?gear[id]:sets[v.set]+' '+slots[v.slot]
 let text
 if(m[1]==='forge'||m[1]==='raise'){
 const level=base?p.improve?.[id]||0:v.plus,cost=gearCost600(base?tier(id)-1:v.rank,level)
 if(p.g<cost||level>=5)return false
 p.g-=cost
 if(base){p.improve??={};p.improve[id]=(p.improve[id]||0)+1;if(worn)p[slotOf(id)?"def":"a"]++}else v.plus++
 text='geliştirildi · −'+cost+' altın'
 }else{
 const amount=base?30+tier(id)*15+(p.improve?.[id]||0)*30:price(v)
 if(base){p.bag.splice(p.bag.indexOf(id),1);if(p.improve)delete p.improve[id]}
 else p.pack.splice(id,1)
 p.g+=amount;text='satıldı · +'+amount+' altın'
 }
 s.events.push({r:s.r,id:i,cat:'ekonomi',text:s.names[i]+' · '+name+' '+text})
 return true
}



sets.push('Kehribar','Gece','Zümrüt','Yakut','Kırağı','Duman','Şimşek','Safir','Göl','Çöl','Bakır','Ejder')
const orders=['Volkan','Kutup','Bataklık','Ayaz','Kum','Deniz','Fırtına']
const crests=['İlk darbe +6','İnfaz +8 (hedef %30 altında)','Üçüncü darbelerde +7','Kuşatma +9','Düello +6','Boss +7','Kritik +%6','İlk darbe kalkanı +12','Tur geliri +24','Tur şifası +9','Kira +%12','Zafer +55 altın']
for(let [a,name] of orders.entries())for(let [b,desc] of crests.entries())
 talents.push(name+' '+marks[b]+' · '+desc+' / '+['güç +1','can +10','savunma +1','altın +90','kale +12','şifa +30','gelir +10'][a])
function crest(p,b){return p.perks.filter(n=>n>=72&&(n-72)%12===b).length}
const relicNames=['Güneş taşı','Ay pençesi','Kurt dişi','Obsidyen uç','Şafak kılıcı','Kral tacı','Ay kasesi','Tüccar mührü','Altın dal','Dilek pulu','İnci kabuk','Kaya kalp','Demir post','Gök zırhı','Buz çanı','Can pınarı','Yosun dalı','Druid özü','Anka tüyü','Bahar gülü','Gece gözlüğü','Ay oku','Avcı nişanı','Bozkır yayı','Ölüm zarı','Kira defteri','Saray anahtarı','Çarşı mührü','Lonca sancağı','Banka kasası']
function relicValue(n){return [6,25,2,6,4,10][Math.floor(n/5)]+n%5}
function relicText(n){return relicNames[n]+' · '+['Hasar','Tur geliri','Koruma','Tur şifası','Kritik %','Kira %'][Math.floor(n/5)]+' +'+relicValue(n)}
function relicBonus(p,t){return (p.artifacts||[]).reduce((v,n)=>v+(Math.floor(n/5)===t?relicValue(n):0),0)}
function artifact(p){
 let pool=relicNames.map((_,n)=>n).filter(n=>!p.artifacts?.includes(n))
 if(!pool.length){p.g+=200;return 'Koleksiyon tam · +200'}
 let n=pool[Math.floor(Math.random()*pool.length)];(p.artifacts??=[]).push(n);return relicText(n)
}
const jewels=['Yakut +3 hasar','Safir +3 koruma','Zümrüt +30 tur geliri']
function stone(p,n){return active(p).filter(v=>v.gem===n).length*3}
function form(p){
 if(p.perks.some(n=>n>=72)&&p.w>=2)return 'Ejder'
 if(p.runes.length===2&&p.lvl>=4)return 'Grifon'
 return ''
}
function canFuse(a,b){return a&&b&&a!==b&&!a.on&&!b.on&&a.rank===b.rank&&a.rank<ranks.length-1&&b.gem==null}


const chanceNames600=['Kayıp kese','Usta demirci','Yol vergisi','Yaşam pınarı','Gezgin tüccar','Taş tılsım','Kayıp sunak','Işınlan · Bir kare seç','Kalene dön','Rastgele düello','Tüm rakiplerden %10 haraç','Rastgele rakipten %10 haraç','%10 haraç · Rakibini seç','Zorunlu satış · Bina ve alıcı seç','El koy · Rakip binası seç']
function drawChance600(s){return Math.floor(Math.random()*15)}
function chanceOptions600(s){
 const card=s.card600,out=[],i=s.t
 const put=(key,text,data)=>out.push({key:'card-'+card+'-'+key,text,...data})
 if(card===7)s.tiles.forEach((tile,x)=>put(x,'#'+(x+1)+' · '+tile+(s.owners[x]?' · '+s.names[s.owners[x].i]:tile==='kale'?' · '+s.names[s.homes.indexOf(x)] :''),{x}))
 if(card===12)s.p.forEach((v,n)=>{if(n!==i&&!v.out)put(n,s.names[n]+' · '+Math.floor(v.g/10)+' altın',{n})})
 if(card===13||card===14)for(const [pos,o] of Object.entries(s.owners)){
  const x=+pos,desc='#'+(x+1)+' · '+s.names[o.i]+' · Sv '+o.l+(o.loan?' · İpotekli':'')
  if(card===14){if(o.i!==i)put(x,desc,{x});continue}
  const price=Math.max(0,120+60*(o.l-1)-(o.loan?120:0))
  s.p.forEach((v,n)=>{if(n!==o.i&&!v.out&&v.g>=price)put(x+'-'+n,desc+' → '+s.names[n]+' · '+price+' altın',{x,n,price})})
 }
 return out
}
function computer(s,difficulty=1){
 if(s.phase==='chance'&&s.card600!=null)return chanceOptions600(s)[0]?.key||'card-pass'
 let i=s.t,p=s.p[i],o=s.owners[p.pos],f=s.f
if(difficulty>0&&s.phase==='roll'){
 if(merchant4(s)&&p.merchant4!==s.r&&p.hp<p.h*.45&&p.g>175)return 'herbs'
 if(difficulty===2&&p.g>480){
 const x=Object.keys(s.owners).find(x=>s.owners[x].i===i&&!s.owners[x].loan&&!s.owners[x].guard&&full(s,i,s.zones[x]))
 if(x!=null)return 'guard-'+x
 }
}
if(s.phase==='fight'&&difficulty===2&&f.x&&f.y&&!f.drunk&&f.x<p.h*.33&&p.g>170)return 'drink'
if(s.phase==='roll'&&p.lvl>=2&&p.path==null&&p.role>=0)return 'path'+(p.role+i)%3
if(s.phase==='fight'&&f.x&&f.y&&!p.spent&&mastery(p)>=3&&p.role>=0)return 'ultimate'
if(s.phase==='trade'&&s.offer.pay)return p.g<300||p.hp<p.h*.7?'accept':'decline'
if(s.phase==='trade'&&s.offer.credit)return p.g<160?'accept':'decline'
const strategic=bot500(s,p,i,difficulty);if(strategic)return strategic
if(s.phase==='roll'&&difficulty>0&&s.r+8<=limit(s)&&!p.firm&&p.g>=(style480(p)===1?480:580))return 'firm'
if(s.phase==='roll'&&p.firm&&!p.route&&routes(s,i)>=3&&p.g>400&&s.r+5<=limit(s))return 'route'
if(s.phase==='roll'&&difficulty>0&&p.g>650&&fort(p)<3)return 'fort'
if(s.phase==='roll'&&difficulty>0&&p.g>490&&s.r+7<limit(s)&&allowed(p,4))return 'plan4'
if(s.phase==='gate')return p.g>=300&&p.hp>p.h*.6?'enter':'leave'
if(s.phase==='depth')return p.hp<=p.h*.42?'leave':difficulty===2&&s.run.depth<4&&p.hp>p.h*.8&&!s.run.detour?'detour':'deeper'
if(s.phase==='auction')return bid(s)<=Math.min(p.g,s.auction.lot?120+50*s.auction.lot.rank:200)?'bid':'fold'
if(s.phase==='chance')return s.deal==='curse'&&p.hp<=15?'safe':'risk'
if(s.phase==='trade'&&s.offer.goods!=null)return p.g>=200&&p.pack.length<12?'accept':'decline'
if(s.phase==='reroll')return 'keep'
if(s.phase==='roll'&&s.raid&&!p.sent&&p.hp>13)return 'raid'
if(s.phase==='roll'&&points455(p)>0){
 const want=(p.role%2?[2,1,5]:[0,3,4]).find(n=>can455(p,n))
 return difficulty&&want!=null?'node'+want:'tree'+(p.lvl%2)
}
if(s.phase==='fight'&&f.x&&f.y&&!f.cast&&!f.pending&&p.ready<=s.r&&p.g>=140&&difficulty>0)return 'cast'
if(s.phase==='trade'&&s.offer.swap)return s.offer.swap==='g'?(strength(s.p[s.offer.seller].pack[s.offer.x])>=strength(p.pack[s.offer.y])?'accept':'decline'):(s.owners[s.offer.x].l>=s.owners[s.offer.y].l?'accept':'decline')
 if(s.phase==='trade'){
 if(s.offer.pact)return p.hp<p.h*.65||p.c<100||s.p[s.offer.seller].a>=p.a?'accept':'decline'
 let {x,price}=s.offer
 let worth=150*s.owners[x].l+(s.regions[s.zones[x]].some(n=>s.owners[n]?.i===i)?160:0)
 return p.g>=price&&worth>=price?'accept':'decline'
 }
 if(s.phase==='roll'&&difficulty>0&&i>=s.humans){
  const style=style480(p),ratio=p.hp/p.h
  const intent=ratio<.4||style===2&&ratio<.75?2:ratio>.78&&(style===0||s.cfg.rule===3)?1:0
  if((p.stance??s.stance)!==intent)return 'stance'+intent
 }
 if(difficulty===0){
  if(s.phase==='roll'){
   if(!s.potion&&p.hp<p.h*.35&&p.g>=60)return 'small'
   if(!s.used&&p.g>=420&&p.a<24)return 'sword'
   return 'roll'
  }
  if(s.phase==='fight')return null
  if(s.phase==='perk')return 'perk'+s.options[0]
  if(s.phase==='ev'&&o&&o.i!==i)return p.g>=rent(s,p.pos)?'pay':'battle'
 }
 if(difficulty===2){
  if(s.phase==='fight'&&f.x&&f.y&&!f.pending&&!f.hit&&p.g>=COST){
   const incoming=impact(s,false,false)
   if(f.side!==i&&f.x<=incoming)return 'skill'
   if(f.side===i&&f.y<=impact(s,false,true))return null
   if(f.x<=incoming*2||f.type==='kuşatma'&&s.p[f.target].c<=50)return 'skill'
  }
  if(s.phase==='ev'&&o&&o.i!==i){
   const hits=Math.ceil((45+20*o.l+(o.guard?30:0)+(o.guild===1?40:0))/Math.max(1,p.a+bonusOf(p,0)+setPower(p)))-1
   return p.hp>hits*Math.max(1,7+3*o.l+(o.guard?4:0)+(o.guild===1?4:0)-p.def)||p.g<rent(s,p.pos)?'battle':'pay'
  }
 }
 switch(s.phase){
 case 'class':return 'class'+Math.floor(Math.random()*roles.length)+'|Bilgisayar'+(s.p.length>2?' '+(i+1):'')
 case 'perk':return 'perk'+([0,1,3,4,2,5,8,7,6].find(n=>s.options.includes(n))??s.options[0])
 case 'roll':{
 if(p.pack.length<12){const reward=contractRows454(s,i).find(t=>t.ready);if(reward)return 'claim-'+reward.n}
 if(p.pet<0)return 'pet'+[1,0,0,2,0,1][p.role%6]
 if(p.runes.length<Math.min(2,p.lvl-1))return 'rune'+(p.runes.length?2:p.role===1?1:0)
 if(!s.potion&&p.hp<p.h*.6&&p.g>=60)return p.g>=100&&p.h-p.hp>=40?'big':'small'
 if(!s.used){
 if(p.c<=(style480(p)===2?75:50)&&p.g>=150)return 'wall'
 if(p.g>=330&&p.a<27)return 'sword'
 if(p.g>=310&&p.bag.length<4)return 'chest'
 }
 if(difficulty===2)return tactic(s)
 if(p.g>=Math.max(360,die6(s,p).cost)&&!die6(s,p).wait){
 for(let d=1;d<=6;d++){
 let x=(p.pos+d)%42
 if(s.p.some(v=>v!==p&&!v.out&&!v.down456&&v.pos===x))continue
 if(s.homes.includes(x)&&x!==s.homes[i]&&p.hp>75&&p.a>=22)return d<=3?'short':'long'
 if(s.tiles[x]==='ev'&&!s.owners[x]&&s.regions[s.zones[x]].some(z=>s.owners[z]?.i===i))return d<=3?'short':'long'
 }}
 return 'roll'}
 case 'ev':
 if(o&&o.i!==i)return p.g<=rent(s,p.pos)||p.hp>=(difficulty===2?Math.min(120,35+o.l*9+(o.guard?25:0)):65)?'battle':'pay'
 return p.g>=landCost(s,p.pos)&&(!o||o.l<5)?'buy':'pass'
 case 'kristal':return p.g<180?'cash':p.hp<45?'hp':'atk'
 case 'fight':if(f.x&&f.y&&p.g>=COST&&!f.pending&&!f.hit&&f.y>impact(s,false,true)&&(f.boss||f.duel||f.clone||f.type==='kuşatma'||p.hp<45||p.g>340))return 'skill'
 }
 return null
}
const maps=['Yeşil Vadi','Ticaret Yolu','Ejder Geçidi','Büyülü Orman','Lav Krallığı','Donmuş Kuzey','Kayıp Çöl']
const modes=['Klasik','Hızlı maç','Fetih','Şampiyon']
const rules=['20 tur sonunda en yüksek puan','10 tur sonunda en yüksek puan','İki tam bölgeyi kontrol et','Beş savaş kazan']
const stances=['Dengeli','Hücum','Savunma']
function pair(a,b){return Math.min(a,b)+'-'+Math.max(a,b)}
function truce(s,a,b){return (s.pacts?.[pair(a,b)]||0)>=s.r}
function limit(s){return s.cfg.rounds||(s.cfg.rule===1?10:20)}

const hazards4=['Dikenli sarmaşık','Liman harcı','Kül fırtınası','Uyku poleni','Lav sıçraması','Buz çatlağı','Kum fırtınası']
function night4(s){return s.r>=Math.ceil(limit(s)*.7)}
function hazard4(s){
 let n=(s.r*7+s.cfg.map*5+3)%42
 while(s.homes.includes(n))n=(n+1)%42
 return n
}
function merchant4(s){return s.climate===5||s.r%4===2}
function deal451(pool,homes,arenas){
 const mix=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const tiles=Array(42),routes=homes.map(h=>{
 tiles[h]='kale'
 const path=[]
 for(let j=h+1;j<42&&!homes.includes(j);j++){
 if(arenas.includes(j))tiles[j]='arena';else path.push(j)
 }
 return {h,path,bag:[]}
 })
 mix(routes).sort((a,b)=>b.path.length-a.path.length)
 let k=0
 for(let type of mix([...new Set(pool)]))for(let v of pool)if(v===type)routes[k++%homes.length].bag.push(v)
 const total=t=>pool.filter(a=>a===t).length
 const hCount=Math.min(3,Math.round(total('ev')/7)),mCount=Math.max(4-hCount,Math.min(2,Math.round(total('canavar')/7)))
 for(let {h,path,bag} of routes){
 const early=[],take=t=>{const j=bag.indexOf(t);if(j>=0)early.push(...bag.splice(j,1))}
 for(let j=0;j<hCount;j++)take('ev')
 for(let j=0;j<mCount;j++)take('canavar')
 const count=path.filter(x=>x-h<=6).length
 mix(bag)
 // Give priority to a single reward, then to distinct events.
 for(let t of mix(['sandık','kristal','hazine']))if(bag.includes(t)){take(t);break}
 for(let t of [...new Set(bag)])if(early.length<count&&!early.includes(t)&&!['ev','canavar'].includes(t))take(t)
 while(early.length<count)early.push(bag.pop())
 let best,low=Infinity
 for(let i=0;i<60;i++){
 const a=mix(early).concat(mix(bag))
 let penalty=0
 for(let j=1;j<a.length;j++){
 if(a[j]===a[j-1]&&path[j]-path[j-1]===1){
 penalty+=a[j]==='canavar'?9:1
 if(j>1&&a[j]===a[j-2]&&path[j]-path[j-2]===2)penalty+=100
 }}
 if(!a.slice(0,3).includes('ev'))penalty+=40
 if(a.slice(0,3).filter(t=>t==='canavar').length>1)penalty+=40
 if(!a.slice(0,3).includes('canavar'))penalty+=5
 if(a[0]==='canavar')penalty+=3
 if(!a.slice(3).includes('canavar'))penalty+=7
 if(penalty<low){low=penalty;best=a}
 if(!low)break
 }
 path.forEach((x,i)=>tiles[x]=best[i])
 }
 return tiles
}

function game(cfg={}){
 const rule=[0,1,2,3].includes(cfg.rule)?cfg.rule:0
 const count=[2,3,4].includes(cfg.count)?cfg.count:2
 const map=[0,1,2,3,4,5,6].includes(cfg.map)?cfg.map:0
 const bots=Number.isInteger(cfg.bots)&&cfg.bots>=0&&cfg.bots<count?cfg.bots:0
 const level=[0,1,2].includes(cfg.level)?cfg.level:1
 const custom=Object.fromEntries(Object.entries(rules500).filter(([k,v])=>v.includes(cfg[k])).map(([k])=>[k,cfg[k]]))
 const homes=count===2?[0,21]:count===3?[0,14,28]:[0,21,11,32]
 const arenas=count===2?[11,32]:[6,27]
 const seats=homes.map((_,n)=>n)

let houses=[18,20,14,16,12,14,18][map],mobs=26-houses
let tiles=Array(houses).fill('ev').concat(Array(mobs).fill('canavar'),Array(3).fill('tapınak'),Array(2).fill('sandık'),Array(2).fill('şans'),Array(7-count).fill('kristal'))
if(map>=3)tiles.splice(26,8,...Object.keys(sites))
tiles=deal451(tiles,homes,arenas)
const beasts={}
let slots=tiles.flatMap((v,i)=>v==='canavar'?[i]:[])
const sector=x=>Math.max(...homes.filter(h=>h<x))
const deeper=slots.filter(x=>x-sector(x)>3)
const pick=deeper.length?deeper:slots
let first=pick[Math.floor(Math.random()*pick.length)]
slots.splice(slots.indexOf(first),1)
let others=slots.filter(x=>sector(x)!==sector(first)&&x-sector(x)>3)
if(!others.length)others=slots.filter(x=>sector(x)!==sector(first))
let far=(others.length?others:slots).reduce((best,x)=>Math.abs(21-Math.abs(x-first))<Math.abs(21-Math.abs(best-first))?x:best)
beasts[first]=3;beasts[far]=4
slots.filter(x=>x!==far).forEach((x,k)=>beasts[x]=k%3)
if(map>=3){
 beasts[first]=map;beasts[far]=map===6?7:map+1
 tiles.forEach((v,x)=>{if(v==='zindan')beasts[x]=3+Math.floor(Math.random()*5)})
}
const regions=[],zones={}
tiles.forEach((v,x)=>{if(v==='ev'){
 if(!regions.length||regions.at(-1).length===2)regions.push([])
 zones[x]=regions.length-1;regions.at(-1).push(x)
}})
return {uid:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),speed:1,climate:-1,stance:0,pacts:{},cfg:{count,map,bots,level,rule,...custom},homes,humans:count-bots,badges:seats.map(()=>[]),missions:seats.map(()=>[]),weather:[],series:seats.map(()=>0),draws:0,match:1,votes:seats.map(()=>false),regions,zones,names:['Mavi','Kızıl','Zümrüt','Mor'].slice(0,count),beasts,events:[{r:1,text:"Oyun başladı · İlk hamle Mavi’de",cat:"genel",id:0}],tiles,owners:{},p:homes.map(pos=>({pos,sent:false,sabotage:false,risk:false,ready:1,tree:[0,0],debt:0,pack:[],role:-1,pet:-1,runes:[],lvl:1,xp:0,perks:[],def:0,bag:[],worn:[-1,-1],g:custom.gold||400,ore:2,h:100,hp:100,a:12,c:100,w:0})),t:0,r:1,phase:'class',log:'Mavi karakter seçiyor.',die:0}
}

function level(s,i){return Object.values(s.owners).reduce((n,o)=>n+(o.i===i&&!o.loan?o.l:0),0)}
// Starting attributes do not award score. Order matches roles.
const heroes6=[[108,14,0],[120,10,3],[89,13,0],[106,11,2],[87,15,0],[95,13,1],[93,11,1],[112,12,1],[98,14,1],[105,11,2],[116,13,0],[99,12,2]]
function heroStats6(r){const [hp,a,d]=heroes6[r];return hp+' can · '+a+' saldırı · '+d+' savunma'}
function points(s,i){
 let p=s.p[i]
 const [hp,a,d]=heroes6[p.role]||[100,12,0]
 return [Math.min(500,Math.floor((p.g+balanceSheet(s,i)-p.debt-Object.values(s.owners).filter(o=>o.i===i&&o.loan).length*150)/10)+30*level(s,i)),Math.min(500,Math.round(Math.min(p.c,150)*1.5+22*p.w+4*(p.a-a)+.8*(p.h-hp)+4*(p.def-d)))]
}
function score(s,i){let [econ,battle]=points(s,i);return econ+battle}

function playAction(s,i,k){
 if(typeof k!=='string'||s.phase!=='end'&&s.p[i]?.down456)return
 const now=Date.now()
 if(s.cue361?.until>now)return
 delete s.cue361
 const landing=k==='tick'&&s.move&&now>=s.move.at
 const tilePos=landing?(s.p[i].pos+s.die)%42:null
 const tile=landing?s.tiles[tilePos]:null,seq=s.chest351?.seq
 const round=s.r
 const before=[s.phase,s.t,s.events.length,s.p[i]?.g,s.p[i]?.hp,s.f?.pending,s.f?.hit,s.p[i]?.worn?.join()].join('/')
 const eventIndex=s.events.length
 const choosing=s.phase==='chance'&&s.t===i&&s.card600!=null&&k.startsWith('card-')
 const luck=s.phase==="chance"&&!s.deal&&s.t===i&&["safe","risk"].includes(k)
 const previousReport=s.report451
 act(s,i,k)
 if(s.report451&&s.report451!==previousReport){
 const start=Date.now(),report=s.report451
 s.cue361={start,until:start+(report.loot.length?5700:3800),kind:report.source==='world'?'boss':'localBoss',round,i,report,text:report.name}
 return
 }
 if(k&&k!=='tick'&&!s.move&&before!==[s.phase,s.t,s.events.length,s.p[i]?.g,s.p[i]?.hp,s.f?.pending,s.f?.hit,s.p[i]?.worn?.join()].join('/')){
 s.audio362={seq:(s.audio362?.seq||0)+1,at:now,key:k.split(/[0-9|:-]/)[0]}
 }
 const prize=s.chest351?.seq!==seq?s.chest351:null
 if(choosing&&s.card600==null&&!prize){
 const start=Date.now(),text=s.events.slice(eventIndex).find(e=>e.text.includes('✦ Şans kartı · '))?.text.split('✦ Şans kartı · ').pop()||s.log
 s.cue361={start,until:start+2600,kind:'şans',i,round,text,outcome:true}
 if(s.f)s.f.at+=2600
 return
 }
 if(luck&&s.phase!=="chance"){const start=Date.now();s.cue361={start,until:start+3400,kind:"şans",i,round,text:s.events.slice(eventIndex).find(e=>/Güvenli ödül|Güneş taşı|Tuzak −/.test(e.text))?.text||s.log,outcome:true};return}
 if(!landing&&!prize)return
 const fight=s.f?.type
 const kind=prize?'sandık':fight||tile
 const details={
 'ev':s.owners[tilePos]?(s.owners[tilePos].i===i?'Kendi mülkün · Geliştirme fırsatı':s.names[s.owners[tilePos].i]+' mülkü · Kira veya savaş'):'Sahipsiz mülk · '+(landing?landCost(s,tilePos):0)+' altın',
 'kristal':'Saldırı, can veya altın seç',
 'düello':(s.f?.chance600?'Şans kartı · Rastgele düello · ':'')+s.f?.labels?.[s.f?.target]+' ile karşılaştı',
 'kuşatma':'Rakip kalesine saldırı',
 'arena':'Klon rakibin hazırlanıyor',
 'canavar':(s.f?.category||'Canavar')+' · '+s.f?.labels?.[s.f?.target],
 'zindan':'Giriş 150 altın · Kazanç garantisi yok',
 'mezarlık':'Lanetli bir seçim',
 'şans':chanceNames600[s.card600]||'Şansını dene veya güvenli yolu seç'
 }
 const resolved=!fight&&!['ev','kristal','chance','depth','gate'].includes(s.phase)
 const text=tile==='şans'&&resolved?s.events.slice(eventIndex).find(e=>e.text.includes('✦ Şans kartı'))?.text.split('✦ Şans kartı · ').pop()||s.log:resolved?s.log:details[kind]||sites[tile]||s.log
 const duration=prize?5100:fight?1800:resolved?2850:2250
 const start=Date.now()
 s.cue361={start,until:start+duration,kind,tilePos,i,round,outcome:tile==='şans'&&resolved,text:landing&&s.hazard4?s.hazard4+' · '+text:text,prize}
 if(s.f)s.f.at+=duration
}
function act(s,i,k){
 if(typeof k!=='string'||s.phase!=='end'&&s.p[i]?.down456)return
 // Track every balance change, including income and debt on the same turn.
 const roster=s.p
 roster.forEach((v,n)=>{
 let gold=v.g
 Object.defineProperty(v,'g',{configurable:true,enumerable:true,get(){return gold},set(amount){
 const delta=amount-gold
 if(delta&&Number.isFinite(delta)){
 const book=(s.ledger453??={})[n]??={in:0,out:0,rounds:{}}
 const row=book.rounds[s.r]??=[0,0]
 if(delta>0){book.in+=delta;row[0]+=delta}else{book.out-=delta;row[1]-=delta}
 }
 gold=amount
 }})
 })
 try{
 if(s.p[s.t].stance==null&&s.stance)s.p[s.t].stance=s.stance
 const result=apply453(s,i,k)
 s.stance=s.p[s.t].stance||0
 // Earned property milestones survive subsequent trades, mortgages and sabotage.
 for(let id=0;id<roster.length;id++){
 const v=roster[id]
 if(!v.land454&&complete(s,id))v.land454=true
 if(!v.tower454&&Object.values(s.owners).some(o=>o.i===id&&o.l>=5))v.tower454=true
 }
 return result
 }
 finally{for(const v of roster)Object.defineProperty(v,'g',{value:v.g,writable:true,configurable:true,enumerable:true})}
}
function apply453(s,i,k){
if(s.phase==='end'){
 if(k!=='again'||!s.p[i]||s.votes[i])return
 s.votes[i]=true
 if(s.votes.slice(0,s.humans).every(Boolean)){
  let fresh=game(s.cfg)
  Object.assign(fresh,{badges:s.badges,series:s.series,draws:s.draws,match:s.match+1,names:s.names,ready:s.ready})
  fresh.events[0].text='Rövanş · '+fresh.match+'. maç · İlk hamle '+s.names[0]
  fresh.log=s.names[0]+' karakter seçiyor.'
  for(const key of Object.keys(s))delete s[key]
  Object.assign(s,fresh)
 }
 return
}
if(s.phase==='trade'&&k==='cancel'&&s.offer.seller===i){s.t=i;s.offer=null;s.phase='roll';s.log='Teklif geri çekildi.';return}
if(!s.p[i]||s.p[i].out||s.p[i].down456)return
if(typeof k==='string'&&/^(forge|cashout|raise|vendor)-/.test(k)){
 if(i===s.t&&s.phase==='roll'&&k.startsWith('forge-')&&s.p[i].pack[+k.slice(6)]?.on){}else{spare452(s,i,k);return}
}
if(i!==s.t)return
let next=following452(s,i)
let p=s.p[i],o=s.owners[p.pos],f=s.f,j=f?.target??(s.phase==='ev'&&o?o.i:next),q=s.p[j]
const participants=s.phase==='trade'?[s.offer.seller,s.t]:null
function note(text,cat='genel',id=i,special=false,people=null){
 if(!people&&/^(Dünya · |Dünya olayı · |Dünya bossu · |Maç sonu · )/.test(text))people=s.p.flatMap((v,n)=>v.out?[]:[n])
 if(!people&&!special&&participants&&s.phase==='trade')people=participants
 if(!people&&!special&&s.phase==='trade'&&s.offer)people=[s.offer.seller,s.t]
 if(!people&&s.f&&['düello','kuşatma','mülk'].includes(s.f.type)&&cat==='savaş'&&!special)people=[i,s.f.target]
 s.events.push({r:s.r,text,cat,id,special,...(people?{people:[...new Set(people)]}:{})})
}
function heal(n,reason){let old=p.hp;p.hp=Math.min(p.h,p.hp+n);note(s.names[i]+' · '+reason+' · '+old+' → '+p.hp+' can','savaş')}
function loot(rare=false){
 const store=k==='chest'&&s.phase==='roll'
 const extra=store?null:drawItem(p,rare)
 if(extra)note(s.names[i]+' · '+extra,'ekonomi')
 const r=Math.random(),base=Math.random()<.5?0:3
 let n=r>=(rare?.75:.97)?(base?7:6):base+(!rare&&r<.55?0:r<(rare?.32:.88)?1:2)
 if(store&&p.bag.includes(n)){const pool=gear.map((_,id)=>id).filter(id=>!p.bag.includes(id));n=pool[Math.floor(Math.random()*pool.length)]}
 if(rare&&s.f?.boss&&s.report451)s.report451.loot.push(extra,item(n,p)+(p.bag.includes(n)?' · Tekrar +60 altın':better455(p,n)?' · Kuşanıldı':' · Çantada'))
 if(!s.f){
 s.chest351={seq:(s.chest351?.seq||0)+1,at:Date.now(),owner:s.names[i],n,extra,
 status:p.bag.includes(n)?'Tekrar · +60 altın':better455(p,n)?'Kuşanıldı':'Çantaya eklendi',
 coins:s.phase==='move'&&s.tiles[p.pos]==='sandık'?160:0}
 }
if(p.bag.includes(n)){p.g+=60;note(s.names[i]+' · '+gear[n]+' tekrar çıktı · +60 altın','ekonomi');return}
 p.bag.push(n)
 const better=better455(p,n)
 if(better)equip(p,n)
 note(s.names[i]+' · '+item(n,p)+(better?' kuşanıldı':' çantada'),'ekonomi')
}
function awards(id){
 const player=s.p[id],steps=progress(s,id)
 quests.forEach(([title,target,gold],n)=>{
  if(steps[n]<target||s.missions[id].includes(n))return
  s.missions[id].push(n);player.g+=gold
  note(s.names[id]+' · Görev tamamlandı · '+title+' · +'+gold+' altın','ekonomi',id,true);s.events.at(-1).prize455={title,gold}
 })
 ;[player.w>0,player.bossWin,complete(s,id)>0,player.bag.some(n=>n>=6),player.destroyed,s.winner===id].forEach((ok,n)=>{
  if(!ok||s.badges[id].includes(n))return
  ;((s.newBadges??={})[id]??=[]).push(n)
  s.badges[id].push(n);note(s.names[id]+' · Başarım · '+badges[n],'genel',id,true)
 })
}
function finish(log,cat='ekonomi',people=null){
 p.moves454=(p.moves454||0)+1
 if(!p.quest4&&p.w>=2&&level(s,i)>=2){p.quest4=true;p.g+=135;note('Sınır beyi görevi tamamlandı · +135 altın','ekonomi',i,true);s.events.at(-1).prize455={title:'Sınır beyi',gold:135}}

if(s.f){let b=s.f;note('Savaş raporu · '+b.labels[i]+' / '+b.labels[j]+' · Hasar '+b.total.join(' / ')+' · Darbe '+b.hits.join(' / ')+' · Kalan can '+b.x+' / '+b.y,'savaş',i,true)}
note(cat==='savaş'&&s.f?log:s.names[i]+' · '+log,cat,i,false,people)
awards(i);if(s.f?.duel)awards(j);s.log=log.startsWith(s.names[i]+' ')?log:s.names[i]+' · '+log;s.f=null;s.phase='roll';s.used=false;s.potion=false;s.traded=false;s.offered=false
for(const [id,v] of s.p.entries())if(!v.out&&(v.g<0||v.c<=0)){
 eliminate452(s,id)
 const message=s.names[id]+(v.c<=0?' kalesini kaybetti':' iflas etti')+' ve elendi.'
 s.log+=' '+message;note(message,'savaş',id)
}
next=following452(s,i)
const alive=s.p.map((_,id)=>id).filter(id=>!s.p[id].out)
if(alive.length<=1)return end456(alive)
if(next<=i&&roundEnd6(alive))return
if(p.out||p.down456){s.bonus=0;advance();return}
let xp=30+(s.bonus||0);s.bonus=0;if(p.lvl>=8){advance();return}p.xp+=xp
note(s.names[i]+' · +'+xp+' deneyim')
if((p.xp>=100||s.r%3===0)&&p.perks.length<talents.length-2){
 p.lvl++;p.xp=p.lvl===8?0:Math.max(0,p.xp-100);s.phase='perk';s.options=[]
 const pool=talents.map((_,n)=>n).filter(n=>!p.perks.includes(n))
 while(s.options.length<3)s.options.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
 s.log=s.names[i]+' · Seviye '+p.lvl+' · Bir yetenek seç';return
}
advance()
}
// Let every surviving seat finish its turn before checking race objectives.
function roundEnd6(alive){
 const contenders=alive.filter(n=>s.cfg.rule===2?complete(s,n)>=2:s.cfg.rule===3&&s.p[n].w>=5)
 if(!contenders.length&&s.r<limit(s))return false
 end456(alive,contenders);return true
}
function end456(alive,contenders=[]){
 snapshot500(s);s.phase='end'
 let top=(contenders.length?contenders:alive).sort((a,b)=>score(s,b)-score(s,a))
 s.winner=alive.length<=1?(alive[0]??-1):top.length===1?top[0]:(score(s,top[0])===score(s,top[1])?-1:top[0])
 s.reason=alive.length<=1?'Son ayakta kalan kale':contenders.length?(s.cfg.rule===2?'İki bölge tamamlandı':'Beş savaş kazanıldı'):limit(s)+' tur tamamlandı'
 if(s.winner>=0){s.series[s.winner]++;awards(s.winner)}else s.draws++
 s.log+=' '+(s.winner>=0?s.names[s.winner]+' kazandı!':'Beraberlik!')
 note('Maç sonu · '+s.log+' · '+s.p.map((_,id)=>score(s,id)).join(' / '));return}
function advance(){
 let prev=i
 for(;;){
 j=next;q=s.p[j];s.phase='roll';s.t=j;const wrapped=j<=prev
 if(wrapped&&roundEnd6(s.p.map((_,n)=>n).filter(n=>!s.p[n].out)))return
 if(wrapped){snapshot500(s);s.r++}
 const waiting=!!q.down456
for(const [ids,until] of Object.entries(s.allies4||{}))if(until>=s.r&&ids.split('-').includes(String(j))){
 q.g+=15;if(!waiting)q.hp=Math.min(q.h,q.hp+3);note(s.names[j]+' · İttifak desteği +15 altın'+(waiting?'':', +3 can'),'ekonomi',j)
 }
 q.sent=false;q.sabotage=false;q.risk=false
if(wrapped){
 s.climate=(s.cfg.events??2)>0&&s.r%(s.cfg.events??2)===0?Math.floor(Math.random()*climates.length):-1
 if(s.climate>=0)note('Dünya · '+climates[s.climate])
 for(let [id,v] of s.p.entries()){
 if(v.out)continue
 if(s.climate===10)v.ore=(v.ore||0)+4
 if(s.climate===11)v.c=Math.min(maxFort(v),v.c+20)
 if(s.climate===12)v.g+=15*Object.values(s.owners).reduce((t,o)=>t+(o.i===id&&!o.loan?o.l:0),0)
 if(s.climate===0)v.g+=150
 if(s.climate===8&&!v.down456){v.hp=Math.max(1,v.hp-8);v.ore=(v.ore||0)+3}

 if(s.climate===7)v.g+=40*Object.values(s.owners).filter(o=>o.i===id&&!o.loan).length
 }
 if(!s.raid&&[4,12].includes(s.r)){s.raid={max:s.p.filter(v=>!v.out).length*75,hp:s.p.filter(v=>!v.out).length*75,hits:s.p.map(()=>0)};note('Dünya bossu · Gölge Titanı uyandı!')}
}
if(!waiting)q.hp=Math.max(1,Math.min(q.h,q.hp+8*countOf(q,4)-3*active(q).filter(v=>v.curse).length))
 for(let [key,until] of Object.entries(s.pacts)){
  if(until<s.r){delete s.pacts[key];note(key.split('-').map(n=>s.names[n]).join(' ve ')+' · Anlaşma sona erdi','genel',+key.split('-')[0],false,key.split('-').map(Number))}
 }
 if(wrapped&&[5,10,15,20].includes(s.r)){
  let pool=world.map((_,n)=>n).filter(n=>!s.weather.includes(n))
  let n=pool[Math.floor(Math.random()*pool.length)];s.weather.push(n)
  note('Dünya olayı · '+world[n],'genel',j,true)
  s.p.forEach(v=>{
   if(v.out)return
   if(n===0)v.g+=100
   if(n===1&&!v.down456)v.hp=Math.min(v.h,v.hp+30)
   if(n===2)v.a+=2
   if(n===3)v.g+=120
   if(n===4)v.c=Math.min(maxFort(v),v.c+25)
   if(n===5)v.def++
  })
 }
 let bonus=40*complete(s,j);let gain=35+(skill455(q,3)?14:0)+bonus+15*level(s,j)+0+(q.perks.includes(3)?20:0)
gain=Math.round((gain+25*countOf(q,3)+bonusOf(q,3)*10)*(q.role===3?1.16:1)*(s.climate===3?.5:1))
if(!waiting&&(q.role===7||q.role===9))q.hp=Math.min(q.h,q.hp+(q.role===7?8:12))
 if(q.role===11)gain+=15
 gain+=(q.keep===0?35:0)+(q.focus===1&&q.role===3?20:0)+(s.climate===9?60:0)
 if(q.role===3&&(q.firm||q.deposit&&s.r>=q.deposit))gain+=q.focus===0?45:20
 if(!waiting)q.ore=(q.ore||0)+owns500(s,j,2)+(q.role===11?(q.focus===0?2:1):0)
 if(q.rescue>0&&s.r>=q.rescue){q.rescue=-1;const cost=Math.min(60,q.g);q.g-=cost;note('Dönüş görevi kaçtı · −'+cost,'ekonomi',j)}
 if(q.path===2)gain+=25+q.role%5*4
if(q.deposit&&s.r>=q.deposit){q.deposit=0;q.g+=255;note(s.names[j]+' · Vade doldu +255','ekonomi',j)}
 if(q.firm){let revenue=45+(q.route?Math.max(0,routes(s,j)-1)*18:0),tax=Math.ceil(revenue*.15);gain+=revenue-tax;note(s.names[j]+' · Şirket +'+revenue+' · Vergi −'+tax,'ekonomi',j)}
 if(q.borrow){let b=q.borrow,n=Math.min(q.g+gain,55,b.due);q.g-=n;s.p[b.from].g+=n;b.due-=n;note(s.names[j]+' → '+s.names[b.from]+' · Taksit '+n,'ekonomi',j,false,[j,b.from]);if(!b.due)q.borrow=null}
gain+=(built(q,4)?25:0)+(built(q,5)?35:0)
 if(built(q,8))q.c=Math.min(maxFort(q),q.c+8)
gain+=stone(q,2)*10+relicBonus(q,1)+24*crest(q,8)+10*q.perks.filter(n=>n>=144).length
 if(!waiting)q.hp=Math.min(q.h,q.hp+9*crest(q,9)+relicBonus(q,3))
if(q.debt){let fee=Math.min(60,q.debt,q.g+gain);q.debt-=fee;q.g-=fee;note(s.names[j]+' · Kredi taksiti −'+fee+' · Kalan '+q.debt,'ekonomi',j)}

 q.g+=gain;note(s.names[j]+' · Sıra geliri +'+gain+' altın'+(bonus?' (bölge +'+bonus+')':''),'ekonomi',j)
 if(q.pet>=0&&!waiting)q.petXP=(q.petXP||0)+1
 if(q.pet===2){const coins=10+10*pet500(q);q.g+=coins;note(s.names[j]+' · Tilki +'+coins+' altın','ekonomi',j)}
 if(!waiting&&q.perks.includes(4)&&q.hp<q.h){let old=q.hp;q.hp=Math.min(q.h,q.hp+12);note(s.names[j]+' · Şifa +'+(q.hp-old),'savaş',j)}
 if(!waiting)return
 if(--q.down456===0){
 delete q.down456;q.hp=Math.ceil(q.h/2)
 const refund=q.refund456||0
 if(refund)q.g+=refund
 delete q.refund456
 s.log=s.names[j]+' · '+q.hp+' canla aynı karede canlandı'+(refund?' · Sigorta +'+refund+' altın':'')
 note(s.log,'savaş',j);return
 }
 q.hp=0
 note(s.names[j]+' · Hamle atlandı · '+((s.cfg.rest??2)+1-q.down456)+'/'+(s.cfg.rest??2),'savaş',j)
 prev=j;next=following452(s,j)
 }
}
function fight(type){
 const duel=type==='düello'
 const clone=type==='arena'?JSON.parse(JSON.stringify(q)):null
 if(clone?.down456)clone.hp=Math.ceil(clone.h/2)
 const rival=clone||(duel?q:null)
 const monster=type==='canavar'
 const shade4=monster&&!s.run&&shade455(s,p.pos)
 const legend4=shade4&&(s.r+p.pos)%3===0
 const species=s.run?(s.run.depth===5?(s.run.boss6??7):s.run.rooms[s.run.depth-1]===3?3+Math.floor(Math.random()*4):Math.floor(Math.random()*3))
:monster?(legend4?7:shade4?5:s.beasts[p.pos]??0):-1,boss=species>=3
 const enemy=clone?s.names[j]+' (Klon)':duel?s.names[j]:monster?(legend4?'Ay Yutan':shade4?'Gece Avcısı':enemies[species]):'Muhafız'
 const guard=type==='kuşatma'?guard455(p,q):monster?beast455(s,p.pos,species,p):null
 const hp=rival?rival.h:guard?guard.hp:45+20*o.l+(o.guard?30:0)+(o.guild===1?40:0)
 const power=rival?rival.a:guard?guard.atk:7+3*o.l+(o.guard?4:0)+(o.guild===1?4:0)
 if(type==='kuşatma'&&built(q,3)){p.hp=Math.max(1,p.hp-15);note('Tuzak · −15 can','savaş')}
note(s.names[i]+' → '+enemy+' · '+(guard&&monster&&boss?guard.name:type)+' başladı','savaş',i,false,duel||type==='kuşatma'||type==='mülk'?[i,j]:[i])
 s.history=[];s.phase='fight';s.f={total:[0,0],target:j,hits:[0,0],species,armor:guard?.armor||0,grade:guard?.grade||0,category:guard?.name,boss,legend4,shade4,type,duel,clone,side:i,labels:s.names.map((n,id)=>id===j?enemy:n),max:[p.h,hp],x:p.hp,y:rival?rival.hp:hp,b:power,hit:false,at:Date.now()+2100}
}
function levy600(ids,card=12){
 const entries=ids.map(n=>{const amount=Math.floor(s.p[n].g/10);s.p[n].g-=amount;p.g+=amount;return s.names[n]+' −'+amount})
 finish('✦ Şans kartı · '+chanceNames600[card].split(' · ')[0]+' · '+entries.join(' / '),'ekonomi',[i,...ids])
}
function land600(destination){
const warp=destination!=null
let lap=!warp&&(p.pos-s.homes[i]+42)%42+s.die>=42
p.pos=warp?destination:(p.pos+s.die)%42
o=s.owners[p.pos]
let tile=s.tiles[p.pos];s.log=s.names[i]+(warp?' • Işınlanma • ':' • '+s.die+' adım • ')+tile
note(s.log+' · Kare '+(p.pos+1)+(s.stance?' · '+stances[s.stance]:''))
if(p.pos===hazard4(s)&&!s.homes.includes(p.pos)){
 const tax=s.cfg.map===1||s.cfg.map===6
 const loss=tax?Math.min(25,p.g):Math.min(p.hp-1,4+s.cfg.map)
 if(tax)p.g-=loss;else p.hp-=loss
 s.hazard4=hazards4[s.cfg.map]+' −'+loss+(tax?' altın':' can')
 note(s.hazard4)
 }else s.hazard4=''
 if(p.pos===s.homes[i])heal(40,'Kendi kalesi')
if(lap)heal(20,'Tam tur')
if(tile==='arena'){
 const others=s.p.map((_,id)=>id).filter(id=>id!==i&&!s.p[id].out)
 j=others[Math.floor(Math.random()*others.length)];q=s.p[j]
 fight('arena')
}
else if(s.p.some((v,n)=>n!==i&&!v.out&&!v.down456&&v.pos===p.pos&&!truce(s,i,n))){
 j=s.p.findIndex((v,n)=>n!==i&&!v.out&&!v.down456&&v.pos===p.pos&&!truce(s,i,n));q=s.p[j];fight('düello')}
else if(tile==='kale'){
 j=s.homes.indexOf(p.pos);q=s.p[j];if(q.out)finish("Yıkık kale · Güvenli geçiş");else if(truce(s,i,j))finish('Anlaşma · Kaleden güvenle geçtin.','genel');else if(j!==i)fight('kuşatma')
 else finish('Kendi kalesine ulaştı.','genel')
}
else if(tile==='ev'&&s.owners[p.pos]&&truce(s,i,s.owners[p.pos].i))finish('Anlaşma · Kira ve mülk savaşı yok.','genel')
else if(tile==='ev'&&s.owners[p.pos]?.loan)finish('İpotekli mülk · Kira yok')
else if(tile==='zindan'){s.phase='gate';s.log='Zindan · Giriş 150 altın'}
else if(tile==='mezarlık'){s.phase='chance';s.deal='curse'}
else if(tile==='hazine'){p.g+=220;finish('Hazine +220 · '+drawItem(p,true))}
else if(tile==='şifa'){p.h+=10;p.hp=p.h;finish('Şifa tapınağı · Tam can ve +10 azami can')}
else if(tile==='portal'){let x=s.tiles.findIndex((v,n)=>['hazine','şifa'].includes(v)&&!s.p.some(a=>!a.down456&&a.pos===n));if(x>=0){p.pos=x;if(s.tiles[x]==='hazine'){p.g+=220;finish('Portal → Hazine +220 · '+drawItem(p,true))}else{p.h+=10;p.hp=p.h;finish('Portal → Şifa')}}else finish('Portal kapalı')}
else if(tile==='demirci'){let v=p.pack.filter(v=>v.plus<5).sort((a,b)=>strength(b)-strength(a))[0];if(v)v.plus++;else p.a+=2;finish(v?label(v):'Demirci +2 saldırı')}
else if(tile==='kara borsa'){s.phase='chance';s.deal='market'}
else if(tile==='kumarhane'){s.phase='chance';s.deal='casino'}
else if(tile==='canavar')fight(tile)
else if(tile==='şans'){
 if(warp){finish('Işınlanma tamamlandı · İkinci kart çekilmez','genel');return}
 let card=drawChance600(s),text
 if(card>=7){
 const title='✦ Şans kartı · '+chanceNames600[card],others=s.p.flatMap((v,n)=>n===i||v.out?[]:[n])
 if(card===8){p.pos=s.homes[i];heal(40,'Kendi kalesi');finish(title+' · #'+(p.pos+1),'genel');return}
 if(card===9){
 const eligible=others.filter(n=>!s.p[n].down456&&!truce(s,i,n))
 if(!eligible.length){finish(title+' · Uygun rakip yok','genel');return}
 j=eligible[Math.floor(Math.random()*eligible.length)];q=s.p[j]
 note(title+' · '+s.names[j],'savaş',i,false,[i,j]);fight('düello');s.f.chance600=true;return
 }
 if(card===10||card===11){levy600(card===10?others:[others[Math.floor(Math.random()*others.length)]],card);return}
 s.card600=card
 if(!chanceOptions600(s).length){delete s.card600;finish(title+' · Uygun hedef yok','genel');return}
 s.phase='chance';s.log=title;note(title);return
 }
 if(card===6){s.phase='chance';return}
 if(card===0){p.g+=170;text='Kayıp kese · +170 altın'}
 if(card===1){p.a+=3;text='Usta demirci · +3 saldırı'}
 if(card===2){let loss=Math.min(p.g,70);p.g-=loss;text='Yol vergisi · −'+loss+' altın'}
 if(card===3){p.h+=15;p.hp+=15;text='Yaşam pınarı · +15 can ve azami can'}
 if(card===4){loot();text='Gezgin tüccar · Ücretsiz ekipman sandığı'}
 if(card===5){p.def++;text='Taş tılsım · +1 savunma'}
 finish('✦ Şans kartı · '+text,'genel')
}
else if(tile==='tapınak'){heal(p.h,'Tapınak');finish('Tapınakta iyileşti.','savaş')}else if(tile==='sandık'){p.g+=160;loot();finish('Sandıktan 160 altın çıktı.')}
else s.phase=tile
}
switch(s.phase){
case 'gate':
 if(k==='leave'){finish('Zindanı pas geçti');return}
 if(k==='enter'&&p.g>=dungeonFee452){p.g-=dungeonFee452;delve(s);note(s.log)}
 return
case 'depth':{
 const d=s.run
 if(k==='underground'&&d.shop&&p.g>=85&&p.pack.length<12){p.g-=85;d.shop=false;d.last=drawItem(p,true);note(d.last);return}
 if(k==='leave'){p.g+=d.gold;s.run=null;finish('Zindandan ayrıldı · +'+d.gold+' altın');return}
 if(k==='secret6'&&d.depth<4&&!d.secret6&&p.ore>=2){p.ore-=2;d.secret6=true;d.rooms[d.depth]=6;note('Gizli geçit · −2 cevher')}
 else if(k==='detour'&&d.depth<4&&!d.detour){d.detour=true;d.rooms[d.depth]=3;d.side=true}
 else if(k!=='deeper'||d.depth>=5)return
 d.shop=false;let room=d.rooms[d.depth++]
 d.last='Kat '+d.depth+' · '+chambers[room];note(d.last)
 if(room===6){const sum=10+Math.floor(Math.random()*d.depth*28);d.gold+=sum;d.last+=' · +'+sum+' altın';if(Math.random()<.35)d.last+=' · '+drawItem(p,false,false,d.depth);note(d.last);return}
 if(room===7){d.shop=true;return}
 if(room===0||room===1||room===5){
 const coins=room===5?0:purse452(d.depth)
 if(room===0)heal(20,'Şifa odası')
 if(room===1)p.hp=Math.max(1,p.hp-18)
 d.gold+=coins
 d.last+=(room===1?' · −18 can':room===0?' · +20 can':'')+' · +'+coins+' altın'
 s.log=d.last;note(d.last);return
 }
 fight('canavar');return}
case 'chance':
 if(s.card600!=null){
 const card=s.card600,opts=chanceOptions600(s),choice=opts.find(row=>row.key===k)
 if(!choice){if(!opts.length&&k==='card-pass'){delete s.card600;finish('Uygun hedef yok','genel')}return}
 delete s.card600
 const {x,n,price}=choice
 if(card===7){note('✦ Şans kartı · Işınlanma · '+choice.text);land600(x);return}
 if(card===12){levy600([n]);return}
 const property=s.owners[x],seller=property.i,buyer=card===13?n:i
 if(card===13){s.p[buyer].g-=price;s.p[seller].g+=price}
 property.i=buyer
 finish('✦ Şans kartı · '+(card===13?'Zorunlu satış':'El koyma')+' · #'+(x+1)+' · '+s.names[seller]+' → '+s.names[buyer]+(card===13?' · '+price+' altın':''),'ekonomi',[i,buyer,seller]);return
 }
 if(s.deal){
 if(s.deal==='curse'){if(!['safe','risk'].includes(k))return;s.deal=null;if(k==='safe'||p.hp<=15)finish('Mezarlığı geçti');else{p.hp=Math.max(1,p.hp-15);finish('Mezarlık · '+drawItem(p,true,true))}return}
 let market=s.deal==='market',cost=market?80:60
 if(k==='safe'){s.deal=null;finish('Teklif geçildi');return}
 if(k!=='risk')return
 s.deal=null
 if(p.g<cost){finish('Yetersiz altın');return}
 p.g-=cost
 if(market)finish('Borsa −80 · '+drawItem(p,true))
 else {let won=Math.random()<.5;if(won)p.g+=150;finish('Kumarhane · '+(won?'+90':'−60'))}
 return
 }
 if(k==='safe'){p.g+=80;finish('Güvenli ödül +80');return}
 if(k==='risk'){if(Math.random()<.55){p.relic=(p.relic||0)+6;finish('Efsanevi kalıntı · Güneş taşı +6 hasar')}else{p.hp=Math.max(1,p.hp-25);finish('Tuzak −25 can')}}return
case 'auction':{
 let u=s.auction
 if(k==='bid'&&p.g>=bid(s)){u.amount=bid(s);u.best=i;note(s.names[i]+' · Teklif '+u.amount)}
 else if(k==='fold')u.left=u.left.filter(x=>x!==i)
 else return
 let z=next
 while(u.left.length&&!u.left.includes(z))z=(z+1)%s.p.length
 if(u.left.length&&z!==u.best){s.t=z;return}
 if(u.lot){if(u.best!=null){const v=s.p[u.best];v.g-=u.amount;v.pack.push(u.lot);note(s.names[u.best]+' · '+label(u.lot)+' −'+u.amount,'ekonomi',u.best)}s.t=u.start;s.auction=null;s.phase='roll';return}
 if(u.best!=null){s.p[u.best].g-=u.amount;s.owners[u.x]={i:u.best,l:1};note(s.names[u.best]+' · İhale '+u.amount+' altın','ekonomi',u.best);awards(u.best)}
 s.t=u.start;s.auction=null;s.phase='ev';return apply453(s,s.t,'closeAuction')
}
case 'class':{
 const [choice,raw='',style='000']=String(k).split('|')
 const role=roles.findIndex((_,n)=>choice==='class'+n)
 if(role<0)return
 const nick=raw.normalize('NFC').replace(/[^a-zA-Z0-9çÇğĞıİöÖşŞüÜ _-]/g,'').trim().slice(0,12)
 if(nick&&s.match===1)s.names[i]=nick
 if(s.names.slice(0,i).includes(s.names[i]))s.names[i]=s.names[i].slice(0,9)+' '+(i+1)
 p.role=role
 const look=/^[0-3]{3}$/.test(style)?style:'000'
 p.look4={skin:+look[0],flag:+look[1],crest:+look[2]}
 ;[p.h,p.a,p.def]=heroes6[role];p.hp=p.h
 note(s.names[i]+' · '+roles[role]+' seçildi')
 s.t=next;s.phase=next?'class':'roll';s.log=next?s.names[next]+' karakter seçiyor.':'İlk hamle '+s.names[0]+' oyuncusunda.';return}
case 'perk':{
 const n=s.options.find(n=>k==='perk'+n)
 if(n===undefined)return
 p.perks.push(n);s.options=[]
if(n>=72){
 let a=Math.floor((n-72)/12)
 if(a===0)p.a++
 if(a===1){p.h+=10;p.hp+=10}
 if(a===2)p.def++
 if(a===3)p.g+=90
 if(a===4)p.c=Math.min(maxFort(p),p.c+12)
 if(a===5)heal(30,'Deniz')
 }
if(n>=9&&n<69){let m=(n-9)%12;if(!m)p.a+=2;if(m===1)p.def++;if(m===2){p.h+=15;p.hp+=15}}
 if(n===0)p.a+=3
 if(n===1)p.def++
 if(n===2){p.h+=20;p.hp+=20}
 if(n===5)p.g+=230
 s.log=s.names[i]+' · '+talents[n];note(s.log);advance();return}
case 'trade':{
 const {seller,x,price}=s.offer
 if(!['accept','decline'].includes(k))return
if(s.offer.credit){
 if(k==='accept'&&!p.borrow&&s.p[seller].g>=200){p.borrow={from:seller,due:220};p.g+=200;s.p[seller].g-=200;note('Borç anlaşması imzalandı')}else note('Borç reddedildi')
 s.offer=null;s.phase='roll';s.t=seller;return}
if(s.offer.swap){
 let {swap,y}=s.offer,other=s.p[seller]
 if(k==='accept'){
 if(swap==='g')[other.pack[x],p.pack[y]]=[p.pack[y],other.pack[x]]
 else {s.owners[x].i=i;s.owners[y].i=seller}
 }
 s.log=k==='accept'?'Takas tamamlandı':'Takas reddedildi';note(s.log)
 s.offer=null;s.phase='roll';s.t=seller

 return
}
if(s.offer.goods!=null){
 let a=s.p[seller],id=s.offer.goods,v=a.pack[id]
 if(k==='accept'&&p.g>=price&&p.pack.length<12&&v&&!v.on){p.g-=price;a.g+=price;p.pack.push(a.pack.splice(id,1)[0]);note(s.names[i]+' · '+s.names[seller]+' oyuncusundan '+label(v)+' satın aldı · −'+price,'ekonomi')}
 else note('Eşya teklifi reddedildi')
 s.offer=null;s.t=seller;s.phase='roll';return
}
 if(s.offer.pact){
  const until=Math.min(limit(s),(s.offer.extend?s.pacts[pair(seller,i)]:s.r)+2)
  if(s.offer.pay>s.p[seller].g)k='decline'
  if(k==='accept'){
 if(s.offer.pay){s.p[seller].g-=s.offer.pay;p.g+=s.offer.pay;note('Barış bedeli +'+s.offer.pay+' altın','ekonomi')}
 s.pacts[pair(seller,i)]=until
 if(s.offer.alliance||s.offer.extend&&s.allies4?.[pair(seller,i)]>=s.r){(s.allies4??={})[pair(seller,i)]=until;note('Müttefikler · Her tur +15 altın ve +3 can')}
 }
  s.log=s.names[seller]+' ve '+s.names[i]+(k==='accept'?' · '+until+'. tur sonuna dek saldırmazlık':' · Anlaşma reddedildi')
  note(s.log);s.offer=null;s.phase='roll';s.t=seller;return
 }
 let ok=k==='accept'&&p.g>=price&&s.owners[x]?.i===seller&&!s.owners[x].loan
 if(ok){p.g-=price;s.p[seller].g+=price;s.owners[x].i=i}
 s.log=s.names[i]+(ok?' · #'+(x+1)+' numaralı mülkü '+price+' altına aldı.':' teklifi reddetti.')
 note(s.log,'ekonomi');if(ok)awards(i)

 s.offer=null;s.phase='roll';s.t=seller;return}
case 'roll':{
 if(/^(focus|ascend|keep|guild|make|temper|scrap|lot|rescue|peace|extend6|brew)(-|$)/.test(k))return command500(s,i,k,note)
 const dest=/^(?:lend|ally|pact)([0-3])$/.exec(k)?.[1]??/^(?:give|swap-[mg])-\d+-([0-3])(?:-|$)/.exec(k)?.[1]
 if(dest!=null&&(s.p[dest]?.out||s.p[dest]?.down456))return
 }
 if(/^claim-[0-9]$/.test(k)){collect454(s,i,+k.slice(6),note);return}
 if(/^guard-[0-9]{1,2}$/.test(k)){
 let v=s.owners[+k.slice(6)]
 if(v&&v.i===i&&!v.guard&&!v.loan&&p.g>=125){v.guard=true;p.g-=125;note('#'+(+k.slice(6)+1)+' · Muhafız −125 altın','ekonomi')}
 return}
 if(/^ally[0-3]$/.test(k)&&!s.offered){
 let id=+k[4]
 if(id!==i&&s.p[id]&&!truce(s,i,id)){
 s.offered=true;s.offer={seller:i,pact:true,alliance:true};s.phase='trade';s.t=id;s.log=s.names[i]+' ittifak teklif etti.';note(s.log)}
 return}
 if((k==='herbs'||k==='merchant')&&merchant4(s)&&p.merchant4!==s.r){
 const cost=k==='herbs'?55:traderPrice454(s)
 if(p.g>=cost&&(k!=='merchant'||p.pack.length<12)){
 p.g-=cost;p.merchant4=s.r
 if(k==='herbs')heal(35,'Gezgin şifacı');else note('Gezgin tüccar · '+drawItem(p,true))
 }
 return}
if(/^gem-[0-9]{1,2}-[012]$/.test(k)){
 let [,id,n]=k.split('-'),v=p.pack[id]
 if(v&&v.gem==null&&p.g>=120){v.gem=+n;p.g-=120;note('Taş takıldı · '+label(v))}return}
 if(/^fuse-[0-9]{1,2}-[0-9]{1,2}$/.test(k)){
 let [,x,y]=k.split('-'),a=p.pack[x],b=p.pack[y]
 if(canFuse(a,b)&&p.g>=80){a.rank++;a.plus=Math.max(a.plus,b.plus);a.curse=false;p.pack.splice(+y,1);p.g-=80;note('Birleştirildi · '+label(a))}return}
if(k==='chart'&&p.g>=dungeonFee452){p.g-=dungeonFee452;delve(s);note(s.log);return}
if(k==='fort'&&fort(p)<10&&p.g>=upgrade(p)){
 p.g-=upgrade(p);p.fort=fort(p)+1;p.c=Math.min(maxFort(p),p.c+10);note('Kale seviye '+p.fort);return}
 if(/^plan[0-8]$/.test(k)){
 let n=+k[4];if(!allowed(p,n))return
 p.g-=planCost6(p,n);(p.buildings??=[]).push(n);note(fortPlans[n][0]+' inşa edildi');return}
if(k==='firm'&&!p.firm&&p.g>=300){p.firm=true;p.g-=300;note('Şirket kuruldu · −300');return}
if(k==='route'&&p.firm&&!p.route&&routes(s,i)>=2&&p.g>=160){p.route=true;p.g-=160;note('Ticaret yolu kuruldu · −160');return}
if(k==='invest'&&!p.deposit&&p.g>=200&&s.r+3<=limit(s)){p.deposit=s.r+3;p.g-=200;note('Vadeli hesap · −200');return}
if(k==='insure'&&!p.insured&&p.g>=60){p.insured=true;p.g-=60;note('İlk yenilgin sigortalı · −60');return}
if(/^lend[0-3]$/.test(k)&&!s.traded&&p.g>=200&&s.r+4<=limit(s)){
 let b=+k[4];if(b===i||!s.p[b]||s.p[b].borrow)return
 s.traded=true;s.offer={seller:i,credit:true};s.t=b;s.phase='trade';s.log=s.names[i]+' 200 altın borç veriyor · 4 turda 4 × 55 geri öde';note(s.log);return}
if(/^path[012]$/.test(k)&&p.path==null&&p.lvl>=2&&p.role>=0){
 p.path=+k[4];if(p.path===1){let v=20+p.role%4*5;p.h+=v;p.hp+=v}
 note(s.names[i]+' · '+pathText(p,p.path));return}if(typeof k==='string'&&!s.traded&&/^swap-[mg]-[0-9]+-[0-3]-[0-9]+$/.test(k)){
 const [,kind,x,b,y]=k.split('-'),buyer=+b,r=s.p[buyer]
 if(!r||buyer===i)return
 const goods=kind==='g',a=goods?p.pack[x]:s.owners[x],z=goods?r.pack[y]:s.owners[y]
 if(!a||!z||(goods?a.on||z.on:a.i!==i||z.i!==buyer||a.loan||z.loan))return
 s.traded=true;s.offer={swap:kind,x:+x,y:+y,seller:i};s.phase='trade';s.t=buyer
 s.log=s.names[i]+' teklif ediyor · '+(goods?label(a)+' ↔ '+label(z):'#'+(+x+1)+' ↔ #'+(+y+1))
 note(s.log);return
}
if(typeof k!=='string')return
if(k==='raid'&&s.raid&&!p.sent){p.sent=true;addRaid(s,i,p.a+bonusOf(p,0)+5,note);return}
if(k==='loan'&&!p.debt){p.debt=360;p.g+=300;note('Kredi +300 · 6 × 60 altın');return}
if(/^node[0-5]$/.test(k)){
 const id=+k[4],t=nodes455[id]
 if(!can455(p,id))return
 ;(p.nodes455??=[]).push(id)
 if(id===2){p.h+=16;p.hp+=16}
 note(s.names[i]+' · Yetenek açıldı · '+t[0]);return
}
if(/^tree[01]$/.test(k)&&points455(p)>0){p.tree[+k[4]]++
 if(k==='tree0'){if(p.role===1){p.h+=8;p.hp+=8}else if(p.role===3)p.g+=100;else if(p.role===5)p.def++;else p.a++}
 note(branches[p.role]+' · '+p.tree.join('/'));return}
if(/^(mort|raidland|build)-\d+$/.test(k)){
 let [op,x]=k.split('-'),v=s.owners[x]
 if(!v)return
 if(op==='mort'&&v.i===i&&(!v.loan||p.g>=v.loan)){p.g+=v.loan?-v.loan:120;v.loan=v.loan?0:150;note('#'+(+x+1)+(v.loan?' ipotek edildi +120':' ipotek kaldırıldı −150'),'ekonomi')}
 if(op==='build'&&v.i===i&&!v.loan&&v.l<5&&p.g>=180&&!s.used){s.used=true;p.g-=180;v.l++;note('#'+(+x+1)+' · '+['','','Ev','Malikâne','Kule','Kale'][v.l]+' −180','ekonomi')}
 if(op==='raidland'&&v.i!==i&&!truce(s,i,v.i)&&!p.sabotage&&v.l>1&&p.g>=160){p.sabotage=true;p.g-=160;v.l--;note('#'+(+x+1)+' sabotaj −1 seviye · −160 altın','ekonomi',i,false,[i,v.i])}
 return
}
if(/^(put|forge|cashout|give)-\d+(-[0-3])?$/.test(k)){
 let [op,id,b]=k.split('-'),v=p.pack[id]
 if(!v)return
 if(op==='put'&&Number.isInteger(v.slot)&&slots[v.slot]){let was=v.on;if(!was&&v.slot<2)unbase455(p,v.slot);p.pack.forEach(a=>{if(a.slot===v.slot)a.on=false});v.on=!was;note(label(v)+(v.on?' kuşanıldı':' çıkarıldı'))}
 if(op==='forge'&&p.g>=gearCost600(v.rank,v.plus)&&v.plus<5){const cost=gearCost600(v.rank,v.plus);p.g-=cost;v.plus++;note(label(v)+' · −'+cost+' altın','ekonomi')}
 if(op==='cashout'&&!v.on){p.g+=price(v);p.pack.splice(+id,1);note('Satış +'+price(v))}
 if(op==='give'&&!v.on&&!s.traded&&s.p[b]&&+b!==i){s.traded=true;s.offer={goods:+id,seller:i,price:150};s.phase='trade';s.t=+b;s.log=s.names[i]+' → '+s.names[b]+' · '+label(v);note(s.log)}
 return
}

if(typeof k==='string'&&/^stance[012]$/.test(k)){p.stance=s.stance=Number(k[6]);note(s.names[i]+' · Taktik · '+stances[p.stance]);return}
if(typeof k==='string'&&/^pact[0-3]$/.test(k)&&!s.offered){
 const other=Number(k[4])
 if(!s.p[other]||other===i||truce(s,i,other))return
 s.offered=true;s.offer={seller:i,pact:true};s.t=other;s.phase='trade'
 s.log=s.names[i]+' → '+s.names[other]+' · '+Math.min(limit(s),s.r+2)+'. tur sonuna kadar saldırmazlık teklifi'
 note(s.log);return
}
if(typeof k==='string'&&/^sell-[0-9]+-[0-9]+-[0-9]+$/.test(k)&&!s.traded){
 const [,x,buyer,price]=k.split('-').map(Number)
 if(s.owners[x]?.loan||s.owners[x]?.i!==i||!s.p[buyer]||s.p[buyer].down456||s.p[buyer].out||buyer===i||![120,180,240,360,480,720,960].includes(price)||s.p[buyer].g<price)return
 s.traded=true;s.offer={seller:i,x,price};s.t=buyer;s.phase='trade'
 s.log=s.names[i]+' → '+s.names[buyer]+' · #'+(x+1)+' (Sv '+s.owners[x].l+') · '+price+' altın'
 note(s.log,'ekonomi');return}
if(p.pet===-1&&pets.some((_,n)=>k==='pet'+n)){
 p.pet=Number(k[3]);note(s.names[i]+' · '+pets[p.pet]+' seçildi · '+benefits[p.pet]);return
}
if(p.runes.length<Math.min(2,p.lvl-1)&&runes.some((_,n)=>k==='rune'+n&&!p.runes.includes(n))){
 let n=Number(k[4]);p.runes.push(n);note(s.names[i]+' · '+runes[n]+' · '+powers[n])
 awards(i);if(p.runes.length===2)note(s.names[i]+' · '+combos[combo(p)],'savaş',i,true)
 return
}
if(k==='chest'&&!s.used&&p.g>=120&&p.bag.length<8){s.used=true;p.g-=120;note(s.names[i]+' · Ekipman sandığı −120 altın','ekonomi');loot();awards(i);return}
if(/^unwear[01]$/.test(k)){
 const slot=Number(k.at(-1)),n=p.worn[slot]
 if(n>=0){unbase455(p,slot);note(s.names[i]+' · '+gear[n]+' çıkarıldı','ekonomi')}
 return
}
if(typeof k==='string'&&k.startsWith('wear')){
 const n=p.bag.find(n=>k==='wear'+n)
 if(n!==undefined&&!p.worn.includes(n)){equip(p,n);note(s.names[i]+' · '+item(n,p)+' kuşanıldı','ekonomi')}
 return}
if((k==='small'||k==='big')&&p.hp<p.h&&!s.potion){
let cost=k==='small'?60:100
if(p.g<cost)return
p.g-=cost;s.potion=true;note(s.names[i]+' · İksir −'+cost+' altın','ekonomi');heal(k==='small'?25:50,'İksir');return}
if(!s.used&&p.g>=150&&(k==='sword'||k==='wall'&&p.c<maxFort(p))){p.g-=150;s.used=true;if(k==='sword')p.a+=4;else p.c=Math.min(maxFort(p),p.c+30);note(s.names[i]+(k==='sword'?' · Kılıç +4':' · Kale '+p.c)+' · −150 altın','ekonomi');return}
if(k==='lucky'&&p.perks.includes(69)&&s.r>=(p.lucky||0)){p.lucky=s.r+3;s.die=1+Math.floor(Math.random()*6);s.phase='reroll';return}
if(k==='roll')s.die=1+Math.floor(Math.random()*6)
else if(k==='short'||k==='long'){
 const {cost,wait,gap}=die6(s,p)
 if(wait||p.g<cost)return
 p.g-=cost;p.nextDie6=s.r+gap;s.die=(k==='short'?1:4)+Math.floor(Math.random()*3)
 note(s.names[i]+(k==='short'?' · Kısa':' · Uzun')+' zar −'+cost+' altın','ekonomi')
}else return
s.phase='move'
s.move={start:Date.now(),at:Date.now()+SPIN+s.die*STEP+PAUSE}
return
case 'reroll':
 if(!['keep','retry'].includes(k))return
 if(k==='retry')s.die=1+Math.floor(Math.random()*6)
 s.phase='move';s.move={start:Date.now(),at:Date.now()+SPIN+s.die*STEP+PAUSE};return
case 'move':
if(k!=='tick'||Date.now()<s.move.at)return
s.move=null
land600()
return
case 'ev':
if(k==='closeAuction'&&s.closed){s.closed=false;finish('İhale kapandı');return}
if((k==='auction'||k==='pass')&&!o&&s.p.filter(v=>!v.out&&!v.down456).length>1){
 const left=s.p.map((_,n)=>n).filter(n=>!s.p[n].out&&!s.p[n].down456)
 if(left.length<2)return
 s.closed=true;s.auction={x:p.pos,start:i,left,amount:0};s.t=left[(left.indexOf(i)+1)%left.length];s.phase='auction';return}
if(o&&o.i!==i){
if(k==='battle')fight('mülk')
if(k==='pay'){p.g-=rent(s,p.pos);q.g+=rent(s,p.pos);finish(s.names[j]+' oyuncusuna '+rent(s,p.pos)+' altın kira ödedi.','ekonomi',[i,j])}return}
if(k==='pass'){finish('Mülk değişmedi.');return}
if(k==='buy'&&p.g>=landCost(s,p.pos)&&(!o||!o.loan&&o.l<5)){let cost=landCost(s,p.pos);p.g-=cost;s.owners[p.pos]={...o,i,l:o?o.l+1:1};finish('−'+cost+' altın · Mülk seviyesi '+s.owners[p.pos].l)}
return
case 'kristal':
if(k==='hp'){p.h+=25;p.hp+=25;}else if(k==='atk')p.a+=5;else if(k==='cash')p.g+=220;else return
finish('Kristal · '+({hp:'Can +25',atk:'Saldırı +5',cash:'Altın +220'})[k],k==='cash'?'ekonomi':'savaş');return
case 'fight':
if(!f.x||!f.y){if(k!=='tick')return}
else{
if(['speed1','speed1.5','speed2'].includes(k)){let speed=Number(k.slice(5));f.at=Date.now()+Math.max(0,f.at-Date.now())*s.speed/speed;s.speed=speed;return}
if(k!=='tick'&&(!f.x||!f.y))return
if(k==='ultimate'&&mastery(p)>=3&&!p.spent&&p.role>=0){ultimate(p,f);f.ultimateAt=Date.now();f.at=Math.max(f.at,f.ultimateAt+1400);note(ult[p.role]+' · '+ultimateInfo[p.role],'savaş',i,true);return}
if(k==='cast'&&!f.cast&&!f.pending&&p.ready<=s.r&&p.g>=140){p.g-=140;p.ready=s.r+Math.max(2,4-Math.floor(newClass(p)/2));f.cast=true;note(skills[p.role]+' hazır · −140 altın');return}
if(k==='drink'&&!f.drunk&&p.g>=90&&f.x<p.h){p.g-=90;f.drunk=true;heal(35,'Savaş iksiri −90');f.x=p.hp;return}
if(k==='escape'&&!s.run&&!f.tried&&f.type==='canavar'){f.tried=true;if(Math.random()<.45){p.pos=s.homes[i];finish('Kaçış başarılı','savaş')}else note('Kaçış başarısız');return}
}
if(k==='skill'&&p.g>=COST&&!f.hit&&!f.pending&&f.x>0&&f.y>0){
 p.g-=COST;f.pending=true;note(s.names[i]+' · Özel vuruş −'+COST+' altın · Kalan '+p.g,'ekonomi',i,true)
 f.at=Math.max((f.ultimateAt||0)+1300,Math.min(f.at,Math.max(Date.now()+200,(f.last||0)+1150/s.speed)))
 return
}
if(k!=='tick'||Date.now()<f.at)return
if(f.x>0&&f.y>0){
 const special=!!f.pending,from=special?i:f.side,to=from===i?j:i
 const effects=[]
 const key=from===i?'y':'x',before=f[key],damage=clash(s,f,p,q,from===i,special,impact(s,special,from===i,effects),effects)
 const actor=from===i?p:f.duel?q:null,victim=from===i?f.duel?q:null:p
 if(actor)actor.dealt=(actor.dealt||0)+Math.min(before,damage)
 if(victim)victim.blocked=(victim.blocked||0)+Math.max(0,(from===i?p.a:f.b)-damage)
 f.hits[from===i?0:1]++
 if(effects.length){note(f.labels[from]+' · '+effects.join(' · '),'savaş',from,true);s.events.at(-1).detail453=true}
 f[key]=Math.max(0,before-damage)
f.total[from===i?0:1]+=Math.min(before,damage)
if(f.boss&&!f.rage&&f.y>0&&f.y<=f.max[1]/2){
 f.rage=true
 const finalBoss=s.run?.depth===5
 if(finalBoss)f.stage=2
 const boost=finalBoss?5:3
 f.b+=boost;effects.push('Öfke');note('İkinci evre · Saldırı +'+boost,'savaş',i,true)
}
 if(special){f.hit=true;f.pending=false}else f.side=to
 f.last=Date.now()
 f.at=f.last+(f[key]===0?2500:special?2150:1400)
 f.at=f.last+(f.at-f.last)/s.speed
 s.history.unshift({from,to,special,effects,critical:damage>0&&effects.includes('Kritik'),damage,before,after:f[key],attacker:f.labels[from],target:f.labels[to]})
 if(to===i||f.duel)s.p[to].hp=f[key]
 else if(f.clone)f.clone.hp=f[key]
 note((special?'★ Özel ×'+(p.role===2?3:2)+' · ':'')+f.labels[from]+' → '+f.labels[to]+' · '+damage+' hasar · '+before+' → '+f[key]+' can','savaş',from,special)
 s.history.length=1
 return
}
let win=f.y<=0,who=win?j:i
if(win&&f.boss)s.report451={source:s.run?'dungeon':f.category==='Güçlü canavar'?'elite':'board',name:f.labels[j],rows:[[s.names[i],f.total[0],0],[f.labels[j],f.total[1],null]],loot:[]}
if(win&&f.species>=0){p.hunts=(p.hunts||0)+1;p.ore=(p.ore||0)+1+(f.grade||0);if(p.pet>=0)p.petXP=(p.petXP||0)+1;if(p.rescue>0){p.g+=220;p.rescue=-1;note('Dönüş görevi +220 altın','ekonomi')}}
const finalWin406=win&&s.run?.depth===5
if(s.run){
 const run=s.run
 if(!win){note('Zindan hazinesi kaybedildi · '+run.gold);s.run=null}
 else{
 const earned=purse452(run.depth)+(run.side?Math.floor(Math.random()*66):0)
 run.side=false;run.gold+=earned
 const drop=Math.random()<.18+.14*run.depth?drawItem(p,false,false,run.depth):''
 run.last='Kat '+run.depth+' · +'+earned+' altın'+(drop?' · '+drop:' · Eşya çıkmadı')
 note(run.last)
 if(f.boss)s.report451.loot.push(run.depth===5?'Zindan tamamlandı · Net '+(run.gold>=150?'+':'')+(run.gold-150)+' altın':'Hazinede +'+earned+' altın',drop||'Eşya çıkmadı')
 if(run.depth<5){s.phase='depth';s.f=null;s.log=run.last;return}
 s.run=null
 p.clear454=true;p.g+=run.gold
 if(f.boss)s.report451.rows[0][2]=run.gold
 note('Zindan tamamlandı · +'+run.gold+' altın')
 }
}
let result=f.labels[win?i:j]+' kazandı.'
if(win){
 const reward=finalWin406||f.duel&&!f.chance600&&p.pos===q.pos?0:(f.boss?220:100)+25*(f.grade||0)+(f.type==='kuşatma'&&p.role===10?(p.focus===0?165:85):0)+55*countOf(p,9)+55*crest(p,11)
 s.bonus=f.boss?50:20
 if(f.boss){p.bossWin=true;s.report451.rows[0][2]+=reward;}if(f.type==='canavar'&&!finalWin406)loot(f.boss||f.grade===3)
 if(f.boss&&(finalWin406?Math.random()<.35:f.legend4||f.stage||Math.random()<.4)){const relic=artifact(p);s.report451.loot.push('Kalıntı · '+relic);note('Efsanevi kalıntı · '+relic)}
 if(p.pet===1)heal(10+10*pet500(p),'Anka')
 if(p.perks.includes(8))heal(20,'Kan bağı')
 if(f.type==='canavar'&&p.pack.length)note('Donanım · '+p.pack.length+'/12')
 p.w++;p.g+=reward;if(reward||finalWin406)result+=' +'+(finalWin406?s.report451.rows[0][2]:reward)+' altın'
 if(reward)note(s.names[i]+' · '+(f.boss?'Boss zaferi':'Zafer')+' +'+reward+' altın','ekonomi')
 if(f.type==='kuşatma'){let hit=(p.perks.includes(6)?75:50)+(built(p,6)?15:0)-(built(q,2)?12:0)+(p.keep===2?12:0)-(q.keep===1?12:0);q.c=Math.max(0,q.c-hit);if(!q.c)p.destroyed=true;result+=' · Kale −'+hit}
 if(f.type==='mülk'){o.i=i;delete o.guard;note(s.names[i]+' · Mülkü ele geçirdi','ekonomi',i,false,[i,j])}
}else if(f.duel)q.w++
if(!win||f.duel){
 const stakes6=f.duel&&!f.chance600&&p.pos===q.pos
 let dead=s.p[who],lost=Math.floor(dead.g*(stakes6?50:s.cfg.loss??20)/100)
 dead.g-=lost;dead.hp=0
 if(stakes6){
  const victor=win?i:j
  s.p[victor].g+=lost
  result+=' · Düello ganimeti +'+lost+' altın'
  note(s.names[who]+' → '+s.names[victor]+' · Düello ganimeti '+lost+' altın (%50)','ekonomi',victor,true,[i,j])
 }
 // Three visits to this seat: skip, skip, then revive before input.
 dead.down456=(s.cfg.rest??2)+1
 if(!stakes6&&dead.insured){dead.insured=false;dead.refund456=lost}
 note(s.names[who]+(stakes6?' · ':' · Ölüm cezası −'+lost+' altın · ')+(s.cfg.rest??2)+' hamle izleyici'+(dead.refund456?' · Sigorta dönüşte ödenecek':''),'ekonomi',who)
 result+=' · '+s.names[who]+' · Bekleme '+(s.cfg.rest??2)+' hamle.'
}
finish(result,'savaş');return
}}


// Extra contracts are claimed by the owner, never on another player's turn.
const contracts454=[
 ['♜','Hisar ustası','Kaleni 4. seviyeye yükselt',4,'Nadir',1],
 ['⚑','Toprak beyi','Bir bölgenin tüm mülklerini edin',1,'Destansı',2],
 ['⚒','Mimar','Mülklerinden birini kaleye dönüştür',5,'Efsanevi',3],
 ['⚔','Arena ustası','Beş savaş kazan',5,'Efsanevi',3],
 ['◆','Derinlik fatihi','Zindanın son bossunu yen',1,'Efsanevi',3],
 ['✦','Usta kahraman','7. seviyeye ulaş',7,'Destansı',2],
 ['⛨','Savunma hattı','İki mülküne muhafız yerleştir',2,'Nadir',1],
 ['♛','Fetih seferi','Bir rakip kalesini yık',1,'Efsanevi',3],
 ['☀','Devriye','Üç hamle tamamla',3,'Nadir',1,true],
 ['⚔','Avcı loncası','Üç savaş kazan',3,'Destansı',2,true]
]
function contractRows454(s,id){
 const p=s.p[id],mine=Object.values(s.owners).filter(o=>o.i===id)
 const values=[fort(p),p.land454?1:complete(s,id),p.tower454?5:Math.max(0,...mine.map(o=>o.l)),p.w,p.clear454?1:0,p.lvl,mine.filter(o=>o.guard).length,p.destroyed?1:0,p.moves454||0,p.w]
 return contracts454.map(([icon,title,desc,goal,quality,rank,repeat],n)=>{
 const taken=p.claims454?.[n]||0,done=!repeat&&taken>0
 const amount=Math.min(goal,Math.max(0,values[n]-(repeat?taken*goal:0)))
 return {icon,title,desc,goal,quality,rank,repeat,taken,done,amount,ready:!done&&amount>=goal,n}
 })
}
function collect454(s,id,n,note){
 const p=s.p[id],task=contractRows454(s,id)[n]
 if(!task?.ready||p.down456||p.pack.length>=12||id!==s.t||s.phase!=='roll'||p.out)return false
 const slot=Math.floor(Math.random()*slots.length)
 const prize={slot,set:Math.floor(Math.random()*sets.length),stat:[0,1,1,2,3][slot],plus:0,rank:task.rank,curse:false,on:false}
 p.pack.push(prize)
 ;(p.claims454??={})[n]=task.taken+1
 note(s.names[id]+' · '+task.title+' · '+task.quality+' '+label(prize)+' çantaya eklendi','ekonomi',id,true);s.events.at(-1).prize455={title:task.title,item:{...prize}}
 return true
}
function traderPrice454(s){return s.climate===5?85:135}


function better455(p,n){
 const slot=slotOf(n)
 return !active(p).some(v=>v.slot===slot)&&base452(p,n)>base452(p,p.worn[slot])
}
const nodes455=[
 ['⚔ Öncü','İlk darbede +5 hasar',0,1],
 ['⛨ Nöbet','Her üçüncü darbede −4 hasar',1,1],
 ['♥ Direnç','Azami can ve mevcut can +16',1,1],
 ['◉ Kâtip','Sıra başında +14 brüt gelir',0,1],
 ['◆ Zırh delme','Canavar ve kale zırhının 2 puanını yok say',0,2,0],
 ['✚ İkinci nefes','Üçüncü saldırıda 9 can yenile',1,2,2]
]
function skill455(p,n){return !!p.nodes455?.includes(n)}
function points455(p){return p.lvl-1-Number(p.focus!=null)-Number(!!p.master500)-p.tree[0]-p.tree[1]-(p.nodes455||[]).reduce((a,n)=>a+nodes455[n][3],0)}
function can455(p,n){
 const [,,branch,cost,pre]=nodes455[n]
 return !skill455(p,n)&&points455(p)>=cost&&p.tree[branch]>0&&(pre==null||skill455(p,pre))
}
function guard455(p,q){
 const n=fort(q)-1
 return {name:'Kale muhafızı',hp:108+12*n+(built(q,1)?40:0)-(built(p,7)?35:0),atk:16+2*n+(built(q,0)?3:0),armor:2+n+(built(q,2)?1:0)}
}
function shade455(s,x){return night4(s)&&(s.beasts[x]??0)<3&&(s.r+x)%4===0}
function beast455(s,x,id,p=s.p[s.t]){
 const night=id==null&&shade455(s,x)
 id??=night?((s.r+x)%3===0?7:5):s.beasts[x]??0
 const region=Math.floor(Math.min(...s.homes.map(h=>Math.min(Math.abs(x-h),42-Math.abs(x-h))))/4)
 const growth=Math.floor((s.r-1)*.45+(p.lvl-1)*1.65)+region+(s.run?Math.floor(s.run.depth/2):0)
 const hp=[83,76,99,125,140,126,145,156][id]+growth*4
 const atk=[12,14,11,16,15,16,14,18][id]+Math.floor(growth*.8)+(s.climate===1?6:0)
 const armor=[1,0,2,2,3,1,5,3][id]+Math.floor(growth/7)
 const grade=id<3?rank500(s,x):0
 const name=id<3?grades500[grade]+' canavar':s.run?'Zindan bossu':id===5||id===6?'Güçlü canavar':'Tahta bossu'
 return {id,hp:hp+grade*11,atk:atk+grade,grade,armor:armor+(grade>=2?1:0),name,enemy:night?(id===7?'Ay Yutan':'Gece Avcısı'):enemies[id]}
}


// Shared rules for browser, Node and worker. Commands are revalidated by the active seat.
const rules500={gold:[250,400,600,800],rounds:[0,10,15,20,30],loss:[0,10,20,30],rest:[0,1,2,3],events:[0,2,4]}
const guild500=['Ticarethane · +%25 kira','Karakol · +40 can, +4 güç','Dökümcü · +1 cevher/tur','Büyü kulesi · +2 hasar']
const keep500=['Darphane · +35 altın/tur','Burç · −12 kuşatma hasarı','Cephanelik · +12 kuşatma hasarı']
const paths500=[
 ['Öfke','Her alınan darbede +2 güç, en çok +8','Kan yemini','Yıkılmaz'],
 ['Misilleme','Savunmayla engellenen hasarın yarısını geri vur','İntikam','Çelik yemin'],
 ['Mana','Her üçüncü büyü +12 vurur','Gök taşı','Mana perdesi'],
 ['Komisyon','Şirket ve vadeden +20 altın','Lonca','Kasa'],
 ['İşaret','İkinci ve dördüncü darbe +7','Gece izi','Sis perdesi'],
 ['Nişan','Her vuruşta +2, en çok +8','Kartal gözü','Çeviklik'],
 ['Ruh bağı','Canavar başına +1 güç, en çok +6','Ruh hasadı','Kemik duvar'],
 ['Filiz','İlk darbede +5 can','Diken','Kök sal'],
 ['İaido','İlk darbede +8','Hilal','Savuşturma'],
 ['Kutsama','Her üçüncü darbede +9 can','Gün ışığı','Mabet'],
 ['Akın','Kuşatma zaferi +85 altın','Yağma','Kalkan duvarı'],
 ['İksir','Tur başında +1 cevher','Asit','Panzehir']]
const grades500=['Normal','Elit','Nadir','Efsanevi']
const pet500=p=>p.pet<0?0:Math.min(3,1+Math.floor((p.petXP||0)/3))
const set500=p=>Math.max(0,...sets.map((_,j)=>active(p).filter(v=>v.set===j).length))
const owns500=(s,i,n)=>Object.values(s.owners).filter(o=>o.i===i&&!o.loan&&o.guild===n).length
function rank500(s,x){if(s.run)return Math.min(3,Math.floor(s.run.depth/2));const t=((x*17+s.r*7+(s.beasts[x]||0)*3)%20);return t===0?3:t<4?2:t<9?1:0}
function perk500(p,n){
 const r=p.role
 if(!n)return ['Öfke sınırı +6','Karşılık +5','Mana +10','Yatırım +25','İşaret +7','Nişan sınırı +6','Ruh gücü ×2','İlk darbe +10','Açılış +10','Kutsama +9','Akın +80','Cevher +1'][r]
 return ['Hasar −2','Hasar −4','İlk darbe −18','Gelir +20','İlk darbe −18','Hasar −2','Hasar −2','Filiz +12','Hasar −3','Hasar −2','Hasar −3','Hasar −2'][r]
}
function strike500(s,f,src,atk,turn,fx){
 const r=src.role,boost=src.focus===0,side=atk?'x':'y',idx=atk?0:1
 let n=0,h=0
 if(r===0)n=Math.min(boost?14:8,f.hits[1-idx]*2)
 if(r===1){n=src.riposte||0;src.riposte=0}
 if(r===2&&turn%3===0)n=boost?22:12
 if(r===4&&[2,4].includes(turn))n=boost?14:7
 if(r===5)n=Math.min(boost?14:8,(turn-1)*2)
 if(r===6)n=Math.min(6,src.hunts||0)*(boost?2:1)
 if(r===7&&turn===1){h=src.focus===1?17:5;n=boost?10:0}
 if(r===8&&turn===1)n=boost?18:8
 if(r===9&&turn%3===0)h=boost?18:9
 if(h){h=Math.min(h,f.max[idx]-f[side]);f[side]+=h;src.hp=f[side]}
 if(n||h)fx.push(paths500[r][0]+(n?' +'+n:'')+(h?' ♥'+h:''))
 if(src.master500)n+=turn%3===0?8:0
 if(atk)n+=2*owns500(s,s.t,3)
 if(src.pet===0&&turn%3===0)n+=4*(pet500(src)-1)
 const size=set500(src)
 if(size>=3&&atk&&f.species>=0)n+=Math.ceil(src.a*.15)
 if(size>=4&&turn%3===0){n+=14;fx.push('Ejderha ateşi +14')}
 return n
}
function block500(p,t){
 const guard=[2,4,t===1?18:0,0,t===1?18:0,2,2,0,3,2,3,2]
 return (p.focus===1?guard[p.role]:0)+(set500(p)===5?3:0)
}
function catch500(s,i){return s.r>=4&&Math.max(...s.p.map((p,j)=>p.out?0:score(s,j)))-score(s,i)>=90&&!s.p[i].rescue}
function command500(s,i,k,note){
 const p=s.p[i],a=k.split('-'),[cmd,x,y]=a,val=Number(x)
 function log(t){s.log=s.names[i]+' · '+t;note(s.log,'ekonomi')}
 if(/^focus-[01]$/.test(k)&&p.focus==null&&points455(p)>0){p.focus=val;log(paths500[p.role][2+val])}
 if(k==='ascend'&&p.focus!=null&&!p.master500&&points455(p)>=1){p.master500=true;log('Ustalık · Üçüncü darbe +8')}
 if(/^keep-[012]$/.test(k)&&p.keep==null&&p.g>=180){p.g-=180;p.keep=val;log(keep500[val])}
 if(/^guild-\d{1,2}-[0-3]$/.test(k)){const o=s.owners[val];if(o?.i===i&&!o.loan&&o.guild==null&&p.g>=120){p.g-=120;o.guild=+y;log('#'+(val+1)+' '+guild500[+y])}}
 if(/^scrap-\d{1,2}$/.test(k)){const v=p.pack[val];if(v&&!v.on){p.pack.splice(val,1);p.ore=(p.ore||0)+2+v.rank+v.plus;log(label(v)+' parçalandı · Cevher '+p.ore)}}
 if(/^make-[0-9]{1,2}-[0-4]$/.test(k)&&sets[val]&&p.pack.length<12&&p.ore>=5&&p.g>=75){
 const v={set:val,slot:+y,rank:1,plus:0,stat:[0,1,1,2,3][+y],on:false};p.pack.push(v);p.g-=75;p.ore-=5;log('Üretildi · '+label(v))}
 if(/^temper-\d{1,2}$/.test(k)){const v=p.pack[val];if(v&&v.rank<ranks.length-1&&p.ore>=3+v.rank*2&&p.g>=temperCost600(v)){p.ore-=3+v.rank*2;p.g-=temperCost600(v);v.rank++;log(ranks[v.rank]+' · '+label(v))}}
 if(k==='brew'&&p.ore>=2&&p.hp<p.h&&!s.potion){p.ore-=2;p.hp=Math.min(p.h,p.hp+(p.role===11?55:30));s.potion=true;log('İksir · '+p.hp+' can')}
 if(k==='rescue'&&catch500(s,i)){p.rescue=s.r+3;log('Dönüş görevi · 3 tur içinde canavar avla, +220 altın. Başarısızlık −60 altın')}
 if(/^extend6-[0-3]$/.test(k)&&!s.offered&&p.g>=120&&val!==i&&s.p[val]&&!s.p[val].out&&!s.p[val].down456&&truce(s,i,val)&&s.pacts[pair(i,val)]<limit(s)){
 s.offered=true;s.offer={seller:i,pact:true,pay:120,extend:true};s.phase='trade';s.t=val;log('Uzatma teklifi · Sana 120 altın, 2 tur ek barış')}
 if(/^peace-[0-3]$/.test(k)&&!s.offered&&p.g>=90&&val!==i&&s.p[val]&&!s.p[val].out&&!s.p[val].down456&&!truce(s,i,val)){
 s.offered=true;s.offer={seller:i,pact:true,pay:90};s.phase='trade';s.t=val;log('Barış teklifi · Sana 90 altın, 3 tur barış')}
 if(k==='lot'&&s.r>=3&&!s.lot500?.includes(s.r)){
 const left=s.p.flatMap((v,j)=>v.out||v.down456||v.pack.length>=12?[]:[j])
 if(left.length<2||!left.includes(i))return
 ;(s.lot500??=[]).push(s.r)
 const slot=s.r%5
 s.auction={left,start:i,amount:0,lot:{set:(s.r+3)%10,slot,stat:[0,1,1,2,3][slot],rank:s.r%3?1:2,plus:0,on:false}}
 s.phase='auction';log('İhale · '+label(s.auction.lot))}
}
function bot500(s,p,i,d){
 if(d===0||s.phase!=='roll')return
 if(points455(p)>0&&p.focus==null)return 'focus-'+(p.hp<p.h*.55?1:0)
 if(points455(p)>0&&p.focus!=null&&!p.master500)return 'ascend'
 if(catch500(s,i)&&p.hp>60)return 'rescue'
 if(p.g>460&&p.keep==null)return 'keep-'+(p.c<70?1:p.a>17?2:0)
 const x=Object.keys(s.owners).find(x=>s.owners[x].i===i&&!s.owners[x].loan&&s.owners[x].guild==null)
 if(x&&p.g>360)return 'guild-'+x+'-'+(p.g>700?3:0)
 if(p.ore>=2&&!s.potion&&p.hp<p.h/2)return 'brew'
 const others=s.p.map((v,j)=>j).filter(j=>j!==i&&!s.p[j].out&&!s.p[j].down456).sort((a,b)=>score(s,b)-score(s,a))
 const j=others[0]
 if(j==null)return
 if(!s.offered&&!truce(s,i,j)&&s.r%4===0&&score(s,j)>score(s,i))return 'ally'+j
 const id=p.pack.findIndex(v=>!v.on&&v.rank<=1)
 if(!s.traded&&id>=0&&s.p[j].pack.length<12&&s.p[j].g>=200&&p.g<240)return 'give-'+id+'-'+j
 if(d===2&&s.r%5===0&&!s.lot500?.includes(s.r)&&p.g>400&&p.pack.length<12&&others.some(j=>s.p[j].pack.length<12))return 'lot'
}
function stage500(r){return r.hp>(r.max||r.hp)*.66?1:r.hp>(r.max||r.hp)*.33?2:3}
function snapshot500(s){(s.timeline??={})[s.r]=s.p.map((p,i)=>[p.g,score(s,i),p.a+bonusOf(p,0)+setPower(p)])}
