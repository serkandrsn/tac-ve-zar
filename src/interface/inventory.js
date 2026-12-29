function journal(){
 history454()
 if(seen===s.events.length)return
 let box=$('hits'),top=box.scrollTop,old=box.scrollHeight
 $('count').textContent='· '+s.events.length
 box.replaceChildren()
 for(let e of [...s.events].reverse()){
 if(e.detail453||/ → .* · \d+ hasar · .* can$| • \d+ adım • /.test(e.text))continue
 if(/^Savaş raporu| · \+\d+ deneyim$| · \d+ adım|^Dünya bossu · .*can$/.test(e.text))continue
 if(historyOwner454===-1&&/ · (Sıra geliri|Şifa \+)/.test(e.text))continue
 if(historyOwner454!==-1&&!(e.people??[e.id]).includes(historyOwner454))continue
 if(filter&&e.cat!==['','savaş','ekonomi'][filter])continue
 let line=document.createElement('div'),tag=document.createElement('small')
 let who=s.names[e.id]||''
 let msg=e.text.startsWith(who+' · ')?e.text.slice(who.length+3):e.text
 const global=/^(Dünya|Rövanş|Maç sonu)/.test(msg)
 tag.textContent=({savaş:'⚔',ekonomi:'◉',genel:'✦'}[e.cat]||'◆')+' Tur '+e.r+(global||msg.startsWith(who)?'':'  ·  '+who)
 if(msg.includes(' kazandı.'))tag.textContent='⚔ Tur '+e.r
 if(msg.includes(' kazandı.'))msg=msg.split(' · Hasar')[0].replace(/ · [^·]*canla doğdu\.$/,'')
 if(msg.includes(' → Dünya bossu'))msg=msg.split(' · ').slice(0,2).join(' · ')
 line.style.borderColor=e.special?gold:colors[e.id];line.style.setProperty?.('--event-color',line.style.borderColor)
 if(e.special)line.className='special'
 line.append(tag,msg);box.append(line)
 }
 $('count').textContent='· '+box.childElementCount
 if(!box.childElementCount)box.textContent='Bu kategoride henüz olay yok.'
 box.scrollTop=top>5&&seen>=0?top+box.scrollHeight-old:0
 seen=s.events.length
}
Array.from($('filters').children).forEach((b,n)=>{
 b.classList.toggle('selected',!n)
 b.onclick=()=>{filter=n;seen=-1;for(let x of $('filters').children)x.classList.toggle('selected',x===b);journal()}
})
const opened600=new Set()
let gearOwner600=''
let viewer452=-1,last452=''
function inventory(){
 const turn=s.uid+'-'+s.t
 if(last452!==turn){last452=turn;viewer452=-1}
 const index=mode==='net'?me:solo?0:viewer452>=0?viewer452:s.t<s.humans?s.t:0
 const p=s.p[index],box=$('bag')
 box.hidden=!mode||!p||s.phase==='class'
 if(box.hidden)return
 
 const mine=!p.down456&&index===s.t&&s.phase==='roll'&&!p.out&&!cue361()&&!paused
 const manage=!watching456(s,index)&&!p.out&&!['end','trade','auction'].includes(s.phase)&&!cue361()
 $('bagtitle').textContent=s.names[index]+' · 🎒 Envanter · Ekipman ('+p.bag.length+'/8) · Donanım '+p.pack.length+'/12'
 const owner=[s.uid,s.r,s.t,index,p.pack.map(v=>[v.slot,v.set,v.rank].join('-')).join(',')].join('/')
 if(owner!==gearOwner600){opened600.clear();gearOwner600=owner}
 const list=$('items'),scroll=list.scrollTop;list.replaceChildren()
 if(mode==='local'&&!solo&&s.humans>1){
 const group=part402(list,'div','','wide402 owners452')
 for(let n=0;n<s.humans;n++){
 let b=part402(group,'button',s.names[n]+(n===s.t?' • Sıra onda':''));b.disabled=n===index
 b.onclick=()=>{viewer452=n;inventory();refresh453();ack453('gear')}
 }}
 const info=t=>part402(list,'div',t,'wide402')
 info(cue361()?'Olay tamamlanınca işlemler açılacak.':p.down456?'Canlanana kadar yalnızca izleyebilirsin.':p.out?'Elendi · İzleyici':mine?'Kuşanmak için eşyayı seç.':'Sıra sende değilken çantadaki eşyaları satabilir veya geliştirebilirsin. Kuşanmak için kendi zar sıranı bekle.')
 info('🪙 '+p.g+' altın  ·  '+traits[p.role]+' • '+(p.lvl===8?'En yüksek seviye':p.xp+'/100 deneyim'))
 info('🐾 '+(p.pet<0?'Yoldaş seçilmedi':pets[p.pet]+' · Sv '+pet500(p)+' · '+['3. vuruş +'+(6+4*pet500(p)),'Zafer +'+(10+10*pet500(p))+' can','Tur +'+(10+10*pet500(p))+' altın'][p.pet])+' | '+(p.runes.map(n=>runes[n]).join(' + ')||'Rün yok')+' '+(combos[combo(p)]||''))
 function action(parent,key,label,enabled){
 let button=part402(parent,'button',label)
 button.disabled=!enabled
 const stamp=s.uid,revision=rev
 button.onclick=()=>{
 if(!enabled||owner453()!==index||s.uid!==stamp||paused||cue361()||mode==='net'&&revision!==rev)return
 if(mode==='net')request({code,token,k:key,rev})
 else if(mode==='local'&&index<s.humans){
 const timer=aiTime
 playAction(s,index,key);show()
 if(s.t>=s.humans)aiTime=timer
 }
 }
 }
 for(const equipped of [true,false]){
 const title=part402(list,'h3',equipped?'✓ Kuşanılmış':'🎒 Çantada','head402 wide402')
 let count=0
 function tile(slot,rank,name,text,set=0,key='base'+set){
 count++
 const row=part402(list,'section','','tile402 piece452')
 if(row.dataset){row.dataset.slot=slot;row.dataset.rank=rank;row.style.setProperty?.('--accent456',metals450[rank])}
 if(!row.dataset)row.style.borderLeft='4px solid '+metals450[rank]
 const image=jewel450(slot,rank,set)
 row.append(image)
 const toggle=part402(row,'strong',name);toggle.style.color=metals450[rank]
 toggle.tabIndex=0;toggle.setAttribute('role','button');toggle.setAttribute('aria-expanded',String(opened600.has(key)))
 if(opened600.has(key))row.classList.toggle('open457',true)
 const flip=()=>{const state=row.classList.toggle('open457');if(state)opened600.add(key);else opened600.delete(key);toggle.setAttribute('aria-expanded',String(state));if(!state)row.querySelectorAll('details').forEach(el=>el.open=false)}
 toggle.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}}
 row.onclick=e=>{if(!e.target.closest('button,details,.controls452'))flip()}
 part402(row,'span',text,'stat402')
 return row
 }
 for(const n of p.bag.filter(n=>p.worn.includes(n)===equipped).sort((a,b)=>slotOf(a)-slotOf(b)||base452(p,b)-base452(p,a))){
 const armor=slotOf(n),value=base452(p,n),stat=armor?'savunma':'hasar'
 const row=tile(armor,tier(n)-1,gear[n],'+'+value+' '+stat,n)
 part402(row,'small',slots[armor]+' · Geliştirme '+(p.improve?.[n]||0)+'/5')
 if(equipped){
 const level=p.improve?.[n]||0,cost=gearCost600(tier(n)-1,level)
 const bar=part402(row,'div','','controls452')
 action(bar,'unwear'+armor,'Çıkar',mine)
 action(bar,'raise-'+n,level>=5?'En yüksek':'Geliştir · '+cost,mine&&p.g>=cost&&level<5)
 }
 if(!equipped){
 const alt=active(p).find(v=>v.slot===armor);delta450(row,value-(alt?armor?Math.ceil(strength(alt)/2):strength(alt):base452(p,p.worn[armor])),stat)
 const bar=part402(row,'div','','controls452')
 action(bar,'wear'+n,'Kuşan',mine)
 const level=p.improve?.[n]||0,cost=gearCost600(tier(n)-1,level)
 action(bar,'raise-'+n,level>=5?'En yüksek':'Geliştir · '+cost,manage&&p.g>=cost&&level<5)
 action(bar,'vendor-'+n,'Sat · '+(30+tier(n)*15+level*30),manage)
 }}
 for(const v of p.pack.filter(v=>v.on===equipped).sort((a,b)=>a.slot-b.slot||strength(b)-strength(a))){
 const id=p.pack.indexOf(v)
 const row=tile(v.slot,v.rank,sets[v.set]+' '+slots[v.slot],stat452(v),v.set,'pack'+id)
 if(v.gem!=null)part402(row,'span','◆ '+jewels[v.gem],'coin402')
 if(v.curse)part402(row,'span','☠ −3 can/tur','curse402')
 part402(row,'small',ranks[v.rank]+' · Geliştirme '+v.plus+'/5')
 packCompare450(row,v,p)
 const bar=part402(row,'div','','controls452')
 action(bar,'put-'+id,v.on?'Çıkar':'Kuşan',mine)
 action(bar,'forge-'+id,v.plus>=5?'En yüksek':'Geliştir · '+gearCost600(v.rank,v.plus),(v.on?mine:manage)&&p.g>=gearCost600(v.rank,v.plus)&&v.plus<5)
 if(!v.on)action(bar,'cashout-'+id,'Sat · '+price(v),manage)
 if(mine){
 const tools=part402(row,'details','','extra453')
 part402(tools,'summary','Atölye ve ticaret')
 if(v.gem==null)jewels.forEach((text,n)=>action(tools,'gem-'+id+'-'+n,text+' · 120',p.g>=120))
 p.pack.forEach((b,y)=>{if(canFuse(v,b))action(tools,'fuse-'+id+'-'+y,'Birleştir → '+ranks[v.rank+1]+' · '+label(b)+' tüket · 80',p.g>=80)})
 if(!v.on)s.p.forEach((r,b)=>{if(b!==index&&!r.out&&!r.down456){
 action(tools,'give-'+id+'-'+b,s.names[b]+' · 150 teklif et',!s.traded)
 r.pack.forEach((z,j)=>{if(!z.on)action(tools,'swap-g-'+id+'-'+b+'-'+j,'Takas · '+s.names[b]+' · '+label(z),!s.traded)})}})
 if(tools.childElementCount===1)tools.remove?.()
 }
 }
 title.textContent+=' · '+count
 if(!count)info(equipped?'Henüz eşya kuşanılmadı.':'Çanta boş.')
 }
 info('Aynı set · 2 parça +4 hasar · 3 av gücü +%15 · 4 ateş +14/3. vuruş · 5 alınan hasar −3 · Toplam hasar bonusu +'+setPower(p))
 for(let n of p.artifacts||[])info('💎 '+relicText(n))
 if(p.perks.length)part402(list,'h3','✦ Yetenekler','head402 wide402')
 for(let n of p.perks)part402(list,'div','✦ '+talents[n],'stat402')
 if(scroll)list.scrollTop=scroll
}



