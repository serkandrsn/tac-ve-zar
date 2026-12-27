function result451(c,age){
 const {name,rows,loot}=c.report
 const lines=[]
 for(const item of loot){
 let part=''
 for(const word of item.split(' ')){
 if(part.length+word.length>35){lines.push(part);part=''}
 part+=(part?' ':'')+word
 }
 if(part)lines.push(part)
 }
 const height=63+rows.length*23+(loot.length?24+lines.length*13:0),top=118-height/2
 const fade=still420()?1:Math.min(1,age/190,(c.until-c.start-age)/240)
 ctx.save();ctx.globalAlpha=Math.max(0,fade)
 rect(-18,-72,324,378,'#071118aa')
 frame(18,top,252,height,'#f1c473')
 rect(21,top+3,246,height-6,'#10232c')
 text361('♛  '+name+' yenildi',top+21,'#ffe3a2',230,15)
 const cell=(v,x,y,color,w,size=11)=>{ctx.font='bold '+size+'px system-ui';ctx.fillStyle=color;ctx.textAlign='center';ctx.fillText(String(v),x,y,w)}
 const max=Math.max(1,...rows.map(r=>r[1]))
 for(let [v,x] of [['Katılımcı',78],['⚔ Hasar',160],['◆ Altın',226]])cell(v,x,top+40,'#aac5cf',80,10)
 rows.forEach(([who,d,g],i)=>{
 let y=top+58+i*23
 rect(28,y-13,232,20,i%2?'#18343c':'#203f48')
 cell(who,78,y,cream,96);cell(d,160,y,'#ffae92',46);cell(g==null?'—':'+'+g,226,y,gold,51)
 rect(137,y+3,46*d/max*(still420()?1:Math.min(1,age/530)),1.7,'#ff9666')
 })
 if(loot.length){
 let y=top+rows.length*23+59
 text361('✦  '+rows[0][0]+'  ·  Kazanılanlar',y,'#88f2c5',225,12)
 lines.forEach((line,n)=>text361(line,y+17+n*13,cream,224,10))
 }
 rect(27,top+height-8,234*Math.max(0,1-age/(c.until-c.start)),1.8,gold)
 ctx.restore()
}

function cue361(){
 const c=s.cue361
 return mode&&c&&c.until>Date.now()+(mode==='net'?clockDelta:0)?c:null
}
function cueTitle361(c){
 if(c.report)return c.report.name+' · Hasar ve ödüller'
 const title={'ev':'Mülk','şans':'Şans kartı','sandık':'Hazine sandığı','kale':'Kale','arena':'Klon arenası','kuşatma':'Kuşatma','canavar':'Canavar karşılaşması','düello':'Düello','kristal':'Kristal','tapınak':'Tapınak'}
 return title[c.kind]||c.kind.charAt(0).toLocaleUpperCase('tr')+c.kind.slice(1)
}
function text361(str,y,color=cream,max=168,size=10){
 ctx.fillStyle=color;ctx.textAlign='center';ctx.font='bold '+size+'px sans-serif'
 ctx.fillText(String(str),144,y,max)
}
function lines361(str,y,max=170){
 let line='',lines=[]
 for(const word of String(str).split(' ')){
 const next=(line+' '+word).trim()
 if(line&&next.length>29){lines.push(line);line=word}else line=next
 }
 lines.push(line)
 if(lines.length>3)lines=[lines[0],lines[1],lines.slice(2).join(' ')]
 lines.forEach((v,j)=>text361(v,y+j*12,cream,max,9))
}
function chest361(c,age,still){
 const p=c.prize,rarity=['#fff1cf','#6ad6ff','#d7a1ff','#ffcb62'][tier(p.n)-1]
 const open=Math.min(1,Math.max(0,(age-450)/520))
 const reveal=Math.min(1,Math.max(0,(age-980)/480))
 const rise=still?1:1-(1-reveal)**3
 const base=143-21*rise
 ctx.save()
 ctx.translate(144+(still||age>450?0:Math.sin(age*.05)*1.5),base)
 if(open>0){
 ctx.save();ctx.globalAlpha=open*.32
 for(let j=0;j<14;j++){
 let a=j*Math.PI/7+(still?0:age*.0003)
 polygon([[0,-14],[Math.cos(a)*48,-14+Math.sin(a)*45],[Math.cos(a+.14)*48,-14+Math.sin(a+.14)*45]],rarity)
 }
 ctx.restore()
 }
 rect(-25,-21,50,24,ink);rect(-23,-19,46,20,'#99461e');rect(-22,-18,44,5,'#d57b30')
 for(let x of [-20,14]){rect(x,-21,6,23,'#ffc250');rect(x+1,-20,2,21,cream)}
 rect(-24,-3,48,4,gold);rect(-24,-23,48,5,'#4b281e')
 if(open)rect(-21,-22,42,3,rarity)
 ctx.save();ctx.translate(-24,-23)
 ctx.rotate(still?0:-open*.09);ctx.scale(1,1-(still&&open?1.65:1.86*open))
 rect(-1,-12,50,14,ink);rect(0,-11,48,12,gold);rect(2,-9,44,7,'#bf6429')
 for(let x of [4,38])rect(x,-11,6,12,cream)
 ctx.restore()
 rect(-6,-21,12,11,ink);rect(-5,-20,10,9,gold);rect(-1,-18,3,5,ink)
 if(reveal>0){
 ctx.globalAlpha=reveal
 for(let j=0;j<16;j++){
 let a=j*2.4,r=26+(still?0:(age*.024+j*7)%32)
 rect(Math.cos(a)*r,-19+Math.sin(a)*r*.62,2,2,j%2?rarity:gold)
 }
 stamp(slotOf(p.n)?29:28,0,-13-16*rise,32)
 }
 ctx.restore()
 if(age<980){text361(age<450?'Hazine sandığı':'Sandık açılıyor…',166,gold,175,13);return}
 ctx.save();ctx.globalAlpha=reveal
 text361(gear[p.n],141,rarity,182,13)
 text361(item(p.n).split(' · ').slice(1).join(' · '),155,cream)
 text361(p.status+(p.coins?' · +'+p.coins+' altın':''),169,gold,184)
 lines361('Ek ödül · '+p.extra,184,184)
 ctx.restore()
}
function renderCue361(c){
 const age=Math.max(0,Date.now()+(mode==='net'?clockDelta:0)-c.start)
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 if(c.report)return result451(c,age)
 const intro=still?1:Math.min(1,age/270)
 ctx.save()
 ctx.globalAlpha=Math.min(1,intro,Math.max(0,(c.until-c.start-age)/240))
 ctx.translate(144,122);ctx.scale(.87+.13*intro,.87+.13*intro);ctx.translate(-144,-122)
 const big=!!c.prize,top=big?24:49,bottom=big?216:195
 frame(43,top,202,bottom-top,'#dcb264')
 rect(47,top+4,194,bottom-top-8,'#0b1b2c')
 text361(s.names[c.i]+(c.tilePos==null?'':'   ·   Kare '+(c.tilePos+1)),top+16,'#ffda92',175)
 if(big){halo420(c,age,still);chest361(c,age,still)}
 else{
 const id=({ev:16,kale:14,arena:20,tapınak:21,şifa:21,kristal:22,hazine:23,şans:24,kuşatma:15,düello:28,demirci:28,canavar:12,zindan:19,portal:22,mezarlık:13,kumarhane:24,'kara borsa':23})[c.kind]??22
 const y=119+(still?0:Math.sin(age/260)*2)
 halo420(c,age,still)
 const em=({kristal:1,tapınak:2,şifa:2,şans:3,sandık:4,hazine:4})[c.kind]
 if(em!=null&&painted407())icon407(em,144,y,53)
 else if(c.kind==='canavar'&&s.f)beast(144,y,s.f.species,2)
 else stamp(id,144,y,44)
 text361(cueTitle361(c),137,gold,180,14)
 lines361(c.text,153)
 }
 rect(53,bottom-7,182*Math.max(0,1-age/(c.until-c.start)),1.5,'#eec976')
 ctx.restore()
}
function sounds(){
 actionSound362()
 if(s.phase!==previous){
  if(s.move){
 priorStep=-1
 const age=Date.now()+clockDelta-s.move.start
 if(age>=SPIN)priorStep=Math.min(s.die,Math.floor((age-SPIN)/STEP))
 for(let j=0;j<7;j++){
 const delay=[0,135,290,495,650,786,882][j]-age
 if(delay< -70)continue
 noiseHit362(950+j*170,.08,.23,Math.max(0,delay/1000))
 effect(400-j*25,76,.075,'triangle',Math.max(0,delay/1000))
 }
 }
  if(s.phase==='perk'||s.phase==='end')effect(210,1700,.6)
  if(s.phase==='end')effect(440,880,.24,'triangle',.2)
  if(s.phase==='ev')effect(660,880,.09,'sine')
  if(s.phase==='trade')effect(390,590,.2,'triangle')
  if(s.f?.boss)effect(145,35,.9,'sawtooth')
  previous=s.phase
 }
 if(s.f?.last&&s.f.last!==priorHit&&s.history[0]){
  priorHit=s.f.last
  const e=s.history[0]
  const r=e.from===s.t||s.f.duel?s.p[e.from]?.role:s.f.clone?.role
  if(r!=null){
   const [a,b,w]=[[430,65,'sawtooth'],[1320,370,'triangle'],[270,1440,'sine'],[1220,870,'sine'],[840,115,'sawtooth'],[1340,94,'triangle'],[180,53,'sawtooth'],[320,740,'sine'],[1760,380,'triangle'],[720,1620,'sine'],[215,45,'sawtooth'],[360,980,'triangle']][r]||[200,60,'triangle']
   effect(a,b,.18,w)
   if(r===4||r===11)effect(b,a,.11,w,.13)
  }
  if(e.from===s.f.target&&s.f.species>=0){
 let [a,b,d]=[[830,155,.14],[1250,220,.2],[130,34,.36],[226,46,.65],[515,92,.37],[1840,325,.21],[92,28,.52],[265,31,.7]][s.f.species]||[340,120,.3]
 effect(a,b,d,'triangle');noiseHit362(a*2,d,.095,.04)
 }else if(r!=null)noiseHit362(440+r*145,.095,.065,.07)
 if(e.damage===0)eventSound362('miss')
  else if(e.after===0)eventSound362('break')
  else if(e.critical){noiseHit362(1400,.34,.33,.14);effect(1400,85,.36,'triangle',.16)}
  else noiseHit362(780,.16,.18,.15)
  if(e.special){effect(180,1380,.36,'sine');effect(85,32,.35,'triangle',.12)}
  effect(e.special?260:160,38,.19,'triangle',.16)
 }
}
let shop='',preview=''

