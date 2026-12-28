const pages454={quest402:'goals',gear402:'bag',records453:'record453'}
let open454='',seat454='',goalOwner454=null,historyOwner454=-1,historyKey454=''
function close454(){
 if(open454==='bag')viewer452=-1
 open454='';goalOwner454=null
 $('record453').chosen453=null
}
function refreshPanels454(){
 const visible=!!mode&&s.phase!=='class'&&!paused
 const key=[s.uid,s.r,s.t,s.phase].join(':')
 if(!visible||key!==seat454||shop){
 if(seat454!==key){if(seat454&&seat454.split(':')[2]!==String(s.t)){shop='';preview='';sale={x:null,buyer:null}}}
 close454()
 }
 seat454=key
 if(visible&&open454==='record453')records453($('record453').chosen453??owner453())
 $('jump402').hidden=!visible||!!shop
 $('actions').hidden=!!open454&&s.phase==='roll'
 for(const [id,page] of Object.entries(pages454)){
 const selected=page===open454,button=$(id)
 button.hidden=!!open454&&!selected
 button.setAttribute?.('aria-expanded',String(selected))
 button.classList?.toggle('chosen454',selected)
 $(page).hidden=!selected
 $(page).open=selected
 }
 const owner=owner453()
 if(visible&&s.p[owner]){
 const count=contractRows454(s,owner).filter(t=>t.ready).length
 $('quest402').textContent='⚑ Görevler'+(count?' · '+count:'')
 $('quest402').classList?.toggle('ready454',!!count)
 }
 if(typeof decorate456==='function')decorate456()
}
for(const [id,page] of Object.entries(pages454)){
 $(id).onclick=()=>{
 if(!mode||paused)return
 const closing=open454===page
 close454()
 if(!closing){
 open454=page
 if(page==='record453'){ack453('stats');$('record453').chosen453=owner453();records453(owner453())}
 if(page==='bag'){ack453('gear');inventory()}
 if(page==='scores')scorePanel()
 if(page==='goals')goals()
 }
 refreshPanels454()
 const b=$(id)
 if(b.getBoundingClientRect?.().top<0)b.scrollIntoView?.({block:'start'})
 }
}
function region454(pair,d){
 const own=pair.filter(x=>s.owners[x]?.i===s.t).length,p=s.p[s.t]
 const card=part402($('actions'),'section','','land454'+(own?' own454':''))
 const header=part402(card,'header','','')
 part402(header,'b',districts[d]+' · Bölge');part402(card,'div','','villa455')
 part402(header,'span',full(s,s.t,d)?'✓ Tam bölge':own+' / '+pair.length+' sende')
 for(const x of pair){
 const v=s.owners[x],mine=v?.i===s.t
 const row=part402(card,'div','','estate454')
 const title=part402(row,'strong','#'+(x+1)+' · '+(v?['','Kulübe','Ev','Malikâne','Kule','Kale'][v.l]+' · '+s.names[v.i]:'Boş mülk'))
 if(v)title.style.color=colors[v.i]
 part402(row,'small',v?'Sv '+v.l+' · '+(v.loan?'İpotekli':'Kira '+rent(s,x))+(v.guard?' · 🛡 Muhafız':''):'◉ '+landCost(s,x)+' altın')
 if(!v)continue
 const tools=part402(row,'div','','landTools454')
 function tool(key,icon,name,amount,enabled,hint){
 const b=part402(tools,'button','','')
 const label='#'+(x+1)+' '+name+' '+amount
 b.setAttribute?.('aria-label',label);b.title=hint||label
 b.disabled=!enabled
 part402(b,'b',icon+' '+amount)
 part402(b,'span',name)
 b.onclick=()=>{if(enabled)send(key+'-'+x)}
 }
 if(mine){
 if(v.l<5)tool('build','⬆','Yükselt','180',!v.loan&&!s.used&&p.g>=180,v.loan?'Önce ipoteği kaldır':s.used?'Bu hamlede geliştirme hakkı kullanıldı':'Bir seviye yükselt')
 if(!v.guard)tool('guard','🛡','Muhafız','125',!v.loan&&p.g>=125,'+30 can ve +4 saldırı')
 tool('mort','⚖',v.loan?'İpoteği kaldır':'İpotek',v.loan?'−150':'+120',!v.loan||p.g>=150,'İpotekli mülk kira getirmez')
 }else if(v.l>1)tool('raidland','⚔','Sabotaj','160',!p.sabotage&&p.g>=160&&!truce(s,s.t,v.i),'Rakip mülkün seviyesini bir düşür')
 }
}
function goals(){
 const hidden=!mode||s.phase==='class'
 $('world').hidden=hidden||!s.weather.length||s.r%5!==0
 if(hidden)return
 $('world').textContent='✦ '+(world[s.weather.at(-1)]||'')
 if(open454!=='goals')return
 const box=$('goalRows'),heading=$('goalTitle');box.replaceChildren()
 const i=goalOwner454??owner453(),p=s.p[i]
 if(!p)return
 const group=part402(box,'div','','owners453')
 s.p.forEach((_,n)=>{
 const button=part402(group,'button',s.names[n])
 button.disabled=n===i;button.onclick=()=>{goalOwner454=n;goals()}
 })
 box.append(heading)
 const stars=s.badges[i],steps=progress(s,i),done=s.missions[i],list=contractRows454(s,i)
 const total=done.length+Number(!!p.quest4)+list.filter(t=>t.done).length
 $('goalTitle').textContent=s.names[i]+' · '+total+'/12 görev · '+stars.length+'/6 başarım'
 const block=part402(box,'section','','player402')
 const ready=list.filter(t=>t.ready)
 const allowed=s.t===i&&i===owner453()&&i<s.humans&&!p.out&&s.phase==='roll'&&!cue361()
 function task(name,desc,value,max,reward,ok,t){
 const row=part402(block,'article','','task402'+(ok?' done402':'')+(t?.ready?' prize454':''))
 part402(row,'strong',name);part402(row,'span',ok?'✓':Math.min(max,value)+' / '+max,'stat402')
 if(desc&&!ok)part402(row,'span',desc,'wide402')
 const bar=part402(row,'progress','');bar.max=max;bar.value=ok?max:Math.min(max,value);bar.setAttribute?.('aria-label',name)
 part402(row,'span',reward+(ok?' · Alındı':''),'coin402 wide402')
 if(t?.ready){
 const b=part402(row,'button',p.pack.length>=12?'Çanta dolu · Yer aç':allowed?'🎁 Ödülü al':'Kendi zar sırasında al','claim454')
 b.disabled=!allowed||p.pack.length>=12
 const uid=s.uid,stamp=rev
 b.onclick=()=>{if(!b.disabled&&s.uid===uid&&s.t===i&&owner453()===i&&(mode!=='net'||rev===stamp))send('claim-'+t.n)}
 }
 }
 function render(t){
 task(t.icon+' '+t.title+(t.repeat?' · '+(t.taken+1):''),t.desc,t.amount,t.goal,'◆ '+t.quality+' eşya'+(t.repeat?' · Tekrarlanır':''),t.done,t)
 }
 if(ready.length){part402(block,'h3','🎁 Hazır ödüller','head402');ready.forEach(render)}
 part402(block,'h3','↻ Tekrarlanan görevler','head402')
 list.filter(t=>t.repeat&&!t.ready).forEach(render)
 part402(block,'h3','⚑ Sefer görevleri','head402')
 quests.forEach(([name,max,gold],n)=>task(['🏠','⚔','◆'][n]+' '+name,'',steps[n],max,'◉ '+gold+' altın · Otomatik',done.includes(n)))
 const w=Math.min(2,p.w),lv=Math.min(2,level(s,i))
 task('🏰 Sınır beyi','Zafer '+w+'/2 · Toplam mülk seviyesi '+lv+'/2',w+lv,4,'◉ 135 altın · Otomatik',p.quest4)
 list.filter(t=>!t.repeat&&!t.ready).sort((a,b)=>Number(a.done)-Number(b.done)).forEach(render)
 part402(block,'h3','★ Başarımlar','head402')
 const tray=part402(block,'div','','badges402')
 badges.forEach((name,n)=>part402(tray,'span',(stars.includes(n)?'★ ':'☆ ')+name,'tier457-'+[1,3,2,2,3,3][n]+(stars.includes(n)?' earned457':'')))
}
function history454(){
 const key=s.uid+'-'+s.names.join('|')
 if(historyKey454===key)return
 historyKey454=key;historyOwner454=-1;seen=-1
 const box=$('players454');box.replaceChildren()
 s.names.forEach((name,n)=>{
 const b=part402(box,'button',name)
 b.style.borderLeft='4px solid '+colors[n]
 b.onclick=()=>{
 historyOwner454=historyOwner454===n?-1:n
 Array.from(box.children).forEach((button,id)=>{button.classList?.toggle('selected',historyOwner454===id);button.setAttribute?.('aria-pressed',String(historyOwner454===id))})
 seen=-1;$('hits').scrollTop=0;journal()
 }
 })
}

