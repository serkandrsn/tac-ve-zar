const quiet610=matchMedia('(prefers-reduced-motion: reduce)')
const still420=()=>!!low500||quiet610.matches
function disk420(x,y,w,h,c){
 ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,7);ctx.fillStyle=c;ctx.fill()
}
// Painted valley only. Keep the light behind the stones, labels and pawns.
function clearing610(t){
 if(!mode||s.cfg.map||s.f||s.move||s.phase!=='roll'||still420())return
 ctx.save()
 const drift=7*Math.sin(t*.26),night=night4(s)
 if(!night){
  for(let j=0;j<3;j++){
   const x=155+j*15+drift,y=111+16*Math.sin(t*.16+j)
   ctx.globalAlpha=.038+.017*Math.sin(t*.42+j)
   polygon([[x,-72],[x+4,-72],[x-49,y],[x-61,y]],'#fff4ba')
   disk420(x-55,y,10,4,'#fff4ba')
  }
 }
 for(let j=0;j<(mobile362.matches?4:8);j++){
  const u=(t*.091+j*.618)%1,glow=Math.sin(Math.PI*u)
  const x=144+(j%2?1:-1)*(35+j*3)+4*Math.sin(t*.8+j*4)+drift
  const y=148+(j*29)%47-44*u+2*Math.sin(j+t)
  ctx.globalAlpha=glow*glow*(night?.9:.6)
  disk420(x,y,2.4,2.4,night?'#c9ff862e':'#ffef9325')
  disk420(x,y,.65,.86,night?'#e3ffa3':'#fffbc5')
 }
 ctx.restore()
}
function roots420(i,x,y,h){
 const map=s.cfg.map
 for(let j=0;j<7;j++){
 const u=Math.sin(14*i+j*8.2),a=x+u*9,b=y+h+10-Math.abs(u)*6+Math.cos(i*7+j)*2
 disk420(a+1,b+.6,2.5,.95,'#17152362')
 polygon([[a-1.6,b],[a-1,b-1.3],[a+.7,b-1.8],[a+2,b-.2],[a+.6,b+.7]],'#544335')
 polygon([[a-1.5,b-.4],[a-1,b-1.4],[a+.7,b-1.8],[a+1.4,b-.8],[a,b-.2]],map===5?'#c7ecff':'#b39971')
 }
 if(i%3===0||map===4||map===6)return
 for(let j=0;j<8;j++){
 let a=x+6+Math.sin(i+j*.72)*1.2,b=y+3+j*1.3
 disk420(a,b,1.2,.99,'#21362c');disk420(a+(j%2?1:-1),b-.4,1,.6,map===5?'#c6eeff':j%2?'#799838':'#b1bc49')
 }
}
function air420(t){
 if(still420())return
 for(const [x,y] of [[-6,-66],[21,-70],[274,-68],[295,-56],[-9,270],[287,288]]){
 for(let j=0;j<18;j++){
 let a=x+Math.cos(j*8)*19+Math.sin(t*.92+j*.2)*1.4,b=y+Math.sin(j*8)*10+Math.sin(t+j)*.6
 disk420(a,b,2.6,1.5,'#142c1ca0');disk420(a-.4,b-.7,2,1,j%3?'#637e38a3':'#afbd55ac')
 }}
 for(let j=0;j<10;j++){
 let p=(t*.14+j*.1)%1
 disk420(273+p*6+Math.sin(t+p*7)*1.6,63-p*20,1+p*3,2+p*2,'rgba(239,233,208,'+(.24*(1-p))+')')
 disk420(273+Math.sin(j+t)*2,66-p*8,.35,.65,'#ffe477')
 }
}

function figure420(id,x,y,size,flip=false,tilt=0){
 const img=pictures[id]
 if(!img?.naturalWidth)return false
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.translate(x,y);ctx.rotate(tilt);if(flip)ctx.scale(-1,1)
 ctx.drawImage(img,-size/2,-size,size,size);ctx.restore();return true
}
function court420(t,reduced){
 const p=reduced?1:Math.min(1,(performance.now()-battleStart36)/650)
 const a=p*p*(3-2*p)
 ctx.save()
 if(painted407()){
 const art=background420()
 ctx.imageSmoothingEnabled=true
 ctx.translate(144,155);ctx.scale(1+a*.42,1+a*.42);ctx.translate(-144,-155)
 ctx.beginPath();ctx.ellipse(144,142,94,66,0,0,7);ctx.clip()
 ctx.drawImage(art,-18,-72,324,378)
 // Stone flagstones rise over the sword plinth
 ctx.save();ctx.beginPath();ctx.ellipse(144,100,16,20*a+.01,0,0,7);ctx.clip()
 ctx.drawImage(art,art.width*.47,art.height*.365,art.width*.06,art.height*.055,127,79,34,43)
 ctx.restore()
 }
 ctx.restore()
 ctx.save()
 disk420(144,162,94,25,'#41332472')
 for(let j=0;j<32;j++){
 let u=j*Math.PI/16
 disk420(144+Math.cos(u)*93,162+Math.sin(u)*24,1,.6,j%4?'#f4d381':'#fff7c7')
 }
 if(!reduced)for(let j=0;j<15;j++){
 let v=(j*.173+t*.18)%1
 ctx.globalAlpha=(1-v)*.8
 disk420(64+j*47%161,165-v*57,.7,1.2,'#ffe795')
 }
 ctx.restore()
}
function halo420(c,age,still){
 const hue=({kristal:'#6cecff',tapınak:'#ff718e',şifa:'#81ffb0','şans':'#76ffd0'})[c.kind]||'#ffe099'
 const v=still?0:age/1150
 ctx.save()
 for(let j=0;j<22;j++){
 let a=j*Math.PI/11+v,r=29+Math.sin(j*7+v*4)*5
 disk420(144+r*Math.cos(a),96+.7*r*Math.sin(a),j%3?.65:1,j%3?.65:1.65,hue)
 }
 ctx.restore()
}

