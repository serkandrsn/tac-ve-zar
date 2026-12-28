let volume455=read30('tz455volume',26)
if(!Number.isFinite(volume455)||volume455<0||volume455>100)volume455=26
muted=read30('tz455mute',false)===true
function syncOptions455(){
 $('master455').textContent=$('sound').textContent=muted?'Ses kapalı':'Ses açık'
 $('track455').textContent=enabled30?'Müzik açık':'Müzik kapalı'
 $('vol455').value=volume455
 $('value455').textContent='%'+volume455
}
$('done455').before($('pause'),$('home452'))
for(const id of ['pause','home452'])$(id).addEventListener('click',()=>$('options455').close(),true)
syncOptions455()
$('settings455').onclick=()=>{syncOptions455();$('options455').showModal()}
$('master455').onclick=()=>{$('sound').onclick();syncOptions455()}
$('track455').onclick=()=>{switchMusic30();syncOptions455()}
$('vol455').oninput=()=>{
 volume455=Math.min(100,Math.max(0,Number($('vol455').value)||0))
 persist30('tz455volume',volume455)
 if(song30)song30.volume=volume455/100
 syncOptions455()
}
$('done455').onclick=()=>$('options455').close()
function source455(r){return ({world:'Dünya bossu',dungeon:'Zindan bossu',board:'Tahta bossu',elite:'Güçlü canavar'})[r.source]||'Savaş'}
function seal455(state,c){const o=state.owners[c.tilePos];return !!o&&o.i!==c.i}
function guardInfo455(p,q){const g=guard455(p,q);return 'Muhafız · '+g.hp+' can · '+g.atk+' saldırı · '+g.armor+' zırh'}
function enemyInfo455(s,x){const g=beast455(s,x);return g.name+' · '+g.enemy+' · '+g.hp+' can · '+g.atk+' saldırı · '+g.armor+' zırh'}
function personal455(i){
 return s.events.filter(e=>!e.detail453&&(e.people||[e.id]).includes(i)&&!(/ • | · \d+ hasar · .* can$|deneyim$|^Savaş raporu/.test(e.text))).map(e=>'T'+e.r+' · '+e.text)
}
let lobbyKey455=''
function lobby455(x,time){
 const box=$('status28')
 const key=JSON.stringify([s.uid,s.names,x.flags,x.icons,x.away,s.ready,me])
 if(key!==lobbyKey455||!box.childElementCount){
 lobbyKey455=key;box.replaceChildren()
 const group=part402(box,'div','','roster455')
 s.names.forEach((name,n)=>{
 const bot=n>=s.humans,blank=!bot&&n>=x.icons.length,away=x.away[n],ok=bot||(!blank&&!away&&x.flags[n])
 const row=part402(group,'div','','seat455'+(ok?' ready':''))
 row.style.borderLeftColor=colors[n]
 part402(row,'strong',blank?'Boş koltuk '+(n+1):(bot?'⚙':faces[x.icons[n]]||'♟')+' '+name+(n===me?' · Sen':''))
 part402(row,'small',bot?'✓ Bilgisayar':blank?'Oyuncu bekleniyor':away?s.ready?'Bot devraldı':'Çevrimdışı':ok?'✓ Hazır':'◷ Hazır değil')
 })
 part402(box,'small','','clock455')
 }
 box.lastChild.textContent=modes[s.cfg.rule]+' · '+time
}
let eventGame455='',eventIndex455=0,prizeTimer455
function prizes455(){
 const box=$('prize455')
 if(!mode||eventGame455!==s.uid){
 eventGame455=mode?s.uid:''
 eventIndex455=s.events.length
 box.hidden=true
 if(prizeTimer455)clearTimeout(prizeTimer455)
 return
 }
 if(eventIndex455===s.events.length)return
 const wins=s.events.slice(eventIndex455).filter(e=>e.prize455)
 eventIndex455=s.events.length
 if(!wins.length)return
 if(box.hidden){box.replaceChildren();part402(box,'strong','✦ Görev ödülü ✦')}
 for(const e of wins){
 const {title,gold,item}=e.prize455
 const row=part402(box,'div','','reward455')
 if(item)row.append(jewel450(item.slot,item.rank,item.set))
 else part402(row,'b','◉')
 const info=part402(row,'div','')
 part402(info,'small',s.names[e.id]+' · '+title)
 part402(info,'strong',item?'1 × '+ranks[item.rank]+' · '+label(item):'+'+gold+' altın')
 }
 box.hidden=false
 if(prizeTimer455)clearTimeout(prizeTimer455)
 if(typeof window!=='undefined')prizeTimer455=setTimeout(()=>box.hidden=true,3500)
}
