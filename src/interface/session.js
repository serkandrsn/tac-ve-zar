function startMatch(one,level,data=null){
 if(!data&&loadMatch(one)&&!confirmStart){confirmStart={one,level};show();return}
 s=data?data.s:game(setup?config:{bots:one?1:0,level});setup=false;clockDelta=0;focus362='';mode='local';solo=one;difficulty=data?data.difficulty:level
 if(data){s.uid??='old-'+data.at;shiftTime(data.at)}
 if(one&&!data&&s.p.length===2)s.names[1]='Bilgisayar'
 $('room').textContent=one?'Tek oyuncu · '+difficulties[difficulty]:'Aynı cihaz'
 chooser=false;confirmStart=null;seen=-1;show()
}
function pauseGame(){
 if(mode!=='local'||s.phase==='end')return
 if(paused){shiftTime(paused);paused=0}else{paused=Date.now();silence362()}music30()
 show()
}
$('pause').onclick=pauseGame
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused&&mode==='local'&&s.phase!=='end')pauseGame()})
function backHome(){
 if(!saveMatch()&&!confirm('Kayıt yapılamadı. Yine de ana menüye dönmek istiyor musun?'))return
 paused=0;music30();mode='';solo=false;seen=-1;s=game();$('savehint').textContent='';$('room').textContent='İKİ KİŞİLİK';show()
}

function part402(parent,tag,text,cl=''){
 const e=document.createElement(tag);e.className=cl;e.textContent=text;parent.append(e);return e
}
for(let [a,b] of [['quest402','goals'],['gear402','bag']])$(a).onclick=()=>{
 const panel=$(b);panel.open=true;panel.querySelector?.('summary')?.focus?.({preventScroll:true});panel.scrollIntoView?.({block:'start'})
}
function goals(){
 const hidden=!mode||s.phase==='class'
 $('jump402').hidden=hidden;$('goals').hidden=hidden
 $('world').hidden=hidden||!s.weather.length||s.r%5!==0
 if(hidden)return
 $('world').textContent='✦ '+(world[s.weather.at(-1)]||'')
 const box=$('goalRows');box.replaceChildren()

 $('goalTitle').textContent='⚑ Görevler ve başarımlar'
 const focus=solo?0:mode==='net'?me:s.t
 const players=s.p.map((p,i)=>i).sort((a,b)=>Number(b===focus)-Number(a===focus))
 for(const i of players){
 const p=s.p[i],steps=progress(s,i),done=s.missions[i],stars=s.badges[i]
 const group=part402(box,'section','','player402')
 part402(group,'h3',s.names[i]+'  ·  '+(done.length+Number(!!p.quest4))+'/4 görev','head402')
 function task(icon,title,num,total,reward,ok,detail){
 let row=part402(group,'article','','task402'+(ok?' done402':''))
 part402(row,'strong',icon+'  '+title)
 part402(row,'span',ok?'✓ Tamamlandı':num+' / '+total,'stat402')
 let meter=part402(row,'progress','');meter.max=total;meter.value=ok?total:Math.min(num,total);meter.setAttribute?.('aria-label',title)
 if(detail&&!ok)part402(row,'span',detail,'wide402')
 part402(row,'span','🪙 +'+reward+' altın'+(ok?' alındı':''),'coin402 wide402')
 }
 quests.forEach(([title,count,gold],n)=>task(['🏠','⚔','◆'][n],title,Math.min(steps[n],count),count,gold,done.includes(n)))
 const win=Math.min(2,p.w),lv=Math.min(2,level(s,i))
 task('🏰','Sınır beyi',win+lv,4,135,p.quest4,'Zafer '+win+'/2  ·  Toplam mülk seviyesi '+lv+'/2')
 part402(group,'h4','Başarımlar  ·  '+stars.length+'/6')
 const tray=part402(group,'div','','badges402')
 badges.forEach((name,n)=>part402(tray,'span',(stars.includes(n)?'★ ':'☆ ')+name,stars.includes(n)?'coin402':''))
 }
}
let lounge=null
const faces=['🐺','🦊','🐉','🦅','🦁','🐻']
function updateLobby(now){
 let x=lounge
 if(!x||mode!=='net')return
 let members=x.icons.map((v,n)=>faces[v]+' '+s.names[n]+(n===me?' (sen)':'')+(x.away[n]?s.ready?' · Bot':' · Çevrimdışı':!s.ready?x.flags[n]?' ✓':' …':''))
 let time=s.ready&&s.phase!=='end'&&x.until&&!s.f&&!s.move&&!cue361()?Math.max(0,Math.ceil((x.until-now)/1000))+' sn':x.seconds?x.seconds+' sn':'Sınırsız'
 $('status28').textContent=members.join('   ')+'\n'+modes[s.cfg.rule]+' · '+time+(s.cfg.bots?' · '+s.cfg.bots+' bot':'')
 let box=$('messages'),txt=x.chat.map(c=>faces[x.icons[c.me]]+' '+s.names[c.me]+' · '+c.text).join('\n')
 if(box.textContent!==txt){box.textContent=txt;box.scrollTop=box.scrollHeight}
 $('chatTitle').textContent='Sohbet ('+x.chat.length+')'
}
const read30=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
let profile30=read30('tz30name',''),song30,enabled30=read30('tz30music',true),recorded30=''
function persist30(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
function remember30(){
 if(!mode||s.phase!=='end'||!s.uid||s.uid===recorded30)return
 let id=mode==='net'?me:0,player=s.p[id],history=read30('tz30history',[])
 if(!player||history.some(x=>x.key===s.uid))return
 let awards=['İlk sefer']
 if(s.winner===id)awards.push('Taç sahibi')
 if(player.quest4)awards.push('Sınır beyi')
 if(player.bossWin)awards.push('Dev avcısı')
 if(complete(s,id))awards.push('Bölge hâkimi')
 if(player.w>=5)awards.push('Gladyatör')
 if(player.g>=1000)awards.push('Hazine ustası')
 if(player.destroyed)awards.push('Kuşatmacı')
 if(player.lvl>=8)awards.push('Usta kahraman')
 history.unshift({key:s.uid,date:new Date().toLocaleDateString('tr-TR'),name:s.names[id],relics:[...(player.artifacts||[])],xp:40+player.w*10+(s.winner===id?60:0),role:roles[player.role],map:maps[s.cfg.map],rule:modes[s.cfg.rule],score:score(s,id),round:s.r,wins:player.w,result:s.winner===id?'Zafer':s.winner<0?'Berabere':'Yenilgi',awards})
 if(persist30('tz30history',history))recorded30=s.uid
}
function panel30(title){
 let d=$('book30');d.replaceChildren()
 const add=(tag,text,fn)=>{let el=document.createElement(tag);el.textContent=text;if(fn)el.onclick=fn;d.append(el);return el}
 add('button','Kapat',()=>d.close()).style.float='right'
 add('small','TAÇ VE ZAR   /   4.5.1');add('h2',title)
 if(!d.open)d.showModal()
 return add
}
function profilePage30(){
 let add=panel30('Oyuncu defteri')
 add('p','Bu tarayıcıda tutulan profiller. Aynı cihazdaki maçlarda ilk oyuncunun, ağda kendi koltuğunun sonucu kaydedilir.')
 let field=add('input','');field.maxLength=12;field.placeholder='Oyuncu adı';field.value=profile30
 add('button','Profili kullan',()=>{
 profile30=field.value.replace(/[^a-zA-Z0-9çÇğĞıİöÖşŞüÜ _-]/g,'').trim()
 if(!persist30('tz30name',profile30)){add('p','Depolama kullanılamıyor.');return}
 $('alias28').value=profile30;show();profilePage30()
 })
 let all=read30('tz30history',[])
 for(let name of new Set(all.map(v=>v.name)))add('button',name,()=>{profile30=name;persist30('tz30name',name);$('alias28').value=name;profilePage30()})
 let list=all.filter(x=>!profile30||x.name===profile30)
 add('h3',profile30||'Tüm oyuncular')
 add('p',list.length+' maç · '+list.filter(x=>x.result==='Zafer').length+' galibiyet · '+list.reduce((a,v)=>a+v.wins,0)+' savaş zaferi')
 const xp=list.reduce((n,v)=>n+(v.xp??40),0)
 add('h3','Sefer seviyesi '+(1+Math.floor(xp/200)))
 add('p',xp+' toplam deneyim · Sonraki seviyeye '+(200-xp%200)+' DP')
 add('h3','Koleksiyon')
 const earned=[...new Set(list.flatMap(v=>v.relics||[]))]
 add('p','Kahramanlar '+new Set(list.map(v=>v.role)).size+'/12 · Haritalar '+new Set(list.map(v=>v.map)).size+'/7 · Kalıntılar '+earned.length+'/30')
 if(earned.length)add('p',earned.map(n=>relicNames[n]).join(' ◆ '))
 add('h3','Başarımlar')
 add('p',[...new Set(list.flatMap(x=>x.awards))].join('  ◆  ')||'İlk maçını tamamlayarak bir başarım kazan.')
 add('h3','Maç geçmişi')
 for(let v of list)add('p',v.date+' · '+v.name+' · '+v.result+' · '+v.score+' puan\n'+v.role+' / '+v.map+' / '+v.rule+' / '+v.round+' tur')
}
function lesson30(stage=0){
 const add=panel30('Eğitim  '+(stage+1)+' / 4')
 let data=[
 ['Zar ve hareket','Boş bir ev üç kare ileride. 400 altının var. Hedefe kesin ulaşmak için hangi zarı seçersin?','Normal zar','Seçimli zar · 3','Normal zar rastgele gelir. Seçimli zar 180 altın tutar.'],
 ['İlk mülk','Üç adım attın. Kalan 220 altınla bu kareden ileride kira almak istiyorsun.','Evi satın al · 180','Geç','Geçersen mülk boş kalır. Satın alırsan 40 altının kalır.'],
 ['Savaş','Sonraki turda 170 altının var. Canavarın 20 canı kaldı. Normal darben 12, özel darben 24 hasar veriyor. Tek vuruşta bitir.','Özel vuruş · 140','Normal darbe','12 hasar yetmez. Özel vuruşun ardından 30 altının kalır.'],
 ['Klon arenası','Arena karesinde rakibinin klonunu yendin. Gerçek rakibine ne olur?','Kalesine döner','Konumu ve canı korunur','Klon gerçek rakibin kopyasıdır. Hasarı gerçek oyuncuya geçmez.']
 ][stage]
 add('h3',data[0]);add('p',data[1])
 let note=add('p','')
 for(let i of [0,1])add('button',data[2+i],()=>{
 if(i!==[1,0,0,1][stage]){note.textContent=data[4];return}
 if(stage<3)lesson30(stage+1)
 else{let done=panel30('Eğitim tamamlandı');done('p','Klasik modda rakibin kalesini yıkabilir, onu iflasa sürükleyebilir veya 20 tur sonunda puanla kazanabilirsin.');done('button','Ana menü',()=>$('book30').close())}
 })
}
function music30(){
 if(typeof Audio==='undefined')return
 if(muted||!enabled30||paused||document.hidden){song30?.pause();return}
 if(!song30){song30=new Audio('data:audio/wav;base64,{{binary:audio/theme.wav}}');song30.loop=true;song30.volume=.26}
 if(song30.paused)song30.play().catch(()=>{if(enabled30&&!muted&&!paused&&!document.hidden)$('music30').textContent='Müzik için dokun'})
 if(enabled30&&!muted)$('music30').textContent='Müzik açık'

}
function switchMusic30(){
 enabled30=!enabled30;persist30('tz30music',enabled30);music30()
 $('music30').textContent=enabled30?'Müzik açık':'Müzik kapalı'
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)silence362();music30()})
document.addEventListener('pointerdown',()=>{if(!muted){unlock();if(!song30||song30.paused)music30()}})
document.addEventListener('keydown',()=>{if(!muted&&(!song30||song30.paused))music30()})
$('alias28').value=profile30


$('guide30').onclick=()=>lesson30()
$('profile30').onclick=profilePage30
$('music30').onclick=switchMusic30
$('music30').textContent=enabled30?'Müzik açık':'Müzik kapalı'
let focus362=''
function focusBoard362(){
 if(!mode||!mobile362.matches||paused||document.hidden)return
 const phase=s.move?'move':cue361()?'event':s.f?'fight':s.phase==='end'?'end':''
 if(!phase){focus362='';return}
 const key=[s.uid,s.r,s.t,phase].join('-')
 if(key===focus362)return
 focus362=key
 const box=surface36.getBoundingClientRect?.()
 if(box&&(box.top<0||box.bottom>innerHeight))surface36.scrollIntoView?.({block:'center',behavior:'instant'})
}

let preview4=0,seat4='',picked401=false,posting401=false
const controls4=['skin4','flag4','crest4']
function mark401(){
 Array.from($('actions').children).forEach((card,j)=>card.setAttribute?.('aria-pressed',String(picked401&&j===preview4)))
}
function inspect4(n){
 preview4=(n+12)%12
 const r=preview4,img=$('portrait4'),id=art36(r,s.t)
 if(img.asset401!==id){img.asset401=id;img.src=files[id]}
 img.alt=roles[r]
 $('heroName4').textContent=roles[r]+' · '+arms36[r]
 $('heroDesc4').textContent=traits[r]+' · '+ult[r]+' · '+ultimateInfo[r]
 img.style.filter='hue-rotate('+75*($('skin4').selectedIndex||0)+'deg)'
 $('details401').hidden=!picked401
 mark401()
}
function select401(n,scroll=false){
 if(s.phase!=='class'||posting401)return
 picked401=true;inspect4(n)
 if(scroll)$('studio4').scrollIntoView?.({block:'nearest'})
}
function choose4(){
 if(!picked401||posting401||paused||s.phase!=='class'||$('studio4').hidden)return
 const field=$('nick'),name=s.match>1?s.names[s.t]:(field.value||'').normalize('NFC').trim()
 if(!/^[a-zA-Z0-9çÇğĞıİöÖşŞüÜ _-]{1,12}$/.test(name)){
 $('nameError401').textContent='1–12 karakterlik bir ad yaz. Harf, rakam, boşluk, - ve _ kullanabilirsin.'
 field.focus?.();return
 }
 $('nameError401').textContent=''
 const look=controls4.map(id=>$(id).selectedIndex||0).join('')
 persist30('tz4look'+s.t,look)
 posting401=true;$('pick4').disabled=true
 send('class'+preview4+'|'+name+'|'+look)
}
function studio4(on){
 $('studio4').hidden=!on
 if(!on){posting401=false;return}
 const key=s.uid+'-'+s.t
 if(seat4!==key){
 seat4=key;picked401=false;posting401=false
 const last=String(read30('tz4look'+s.t,'000'))
 controls4.forEach((id,j)=>$(id).selectedIndex=Number(last[j])||0)
 preview4=0
 $('nick').value=mode==='net'?s.names[s.t]:s.t===0?profile30:''
 $('nick').placeholder=s.names[s.t];$('nameError401').textContent=''
 $('studio4').scrollIntoView?.({block:'nearest'})
 }
 $('nickname').hidden=s.match>1
 $('pick4').disabled=posting401
 $('pick4').textContent=s.t+1>=s.humans?'Oyuna başla':'Devam et'
 inspect4(preview4)
}
$('prev4').onclick=()=>select401(preview4-1)
$('next4').onclick=()=>select401(preview4+1)
$('pick4').onclick=choose4
$('skin4').onchange=()=>inspect4(preview4)
$('nick').oninput=()=>{$('nameError401').textContent=''}
