function combatFX4(f,e,u){
 const now=Date.now()+clockDelta,age=now-f.ultimateAt
 if(age>=0&&age<1300){
 const p=age/1300,r=s.p[s.t].role,c=hues36[r],target=[1,3,7,9,11].includes(r)?94:194
 ctx.save();ctx.globalAlpha=Math.min(1,p*6,(1-p)*6)
 rect(30,27,228,11,ink);rect(30,185,228,8,ink)
 frame(72,37,144,22,c);text361(ult[r],52,c,136,12)
 for(let j=0;j<14;j++){
 let a=j*.449+p*5,d=45*Math.sin(Math.PI*p),x=target+Math.cos(a)*d,y=138+Math.sin(a)*d*.75
 if([0,5,8,10].includes(r)){let dy=(p*140+j*19)%78;line30(target-32+j*5,89+dy,target-25+j*5,79+dy,c,2)}
 else if([1,2,9].includes(r))line30(target,138,x,y,c,1.5)
 else if(r===6){rect(x-3,y-3,7,6,cream);rect(x-2,y,2,2,ink);rect(x+1,y,2,2,ink)}
 else if(r===4)line30(x,y,388-x,276-y,c,1)
 else if(r===7)line30(x,163,x+2,y,c,1)
 else if(r===3){rect(x,y,5,5,gold);rect(x+1,y,1,4,cream)}
 else {ctx.beginPath();ctx.arc(x,y,2+j%4,0,7);ctx.strokeStyle=j%2?c:'#e388ff';ctx.stroke()}
 }
 ctx.restore()
 }
 if(!e)return
 const fx=(e.effects||[]).join(' '),x=e.to===s.t?94:194
 const badge=/Kaçın/.test(fx)?'SIYRILDI':/Sersem/.test(fx)?'SERSEM':/Donma/.test(fx)?'DONDU':!e.damage?'BLOK':/Kıyamet/.test(fx)?'KIYAMET':/Öfke/.test(fx)?'ÖFKE':null
 if(u<.8&&badge){frame(x-32,96,64,13);ctx.fillStyle=cream;ctx.font='bold 8px sans-serif';ctx.fillText(badge,x,105)}
 for(let side of ['x','y']){
 let a=side==='x'?94:194
 let color=f['tox'+side]?'#83ff62':f['fire'+side]||side==='y'&&f.burn?'#ff772e':f.skip===side?'#83eaff':null
 if(color)for(let j=0;j<10;j++)rect(a-23+j*5,164-(now/44+j*13)%28,2,4,color)
 }
 if(!e.damage&&u<.5){ctx.beginPath();ctx.arc(x,136,27+8*u,0,7);ctx.strokeStyle='#a8faff';ctx.stroke()}
}
function arena(f){
 const time=Date.now()/350
 ctx.save()
 ctx.fillStyle='#08233640';ctx.fillRect(26,28,236,196)
 ctx.restore()
 if(!f.boss&&!f.clone){frame(81,40,126,20);ctx.fillStyle=gold;ctx.textAlign='center';ctx.font='bold 11px sans-serif';ctx.fillText(f.type.toUpperCase(),144,54)}

 if(f.clone){frame(76,39,136,21,'#83fff8');ctx.fillStyle='#9dfff5';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillText('KLON ARENASI',144,54)}
 if(f.boss){frame(76,39,136,21,'#ff9477');ctx.fillStyle=gold;ctx.font='bold 11px monospace';ctx.textAlign='center';ctx.fillText((f.category||'Boss')+' • '+f.labels[f.target],144,54,130)}
 const e=s.history[0]
 if(e&&seenHit!==f.last){seenHit=f.last;shownAt=performance.now()}
 const u=e?Math.min(1,(performance.now()-shownAt)*s.speed/(e.special?1800:1150)):1
 contact450(f,e,u)
 if(e?.special&&u<.78)burst30(e.to===s.t?94:194,u)
 const pos=[];pos[s.t]=94;pos[f.target]=194;const dest=e?pos[e.to]:0
 ctx.textAlign='center'
 for(let i of [s.t,f.target]){
  let x=pos[i],dir=i===s.t?1:-1,ix=i===s.t?0:1,life=ix?f.y:f.x
  frame(x-47,62,94,32,ix&&f.clone?'#83ffff':gold)
  rect(x-45,64,90,28,ink)
  ctx.fillStyle=cream;ctx.font='bold 10px sans-serif'
  ctx.fillText(f.labels[i]+' '+life+'/'+f.max[ix],x,76,88)
  rect(x-41,81,82,7,'#482536')
  rect(x-41,81,Math.round(82*life/f.max[ix]),7,colors[i])
  for(let k=1;k<5;k++)rect(x-41+82*k/5,81,1,7,'#0b263887')
  const style=ix&&f.clone?f.clone.role:ix&&!f.duel?-1:s.p[i].role
 const mob404=ix&&f.species>=0
 const rush=mob404?[34,47,11,0,0,6,8,4][f.species]:[34,24,5,12,53,0,3,9,39,5,28,7][style]??26
 let offset=e?.from===i?dir*rush*Math.sin(Math.PI*Math.min(1,u*2.4)):u<.45?Math.sin(u*42)*4:0
 offset+=impact450(f,e,u,dir,i)
 if(e?.to===i&&!e.damage&&e.effects?.some(a=>a.includes('Kaçın')))offset-=dir*18*Math.sin(u*Math.PI)
 if(style===4&&e?.from===i&&u<.38)for(let j=0;j<8;j++)rect(x+offset-dir*j*5,138+Math.sin(j*4)*9,5,2,'#bd90ffad')
  ctx.save()
  if(mob404&&e?.from===i&&life&&u<.48){
 const wind=Math.sin(Math.PI*u/.48),slam=f.species===2||f.species===6
 ctx.translate(x+offset,166-(slam?Math.max(0,Math.sin(u*16))*9:0))
 ctx.scale(1+wind*(slam?.12:.025),1-wind*(slam?.13:.03))
 ctx.translate(-x-offset,-166)
 }else if(e?.from===i&&life&&u<.48){
 let role=Math.max(0,style)
 let swing=Math.sin(Math.PI*u/.48)
 ctx.translate(x+offset,166-swing*[6,1,9,4,10,3,7,8,5,6,4,9][role])
 ctx.rotate(dir*swing*(role%3===0?.24:.12));ctx.translate(-x-offset,-166)
 }
 if(!life&&style<0){let fall=Math.min(1,u*1.6);ctx.translate(x,166);ctx.rotate(-dir*fall*1.33);ctx.translate(-x,-166);for(let j=0;j<15;j++)rect(x-17+j*13%34,150-fall*(20+j*3),2,2,gold);ctx.globalAlpha=1-.82*fall}
  else if(e?.to===i&&u<.27)ctx.filter='brightness(1.7) saturate(1.6)'
  if(ix&&f.species>=0)beast(x+offset,166+Math.round(2*Math.sin(Date.now()/250)),f.species,f.boss?7:5,e?.from===i?u:1)
  else if(f.labels[i]==='Muhafız')stamp(11,x+offset,170,69,i===s.t)
  else if(ix&&f.clone){
   ctx.save()
   ctx.globalAlpha=.78
   ctx.shadowColor='#79faff';ctx.shadowBlur=7
   hero(Math.round(x+offset),166,i,4,f.clone)
   ctx.restore()
   for(let k=0;k<8;k++)rect(x+offset-22+(k*13)%44,164-((Date.now()/30+k*9)%56),2,2,'#95ffff')
  }else hero(Math.round(x+offset),166,i,4)
  ctx.restore()
 }
 combatFX4(f,e,u);battle480(f,e,u)
 if(e?.critical&&u<.8){
 ctx.save();ctx.globalAlpha=1-u/.8
 for(let j=0;j<16;j++){
 let a=j*Math.PI/8,r=8+u*65
 line30(dest+Math.cos(a)*r,130+Math.sin(a)*r,dest+Math.cos(a)*(r+12),130+Math.sin(a)*(r+12),j%2?gold:cream,2)
 }
 frame(dest-32,95-u*23,64,15,'#ff764a');ctx.fillStyle=gold;ctx.font='bold 10px sans-serif';ctx.fillText('KRİTİK!',dest,106-u*23);ctx.restore()
 }
if(e&&u<1){
  const dir=e.from===s.t?1:-1,origin=pos[e.from],rId=f.clone&&e.from!==s.t?f.clone.role:f.duel||e.from===s.t?s.p[e.from].role:-1
  const k=Math.min(1,u*3),x=origin+(dest-origin)*k,y=139-18*Math.sin(k*Math.PI)
  ctx.save()
  if(f.species>=0&&e.from===f.target)strike404(f.species,u,f.boss,origin,dest)
  else if(rId===5&&k<1){
 line30(x-dir*20,y+3,x,y,gold,1.6)
 polygon([[x+dir*5,y],[x-dir*3,y-3],[x-dir*2,y+4]],cream)
 }else if(rId===4||rId===8){
 for(let j=0;j<(rId===4?2:1);j++){
 let d=j?-1:1
 line30(dest-dir*24,138-d*k*24,dest+dir*24,138+d*k*24,hues36[rId],3)
 line30(dest-dir*22,138-d*k*24,dest+dir*22,138+d*k*24,cream)
 }
 }else if(rId===10&&k<1){
 ctx.translate(x,y);ctx.rotate(k*9*dir);rect(-2,-16,4,30,'#ab6533')
 for(let j of [-1,1])polygon([[0,-13],[j*12,-19],[j*12,-4],[0,-9]],'#b2e2ff')
 }else if(rId===11&&k<1){
 rect(x-2,y-10,4,6,cream);rect(x-6,y-5,12,11,'#c3eeff');rect(x-5,y-3,10,8,'#46e792')
 }else if([6,7,9].includes(rId)){
 for(let j=0;j<9;j++){
 let a=j*.7+u*15
 rect(x+Math.cos(a)*8,y+Math.sin(a)*8,3,3,hues36[rId])
 }
 if(rId===6){rect(x-5,y-6,11,9,cream);rect(x-3,y+3,7,3,cream);for(let d of [-3,2])rect(x+d,y-3,2,3,ink)}
 if(rId===7)for(let j=0;j<5;j++)line30(dest+j*5-12,166,dest+Math.sin(j)*11,166-37*k,'#7fd349',2)
 if(rId===9){rect(x-2,y-14,4,27,gold);rect(x-9,y-6,18,4,cream)}
 }else if(rId===2||rId===3){
   const hue=rId===2?'#b080ff':gold
   for(let j=5;j>=0;j--)rect(x-dir*j*4-3,y+j-4,8-j,8-j,hue)
   rect(x-2,y-2,5,5,cream)
   if(rId===3)rect(x-1,y-3,2,7,'#bc611c')
  }else if(rId===1){
   rect(x-9,y-11,18,19,gold);rect(x-6,y-8,12,14,colors[e.from])
   rect(x-1,y-7,2,12,cream);rect(x-5,y-4,10,2,cream)
  }else if(k<1){
   ctx.translate(origin+dir*24,143)
   ctx.rotate(dir*(-.65+2.6*k))
   rect(-3,-38,6,36,e.special?gold:'#c1edff');rect(-1,-40,2,34,'#fff');rect(-8,-7,16,3,gold)
  }
  ctx.restore()
  if(u>.16&&u<.55){
    let radius=(u-.16)*90
    for(let n=0;n<15;n++){
     let a=n*2.4,d=radius*(.55+n%4*.18)
     rect(dest+Math.cos(a)*d,138+Math.sin(a)*d+radius*.25,3,2,n%2?gold:cream)
    }
  }
  if(e.special&&u<.6){
    ctx.strokeStyle=gold;ctx.lineWidth=2;ctx.beginPath();ctx.arc(dest,140,6+u*50,0,Math.PI*2);ctx.stroke()
  }
  const c=e.special?gold:'#fff',r=e.special?29:14
  if(e.special&&u<.55){
   for(let a=0;a<14;a++)rect(115+a*4,153-a*2,5,6,a%2?cream:gold)
  }
  for(let a=0;a<12;a++){
   let b=a*Math.PI/6
   rect(dest+Math.cos(b)*r*u,142+Math.sin(b)*r*u,3,3,c)
  }
  ctx.font='bold '+(e.special?21:16)+'px sans-serif'
  ctx.lineWidth=3;ctx.strokeStyle=ink;ctx.fillStyle=c
  ctx.strokeText('−'+e.damage,dest,126-10*u);ctx.fillText('−'+e.damage,dest,126-10*u)
 }
 frame(42,173,204,43)
 ctx.font='bold 11px sans-serif';ctx.fillStyle=e?.special?gold:cream
 ctx.fillText(e?e.attacker+' → '+e.target+'  −'+e.damage:f.type.toUpperCase(),144,189,198)
 ctx.font='bold 10px sans-serif'
 ctx.fillText(!f.x||!f.y?'SON DARBE'+(e.special?' • ÖZEL VURUŞ':''):f.pending?'ÖZEL VURUŞ HAZIR':e?.special?'★ ÖZEL VURUŞ ×'+(s.p[s.t].role===2?3:2)+' ★':'Sıradaki: '+f.labels[f.side],144,205,196)
}
let battleStart36=0,inBattle36=false,battleZoom36=1
let bossKey359='',bossTime359=0,winKey359='',winTime359=0


function trackPoint(pos,dist){
 const step=Math.floor(dist),f=dist-step
 const [x,y]=point(pos+step),[u,v]=point(pos+step+1)
 return [x+(u-x)*f,y+(v-y)*f-3]
}
function followCamera(ms,die,pos){
 const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
 const amount=ease((ms-SPIN+220)/450)*ease((SPIN+die*STEP+PAUSE-ms)/PAUSE)
 const zoom=1+.72*amount
 const [x,y]=trackPoint(pos,Math.min(die,Math.max(0,(ms-SPIN)/STEP)))
 const cx=144+Math.sign(x-144)*Math.min(Math.abs(x-144)*.76*amount,valley407()?162-162/zoom:Infinity)
 const cy=valley407()?Math.max(-72+189/zoom,Math.min(306-189/zoom,117+(y-125)*.74*amount)):Math.max(-131+189/zoom,Math.min(311-189/zoom,117+(y-125)*.74*amount))
 return {zoom,cx,cy}
}
