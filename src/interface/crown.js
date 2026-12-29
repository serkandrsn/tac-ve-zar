var low500=read30('tz500low',false)===true
function quality500(){
 const b=$('quality500')
 if(!b)return
 b.textContent=low500?'Grafik · Ekonomik (20 FPS)':'Grafik · Tam'
 b.onclick=()=>{low500=!low500;persist30('tz500low',low500);setRes362();quality500();show()}
}
quality500()
if(low500)setRes362()
let temperOpen600=''
function vault500(p){
 const box=part402($('actions'),'div','','vault500')
 const group=name=>{let node=part402(box,'section','','block500');part402(node,'strong',name);return node}
 function opt(n,k,text,ok=true){
 const b=part402(n,'button',text);b.disabled=!ok;b.onclick=()=>send(k)
 }
 if(shop==='smith'){
 const n=group('⚒ Demirci · '+(p.ore||0)+' cevher · '+p.g+' altın')
 part402(n,'small','Savaş kazanarak veya boşta duran parçaları eriterek cevher kazan. Üretim 5 cevher ve 75 altın.')
 const form=part402(n,'div','','line500')
 const set=select457(form,'Set',sets,p.pack[0]?.set||0,()=>{})
 const slot=select457(form,'Parça',slots,0,()=>{})
 const make=part402(n,'button','Nadir parça üret · 5 ◆ + 75 altın')
 make.disabled=!(p.ore>=5&&p.g>=75&&p.pack.length<12)
 make.onclick=()=>send('make-'+set.value+'-'+slot.value)
 opt(n,'brew','İksir hazırla · +'+(p.role===11?55:30)+' can · 2 ◆',p.ore>=2&&!s.potion&&p.hp<p.h)
 const t=group('Set ustalığı')
 part402(t,'small','2 parça +4 hasar · 3 parça canavarlara +%15 temel güç · 4 parça ek +4 ve her üçüncü darbede +14 ateş · 5 parça her vuruşta 3 hasar engeller')
 sets.forEach((name,id)=>{let count=active(p).filter(v=>v.set===id).length;if(count)part402(t,'span',name+' · '+count+'/5')})
 p.pack.forEach((v,id)=>{
 const fold=part402(box,'details','','block500')
 part402(fold,'summary',ranks[v.rank]+' · '+label(v)+(v.on?' ✓':''))
 const key=[s.uid,s.t,s.r,id,v.set,v.slot].join('/')
 if(temperOpen600===key)fold.open=true
 fold.ontoggle=()=>{if(fold.isConnected){if(fold.open)temperOpen600=key;else if(temperOpen600===key)temperOpen600=''}}
 if(v.rank<ranks.length-1)opt(fold,'temper-'+id,ranks[v.rank+1]+' yap · '+(3+v.rank*2)+' ◆ + '+temperCost600(v)+' altın',p.ore>=3+v.rank*2&&p.g>=temperCost600(v))
 else part402(fold,'small','En yüksek nadirlik')
 if(!v.on)opt(fold,'scrap-'+id,'Erit · +'+(2+v.rank+v.plus)+' ◆ · Eşya tüketilir')
 })
 }
 if(shop==='tree'){
 const d=paths500[p.role],n=group(roles[p.role]+' · '+d[0])
 part402(n,'small',d[1]+' · '+points455(p)+' puan kaldı')
 for(let j=0;j<2;j++)opt(n,'focus-'+j,(p.focus===j?'✓ ':'')+d[j+2]+' · '+perk500(p,j)+' · 1 puan',p.focus==null&&points455(p)>0)
 opt(n,'ascend',(p.master500?'✓ ':'')+'Ustalık · Her üçüncü darbe +8 · 1 puan',p.focus!=null&&!p.master500&&points455(p)>0)
 }
 if(shop==='fort'){
 let n=group('Kale yolu · Kalıcı seçim · 180 altın')
 keep500.forEach((t,j)=>{if(p.keep==null||p.keep===j)opt(n,'keep-'+j,(p.keep===j?'✓ ':'')+t,p.keep==null&&p.g>=180)})
 }
 if(shop==='land'){
 Object.entries(s.owners).forEach(([x,o])=>{
 if(o.i!==s.t||o.loan)return
 let n=group(districts[s.zones[x]]+' · #'+(+x+1)+(o.guild==null?' · Uzmanlaş · 120 altın':''))
 if(o.guild!=null)part402(n,'span',guild500[o.guild])
 else{const choice=select457(n,'Yapı',guild500,0,()=>{});const b=part402(n,'button','Kalıcı seçim · 120 altın');b.disabled=p.g<120;b.onclick=()=>send('guild-'+x+'-'+choice.value)}
 })
 }
 if(shop==='trade'){
 let n=group('Müzayede · Turda bir kez')
 part402(n,'small','3. turdan itibaren · En yüksek teklif kazanır. Boş donanım yeri gerekir.')
 opt(n,'lot','Eşya ihalesi aç · İlk teklif 80 altın',s.r>=3&&!s.lot500?.includes(s.r)&&p.pack.length<12&&s.p.some(v=>v!==p&&!v.down456&&!v.out&&v.pack.length<12))
 }
 if(shop==='pet'&&p.pet>=0){
 const n=group(['🐺','🦅','🦊'][p.pet]+' '+['','Yavru','Yetişkin','Kadim'][pet500(p)]+' · Sv '+pet500(p))
 part402(n,'span',['Her üçüncü vuruş +'+(6+4*pet500(p)),'Zaferde +'+(10+10*pet500(p))+' can','Turda +'+(10+10*pet500(p))+' altın'][p.pet])
 part402(n,'small',pet500(p)===3?'En yüksek evre':'Sıra ve av başına 1 DP · '+(p.petXP||0)+' / '+pet500(p)*3)
 }
 if(!box.children.length)box.remove?.()
}
function result500(){
 const wrap=part402($('actions'),'section','','vault500 finale500')
 const rows=s.p.map((p,i)=>[p.dealt||0,s.ledger453?.[i]?.in||0,level(s,i),p.hunts||0,p.blocked||0])
 const awards=part402(wrap,'div','','block500')
 part402(awards,'strong',s.winner<0?'Beraberlik':'♛ '+s.names[s.winner]+' · '+score(s,s.winner)+' puan')
 ;['⚔ Hasar','Hazineye giren','Mülk seviyesi','Avlanan','Tahmini engelleme'].forEach((t,k)=>{
 const top=Math.max(...rows.map(r=>r[k]))
 if(top)part402(awards,'span',t+' · '+s.names.filter((_,i)=>rows[i][k]===top).join(', ')+' · '+top)
 })
 const plot=part402(wrap,'div','','block500')
 const choose=select457(plot,'Tur grafiği',['Altın','Toplam puan','Saldırı gücü'],0,draw)
 const canvas=part402(plot,'canvas','');canvas.width=520;canvas.height=190
 function draw(){
 const ctx=canvas.getContext('2d'),k=+choose.value,series=Object.values(s.timeline||{})
 if(!series.length||!ctx)return
 const max=Math.max(1,...series.flatMap(r=>r.map(v=>v[k])))
 ctx.clearRect(0,0,520,190);ctx.font='16px system-ui';ctx.fillStyle='#f5dda2'
 ctx.fillText(max,0,17);ctx.fillText('0',0,164);ctx.fillText('1',46,186);ctx.fillText('Tur '+s.r,448,186)
 for(let i=0;i<s.p.length;i++){
 ctx.beginPath();ctx.strokeStyle=colors[i];ctx.lineWidth=3
 series.forEach((r,t)=>{const x=46+460*t/Math.max(1,series.length-1),y=162-146*r[i][k]/max;ctx.lineTo(x,y);ctx.fillStyle=colors[i];ctx.fillRect(x-2,y-2,5,5)})
 ctx.stroke()
 }
 }
 draw()
 s.p.forEach((p,i)=>{
 const row=part402(plot,'span',s.names[i]+' · '+score(s,i)+' puan · '+p.w+' zafer · '+(p.hunts||0)+' av')
 row.style.borderLeft='5px solid '+colors[i];row.style.paddingLeft='6px'
 const badges=(s.newBadges?.[i]||[]).map(j=>['İlk zafer','Dev avcısı','Bölge hâkimi','Efsanevi eşya','Kuşatmacı','Taç sahibi'][j])
 if(badges.length)part402(plot,'small',badges.join(' · '))
 })
}