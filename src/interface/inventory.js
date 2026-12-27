function journal(){
 if(seen===s.events.length)return
 let box=$('hits'),top=box.scrollTop,old=box.scrollHeight
 $('count').textContent='· '+s.events.length
 box.replaceChildren()
 for(let e of [...s.events].reverse()){
 if(filter&&e.cat!==['','savaş','ekonomi'][filter])continue
 let line=document.createElement('div'),tag=document.createElement('small')
 tag.textContent='Tur '+e.r+' · '+e.cat
 line.style.borderColor=e.special?gold:colors[e.id]
 if(e.special)line.className='special'
 line.append(tag,e.text);box.append(line)
 }
 if(!box.childElementCount)box.textContent='Bu kategoride henüz olay yok.'
 box.scrollTop=top>5&&seen>=0?top+box.scrollHeight-old:0
 seen=s.events.length
}
Array.from($('filters').children).forEach((b,n)=>{
 b.classList.toggle('selected',!n)
 b.onclick=()=>{filter=n;seen=-1;for(let x of $('filters').children)x.classList.toggle('selected',x===b);journal()}
})
function inventory(){
 let p=s.p[solo?0:mode==='net'?me:s.t],box=$('bag')
 box.hidden=!mode||s.phase==='class'
 if(box.hidden)return
 $('bagtitle').textContent=s.names[solo?0:mode==='net'?me:s.t]+' · 🎒 Envanter · Ekipman ('+p.bag.length+'/8) · Donanım '+p.pack.length+'/12'
 let list=$('items');list.replaceChildren()
 let info=document.createElement('div')
 info.className='wide402';info.textContent='✦ '+traits[p.role]+' • '+(p.lvl===8?'En yüksek seviye':p.xp+'/100 deneyim')
 list.append(info)
 let companion=document.createElement('div')
 companion.className='wide402';companion.textContent='🐾 '+(p.pet<0?'Yoldaş seçilmedi':pets[p.pet]+' · '+benefits[p.pet])+' | '+(p.runes.map(n=>runes[n]).join(' + ')||'Rün yok')+' '+(combos[combo(p)]||'')
 list.append(companion)

 const colors=['#f4e5d2','#70deff','#d9acff','#ffcb61','#ff99b0']
 const title=t=>part402(list,'h3',t,'head402 wide402')
 title('⚔ Temel ekipman  ·  '+p.bag.length+'/8')
 for(let n of p.bag){
 let b=document.createElement('button')
 if(b.dataset)b.dataset.slot=String(slotOf(n));
 b.className='tile402'
 let armor=slotOf(n),worn=p.worn.includes(n),color=colors[tier(n)-1]
 b.style.borderLeft='4px solid '+color
 part402(b,'strong',gear[n]).style.color=color
 part402(b,'span',(n>=6?'Efsanevi':rarity[n%3])+' · '+(armor?'🛡 Koruma +'+tier(n):'⚔ Hasar +'+2*tier(n)),'stat402')
  b.disabled=mode==='local'&&s.t>=s.humans||p.worn.includes(n)||s.phase!=='roll'||mode==='net'&&me!==s.t
 part402(b,'span',worn?'✓ Kuşanıldı':b.disabled?'Sıranı bekle':'Kuşan →',worn?'stat402':'coin402')
 b.onclick=()=>send('wear'+n);b.prepend(jewel450(armor,tier(n)-1,n))
 if(!worn)delta450(b,(tier(n)-tier(p.worn[armor]))*(armor?1:2),armor?'koruma':'hasar')
 list.append(b)
 }
 if(!p.bag.length)list.append('Sandık açarak veya canavar yenerek eşya kazan.')

 title('◆ Donanım  ·  '+p.pack.length+'/12')
 if(!p.pack.length)part402(list,'span','Henüz donanım yok.','wide402')
 for(let v of p.pack){
 let row=part402(list,'section','','tile402'),color=colors[v.rank]
 row.style.borderLeft='4px solid '+color
 part402(row,'strong',['⚔','🛡','🪖','💍','📿'][v.slot]+' '+sets[v.set]+' '+slots[v.slot]+' +'+v.plus).style.color=color
 part402(row,'span',ranks[v.rank]+' · '+(v.on?'✓ Kuşanıldı':'◇ Çantada'))
 part402(row,'span',['⚔ Hasar +','🛡 Koruma +','🎯 Kritik %','🪙 Gelir +'][v.stat]+strength(v)*(v.stat===3?10:1),'stat402')
 row.prepend(jewel450(v.slot,v.rank,v.set));packCompare450(row,v,p)
 if(v.gem!=null)part402(row,'span','◆ '+jewels[v.gem],'coin402')
 if(v.curse)part402(row,'span','☠ Lanet · Her tur −3 can','curse402')
 }
 if(p.perks.length)title('✦ Yetenekler')
 for(let n of p.perks)part402(list,'div','✦ '+talents[n],'stat402')
}
