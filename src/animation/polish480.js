const embers480=['#c5ed84','#f4d6aa','#8eeaff','#ff823e','#cca1ff','#df87e7','#80ece0','#ff502d']
function valley480(t){
 if(s.cfg.map||s.f||still420())return
 ctx.save()
 // Wind along the slopes. Leaves trace a short falling arc on either side of the gate.
 for(let j=0;j<(mobile362.matches?6:12);j++){
  const u=(t*.058+j*.618)%1,side=j%2?1:-1
  const x=144+side*(112+(j*13)%41-32*u)+6*Math.sin(14*u+j)
  const y=-64+u*89+j%3*11
  ctx.save();ctx.translate(x,y);ctx.rotate(u*9+j);ctx.globalAlpha=.86*Math.sin(u*Math.PI)
  polygon([[-2.2,0],[0,-1],[2.1,0],[0,1]],j%3?'#cdcf52':'#e5ab45')
  rect(-1.4,0,2,.35,'#694526');ctx.restore()
 }
 ctx.restore()
}
function estate480(tile,x,y,id,o,i,t,occupied){
 if(s.cfg.map||s.f||occupied)return
 if(o?.guild!=null&&tile==='ev'){const c=['#ffcf4b','#fe725a','#84cde0','#caa1ff'][o.guild];rect(x-6,y+1,12,3,'#201828');for(let n=0;n<=o.guild;n++)rect(x-5+n*3,y+1,2,2,c);if(o.guild===3)disk420(x,y-14,2,3,c);if(o.guild===1)for(let d of [-1,1])rect(x+d*6,y-7,2,8,c);if(o.guild===0)rect(x-5,y-5,10,2,c);if(o.guild===2)rect(x+3,y-15,3,7,c)}
 const still=still420(),phase=still?0:t*.62+i
 ctx.save()
 if(tile==='kale'){
  const who=s.homes.indexOf(i),p=s.p[who]
  if(!p||p.out){ctx.restore();return}
  const h=fort(p),c=colors[who],xx=x+(x>260?-10:10),yy=y-(i===21&&gates407(i)?26:33)
  line30(xx,yy+9,xx,yy-4,'#4d3526',1.2)
  const dy=Math.sin(phase*2)*1.1
  polygon([[xx,yy-4],[xx+9,yy-3+dy],[xx+6,yy-.6+dy],[xx+9,yy+2+dy],[xx,yy+1]],c)
  line30(xx,yy-4,xx+9,yy-3+dy,'#ffe7a1',.65)
  disk420(xx,yy-4.7,1,1,gold)
  if(h>1)for(let n=0;n<Math.min(h,8);n++)rect(x-10+n*2.6,y+10,1.9,.85,gold)
 }else if(tile==='ev'&&o&&!o.loan){
  const light=night4(s)
  if(light){disk420(x,y-4,5,4,'#ffb74344');rect(x-1,y-5,2,2,'#ffe191')}
  if(!still)for(let n=0;n<3;n++){
   const u=(phase*.37+n/3)%1
   ctx.globalAlpha=(1-u)*.56
   disk420(x+2+Math.sin(4*u+i)*1.7+u*3,y-9-o.l*1.2-u*7,.6+u,.5+u,'#f6e8cf')
  }
 }else if(tile==='canavar'&&id>=3){
  const color=embers480[id]
  for(let n=0;n<6;n++){
   const a=n*Math.PI/3+phase*.4
   disk420(x+Math.cos(a)*9,y+Math.sin(a)*3,1,.6,color)
  }
 }else if(tile==='kristal'||tile==='sandık'){
  const u=(phase*.31)%1
  if(u<.34){
   const k=Math.sin(u*Math.PI/.34),xx=x+(tile==='kristal'?2:-3),yy=y-(tile==='kristal'?11:7)
   line30(xx-3*k,yy,xx+3*k,yy,cream,.65);line30(xx,yy-4*k,xx,yy+4*k,'#fff',.78)
  }
 }
 ctx.restore()
}
function battle480(f,e,u){
 const charged=f.boss&&f.hits[1]%3===2&&f.x&&f.y
 if(charged){
  const move=bossMove480(f,s.r)
  frame(70,91,148,15,'#fb946a')
  text361('⚠ '+move.title+'  ·  +'+move.damage+' hasar',102,'#ffcc96',139,9)
 }
 if(still420())return
 const side=f.species>=0&&f.boss
 if(side&&f.y){
  const c=embers480[f.species]||gold
  if(charged||f.rage){
   ctx.save();ctx.globalAlpha=.68
   for(let j=0;j<14;j++){
    const a=j*.449+performance.now()*.002
    const x=194+Math.cos(a)*32,y=162+Math.sin(a)*5
    line30(x,y,x+Math.sin(a)*2,y-(charged?7:2),c,1)
   }
   ctx.restore()
  }
 }
 if(!e||u>=1)return
 const x=e.to===s.t?94:194,dir=x===94?-1:1
 const monster=e.from!==s.t&&f.species>=0
 const role=e.from===s.t?s.p[s.t].role:f.clone?.role??s.p[e.from]?.role
 const color=(monster?embers480[f.species]:hues36[role])||gold
 ctx.save()
 if(!monster&&u<.37&&[0,1,4,8,10].includes(role)){
  const a=u/.37
  ctx.globalAlpha=Math.sin(Math.PI*a)*.85
  for(let j=0;j<8;j++){
   const t=a*2.9-1.45-j*.084
   line30(x-dir*34+dir*Math.cos(t)*23,134+Math.sin(t)*24,x-dir*34+dir*Math.cos(t+.11)*23,134+Math.sin(t+.11)*24,j<2?cream:color,2.4-j*.25)
  }
 }
 if(u>.17&&e.damage){
  const r=(u-.17)/.83,kill=!e.after,burst=monster&&e.effects?.some(a=>a.includes('Kıyamet'))
  ctx.globalAlpha=1-r*r
  for(let j=0;j<(kill?22:burst?18:7);j++){
   const dx=Math.sin(j*2.4)*(kill?32:17),dy=-(8+j*9%34)
   const px=x+dx*r+dir*r*8,py=135+dy*r+(kill?58:31)*r*r
   rect(px,py,j%3?1.6:2.4,1.6,j%4?color:cream)
  }
  if(kill||burst){
   ctx.beginPath();ctx.ellipse(x,163,4+32*r,2+6*r,0,0,Math.PI*2)
   ctx.strokeStyle=burst?'#ff8b47':color;ctx.lineWidth=1.6*(1-r);ctx.stroke()
  }
 }
 ctx.restore()
}
