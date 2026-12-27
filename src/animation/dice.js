function drawDie(ms){
 const u=Math.min(1,ms/ROLL_MS),a=(1-u)**2*12+.36,b=(1-u)**2*16-.39

 let height=0
 for(let [start,duration,peak] of [[0,.53,36],[.53,.27,9.34],[.8,.135,2.34],[.935,.065,.54]]){
 let v=(u-start)/duration
 if(v>=0&&v<=1)height=4*peak*v*(1-v)
 }
 const cx=144-57*(1-u)**2,y=132-height
 shade(cx,159,28-height*.32)

 function rotate([x,y,z]){
  const X=x*Math.cos(b)-z*Math.sin(b),Z=x*Math.sin(b)+z*Math.cos(b)
  return [X,y*Math.cos(a)-Z*Math.sin(a),Z*Math.cos(a)+y*Math.sin(a)]
 }
 function screen(v){let [x1,y1,z]=rotate(v),p=18/(1-z*.11);return [cx+x1*p,y+y1*p]}
 let front=s.die,right=[0,3,1,2,5,6,4][front],top=[0,2,3,1,6,4,5][front]
 const faces=[[right,7-right],[7-top,top],[front,7-front]]
 const dots=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]]
 for(let axis=0;axis<3;axis++)for(let sign of [1,-1]){
  function local(x,y){let v=[0,0,0];v[axis]=sign;v[(axis+1)%3]=x;v[(axis+2)%3]=y;return v}
  const normal=rotate(local(0,0));if(normal[2]<.11)continue
  const face=faces[axis][sign===1?0:1]
  const corners=[[-1,-1],[1,-1],[1,1],[-1,1]]
  for(let [r,color] of [[1,'#523721'],[.97,'#e6b651'],[.92,'#875532'],[.888,normal[1]<-.5?'#fffbe3':normal[2]>.65?'#ffe8b7':'#c79b61']])polygon(corners.map(([x,y])=>screen(local(x*r,y*r))),color)
  for(let [u,v] of corners)polygon([[.74,.74],[.54,.74],[.74,.54]].map(([x,y])=>screen(local(x*u,y*v))),'#bc8747')
 for(let dot of dots[face]){
   let cx=(dot%3-1)*.56,cy=(Math.floor(dot/3)-1)*.56
   polygon(Array.from({length:12},(_,j)=>screen(local(cx+.184*Math.cos(j*Math.PI/6),cy+.184*Math.sin(j*Math.PI/6)))),'#b08a58')
   polygon(Array.from({length:12},(_,j)=>screen(local(cx+.15*Math.cos(j*Math.PI/6),cy+.15*Math.sin(j*Math.PI/6)))),face===1?'#c52d32':'#36251d')
  }
 }
}
let seenHit,shownAt=0
function line30(a,b,x,y,c,w=1){
 let n=Math.max(1,Math.ceil(Math.max(Math.abs(x-a),Math.abs(y-b))))
 for(let j=0;j<=n;j++)rect(a+(x-a)*j/n,b+(y-b)*j/n,w,w,c)
}
function creature30(x,y,w,id){
 ctx.save();ctx.translate(x,y);ctx.scale(w/36,w/36)
 let beat=Math.sin(Date.now()/185),dark='#241833'
 if(id===5){
 for(let j of [-1,1])for(let n=0;n<4;n++){
 let a=j*(8+n*2),b=-21+n*3+beat*(n%2?1:-1)
 line30(0,-10,a,b,dark,2);line30(a,b,j*(12+n*2),-2,dark,2);rect(a,b,2,2,'#e16584')
 }
 rect(-8,-21,16,14,dark);rect(-6,-23,12,10,'#704080');rect(-3,-21,6,4,'#e94966')
 rect(-7,-13,14,10,dark);for(let j of [-1,1]){rect(j*4-1,-10,3,2,'#fd6643');rect(j*2,-7,1,4,'#ffebbe')}
 }else{
 for(let j of [-1,1]){
 if(id===7)polygon([[0,-18],[j*17,-31+beat*3],[j*15,-9],[j*10,-13],[0,-6]],'#9b2449')
 rect(j*5-3,-9,7,9,dark);rect(j*10-4,-21+beat,8,14,dark)
 rect(j*10-3,-20+beat,6,8,id===6?'#8995a0':'#bb3d45')
 }
 rect(-9,-24,18,17,dark);rect(-7,-23,14,12,id===6?'#687782':'#6e2244')
 rect(-7,-30,14,10,dark);rect(-6,-29,12,4,id===6?'#c8d2c6':'#c74945')
 for(let j of [-1,1]){rect(j*3-1,-24,3,2,'#ffe358');if(id===7)line30(j*5,-28,j*8,-35,gold,2)}
 polygon([[0,-20],[4,-16],[0,-11],[-4,-16]],id===6?'#78ffff':'#ff8634')
 }
 ctx.restore()
}

let lastThunder36=-1,lastBird36=-1
function weather30(t){
 if(!mode||s.f||s.phase==='end')return
 const type=s.cfg.map===5?2:s.cfg.map===4?3:Math.floor((s.r-1)/3)%4
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 if(type===0){
 if(Math.floor(t/32)!==lastBird36){lastBird36=Math.floor(t/32);effect(1400,2250,.085,'sine');effect(2040,1510,.1,'sine',.13)}
 return
 }
 if(Date.now()>ambient362){ambient362=Date.now()+1450
 if(type===1){noiseHit362(3150,.93,.045);noiseHit362(2250,.96,.038,.62)}
 else if(type===2)noiseHit362(650,.94,.044)
 else noiseHit362(s.cfg.map===4?320:890,.86,.052)
 }
 if(type===1&&!calm){
 const storm=Math.floor(t/28)
 if(t%28<.45){
 rect(-18,-72,324,378,'#c4eaff34')
 for(let j=0;j<6;j++)line30(57+j*5+(j%2)*11,-72+j*9,62+j*5+((j+1)%2)*11,-63+j*9,'#e8f8ff',1.6)
 if(storm!==lastThunder36){lastThunder36=storm;effect(84,27,1.1,'triangle',.24);effect(63,30,.7,'sawtooth',.43)}
 }
 }
 if(type===1||type===3&&s.cfg.map!==4){
 for(let j=0;j<9;j++){
 ctx.beginPath();ctx.ellipse(-90+(j*113+t*(calm?0:3))%500,-53+j*44,108,20,0,0,Math.PI*2)
 ctx.fillStyle=type===1?'#d6edff12':'#e1ecfa31';ctx.fill()
 }
 if(type===3)return
 }
 for(let j=0;j<(calm?16:88);j++){
 const a=(j*73+t*4)%330-22,b=(j*39+t*(type===1?118:11))%380-73
 if(type===1)line30(a,b,a-2,b+6,'#bbe4ff98')
 else rect(a+Math.sin(t+j)*3,type===3?230-b:b,1+j%2,1+j%2,type===2?'#f7fbffae':'#ffaf60')
 }
}
function burst30(x,u){
 for(let j=0;j<19;j++){
 let a=j*2.4,r=9+u*(37+j%6*3)
 line30(x+r*Math.cos(a),139+r*Math.sin(a)*.74,x+(r+8)*Math.cos(a),139+(r+8)*Math.sin(a)*.74,j%2?'#ffd460':'#fffbd5',1.5)
 }
}


const arms36=['Aslan Kılıcı','Kule Kalkanı','Kristal Asa','Altın Baston','İkiz Hançer','Uzun Yay','Ruh Asası','Kök Asası','Katana','Güneş Asası','Çift Ağızlı Balta','İksir Şişeleri']
const hues36=['#9edfff','#ffd474','#80dfff','#ffc349','#bc8bff','#ff846c','#56ffed','#9ad141','#ff5c50','#ffe4a4','#60baff','#5bffd6']
function art36(role,i){return role<3?role+4*(i%2):firstHero36+role-3}
function portrait(role,i){
 const img=picture(art36(role,i));img.alt=roles[role]
 if(i>=2)img.style.filter='hue-rotate(-72deg)'
 return img
}
const frames4=[6,8,8,10,4,8,12,6],atlas4=new Map()
const tint4=['#1964d8','#385cb2','#3b55bb','#479243','#7e42c2','#c73249','#64469f','#41863d','#bc3340','#fff2cb','#2263ad','#14988f']
