const bestiary402=new Map()
function beast(x,y,id,z,attack=1){
 const w=z===2?20+y*.024:z===7?92:74
 shade(x,y-2,w*.31)
 let k=matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.round(Math.sin(Date.now()/245+id)*2)
 const armed=z>2&&id<=1;const key=id*5+k+(armed?100:0)
 if(!bestiary402.has(key)){
 const cv=document.createElement('canvas');cv.width=80;cv.height=68
 const g=cv.getContext('2d')
 if(!g?.translate)return
 g.translate(40,66)
 const D='#120f23',W='#fff9d7',A='#ffbd43',B='#a45124',R='#ff434b',I='#78ffff'
 function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
 function bar(x,y,u,v,t,c){let l=Math.max(1,Math.ceil(Math.hypot(x-u,y-v)));for(let i=0;i<=l;i++)box(x+(u-x)*i/l-(t>>1),y+(v-y)*i/l-(t>>1),t,t,c)}
 function rod(x,y,u,v,t,c){bar(x,y,u,v,t+3,D);bar(x,y,u,v,t,c)}
 function oval(x,y,w,h,c){for(let j=-h;j<=h;j++){let a=Math.round(Math.sqrt(1-j*j/(h*h))*w);box(x-a,y+j,2*a+1,1,c)}}
 function gem(x,y,w,h,c,l){oval(x,y,w+2,h+2,D);oval(x,y,w,h,c);oval(x-1,y-1,Math.max(1,w-2),Math.max(1,h-2),l);box(x-1,y-h+1,2,1,W)}
 function spike(x,y,u,v,t,c){for(let a of [2,0])for(let j=0;j<12;j++){let b=Math.ceil(t*(1-j/12))+a;box(x+(u-x)*j/11-b,y+(v-y)*j/11-b,b*2,2*b,a?D:c)}}
 const spider=id===5,dragon=id===3,rock=id===2||id===6,king=id===4,bone=id===1||king,demon=id===7
 const [lo,mid,hi,eye]=[
 ['#36552c','#79ac36','#c9ed60',A],['#726379','#d3bd92',W,R],
 ['#403b58','#77718a','#c7bdb0',I],['#641a39','#c32e35','#ff783c',A],
 ['#695476','#d8c8ac',W,'#91fffa'],['#411849','#863785','#dc79d9','#ff456f'],
 ['#174359','#368486','#9dd5c1',A],['#451738','#982036','#ee4843','#ffba32']][id]||['#433551','#775ca2','#ff98fe',I]
 const Y=-33+k-(king||demon?5:0),sides=[-1,1]
 if(spider){
 gem(0,-34+k,16,16,lo,mid)
 for(let j of sides){
 bar(0,-29+k,j*10,-42+k,4,D);bar(0,-41+k,j*8,-34+k,3,R)
 for(let t=0;t<4;t++){
 let x=j*(33-t*4+(t%2?k:-k)),y=-43+t*9+k*j*(t%2?-1:1)
 rod(j*6,-21,x,y,4,mid);rod(x,y,x+j*4,y+13,3,lo);spike(x+j*4,y+13,x-j*4,-2,2,hi)
 gem(x,y,2,2,B,A)
 }}
 gem(0,-18+k,14,10,lo,mid)
 for(let j of sides){for(let i=0;i<3;i++)gem(j*(3+i*4),-18+k-i*2,2,2,'#ae092d',eye)
 spike(j*6,-10+k,j*3,-2,3,W);spike(j*8,-27+k,j*11,-35+k,2,A)}
 gem(0,-28+k,3,4,B,A)
 }else{
 for(let j of sides){
 if(dragon||demon){
 const t=-49-k*(dragon?3:2)
 for(let i=0;i<23;i++){let b=Math.floor(13*Math.sin(i/22*Math.PI));box(j*(13+i),t+14-b,2,19+b-Math.round(Math.sin(i*.3)*4),lo)}
 rod(j*8,-23,j*26,t,3,mid);rod(j*26,t,j*36,-29,2,hi)
 for(let i of [16,26,35])bar(j*26,t,j*i,-17,2,mid)
 spike(j*26,t,j*30,t-6,2,W)
 }
 if(king)bar(j*9,Y+5,j*17,-7,10,'#622375')
 rod(j*5,-15,j*9,-5,bone?4:8,mid)
 gem(j*10,-4,6,3,lo,mid)
 for(let i=0;i<3;i++)box(j*10-4+i*3,-5,2,3,rock?hi:W)
 }
 gem(0,-19+k,rock?14:10,12,lo,mid)
 for(let i=0;i<3;i++)for(let j of sides)bar(j*2,-22+k+i*4,j*8,-24+k+i*4,2,bone?W:hi)
 box(-9,-13+k,19,4,D);gem(0,-11+k,3,2,B,A)
 for(let j of sides){
 const x=j*(rock?20:15)
 rod(j*9,-24+k,x,-13-k*j,6,lo)
 gem(x,-12-k*j,rock?8:5,rock?9:5,lo,mid)
 for(let i=-1;i<=1;i++)box(x+i*3,-12-k*j,2,4,hi)
 gem(j*13,-26+k,rock?9:6,rock?8:5,king?B:lo,king?A:mid)
 if(rock||demon)spike(j*15,-30+k,j*21,-39+k,3,hi)
 }
 if(rock||demon||king)gem(0,-20+k,4,5,lo,eye)
 if(!armed&&(id===0||bone)){
 rod(19,-6,22,Y-5,3,B)
 if(id===1){gem(22,Y-7,6,7,lo,mid);box(22,Y-13,5,13,W);bar(16,Y-1,26,Y-1,2,B)}
 else if(!king){spike(22,Y-5,24,Y-18,4,'#d3deed');bar(16,Y-2,27,Y-2,2,A)}
 else{gem(22,Y-7,5,6,B,eye);bar(16,Y,27,Y,2,A)}
 }
 for(let j of sides){
 if(!id||dragon)spike(j*10,Y,j*23,Y-8,5,mid)
 if(demon){rod(j*9,Y-6,j*16,Y-13,4,A);spike(j*16,Y-13,j*13,Y-23,3,W)}
 }
 gem(0,Y,rock?11:13,10,lo,mid)
 if(!id){bar(-10,Y-8,9,Y-8,4,'#bc3031');gem(-9,Y-7,2,2,B,A)}
 if(king||id===6){
 for(let j of [-1,0,1])spike(j*8,Y-9,j*10,Y-17+(j?2:-2),3,A)
 box(-11,Y-11,23,4,B);box(-11,Y-11,23,2,A);gem(0,Y-10,2,3,B,R)
 }
 for(let j of sides){
 oval(j*6,Y,4,bone?4:3,D);box(j*6-2,Y,4,2,eye);box(j*6-1,Y,1,2,W)
 bar(j*2,Y-2,j*10,Y-5,2,D)
 if(rock){bar(j*9,Y-8,j*6,Y-5,1,lo);box(j*11,Y+3,2,3,hi)}
 }
 if(rock)gem(0,Y-6,2,3,lo,eye)
 else{
 if(dragon){
 for(let j of sides){
 spike(j*10,Y+2,j*20,Y+6,3,hi);spike(j*9,Y-5,j*14,Y-13,3,A)
 bar(j*4,Y-3,j*11,Y-6,2,hi)
 }
 gem(0,Y+7,10,6,lo,mid)
 for(let j of sides){box(j*5-1,Y+4,3,2,D);spike(j*6,Y+10,j*5,Y+15,1,W)}
 spike(0,Y-9,0,Y-18,3,hi)
 }
 box(-7,Y+6,15,4,D)
 for(let j=-5;j<=5;j+=2)box(j,Y+6,bone?1:2,bone?3:1,W)
 for(let j of sides){box(j*2,Y+3,2,2,D);if(!bone)spike(j*6,Y+8,j*7,Y+4,1,W)}
 }
 }

 // Directional glints, armor, and species-specific silhouettes.
 if(spider){
 for(let j of sides){
 for(let i=0;i<4;i++){let x=j*(33-i*4),y=-43+i*9+k*j
 bar(x,y+4,x+j*2,y+9,2,hi);box(x-1,y-2,2,1,W)}
 bar(j*4,-41+k,j*9,-37+k,2,'#ff93e6')
 spike(j*10,-34+k,j*16,-44+k,2,A)
 bar(j*6,-11+k,j*5,-6,2,'#d5bbf0')
 }
 gem(0,-43+k,3,4,B,A);gem(0,-38+k,2,2,D,R)
 }else{
 for(let j of sides){
 const q=j*13,t=-26+k
 bar(q-3,t-3,q+1,t-4,1,W)
 if(rock){
 for(let [u,v] of [[j*20,-12-k*j],[q,t]]){
 bar(u-5,v-3,u-1,v-6,2,hi);bar(u-1,v-6,u+3,v-5,1,W)
 bar(u+1,v-4,u-2,v,2,D);bar(u-2,v,u+1,v+2,1,eye)
 box(u-1,v,1,2,W);box(u+3,v+3,3,1,lo)
 }
 if(id===6){bar(q-5,t+1,q+4,t+1,2,B);bar(q-5,t,q+4,t,1,A);gem(q,t,2,2,B,eye)}
 else {spike(q,t-6,q+j*4,t-16,3,'#378faa');bar(q,t-7,q+j*3,t-15,1,I)}
 }
 if(bone){
 bar(j*3,Y+4,j*9,Y+4,1,'#977456')
 for(let n=0;n<3;n++)box(j*(n*2+2),Y+7,1,2,W)
 if(king){bar(q-4,t,q+4,t,1,W);gem(q,t+2,2,2,B,'#33e4ef');bar(j*8,Y-10,j*10,Y-14,1,W)}
 }
 if(dragon||demon){
 const top=-49-k
 bar(j*15,-28,j*26,top,1,hi);bar(j*26,top,j*35,-30,1,W)
 for(let m of [20,30])bar(j*26,top+2,j*m,-27,1,'#ff7860')
 }
 if(dragon){
 for(let n=0;n<3;n++){let a=j*(11+n*2),b=Y+1+n*3
 bar(a,b,a+j*4,b-2,2,lo);bar(a,b-1,a+j*3,b-3,1,hi)}
 bar(j*2,Y-6,j*9,Y-9,1,A);box(j*5,Y+3,2,1,W)
 }
 if(demon){
 rod(j*11,Y-7,j*19,Y-12,4,'#612340');rod(j*19,Y-12,j*20,Y-20,3,'#a43a39')
 spike(j*20,Y-20,j*15,Y-25,2,A)
 for(let a=0;a<3;a++)bar(j*(14+a*2),-11-k*j,j*(13+a*2),-6-k*j,1,A)
 spike(q,t-1,q+j*9,t-7,3,D);bar(q,t-2,q+j*8,t-7,1,A)
 bar(j*3,Y+5,j*9,Y+3,1,R)
 }
 }
 if(!id){
 bar(-11,Y-7,8,Y-9,1,'#ff9360');bar(-12,Y-4,-17,Y-6,2,'#d97d51')
 gem(-15,Y-2,1,2,B,A);box(3,Y+4,4,1,hi)
 bar(-8,-22+k,6,-13+k,3,'#64352b');bar(-8,-23+k,6,-14+k,1,'#e29653')
 gem(-15,-13+k,7,8,B,'#9a4830');bar(-19,-17+k,-19,-10+k,1,A);gem(-15,-13+k,3,3,D,hi)
 }
 if(id===1){bar(-5,Y-9,-2,Y-7,1,lo);bar(-2,Y-7,-4,Y-4,1,lo);box(-3,Y-6,3,1,lo)}
 if(king){gem(-16,-13+k,7,8,B,'#52265e');bar(-16,-19+k,-16,-7+k,2,A);bar(-21,-14+k,-11,-14+k,2,A);gem(-16,-14+k,2,3,D,I)}
 if(demon){gem(0,Y-7,3,4,D,R);box(-1,Y-9,2,5,A);spike(0,Y+9,0,Y+15,2,D)}
 }
 for(const d of [-1,1]){
 if(rock||dragon){bar(7*d,Y-5,11*d,Y-10,2,lo);bar(8*d,Y-6,11*d,Y-10,1,hi)}
 if(spider)gem(d*6,Y-3,2,2,lo,eye)
 if(bone||king)box(d*6,-18+k,2,2,A)
 if(demon)bar(d*9,Y-3,d*13,Y-7,1,hi)
 }
 bestiary402.set(key,cv)
 }
 ctx.save();ctx.imageSmoothingEnabled=false
 if(z>2&&s.f?.legend4){ctx.shadowColor=gold;ctx.shadowBlur=12}
 if(z>2){ctx.save();ctx.translate(x*2,0);ctx.scale(-1,1)}
 ctx.drawImage(bestiary402.get(key),x-w*.625,y-w*66/64,w*1.25,w*68/64)
 if(z>2)ctx.restore()
 if(armed)armed404(id,x,y,w,attack)
 ctx.restore()
}
// Presentation only. All poses use the existing hit clock.
function strike404(id,u,boss,origin,dest){
 if(u>=.85)return
 const t=Math.min(1,u/.31),wave=Math.sin(Math.PI*t),fade=Math.min(1,(.85-u)*4)
 const steel='#b1e2ef',bone='#fff0c3',ember='#ff6424',voidRed='#e72049',dark='#231528'
 function line(a,b,x,y,c,w=1){ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x,y);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
 function dot(x,y,r,c){rect(x-r,y-r,2*r,2*r,c)}
 ctx.save();ctx.globalAlpha*=fade
 if(id===3){
 const end=origin-12-(origin-dest-9)*t
 const mouth=origin-3,level=128+Math.sin(u*15)*2
 for(let j=0;j<3;j++){
 const points=[]
 for(let dir of [-1,1])for(let n=0;n<=16;n++){
 let v=dir<0?n/16:1-n/16
 points.push([mouth+(end-mouth)*v,level+(139-level)*v+dir*(2+v*(18-j*5))*(.82+.18*Math.sin(v*21-u*48))+Math.sin(v*17-u*32)*2])
 }
 polygon(points,[voidRed,ember,'#ffdf52'][j])
 }
 for(let j=0;j<26;j++){
 const v=(u*2.8+j*.381)%1
 dot(mouth+(end-mouth)*v,level+v*(13+Math.sin(j*7)*22)-v*v*(j%4)*4,1+j%3,j%2?'#ff9e20':'#fff392')
 }
 if(t===1)for(let j=0;j<9;j++){let h=(u*80+j*11)%30;rect(dest-14+j*3,154-h,2,5,j%2?ember:gold)}
 }else if(id===5){
 const x=origin-12+(dest-origin+12)*t,y=143-wave*13
 for(let j of [-1,0,1])line(origin-8,148,x,y+j*6,j?'#d5c6ed':'#a0ff62',1.4)
 for(let i=0;i<8;i++){
 const pt=(n,r)=>[x+Math.cos(n*Math.PI/4)*r*t,y+Math.sin(n*Math.PI/4)*r*t]
 line(x,y,...pt(i,23),cream,1)
 for(let r of [9,17])line(...pt(i,r),...pt(i+1,r),'#e7d4ff')
 }
 dot(x,y,4,'#8bce32');dot(x-1,y-1,2,'#e0ff99')
 }else if(id===2||id===6){
 const hue=id===2?'#72dfff':'#ffda63'
 for(let j=0;j<8;j++){
 let p=(u-j*.039)/.44
 if(p<0||p>1)continue
 let x=origin-24-j*12,h=Math.sin(Math.PI*p)*(id===2?15:29)
 polygon([[x-8,166],[x-5,164-h*.55],[x-9,164-h],[x+5,166-h*.64],[x+7,166]],id===2?'#524765':'#297573')
 polygon([[x-8,166],[x-9,164-h],[x,164-h*.5]],hue)
 dot(x-3,156-h,1.6,hue)
 }
 }else if(id===4){
 let x=origin-31+(dest-origin+31)*t,y=103+34*t
 for(let j=0;j<13;j++)dot(x+j*2,y+Math.sin(u*25+j*.6)*5,3-j*.16,j%2?'#65eada':'#846cff')
 rect(x-8,y-7,16,12,bone);rect(x-5,y+5,10,4,bone)
 for(let j of [-5,2]){rect(x+j,y-2,4,4,dark);rect(x+j,y,3,2,'#2caf99')}
 }else if(id===7){
 for(let j of [-1,0,1]){
 const x=dest+j*13+8,y=112
 const p=[[x+18,y],[x+11,y+23],[x+17,y+20],[x-10,y+50],[x,y+28],[x-8,y+30]]
 polygon(p,'#711239');line(x+16,y+2,x+6,y+24,voidRed,5);line(x+6,y+24,x-10*t,y+24+26*t,ember,3)
 line(x+15,y+5,x-7*t,y+16+26*t,'#fff094')
 }
 }else if(id===0||id===1){
 for(let j=0;j<3;j++){
 const x=dest+2+j*5,y=137+j*4
 line(x+23*(1-t),y-(id?13:2),x+7,y,id?bone:steel,1.3)
 }
 }
 ctx.restore()
}
function armed404(id,x,y,w,u){
 const p=Math.min(1,u/.44),swing=Math.sin(Math.PI*p)
 ctx.save();ctx.translate(x-w*.245,y-w*.19);ctx.scale(w/64,w/64)
 ctx.rotate(-.12-swing*(id===0?1.23:1.40))
 const h=id===0?34:29
 rect(-3,-h,6,h+9,'#1c1625');rect(-2,-h,4,h+8,'#ab6532');rect(-1,-h,1,h+6,'#ffd181')
 if(id===0){
 polygon([[-6,-h],[0,-h-16],[6,-h],[0,-h+3]],'#243044')
 polygon([[-4,-h],[0,-h-13],[4,-h],[0,-h+2]],'#91a5c7')
 polygon([[-4,-h],[0,-h-13],[0,-h+2]],'#eeffff')
 rect(-4,1-h,8,3,'#d3432f');rect(-3,4-h,6,1,gold)
 }else{
 rect(-7,-h-8,14,11,'#503c40');rect(-6,-h-7,12,9,'#e1c18f')
 for(let j of [-5,1]){rect(j,-h-10,5,6,'#fff5d3');rect(j,-h+1,5,5,'#fff5d3')}
 }
 rect(-5,-4,10,8,'#241927');rect(-4,-3,8,5,id===0?'#90bf49':cream)
 ctx.restore()
}

