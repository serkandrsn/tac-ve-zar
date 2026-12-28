function banner453(c){
 if(s.phase==='end'&&!c)return
 const mine=!c&&s.phase==='roll'&&Date.now()<until453&&announced453===[s.uid,s.r,s.t].join('/')
 if(!c&&typeof real456==='function'&&real456()&&$('ribbon456')){const r=$('ribbon456');if(r.hidden!==mine)r.hidden=mine;if(!mine)return}
 const combat=c&&['canavar','arena','düello','kuşatma'].includes(c.kind),pic=refs453[5]
 ctx.save();ctx.imageSmoothingEnabled=true
 if(pic?.naturalWidth&&(mine||combat||c?.kind==='şans')){
 const [x,w]=mine?[645,234]:combat?[361,280]:[883,238]
 ctx.save()
 const h=mine?56:60,d=w*h/138
 ctx.translate(144-d/2,-70);ctx.scale(d/w,h/138)
 ctx.beginPath()
 const edge=mine?[[1,62],[32,56],[32,40],[20,18],[53,21],[75,29],[93,0],[144,0],[161,18],[195,10],[204,20],[194,42],[179,57],[222,66],[215,87],[224,114],[175,112],[135,106],[110,132],[86,107],[13,115],[22,86]]:combat?[[3,54],[38,54],[67,6],[211,6],[237,48],[278,51],[263,84],[271,112],[226,107],[200,136],[86,136],[52,106],[6,111],[21,85]]:[[3,74],[41,67],[59,28],[88,30],[108,7],[147,6],[167,43],[195,43],[207,61],[235,69],[218,99],[231,125],[164,116],[138,137],[109,137],[88,119],[5,125],[21,99]]
 edge.forEach(([a,b],n)=>n?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.clip()
 ctx.drawImage(pic,x,30,w,138,0,0,w,138);ctx.restore()
 if(mine){rect(108,-19,72,11,'#281a18');text361(s.names[s.t],-11,cream,69,8)}
 }else{
 const title=c?cueTitle361(c):'Tur '+s.r+'/'+limit(s)+'   ·   '+s.names[s.t]+'   ·   Zar '+(s.die||'–')
 for(const [pad,col] of [[0,'#271822'],[1,'#e2bd70'],[2,'#551520'],[4,'#a56e42'],[4.5,'#621923']]){
 polygon([[47+pad,-50],[58+pad,-62+pad],[230-pad,-62+pad],[241-pad,-50],[230-pad,-38-pad],[58+pad,-38-pad]],col)
 }
 ctx.fillStyle='#ffe0a2';ctx.font='bold 11px Georgia';ctx.textAlign='center';ctx.fillText('✦  '+title+'  ✦',144,-46,158)
 }
 ctx.restore()
}
function renderCue361(c){
 const age=Math.max(0,Date.now()+(mode==='net'?clockDelta:0)-c.start),duration=c.until-c.start
 const still=still420(),progress=still?1:Math.min(1,age/360,Math.max(0,(duration-age)/330))
 banner453(c)
 ctx.save();ctx.imageSmoothingEnabled=true
 ctx.translate(222+185*(1-progress)**3,230)
 if(c.report){
 const h=63+c.report.rows.length*23+(c.report.loot.length?24+c.report.loot.reduce((a,t)=>a+Math.ceil(t.length/28)+1,0)*13:0)
 const scale=Math.min(.63,142/h)
 ctx.scale(scale,scale);ctx.translate(-144,-118);result451(c,age);ctx.restore();return
 }
 const p=c.prize,lucky=c.kind==='şans',land=c.kind==='ev',image=refs453[lucky?2:0]
 const paper=refs453[4],h=p?78:60
 const title=lucky?(c.outcome?'Şans sonucu':'Şans kartı'):cueTitle361(c)
 function write(t,x,y,size,max,color='#39251a'){
 ctx.textAlign='center';ctx.fillStyle=color;ctx.font='bold '+size+'px system-ui';ctx.fillText(t,x,y,max)
 }
 function wrap(text,x,y,n,max,size=7.3){
 let lines=['']
 for(let word of String(text).split(' ')){
 if(lines.at(-1).length+word.length>n&&lines.at(-1))lines.push('')
 lines[lines.length-1]+=(lines.at(-1)?' ':'')+word
 }
 if(lines.length>4)lines=[...lines.slice(0,3),lines.slice(3).join(' ')]
 lines.forEach((l,i)=>write(l,x,y+9*i,size,max))
 }
 if((lucky||land)&&image?.naturalWidth){
 if(land&&!seal455(s,c)){
 // Mirror blank parchment over the printed wax and exclude the hanging ribbon.
 ctx.drawImage(image,0,0,image.naturalWidth,image.naturalHeight*.72,-48,-66,96,85.68)
 ctx.drawImage(image,0,image.naturalHeight*.72,image.naturalWidth*.62,image.naturalHeight*.24,-48,19.68,59.52,28.56)
 ctx.save();ctx.scale(-1,1)
 ctx.drawImage(image,0,image.naturalHeight*.72,image.naturalWidth*.41,image.naturalHeight*.24,-48,19.68,39.36,28.56)
 ctx.restore()
 }else ctx.drawImage(image,-48,-66,96,119)
 if(lucky){
 rect(-39,-4,78,47,'#eddbb6')
 write(title,0,5,8.4,74)
 wrap(c.text,0,14,19,74,7)
 }else{
 rect(-39,-12,78,36,'#eeddbb');rect(-36,23,55,19,'#eeddbb')
 const pos=c.tilePos,o=s.owners[pos]
 rect(-34,-58,11,15,'#173655');write(districts[s.zones[pos]],-28.5,-47,9,10,cream)
 write('Bölge '+districts[s.zones[pos]]+' · '+(o?'Sv '+o.l:'Köy'),0,-3,8,73)
 write(o?s.names[o.i]:'Boş mülk',0,8,7.5,70)
 write(o?'Kira · '+rent(s,pos):'Fiyat · '+landCost(s,pos),0,18,7.6,72)
 write(o?.l===5?'Son seviye':'Yükseltme',-10,30,6.6,47)
 if(o?.l!==5)write('180 altın',-10,38,6.7,46)
 }
 }else{
 rect(-77,-h/2-1,154,h+2,'#67452c');rect(-76,-h/2,152,h,'#ecd7ac')
 if(paper?.naturalWidth){
 ctx.drawImage(paper,2,19,263,63,-76,-h/2,152,h)
 rect(-38,-h/2+4,108,h-8,'#eddab5')
 }
 if(p){
 rect(-74,-h/2+2,49,h-4,'#3b2522')
 ctx.save();ctx.translate(-49,8);ctx.scale(.65,.65);ctx.translate(-144,-115);chest361(c,age,still);ctx.restore()
 write(p.owner,23,-24,8.5,92)
 if(age>980){
 write(item(p.n,s.p[c.i]),23,-12,8.2,94)
 write(p.status+(p.coins?' · +'+p.coins+' altın':''),23,-1,7.4,93)
 if(p.extra)wrap(p.extra,23,11,24,93,7)
 }else write('Sandık açılıyor…',23,1,9,89)
 }else{
 const id=({kale:14,arena:20,tapınak:21,şifa:26,kristal:22,hazine:23,kuşatma:15,düello:28,demirci:28,canavar:12,zindan:19,portal:22,mezarlık:13,kumarhane:24,'kara borsa':23})[c.kind]??22
 if(c.kind!=='şifa'||!paper?.naturalWidth){
 rect(-72,-24,33,48,'#422e23')
 if(c.kind==='canavar'&&s.f)beast(-55,14,s.f.species,2)
 else stamp(id,-55,13,30)
 }
 write(s.names[c.i]+' · '+title,16,-15,8.1,103)
 wrap(c.text,16,-4,25,103,7.4)
 }
 }
 ctx.restore()
}
