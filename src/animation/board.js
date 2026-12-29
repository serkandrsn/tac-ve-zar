function paint(){
 if(mode&&s.phase==='class')return
 const c=cue361()
 if(c){
 const real=s
 s={...real,t:c.i,r:c.round,phase:'event',f:null,move:null}
 try{ctx.save();scenePaint()}finally{ctx.restore();s=real}
 renderCue361(c);return
 }
 ctx.save()
 try{scenePaint()}finally{ctx.restore()}
 if(mode&&!s.move)banner453(null)
 if(!mode||!s.move)return
 const ms=Date.now()+clockDelta-s.move.start
 ctx.textAlign='center';ctx.font='bold 11px sans-serif'
 if(ms<SPIN){
 const settled=ms>=ROLL_MS
 frame(58,73,172,22);ctx.fillStyle=settled?gold:cream
 ctx.fillText(s.names[s.t]+(settled?'  •  Zar sonucu: '+s.die:' zar atıyor'),144,88,163)
 if(settled&&roll362!==s.move.start){roll362=s.move.start;effect(820,340,.15);noiseHit362(1240,.14,.14)}
 if(settled){frame(106,169,76,20);ctx.fillStyle=gold;ctx.font='bold 13px sans-serif';ctx.fillText(s.die+' adım',144,183)}
 drawDie(Math.max(0,ms))
 }else{
 const n=Math.min(s.die,Math.floor((ms-SPIN)/STEP))
 frame(67,-65,154,19);ctx.fillStyle=cream;ctx.fillText('Zar '+s.die+'   ·   '+n+' / '+s.die+' adım',144,-52)
 }
}
function scenePaint(){
 if(s.f&&!inBattle36)battleStart36=performance.now()
 inBattle36=!!s.f
 battleZoom36=1
 if(s.f&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const elapsed=performance.now()-battleStart36
 const ramp=Math.min(1,elapsed/550)
 const remaining=(!s.f.x||!s.f.y)?Math.max(0,Math.min(1,(s.f.at-Date.now()-clockDelta)/420)):1
 const u=Math.min(ramp,remaining)
 battleZoom36=1+.32*u*u*(3-2*u)
 ctx.translate(144,124);ctx.scale(battleZoom36,battleZoom36);ctx.translate(-144,-124)
 }
let t=Date.now()/400
let ms=s.move?Math.max(0,Date.now()+clockDelta-s.move.start):0
if(mode&&s.move&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const {zoom,cx,cy}=followCamera(ms,s.die,s.p[s.t].pos)
 ctx.translate(144,117);ctx.scale(zoom,zoom);ctx.translate(-cx,-cy)
}
if(painted407()){grounds407(t);if(!s.cfg.map){air420(t);valley480(t)}regionFX450(t);light420(t)}else valley(t,!!s.f);weather30(t)
let dist=Math.min(s.die,Math.max(0,(ms-SPIN)/STEP)),n=Math.floor(dist),frac=dist-n
if(s.phase==='end'){
 const win=s.winner
 if(winKey359!==s.uid){winKey359=s.uid;winTime359=Date.now()}
 const victory=Math.min(1,(Date.now()-winTime359)/1200)
 rect(42,63,204,121,ink);rect(44,65,200,117,gold);rect(46,67,196,113,'#163145')
 for(let j=0;j<32;j++)rect(50+j*37%185,69+(t*20+j*29)%105,2,3,[gold,'#71e1ca','#f89689'][j%3])
 finale450(win,still420()?1:victory)
 if(win>=0)hero(144,136-12*Math.abs(Math.sin(victory*2*Math.PI))*(1-victory),win,4)
 else {hero(107,136,0,4);hero(181,136,1,4)}
 ctx.textAlign='center';ctx.font='bold 13px sans-serif';ctx.fillStyle=cream
 ctx.fillText(win<0?'Berabere':s.names[win]+' kazandı!',144,153,184)
 ctx.font='bold 10px sans-serif';ctx.fillStyle=gold;ctx.fillText('SERİ   '+s.series.join('  –  '),144,170);return
}
if(!mode){
 menu450(t);hero(76,166,0,5,{role:1,worn:[]});hero(212,166,1,5,{role:5,worn:[]})
 return
}
if(s.move&&n>0&&priorStep!==n){priorStep=n;noiseHit362(620,.105,.16);if(n===s.die)effect(280,68,.16);const r=s.p[s.t].role;effect(114+r*6,48,.085)
 if([0,1,8,10].includes(r))effect(780,310,.055,'triangle',.035)}
if(s.phase==='perk'){
 for(let n=0;n<32;n++){
 let y=192-(t*23+n*31)%117,x=65+(n*37)%160
 rect(x,y,2,4,gold);rect(x-1,y+1,4,2,cream)
 }
 rect(63,112,162,34,ink);ctx.fillStyle=gold;ctx.font='bold 15px monospace';ctx.textAlign='center';ctx.fillText('★ SEVİYE '+s.p[s.t].lvl+' ★',144,134)
}

 const cycle=(s.r-1)/Math.max(1,limit(s)-1)
 const dusk=Math.sin(Math.PI*cycle)
 const night=Math.max(0,Math.min(1,(cycle-.42)*2))
 if(!s.f&&!painted407()){
 ctx.save()
 ctx.globalAlpha=.27*dusk;rect(-120,-132,528,444,'#ff8d32')
 ctx.globalAlpha=.58*night;rect(-120,-132,528,444,'#081347')
 ctx.globalAlpha=night
 for(let j=0;j<40;j++)rect(j*47%300-8,-82+j*13%36,1,1,cream)
 rect(220,-71,11,11,cream);rect(224,-73,10,11,'#495586')
 ctx.restore()
 }

clearing610(t)
let route=preview&&s.phase==='roll'?forecast(preview):null
paintTiles362(ms)
const lively405=!s.f&&!still420()
for(let i of drawOrder){
 let [x,y]=point(i),o=s.owners[i],c=s.homes.includes(i)?colors[s.homes.indexOf(i)]:o?colors[o.i]:'#b46a40'
 let d=(i-s.p[s.t].pos+42)%42
 let path=s.move&&ms>=SPIN&&d>0&&d<=s.die

 let tile=s.tiles[i],id=s.beasts[i]
 if(tile==='canavar')id=monster404(i)
 const occupied=s.p.some((p,j)=>!p.out&&!p.down456&&p.pos===i&&!(j===s.t&&dist>0)&&!(s.f&&(j===s.t||s.f.duel&&j===s.f.target)))
 if(lively405)ambient405(i,tile,x,y,t,occupied)
 if(occupied&&tile!=="kale"){
 ctx.save();ctx.translate(x,y-6);ctx.scale(.55,.55);ctx.translate(-x,-y)
 ctx.globalAlpha=.62
 }
 if(!prop407(i,tile,x,y,id,o,t)){
 if(tile==='canavar'){
  if(id>=3)shade(x,y+3,6)
  beast(x,y+4,id??0,2)
 }else{
  let design=tile==='kale'||o?.l===3?'fort':o?.l===2?'tower':tile
  if(tile==='kale'){
 const owner=s.p[s.homes.indexOf(i)]
 if(owner&&!owner.out){
 const art=typeof castles456!=='undefined'&&castles456[s.homes.indexOf(i)]
 if(art&&s.cfg.map===0&&gates407(i)){
 const w=i===0?36:55,h=w*art.height/art.width
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(art,x-w/2,y+(i===0?-5:32)-h,w,h);ctx.restore()
 }else{
 const offset=x<15?6:x>273?-6:0,by=y+(y>240?0:-7)
 ctx.save();ctx.translate(x+offset,by);ctx.scale(.87,.87)
 if(c===colors[2]||c===colors[3])ctx.filter='hue-rotate('+(c===colors[2]?-77:-72)+'deg)'
 building(0,0,c,fort(owner),t,true);ctx.restore()
 }
 }
 }else if(tile==='ev')building(x,y,c,o?.l||1,t,tile==='kale')
  else if(tile==='kristal')crystal405(x,y,lively405?t+i:0)
  else if(icons404[tile])site404(tile,x,y)
  else stamp(({arena:20,tapınak:21,kristal:22,sandık:23,şans:24})[design],x,y+4,14+y*.019)
  if(sites[tile]){rect(x-8,y+1,16,7,ink);ctx.fillStyle=gold;ctx.font='bold 7px monospace';ctx.textAlign='center';ctx.fillText(tile.slice(0,2).toLocaleUpperCase('tr'),x,y+7)}
 }
 }
 if(tile==='kale'){
 const v=s.p[s.homes.indexOf(i)]
 if(v&&!v.out){
 rect(x-11,y+6,22,3.5,ink);rect(x-10,y+6.7,20*Math.max(0,v.c/maxFort(v)),2,c)
 }
 }
 if(tile==='ev'){
  let d=s.zones[i]
  if(painted407()){
  rect(x-10.8,y-10.7,8.4,10,'#392a24')
  rect(x-10,y-10,7,8.3,o&&full(s,o.i,d)?'#237543':'#142330')
  ctx.textAlign='center';ctx.fillStyle='#ffedc8';ctx.font='bold 7.5px Georgia';ctx.fillText(districts[d],x-6.6,y-3)
  }else{
  rect(x-10,y-8,7,9,o&&full(s,o.i,d)?'#237543':ink)
  ctx.textAlign='center';ctx.fillStyle=cream;ctx.font='bold 8px monospace';ctx.fillText(districts[d],x-6.5,y-1)
  }
 }
 if(night>0&&!s.f&&(tile==='ev'||tile==='kale')){
 ctx.save();ctx.globalAlpha=night*(.8+.18*Math.sin(t*4+i))
 ctx.shadowBlur=5;ctx.shadowColor='#ffad32';rect(x-1,y-3,2,3,'#fff996');ctx.restore()
 }
 if(o&&tile==="ev")flag450(x,y,o,t)
 if(o)for(let a=0;a<o.l;a++)rect(x-8+a*3.5,y+6,3,2,gold)
 if(occupied&&tile!=="kale")ctx.restore()
 estate480(tile,x,y,id,o,i,t,occupied)
 if(route&&route.spots.includes(i)){
 borderDiamond(x,y,'#6bffff')
 rect(x+2,y-11,10,10,'#153756');ctx.textAlign='center';ctx.font='bold 9px monospace';ctx.fillStyle='#bafff7';ctx.fillText(d,x+7,y-3)
}
if(o&&o.guard){rect(x+5,y-10,6,8,ink);rect(x+6,y-9,4,5,gold)}
 if(s.homes.includes(i)&&s.p[s.homes.indexOf(i)].out){rect(x-9,y-9,18,8,ink);ctx.fillStyle=cream;ctx.textAlign="center";ctx.font="bold 6px sans-serif";ctx.fillText("Yıkık",x,y-3)}else if(s.homes.includes(i)){
 const look=s.p[s.homes.indexOf(i)].look4;if(!gates407(i)||look?.flag||look?.crest){ctx.save();ctx.translate(x>144?-10:10,-10)
 rect(x-4,y-15,8,8,ink);rect(x-3,y-14,6,6,[c,'#19a892','#9948d7','#db7535'][look?.flag||0])
 ctx.fillStyle=cream;ctx.textAlign='center';ctx.font='bold 6px sans-serif';ctx.fillText(['◆','✦','♛','▲'][look?.crest||0],x,y-9);ctx.restore()}
 }
 if(i===hazard4(s)&&!s.homes.includes(i)){rect(x+4,y-12,7,9,'#8b281a');ctx.fillStyle=cream;ctx.font='bold 8px sans-serif';ctx.textAlign='center';ctx.fillText('!',x+7.5,y-5)}
 if(o&&full(s,o.i,s.zones[i]))borderDiamond(x,y,colors[o.i])
 if(i===hover36){ctx.save();ctx.shadowColor='#ffe18c';ctx.shadowBlur=10;borderDiamond(x,y,'#fff4ab');ctx.restore()}
if(i===marked){borderDiamond(x,y,'#72ffff')}
 if(path&&d===s.die){borderDiamond(x,y,'#fff')}
}
for(let i of [...s.p.keys()].sort((a,b)=>(a===s.t)-(b===s.t))){if(s.p[i].down456||s.p[i].out||s.f&&(i===s.t||s.f.duel&&i===s.f.target))continue;

 const p=s.p[i],moving=i===s.t&&s.move
 const [x,y]=trackPoint(p.pos,moving?dist:0)
 const group=s.p.filter((q,j)=>!q.out&&!q.down456&&q.pos===p.pos&&!(s.move&&dist>0&&j===s.t))
 const count=moving&&dist>0?1:group.length
 const k=count>1?group.indexOf(p):0
 let dx=0,dy=0
 if(count===2)dx=k?5:-5
 if(count>=3){dx=k%2?4:-4;dy=k<2?-3:3}
 const home=s.homes.includes(p.pos)&&(!moving||!dist)
 let gate=home?1:0
 if(moving&&dist>0){
  if(s.homes.includes(p.pos))gate=Math.max(0,1-dist)
  if(s.homes.includes((p.pos+s.die)%42))gate=Math.max(gate,1-s.die+dist)
 }
 const px=x+dx+gate*(x<110?7:x>178?-7:0),py=y+dy+gate*12,scale=gate>0 ? .86-.08*gate : count===1?.86:count===2?.66:.52
 const walk=moving&&ms>=SPIN&&n<s.die
 if(lively405&&i===s.t){
  if(moving&&ms>=SPIN)trail610(p.pos,ms-SPIN,n,s.die,px,py,colors[i])
  else if(s.phase==='roll'){
   ctx.save();ctx.globalAlpha=.54+.21*Math.sin(t*1.85)
   ctx.beginPath();ctx.ellipse(px,py,9.4*scale,4*scale,0,0,Math.PI*2)
   ctx.strokeStyle='#ffe5a2';ctx.lineWidth=.82;ctx.stroke();ctx.restore()
  }
 }
 ctx.save();ctx.translate(px,py);ctx.scale(scale,scale)
 ctx.beginPath();ctx.ellipse(0,0,9,3.8,0,0,Math.PI*2);ctx.fillStyle=ink;ctx.fill()
 ctx.beginPath();ctx.ellipse(0,0,8,2.8,0,0,Math.PI*2);ctx.fillStyle=colors[i];ctx.fill()
 if(i===s.t&&!s.f&&!home&&(!painted407()||moving||count>1)){
 let by=-35+Math.sin(t*1.8)*1.4
 for(let z=0;z<5;z++)rect(z-5,by+z,11-z*2,1,z<2?cream:gold)
 }
 hero(0,1,i,2,p,0,walk?frac:null,walk?point(p.pos+n+1)[0]<point(p.pos+n)[0]:null)
 if(!home&&!moving&&count===1&&!s.f&&painted407()){
 ctx.font="bold 7px sans-serif";ctx.textAlign='center'
 const name=s.names[i],w=Math.min(48,(ctx.measureText?.(name)?.width||16)+5)
 const left=Math.max(-w/2,(-14-px)/scale),tx=Math.min(left,(302-px)/scale-w)
 rect(tx,-47,w,10,'#292015dc');ctx.fillStyle='#ffe7b1';ctx.fillText(name,tx+w/2,-39.6,w-3)
 }
 ctx.restore()
}
if(s.move)return
let f=s.f
if(f){
 ctx.save()
 let pulse=f.last?Math.max(0,1-(Date.now()+clockDelta-f.last)/510):0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const shake=reduced?0:pulse
 const zoom=1+(s.history[0]?.special?.06:.018)*shake
 ctx.translate(144+Math.sin(t*27)*shake*(s.history[0]?.critical?5:2),124+Math.cos(t*33)*shake*1.5);ctx.scale(zoom,zoom);ctx.translate(-144,-124)
 ctx.fillStyle='#08142585';ctx.fillRect(-40,-90,370,430)
 court420(t,reduced);ctx.save();ctx.beginPath();ctx.ellipse(144,162,101,28,0,0,Math.PI*2);ctx.fillStyle='#23353133';ctx.fill()
 ctx.strokeStyle='#ddba66';ctx.lineWidth=1;ctx.stroke();ctx.restore()
 entry450(f,t);arena(f);ctx.restore()
 if(f.boss){
 let key=[s.uid,s.r,s.t,f.species,s.run?.depth,f.stage].join('-')
 if(key!==bossKey359){bossKey359=key;bossTime359=Date.now()}
 let v=Math.min(1,(Date.now()-bossTime359)*s.speed/1350)
 if(v<1&&!s.history.length){
 ctx.save();ctx.globalAlpha=Math.min(1,4*(1-v))
 rect(-120,-132,528,444,'#120d21db')
 const rise=still420()?1:Math.min(1,v*2.6)
 for(let k=0;k<20;k++){
 let a=k*.314+rise*.55
 let x=Math.cos(a),y=Math.sin(a)
 polygon([[144+x*43,124+y*43],[144+x*93,124+y*93],[144+x*94-y*6,124+y*94+x*6]],f.species===3?'#ff703233':'#a885ff35')
 }
 beast(144,164-(1-rise)**2*57,f.species,7)
 rect(0,12,288,1,gold);rect(0,210,288,1,gold)
 ctx.fillStyle=gold;ctx.textAlign='center';ctx.font='bold 16px Georgia'
 ctx.fillText(f.labels[f.target],144,188,235)
 ctx.font='bold 9px system-ui';ctx.fillStyle='#ffc596';ctx.fillText('III  ·  '+bossMove480(f,s.r).title,144,202,235)
 ctx.restore()
 }
 }
 return
}
}
// Align with the move clock, including late network frames, without particle state.
function trail610(pos,elapsed,step,die,x,y,color){
 if(!die)return
 ctx.save()
 if(step<die){
  for(let j=1;j<=(mobile362.matches?3:5);j++){
   const d=elapsed/STEP-j*.115
   if(d<=0||d<1&&s.homes.includes(pos)||die-d<1&&s.homes.includes((pos+die)%42))continue
   const [tx,ty]=trackPoint(pos,d)
   ctx.globalAlpha=.68-j*.1
   disk420(tx,ty,3-j*.32,1.6-j*.17,color)
   disk420(tx,ty,.8,.5,cream)
  }
 }
 if(step>0){
  const landed=step===die,u=(elapsed-step*STEP)/(landed?PAUSE:STEP)
  if(u>=0&&u<1){
   const [a,b]=landed?[x,y]:trackPoint(pos,step)
   const r=5+(landed?12:5)*u*(2-u)
   ctx.globalAlpha=(1-u)*(landed?.9:.52)
   ctx.beginPath();ctx.ellipse(a,b,r,r*.43,0,0,Math.PI*2)
   ctx.strokeStyle=landed?cream:color;ctx.lineWidth=1.2-u;ctx.stroke()
   if(landed)for(let j=0;j<(mobile362.matches?6:10);j++){
    const angle=j*2.4,dy=(8+j%4*3)*u*(1-u)*3
    disk420(a+r*Math.cos(angle),b+.43*r*Math.sin(angle)-dy,.65,1.05,j%3?cream:color)
   }
  }
 }
 ctx.restore()
}
const drawOrder=Array.from({length:42},(_,i)=>i).sort((a,b)=>point(a)[1]-point(b)[1])
function project(col,row){
 const a=col/11,b=row/10
 return [144+142*(a-b),valley407()?14+124*(a+b):6+118*(a+b)]
}
function borderDiamond(x,y,color){
 ctx.strokeStyle=color;ctx.lineWidth=1.8
 ctx.beginPath();ctx.moveTo(x+.65,y-14.4);ctx.lineTo(x+13.55,y-3.65)
 ctx.lineTo(x-.65,y+8);ctx.lineTo(x-13.55,y-2.55);ctx.closePath();ctx.stroke()
}
const lands291=[
 ['#795c42','#b39366','#f2d8a5','#fff5c9','#939449','none'],
 ['#945631','#df9c49','#ecc18b','#ffe4ab','#9f6430','sepia(.38) saturate(1.25)'],
 ['#573840','#aa5540','#d79a78','#ffe4af','#92351e','sepia(.42) saturate(1.6) hue-rotate(323deg) brightness(.8)'],
 ['#245164','#48baa6','#a6d9bd','#e3ffdf','#2d7965','hue-rotate(48deg) saturate(1.25) brightness(.8)'],
 ['#482e42','#ef5b28','#a88780','#ffcb87','#ffc14d','grayscale(.6) sepia(.72) saturate(2.6) hue-rotate(321deg) brightness(.58)'],
 ['#385783','#90c2e2','#cee4ef','#f6ffff','#d6fdff','grayscale(.78) sepia(.3) hue-rotate(160deg) saturate(1.7) brightness(1.13)'],
 ['#904c32','#c68c46','#ecc17f','#fff0bb','#bb7b39','sepia(.72) saturate(1.5) brightness(1.04)']
]

function paintTiles362(ms){
 const route=s.move&&ms>=SPIN?s.p[s.t].pos+'-'+s.die:''
 const key=[res362,painted407(),s.uid,s.cfg.map,route,s.homes.join(),s.tiles.join(),drawOrder.map(i=>(s.owners[i]?.i??'-')+':'+monster404(i)).join()].join('|')
 if(deck362?.key!==key){
 const view=ctx
 const canvas=deck362?.canvas||document.createElement('canvas')
 canvas.width=350*res362;canvas.height=318*res362
 try{
 ctx=canvas.getContext('2d');ctx.scale(res362,res362);ctx.translate(31,26)
 for(let i of drawOrder)slab(i,false,null,true)
for(let i of drawOrder){
 let [x,y]=point(i),o=s.owners[i],c=s.homes.includes(i)?colors[s.homes.indexOf(i)]:o?colors[o.i]:'#b46a40'
 let d=(i-s.p[s.t].pos+42)%42
 let path=s.move&&ms>=SPIN&&d>0&&d<=s.die
 slab(i,path,o?c:null,false)
}

 deck362={key,canvas}
 }finally{ctx=view}
 }
 ctx.drawImage(deck362.canvas,-31,-26,350,318)
}
function monster404(i){
 let id=s.beasts[i]
 return s.tiles[i]==='canavar'&&shade455(s,i)?((s.r+i)%3===0?7:5):id
}
// Stone, rim, inlay, glint and side wall.
const themes404={
 kristal:'236575 0b2938 51cedd deffff 174151',
 canavar:'78362c 301c24 ef9245 ffe0a6 532833',
 kale:'847456 352635 f3bf58 fff2b9 635261',
 ev:'c89461 664438 c49256 fff1ae 805442',
 arena:'743a47 332337 db9560 ffe1a3 593242',
 tapınak:'eee4b7 68524a d5a544 fffff1 a28c76',
 sandık:'955028 482534 efaa38 ffe09c 683a28',
 hazine:'e8ab32 643924 ffd24b fffac1 a86a24',
 şans:'297467 123d45 76df9c e0ffba 216058',
 'kara borsa':'423854 231c35 a37ab0 f7cf9d 473451',
 kumarhane:'94283e 35162d f6be47 fff1cc 6c253c',
 zindan:'524957 201c2b 9790a4 e7d8c4 453c50',
 portal:'214483 171f55 51ccff bfffff 323172',
 şifa:'379880 134751 75ffc8 e8ffdc 226b65',
 demirci:'68433d 282539 ff7b26 ffee94 454054',
 mezarlık:'505372 222339 97a0bc cceaff 414557'
}
const dens404=['67752d 293129 abce46 fff2ba 48512a','71636a 302539 cab68c fff5d9 504454','385269 17273d 56cde0 beffff 34455f','81252c 351629 ff6038 ffdb60 692034','593669 29182f e7aa4a fff4a9 523665','613565 291730 d785ed ffd2ff 482046','215c61 143040 64d6bd ffe478 235255','762038 2b101f e92b4d ffc142 46192e']
// Terrain geometry is generated once per board cache. Only glints and drifting chips move.
function hash405(n){let a=Math.imul(n+743,0x45d9f3b);a=Math.imul(a^(a>>>16),0x45d9f3b);return ((a^(a>>>16))>>>0)/4294967296}
const rockColors405={}
function palette405(tile,id){
 let key=tile+':'+id
 return rockColors405[key]??=(dens404[id]||themes404[tile]||themes404.ev).split(' ').map(c=>'#'+c)
}
function chip405(x,y,w,h,top,left,right){
 const a=[x-w,y-h],b=[x,y-h-w*.59],c=[x+w,y-h],d=[x,y-h+w*.57]
 polygon([a,d,[x,y+w*.57],[x-w,y]],left)
 polygon([d,c,[x+w,y],[x,y+w*.57]],right)
 polygon([a,b,c,d],top)
}
function shard405(x,y,h,lean,w,edge,hi,lo){
 const peak=[x+lean,y-h],l=[x-w+lean*.65,y-h*.67],r=[x+w+lean*.65,y-h*.64],m=[x+lean*.62-w*.16,y-h*.53]
 polygon([[x-w,y-.65],l,peak,r,[x+w,y-.45],[x,y+1]],lo)
 polygon([l,peak,r,m],hi)
 polygon([l,m,[x,y+.55],[x-w,y-.7]],edge)
 polygon([m,r,[x+w,y-.5],[x,y+.5]],'#168499')
 polygon([l,peak,m],edge)
 polygon([l,[l[0]+w*.35,l[1]+.2],[x-w*.65,y-.8],[x-w,y-.65]],hi)
}
function scatter405(i,x,y,h,tile){
 const id=tile==='canavar'?monster404(i):-1,[base,deep,trim,shine,wall]=palette405(tile,id)
 const ice=tile==='kristal',seed=i*173
 for(let dir of [-1,1]){
 for(let k=0;k<12;k++){
 const a=hash405(seed+k*3+dir),b=hash405(seed+k*7+dir*19),c=hash405(seed+k+44*dir)
 const dist=k<5?1+a*3:3+a*6,dx=2+b*10.8
 const u=x+dir*(dx+dist*.72),v=y+h+10.6-dx*.82+dist*.61
 let w=(k<5?1.05:.24)+c*(k<5?1.26:.68)
 ctx.fillStyle='#07142366';ctx.beginPath();ctx.ellipse(u+.45,v+.4,w*1.63,w*.79,0,0,7);ctx.fill()
 chip405(u,v,w,w*(.58+a),k===1||k===7?trim:base,wall,deep)
 if(k%4===0)rect(u-w*.5,v-w,w*.62,.38,ice?shine:trim)
 }
 }
}
function relief405(i,tile,f,right,base,deep,trim,shine,wall,id){
 const dir=right?1:-1,ice=tile==='kristal',dense=ice||id===2||id===6
 const seed=i*103+(right?51:0)
 // Offset each visible row along the outward normal of its face.
 for(let row=0;row<3;row++)for(let col=0;col<5;col++){
 const n=seed+row*11+col,a=hash405(n),b=hash405(n+81)
 if(a<(dense?.1:.54))continue
 const l=col*.19+.026,r=l+.13+b*.057,v=row*.235+.18
 const A=f(l,v),B=f(r,v),C=f(r,v+.18),D=f(l,v+.18)
 const z=(a-.31)*(dense?2.8:1.98),shift=([u,w])=>[u+z*dir,w+z*.57]
 const [E,F,G,H]=[A,B,C,D].map(shift)
 polygon([A,B,F,E],z<0?deep:b>.66?shine:trim)
 polygon(right?[A,E,H,D]:[B,F,G,C],deep)
 polygon([E,F,G,H],z<0?deep:b>.78?trim:a>.62?base:wall)
 if(dense&&b>.78)polygon([E,F,H],shine+'99')
 }
 for(let k=0;k<6;k++){
 let a=hash405(seed+72+k),b=hash405(seed+86+k),[x,y]=f(.07+k*.17,.96)
 let w=.97+a*1.43
 chip405(x+dir*b,y+.7,w,w*(.7+b),k%3===0?trim:base,right?wall:base,deep)
 }
 const [x,y]=f(right?.27:.73,.99)
 if(ice){
 shard405(x+dir*2,y+1,6.8,dir*2,1.37,trim,shine,wall)
 shard405(x,y+1,4.8,-dir*.9,1,trim,shine,wall)
 shard405(x+dir*3.8,y+2,3.7,dir*1.6,.92,trim,shine,wall)
 }else if(id===3||id===7||tile==='demirci'){
 for(let j=0;j<3;j++)chip405(x+dir*j*1.3,y+1+j%2,.8,.65,shine,trim,deep)
 }else if(tile==='ev'||tile==='şifa'||tile==='şans'){
 for(let n=0;n<5;n++){let u=x+dir*n*.77;polygon([[u-1,y+1],[u+dir*(n-2)*.73,y-1-n%3],[u+.55,y+.8]],n%2?'#51844a':'#aac957')}
 }else if(tile==='sandık'||tile==='hazine'){
 for(let j=0;j<3;j++)chip405(x+dir*(j-1)*1.44,y+1.2+j%2,1.17,.7,shine,trim,wall)
 }
}
function crystal405(x,y,t){
 ctx.save();ctx.translate(x,y+3)
 shade(0,0,8)
 const k=.5+.5*Math.sin(t*1.13)
 shard405(-3,0,10,-3,2.5,'#47c5df','#caffff','#102d49')
 shard405(3,0,12,3.1,2.75,'#3099bb','#caffff','#123856')
 shard405(0,0,16,-.55,3.55,'#65e6ed','#efffff','#0b3c56')
 shard405(2,1,6,2.7,1.64,'#55d7e8','#e2ffff','#103852')
 ctx.globalAlpha=.25+k*.73
 polygon([[-2,-10],[2,-12],[1,-9],[-1,-7]],'#edffff')
 ctx.restore()
}
function ambient405(i,tile,x,y,t,occupied){
 const id=tile==='canavar'?monster404(i):-1
 const ice=tile==='kristal',hot=id===3||id===7||tile==='demirci',magic=ice||tile==='portal'||tile==='şifa'||id===2||id===6
 const [,deep,trim,shine,wall]=palette405(tile,id)
 const phase=t*.34+i*.7163,h=8+y*.02
 ctx.save()
 if(!occupied&&(magic||hot)){
 for(let j=0;j<3;j++){
 const p=(phase+j*.39)%1,d=(j+i)%2?1:-1
 let u=x+d*(9+j*1.34+Math.sin(6.28*p)*.85),v=y+h+4-p*(hot?17:10)
 ctx.globalAlpha=Math.sin(p*Math.PI)*.9
 if(hot)rect(u,v,.8,1.7,j?trim:shine)
 else chip405(u,v,.66+j*.12,1,shine,trim,deep)
 }
 }
 const p=(phase*.67)%1
 if(p<.43){
 const k=p/.43,dir=i%2?1:-1,u=x+dir*(2+9*k),v=y+6-7.5*k
 ctx.globalAlpha=Math.sin(k*Math.PI)*(magic?.93:.68)
 polygon([[u-2,v],[u-.46,v-.42],[u,v-2.3],[u+.42,v-.42],[u+2,v],[u+.4,v+.4],[u,v+2.3],[u-.4,v+.4]],shine)
 }
 if(ice||hot||tile==='portal'){
 let k=.5+.5*Math.sin(t*1.5+i)
 ctx.globalAlpha=.18+.5*k
 for(let d of [-1,1])chip405(x+d*6,y+h+4.8,1.25,.92,shine,trim,wall)
 }
 ctx.restore()
}

function draw404(i,tile,at,front,right,cap,path,owner,stone,light){
 const id=tile==='canavar'?monster404(i)??0:-1
 let [base,deep,trim,shine,wall]=(dens404[id]||themes404[tile]).split(' ').map(c=>'#'+c)
 const house=tile==='ev',fort=tile==='kale',wood=tile==='sandık'||tile==='kara borsa',lava=id===3||id===7||tile==='demirci',ice=tile==='kristal'||id===2||id===6,grate=tile==='zindan'||tile==='mezarlık',coin=tile==='hazine',temple=tile==='tapınak',web=id===5
 if(house){base=stone;shine=light}
 if(fort)base=colors[s.homes.indexOf(i)]||base
 const band=owner||(fort?base:trim),rim=path?'#fff572':band
 function face(f,arr,c){polygon(arr.map(([a,b])=>f(a,b)),c)}
 function patch(f,a,b,c,d,col){face(f,[[a,b],[c,b],[c,d],[a,d]],col)}
 function jewel(f,a,b,w,h,col){face(f,[[a-w,b],[a,b-h],[a+w,b],[a,b+h]],col)}
 function stroke(f,a,b,c,d,col,w=.6){ctx.beginPath();ctx.moveTo(...f(a,b));ctx.lineTo(...f(c,d));ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()}
 ctx.save()
 for(let f of [front,right]){
 patch(f,0,0,1,1,deep)
 if(ice){
 for(let n=0;n<4;n++){
 let u=n/4,v=u+.25,l=n%2?.69:.94
 face(f,[[u,0],[v,0],[u+.09,l]],n%2?trim:wall)
 face(f,[[u,0],[u+.09,l],[u,.96]],base)
 face(f,[[u,0],[u+.09,l],[u+.04,.19]],shine)
 face(f,[[v,.14],[v,.92],[u+.09,l]],n%2?base:wall)
 }
 }else if(wood||coin){
 for(let j=0;j<3;j++)patch(f,.02,.07+j*.29,.98,.32+j*.29,j===1?base:wall)
 for(let u of [.12,.72]){patch(f,u,0,u+.15,.94,deep);patch(f,u+.03,0,u+.12,.94,trim);patch(f,u+.04,.28,u+.11,.37,shine)}
 patch(f,.39,.13,.61,.55,deep);patch(f,.42,.18,.58,.46,trim)
 }else if(grate||temple||fort){
 for(let j=0;j<4;j++){let a=j*.25;patch(f,a+.02,.1,a+.2,.92,wall);patch(f,a+.03,.15,a+.09,.84,grate?trim:shine)}
 if(fort||temple){face(f,[[.3,.09],[.7,.09],[.7,.59],[.5,.82],[.3,.59]],trim);jewel(f,.5,.41,.15,.27,base)}
 }else{
 for(let j=0;j<3;j++)for(let n=0;n<3;n++){
 let a=n*.45-(j%2?.22:0),b=.08+j*.29
 patch(f,Math.max(.01,a+.02),b,Math.min(.99,a+.44),b+.25,(n+j)%3?wall:base)
 }
 if(lava||id>=0){
 for(let j of [.2,.58]){
 face(f,[[j,.03],[j+.2,.11],[j+.08,.38],[j+.17,.44],[j-.04,.91],[j+.04,.51],[j-.05,.42]],trim)
 stroke(f,j+.07,.12,j+.02,.34,shine,.8)
 }
 }else if(!house)for(let a of [.23,.5,.77]){jewel(f,a,.51,.13,.26,deep);jewel(f,a,.51,.075,.16,trim)}
 }
 patch(f,0,.88,1,.94,trim)
 relief405(i,tile,f,f===right,base,deep,trim,shine,wall,id)
 if(f===right)patch(f,0,0,1,1,'#090d264f')
 patch(f,0,.01,1,.16,rim)
 if(owner||path||id>=3){jewel(f,.5,.29,.2,.25,'#1e1428');jewel(f,.5,.29,.14,.18,path?'#fff685':owner||'#ffb339')}
 }
 cap(.499,0,'#211b2b');cap(.492,.85,deep);cap(.483,1.75,rim);cap(.475,2.6,deep)
 cap(.46,3.1,path?'#fff994':shine);cap(.427,3.15,rim);cap(.367,3.18,deep);cap(.34,3.2,path?'#ffe47d':base)
 for(let j=0;j<4;j++){
 const top=(a,b,z=0)=>{let [x,y]=at(...[[a,b],[-b,a],[-a,-b],[b,-a]][j]);return [x,y-3.24-z]}
 if(ice){
 for(let n=0;n<4;n++){
 let a=-.4+n*.2
 face(top,[[a,-.4],[a+.2,-.4],[a+.1,-.17]],n%2?trim:wall)
 face(top,[[a,-.4],[a+.1,-.17],[a+.055,-.35]],shine)
 }
 if(j===1||j===3){
 for(let n of [-1,0,1]){
 let a=n*.137,H=(n?3:5)*(id<0?1:.82)
 const foot=top(a,-.36),tip=top(a+.08,-.43,H),l=top(a-.09,-.38,1),r=top(a+.09,-.38,1)
 polygon([foot,l,tip,r],deep);polygon([l,tip,foot],trim);polygon([foot,tip,r],shine)
 }}
 }else if(web){
 for(let v of [.18,.29,.39]){stroke(top,-v,-v,0,-v+.04,shine,.48);stroke(top,0,-v+.04,v,-v,shine,.48)}
 stroke(top,-.4,-.4,0,0,trim,.65)
 }else if(lava){
 face(top,[[-.38,-.38],[-.23,-.38],[-.17,-.22],[-.21,-.17],[0,0],[-.29,-.16],[-.24,-.24]],trim)
 stroke(top,-.34,-.41,-.23,-.25,shine,.75)
 }else if(id>=0||tile==='arena'){
 for(let a of [-.24,0,.24]){
 let [x,y]=top(a,-.39)
 let tip=top(a+.03,-.44,(id===0?2.6:1.8))
 polygon([[x-1.1,y+.25],tip,[x+1.1,y+.25]],id===0?'#ebbc75':shine)
 }
 }else if(wood||house){
 if(j===0)for(let a of [-.25,-.1,.05,.2])stroke(top,a,-.31,a,.31,house?'#81583388':deep,.65)
 for(let a of [-.28,.28])patch(top,a-.051,-.45,a+.051,-.29,wood?shine:deep)
 }else if(tile==='portal'||tile==='şifa'){
 stroke(top,-.26,-.26,.26,-.26,trim,.9);jewel(top,0,-.38,.09,.08,shine)
 if(tile==='şifa'){patch(top,-.034,-.44,.034,-.23,shine);patch(top,-.1,-.37,.1,-.30,shine)}
 }else if(tile==='şans'||tile==='kumarhane'||coin){
 for(let a of [-.24,0,.24])jewel(top,a,-.385,.073,.077,(j%2&&tile==='kumarhane')?deep:shine)
 }else if(grate){
 for(let a of [-.24,0,.24])patch(top,a-.05,-.45,a+.05,-.25,wall)
 }else{
 for(let a of [-.26,0,.26])patch(top,a-.07,-.45,a+.07,-.33,shine)
 }
 for(let n=0;n<3;n++){
 let a=-.3+n*.27,seed=hash405(i*49+j*7+n)
 if(seed<.36)continue
 let ht=.44+seed*.88
 const lift=(u,v)=>top(u,v,ht)
 face(top,[[a,-.475],[a+.125,-.475],[a+.125,-.36],[a,-.36]],deep)
 polygon([top(a,-.36),top(a+.125,-.36),lift(a+.125,-.36),lift(a,-.36)],wall)
 patch(lift,a,-.475,a+.125,-.36,ice?shine:trim)
 stroke(lift,a,-.47,a+.11,-.47,shine,.32)
 }
 if(!ice&&!web)jewel(top,-.35,-.35,.075,.075,path?'#fff':shine)
 }
 ctx.restore()
}
// Small silhouettes for the eight expansion sites, on the same diamond anchor.
const icons404={
 'kara borsa':'.....00000...../....0555550..../...055111550.../..05510001550../..05100000150../.0550230320550./.0510000000150./.0551000001550./..05511111550../.0155555555510./015550333055510/000000030000000',
 kumarhane:'....00000....../...0444430...../..044224430..../.04444444430.../0442244422430../0144444444330../0114444443310../0110444430510../0151000001150../.01151111150.../..011151510..../...0000000.....',
 zindan:'....00000..../..011333110../.01330003310./0130002000310/0302000002030/0100000000010/0300011100030/0100111110010/0301111111030/0011333331100/0111111111110/0000000000000',
 portal:'....00000..../..055444550../.05442224450./0542100052450/0421000001240/0420005500240/0420054000240/0420014550240/0542000112450/.05422222450./..055444550../.01133333110./0000000000000',
 şifa:'....00000..../....03330..../...0442440.../....04240..../...0442440.../..042444440../.04255555540./.04555255540./.04552225540./.04555255540./..045555540../...0444440.../....00000....',
 hazine:'......0030...../.....03230..00./..00.03330.0320/.03200010003330/033303222303310/013303333301110/011101333103330/033301111032230/032230333033330/033330322301110/01111033330000./.000001110.....',
 demirci:'.........0000../........044410./.......0444410./......00144410./.....03301110../....0330.000.../00003300000000./04222244444440./.014444111110../..0000111100.../.....011110..../....01444110.../...0000000000..',
 mezarlık:'.....000...../....04240..../..004424400../.04442224440./..004424400../....04240..../....04240..../....04240..../...0144410.../..011111110../.05515151550./0000000000000'
}
function site404(tile,x,y){
 const z=.95+y*.0014
 const pal=['#171528','#644556','#fffde6','#ffc444','#b7c3d1','#8658af']
 if(tile==='portal'||tile==='şifa'){pal[4]=tile==='portal'?'#51dafa':'#9dffdd';pal[5]=tile==='portal'?'#6456f9':'#129969'}
 if(tile==='kumarhane'){pal[4]='#ed4546';pal[5]='#ff9d66'}
 if(tile==='mezarlık')pal[5]='#7bc0a0'
 if(tile==='zindan'){pal[3]='#b6a5a0';pal[2]='#ff8936'}
 ctx.save();ctx.translate(x,y+3);ctx.scale(z,z)
 const rows=icons404[tile].split('/')
 shade(0,0,6)
 sprite(-Math.floor(rows[0].length/2),-rows.length,icons404[tile],pal,1)
 ctx.restore()
}

function slab(i,path,owner,shadow){
 if(gates407(i))return
 let row=i<11?0:i<21?i-11:i<32?10:42-i,col=i<11?i:i<21?11:i<32?32-i:0
 const at=(x,y)=>project(col+x,row+y),[x,y]=at(0,0),h=8+y*.02
 let [A,B,C,D]=[at(-.5,-.5),at(.5,-.5),at(.5,.5),at(-.5,.5)]
 let [dark,mid,stone,light,accent]=lands291[s.cfg.map]
 const drop=([a,b],k=1)=>[a+(a-144)*.009*k,b+h*k]
 if(shadow){
 if(painted407())roots420(i,x,y,h)
 if(!painted407()||s.tiles[i]!=='ev')scatter405(i,x,y,h,s.tiles[i])
 for(let n of [10,6,3,1])polygon([A,B,C,D].map(p=>{let [u,v]=drop(p);return [u+n*.64,v+n]}),'#10172e3a')
 return
 }
 let front=(u,v)=>drop(at(u-.5,.5),v)
 const right=(u,v)=>drop(at(.5,u-.5),v)
 function cap(r,z,color){
 let q=r-.078
 polygon([[-q,-r],[q,-r],[r,-q],[r,q],[q,r],[-q,r],[-r,q],[-r,-q]].map(([u,v])=>{let [a,b]=at(u,v);return [a,b-z]}),color)
 }
 let tile=s.tiles[i]
 if(painted407()&&['ev','kristal','canavar','sandık','arena','şans','tapınak','hazine'].includes(tile)){
 masonry407(i,tile,at,front,right,cap,path,owner)
 rim450(i,front,right);if(i%4===1)roots420(i,x,y,h)
 return
 }
 if(themes404[tile]){
   draw404(i,tile,at,front,right,cap,path,owner,stone,light)
   return
 }
 cap(.48,3,stone)
}
function foundation(x,y,r,c){
 const p=(u,v)=>[x+r*u,y+r*v]
 polygon([p(-1,0),p(.42,-.5),p(1.58,.24),p(.58,.68),p(-.72,.33)],'#24193255')
 polygon([p(-1,0),p(1,0),p(.75,.42),p(-.75,.42)],'#3c3242')
 polygon([p(-1,0),p(-.67,-.46),p(.67,-.46),p(1,0),p(.72,.24),p(-.72,.24)],'#856652')
 polygon([p(-1,-.1),p(-.7,-.5),p(.7,-.5),p(1,-.1),p(.74,.12),p(-.74,.12)],'#ebd4a6')
 rect(x-r*.63,y+r*.2,r*1.26,1,c)
}
function building(x,y,c,l,t,castle){
 let red=c===colors[1]||c===colors[3],z=.8+y*.00165
 let id=castle||l===5?(red?15:14):l===3?19:l===2?(red?18:17):16
 let size=castle?(y>220?39:y<20?36:28):[0,18,20,22,21,24][l]*z
 let foot=y+5+(castle&&y>220?8:0)
 
 const sprite=pictures[id]
 if(sprite?.naturalWidth){
 ctx.save();ctx.translate(x,foot);ctx.transform(1,0,.72-1.44*s.r/limit(s),.22+.12*Math.cos(s.r*.2),0,0)
 ctx.globalAlpha=.23
 ctx.drawImage(sprite,-size/2,-size,size,size);ctx.restore()
 }
foundation(x,foot,castle?size*.38:9*z,c)
 ctx.save()
 if(c===colors[2]||c===colors[3])ctx.filter='hue-rotate(-72deg)'
 if(!castle&&l===4){
 for(let side of [-1,1])stamp(19,x+side*6*z,foot,21*z)
 stamp(red?18:17,x,foot+1,17*z)
 }
 if(!castle&&l>=3){
 for(let j=-2;j<=2;j++){rect(x+j*4-1,foot-4,4,5,'#675955');rect(x+j*4-1,foot-5,3,2,'#dfca9f')}
 }
 if(!castle&&l===5){
 stamp(19,x-5*z,foot-2,17*z);stamp(19,x+5*z,foot-2,17*z)
 }
 if(castle){stamp(19,x-size*.34,foot,size*.46);stamp(19,x+size*.34,foot,size*.46)}
 if(castle||l===5)for(let side of [-1,1]){
 let bx=x+side*size*.36
 rect(bx-3,foot-size*.33,6,size*.33,'#53506a')
 for(let j=0;j<3;j++)rect(bx-3+j*2,foot-size*.33-2,1.5,3,'#ffe4ae')
 rect(bx-1,foot-6,2,4,gold)
 }
 if(castle||l!==4)stamp(id,x,foot,size)
 if(!castle&&l===2)stamp(16,x-5*z,foot,12*z)
 ctx.restore()
 if(castle||l>=3){
 let u=x+size*.19,v=foot-size*.84,w=6+Math.sin(t+x)
 rect(u,v-4,1,9,'#493645');rect(u,v-5,1,1,'#fff4ac')
 polygon([[u+1,v-4],[u+w,v-3],[u+w-2,v-1],[u+w,v+1],[u+1,v]],c)
 rect(u+1,v-4,3,1,'#ffeb98')
 }
 if(!castle&&l===1)for(let a=0;a<2;a++){let u=(t*2+5*a+x)%10;rect(x+4+u*.22,foot-13-u,1.6,1.5,'#fff5deb0')}
 if(s.r>6){rect(x-3,foot-6,1.3,2,'#ffe183');rect(x+2,foot-6,1.3,2,'#ffd163')}
}
let terrainCache291
function valley(t,battle){
 let bg=pictures[32],m=mode?s.cfg.map:7

 if(!bg?.naturalWidth){rect(-24,-184,336,544,'#3b6040');return}
 if(terrainCache291?.key!==m){
 const canvas=typeof OffscreenCanvas==='function'?new OffscreenCanvas(672,888):document.createElement('canvas')
 canvas.width=672;canvas.height=888
 let g=canvas.getContext('2d')
 g.drawImage(bg,m%4*384+2,Math.floor(m/4)*512+2,380,508,0,0,672,888)
 terrainCache291={key:m,canvas}
 }
 ctx.drawImage(terrainCache291.canvas,-24,-132,336,444)
 if(s.move){
 for(const edge of [-24,312]){
 ctx.save();ctx.translate(edge*2,0);ctx.scale(-1,1)
 ctx.drawImage(terrainCache291.canvas,-24,-132,336,444);ctx.restore()
 }
 }
 let lava=m===4,ice=m===5



 if(m===0||m===3){
 const surface=terrainCache291.canvas
 for(let j=0;j<6;j++){
 let y=-72+j*8
 ctx.drawImage(surface,0,(y+132)*2,96,16,-24+Math.sin(t*.85+j*.4)*1.4,y,48,8)
 }
 }
 if(m===0||m===4){
 for(let j=0;j<40;j++){
 const x=(m===0?188:21)+j*13%(m===0?41:12)
 rect(x,-89+(t*21+j*17)%45,1,3+j%3,m===0?'#d2ffff99':'#ffb336aa')
 rect(x+Math.sin(t+j)*4,-44+j%8,3,1,m===0?'#eaffff90':'#ffab5f90')
 }}
 if(m===0||m===3)for(let j=0;j<22;j++){
 let x=-15+(j*39+t*4)%313+Math.sin(j+t)*7,y=-68+(j*47+t*8)%348
 line30(x,y,x+Math.cos(j+t)*2,y+1,j%2?'#d6df57':'#91bf39')
 }
 if(m===7)for(let j=0;j<30;j++)rect(j*43%316-14,-68+j*31%48,1,1,Math.sin(t+j)>.2?cream:'#adcfff55')
 for(let j=0;j<56;j++){
 let x=32+j*41%224+Math.sin(t*.6+j)*3,y=135+j*23%69
 if(ice)y=-40+(j*37+t*7)%255
 else if(lava)y=202-(j*31+t*6)%148
 else y+=Math.sin(t+j)*1.2
 rect(x,y,j%3?1:1.6,1,ice?'#ffffffcf':lava?'#ffa235':m===3?'#93ffe4':'#fff6acb0')
 }
 for(let j=0;j<4;j++){
 let x=52+(j*38+t*3)%180,y=-28+Math.sin(j+t*.4)*5+j
 let v=Math.sin(4*t+j)*1.5
 polygon([[x-3,y+v],[x,y],[x+3,y+v],[x,y+1.3]],'#24324bb8')
 }
}

function btn(label,fn){let b=document.createElement('button');b.textContent=label
 let id=label.includes('Zar at')?27:label.includes('Özel vuruş')?31:label.startsWith('Sandık')?23:label.startsWith('♥')?26:label.startsWith('Kale +')?29:label.startsWith('⚔ +')?28:null
 if(id!==null)b.prepend(picture(id,'gearPic'))
 b.onclick=()=>{effect(480,290,.07);fn()};$('actions').append(b)}
let filter=0,seen=-1
if(matchMedia('(max-width:850px)').matches)$('journal').open=false
