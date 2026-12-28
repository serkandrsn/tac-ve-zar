function drawPose4(g,r,m,n,worn=[]){
 const f=n/frames4[m],v=n/(frames4[m]-1),a=f*Math.PI*2
 const stride=m===1||m===2,run=m===2,cast=m===6,win=m===7
 const swing=m===3?[1,4,6].includes(r)?[0,.18,.32,.3,.19,-.4,-.24,.08,.11,0][n]:[2,5,7,9].includes(r)?[0,-.14,-.28,-.45,-.55,.12,.74,.72,.41,.2][n]:[0,-.3,-.65,-.88,-.42,.45,1,.91,.55,.14][n]:0
 const fall=m===5?v*v*(3-2*v):0,hit=m===4?[.35,1,.6,.17][n]:0
 const lift=win?Math.sin(Math.PI*v)*6:cast?Math.sin(Math.PI*v)*5:stride?Math.abs(Math.sin(a))*(run?4:2):1+Math.sin(a)
 const X=34+(run?4:0)+swing*5-hit*5-fall*6,Y=43-lift+fall*12
 const dark='#170f25',steel='#89a2bb',white='#fff6df',gold='#ffbd45',skin='#ffc28a',c=tint4[r],light=hues36[r]
 function box(x,y,w,h,k){g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),w,h)}
 function stroke(x,y,u,w,k,s=1){
 const len=Math.max(1,Math.ceil(Math.hypot(u-x,w-y)))
 for(let j=0;j<=len;j++)box(x+(u-x)*j/len-s/2,y+(w-y)*j/len-s/2,s,s,k)
 }
 function rod(x,y,u,w,k,s=3){stroke(x,y,u,w,dark,s+2);stroke(x,y,u,w,k,s)}
 function orb(x,y,z,k){for(let j=-z;j<=z;j++){let t=Math.round(Math.sqrt(z*z-j*j));box(x-t,y+j,t*2+1,1,k)}}
 function jewel(x,y,z,k){orb(x,y,z+1,dark);orb(x,y,z,k);box(x-1,y-1,2,2,white)}
 const cloth=[2,6,7,9].includes(r),helm=[0,1,8,10].includes(r)
 // Trailing cloth with independent hem and trim.
 for(let j=0;j<20;j++){
 let w=5+j*.72,tx=X-6-j*(run?.63:.37),ty=Y-9+j*(run?.48:1)+Math.sin(a+j*.3)*2
 stroke(tx,ty,tx-w*.48,ty+2,dark,5);stroke(tx,ty,tx-w*.48,ty+2,c,3)
 box(tx-w*.48,ty+1,2,2,j%5?gold:white)
 }
 for(let side of [-1,1]){
 const q=stride?Math.sin(a+.13*Math.sin(a*2))*side:0
 let foot=X+side*(5+swing*2)+q*(run?10:6)-fall*14,base=63-Math.max(0,Math.cos(a)*side)*(stride?(run?9:5):0)-(cast||win?lift:0)
 let knee=X+side*4+q*(run?6:4)+Math.max(0,63-base)*.75
 rod(X+side*3,Y+3,knee,Y+10,'#553648',5)
 rod(knee,Y+10,foot,base-2,helm?steel:'#603925',5)
 box(foot-3,base-3,10,5,dark);box(foot-2,base-3,7,3,'#975334');box(foot-2,base-3,4,1,gold)
 jewel(knee,Y+10,2,helm?white:gold)
 }
 for(let j=0;j<(cloth?24:17);j++){
 const w=Math.round(j<5?9:j<13?7:7+(j-12)*.45)
 box(X-w-1,Y-10+j,2*w+2,1,dark);box(X-w,Y-10+j,2*w,1,helm?steel:c)
 box(X-w,Y-10+j,4,1,'#211c4877');box(X+3,Y-10+j,2,1,j%4?gold:white)
 if(j===12||j===15||j===23)box(X-w,Y-10+j,2*w,1,gold)
 }
 jewel(X,Y+3,2,light)
 let hx=X+1+(run?2:0)-hit*2-fall*8,hy=Y-18+hit*2+fall*8
 orb(hx,hy,11,dark);orb(hx,hy,10,helm?steel:c)
 box(hx-4,hy-3,14,10,dark);box(hx-3,hy-2,12,8,skin);box(hx-3,hy-2,12,2,'#c77755')
 for(let x of [0,6]){box(hx+x,hy,2,m===5||m===4?1:4,dark);if(m!==5&&m!==4)box(hx+x,hy,1,1,white)}
 if(r===4||r===6)box(hx-4,hy+3,14,4,c)
 if(r===10||r===7)for(let j=-4;j<=7;j++)box(hx+j,hy+4,1,9-Math.abs(j-2),r===10?'#cf5a22':'#854220')
 if([0,3,5].includes(r)){
 let x=hx-2,y=hy-10
 for(let j=1;j<=13;j++){let b=y-5*Math.sin(j*.26)+Math.cos(j*.3+a)*1.6;orb(x-j,b,3,dark);orb(x-j,b,2,r===3?'#99d86c':c);box(x-j,b-2,1,1,light)}
 }
 if(r===2||r===6||r===9){
 for(let j=0;j<13;j++){let l=hx-j*.45;box(l-j,hy-17+j,2*j+3,2,dark);box(l-j+1,hy-17+j,2*j+1,1,c)}
 rod(hx-14,hy-5,hx+13,hy-6,gold,2)
 }
 if([7,8,10].includes(r))for(let side of [-1,1]){
 rod(hx+side*5,hy-5,hx+side*13,hy-11,r===8?gold:white,3)
 rod(hx+side*13,hy-11,hx+side*12,hy-16,gold,2)
 }
 if(r===11)for(let j of [-3,5])jewel(hx+j,hy-6,3,'#49d3ff')
 else{stroke(hx-7,hy-5,hx+9,hy-5,gold,2);jewel(hx+2,hy-6,2,light)}
 if(r===2||r===9){
 for(let j=0;j<5;j++)stroke(hx-8-j,hy+1+j,hx-13+j,hy+13+j,white,2)
 stroke(hx-11,hy+6,hx-15,hy+11,steel,1)
 if(r===2){stroke(hx-14,hy-6,hx-4,hy-16,c,4);stroke(hx-16,hy-6,hx-3,hy-7,gold,2);box(hx-6,hy-13,2,2,gold)}
}
if(r===0||r===3||r===5){
 for(let j=0;j<4;j++)stroke(hx-16,hy-10+j,hx-6,hy-14+j,r===3?'#76b74f':c,3)
 stroke(hx-16,hy-11,hx-7,hy-15,light,1)
}
if(r===0||r===1){for(let j=0;j<4;j++)box(hx-3+j*3,hy-10,1,4,dark)
 stroke(hx-7,hy-10,hx+2,hy-12,white,1)}
if(r===5){for(let j=0;j<3;j++){stroke(X-11-j*2,Y-7,X-15-j*2,Y-18,gold,1);box(X-16-j*2,Y-19,3,4,white)}}

 const trim=['#ff8349','#86dfff','#99caff','#9fee86','#bb97ff','#a2ed66','#93ffd9','#97e345','#ff6d53','#fff6bb','#71dcff','#57ffcc'][r]
 stroke(hx-9,hy-3,hx-8,hy+3,'#1a112977',2)
 stroke(hx-2,hy+5,hx+6,hy+5,'#b845414d',1)
 for(let side of [-1,1]){
 let l=hx+side*8
 if(r===0){rod(l,hy-7,l+side*6,hy-10,white,3);rod(l+side*6,hy-10,l+side*7,hy-15,gold,2)}
 if(r===1){for(let j=0;j<3;j++)rod(l,hy-4+j*2,l+side*(6-j),hy-9+j*3,white,1);box(hx+3,hy-4,2,6,steel)}
 if(r===4||r===6){stroke(l,hy+2,hx+2,hy+7,dark,2);stroke(l,hy+2,hx+2,hy+6,trim,1);box(hx+3+side*3,hy,2,1,trim)}
 if(r===7){rod(l,hy-9,l+side*2,hy-18,'#bc784a',2);orb(l+side*5,hy-14,2,trim)}
 if(r===8){for(let j=0;j<3;j++)stroke(l,hy+j*3,l+side*4,hy+j*3+1,j===0?gold:trim,2)}
 if(r===10){rod(hx+side*4,hy+5,hx+side*6,hy+12,'#db6b2e',3);box(hx+side*6-1,hy+10,3,2,gold)}
 if(r===11){jewel(hx+3+side*4,hy,3,trim);box(hx+side*4,hy-2,2,1,white)}
 if(cloth)stroke(X+side*3,Y+6,X+side*6,Y+10,trim,1)
 }
 if(r===2||r===9){jewel(hx-4,hy-11,2,trim);box(hx-12,hy-7,2,2,white);if(r===9){box(hx-5,hy-19,2,7,gold);box(hx-7,hy-17,6,2,gold)}}
 if(r===3||r===5){rod(hx-8,hy-8,hx-16,hy-17,trim,3);stroke(hx-8,hy-8,hx-16,hy-17,white,1);jewel(hx-8,hy-8,2,gold)}
 if(r===6){orb(hx+1,hy-8,4,dark);orb(hx+1,hy-8,3,white);for(let j of [-1,2])box(hx+j,hy-9,1,2,dark)}
 if(r===0)stroke(hx+6,hy+3,hx+4,hy+6,'#a33822',1)

 // Class-specific embroidery and hair highlights follow the existing joints.
 for(let j of [-1,1]){
 const t=X+j*5
 stroke(t,Y-4,t-j*2,Y-1,trim,1)
 box(t,Y+1,1,1,white)
 if(cloth){stroke(t,Y+7,t+j*3,Y+11,gold,1);box(t+j*2,Y+10,2,1,white)}
 if(r===8){stroke(hx+j*3,hy-8,hx+j*7,hy-13,gold,2);box(hx+j*7,hy-14,2,1,white)}
 if(r===1||r===0){box(hx+j*6,hy-8,2,1,white);box(hx+j*7,hy-7,1,2,light)}
 if(r===10||r===7)stroke(hx+2+j*2,hy+5,hx+2+j*3,hy+9,r===7?'#d8873c':'#ffa948',1)
 }
 if(r===5||r===3||r===4){stroke(hx-9,hy-4,hx-6,hy-8,trim,2);stroke(hx-10,hy-1,hx-8,hy-5,light,1)}
 if(r===2||r===9||r===6){box(hx-9,hy-10,2,1,gold);box(hx+1,hy-12,1,2,white);box(hx+3,hy-10,1,1,gold)}
 if(helm){box(hx-7,hy-3,3,9,steel);box(hx-7,hy-2,1,7,white)}
 for(let side of [-1,1]){
 if(side===1){plate450(g,worn,X,Y);if(worn[1]){const steel=metals450[worn[1]-1];for(const d of [-1,1]){box(X+d*8-3,Y-9,7,4,steel);box(X+d*8-2,Y-9,4,1,white)}if(worn[1]>=3)jewel(X,Y-3,2,steel)}}
 const front=side===1,up=cast||win?Math.sin(v*2.6)*12+4:0
 let hand=X+side*10+(front?7*swing:0)+(stride?side*Math.sin(a)*7:0)
 let y=Y-2-up+(front?swing*5:0)+Math.cos(a)*1.4
 if(r===5){hand=front?X+14:X-4-6*Math.max(0,-swing);y=Y-7-up}
 const elbow=X+side*10-2,Y2=Y-1-up*.55
 rod(X+side*5,Y-9,elbow,Y2,c,5);rod(elbow,Y2,hand,y,steel,4)
 jewel(X+side*7,Y-9,4,helm?steel:c);
 for(let j=0;j<3;j++)box(X+side*7-2+j*2,Y-8,1,2,trim)
 stroke(elbow-1,Y2-1,hand-1,y-1,white,1);
 stroke(X+side*7-2,Y-12,X+side*7+2,Y-12,gold,1)
 if(!front&&r===3){jewel(hand,y+3,5,'#ad5e25');box(hand-4,y-2,9,2,gold);box(hand-1,y+1,3,4,gold)}
 if(!front&&r===1){jewel(hand,y,9,gold);orb(hand,y,7,c);jewel(hand,y,3,white)}
 if(front||r===4||r===11){
 const ang=front?.32+swing*1.06+(stride?.18*Math.sin(a):0):-.57
 const tip=hand+Math.sin(ang)*20,ty=y-Math.cos(ang)*20
 if(r===5){
 for(let j of [-1,1]){rod(hand+3,y,hand-2,y+j*14,gold,2);stroke(hand-2,y+j*14,X-4-6*Math.max(0,-swing),y,white)}
 if(swing<.5){stroke(X-7,y,hand+9,y,white);box(hand+8,y-1,3,3,gold)}
 }else if(r===11){box(hand-1,y-9,3,6,white);jewel(hand,y-4,4,front?'#39eab8':'#f667cb')}
 else if([0,1,4,8].includes(r)){
 const len=r===4?.61:1
 let x=hand+(tip-hand)*len,b=y+(ty-y)*len
 rod(hand,y,x,b,steel,r===8?2:4);stroke(hand+1,y,x+1,b,white,1)
 rod(hand-4,y-4,hand+5,y-3,gold,2)
 }else{
 rod(hand-3,y+8,tip,ty,'#965331',2)
 if(r===10){rod(tip-6,ty+4,tip+6,ty+2,steel,6);stroke(tip+7,ty-2,tip+7,ty+6,white,2)}
 else if(r===3){jewel(tip,ty,4,gold);orb(tip,ty,2,dark)}
 else if(r===6){jewel(tip,ty,5,white);for(let l of [-2,2])box(tip+l-1,ty,2,2,dark)}
 else{jewel(tip,ty,5,gold);jewel(tip,ty,3,light);if(r===7)rod(tip,ty,tip+6,ty-5,'#92d051',2)}
 }
 }
 if(front&&worn[0]){
 const ang450=.32+swing*1.06+(stride?.18*Math.sin(a):0),tip=hand+Math.sin(ang450)*20,ty=y-Math.cos(ang450)*20;let tone=metals450[worn[0]-1]
 if([0,4,8].includes(r))stroke(hand,y,hand+(tip-hand)*.75,y+(ty-y)*.75,tone,1)
 else jewel(tip,ty,2,tone)
 if(worn[0]>=3){stroke(hand-4,y+1,hand+4,y-2,tone,2);if(worn[0]===5)jewel(tip,ty,2,'#fc7eff')}
 }
 jewel(hand,y,2,worn[3]?metals450[worn[3]-1]:skin);if(front)box(hand-1,y-1,2,1,white)
 }
 if(cast||win)for(let i=0;i<8;i++){let b=i*.785+a;box(37+Math.cos(b)*31,38+Math.sin(b)*28,2,2,i%2?gold:light)}
}
function sheet4(r,m,worn=[]){
 const key=(r*8+m)+'-'+worn.join('')
 if(atlas4.has(key))return atlas4.get(key)
 if(atlas4.size>=32)atlas4.delete(atlas4.keys().next().value)
 const cv=document.createElement('canvas');cv.width=80*frames4[m];cv.height=72
 const g=cv.getContext('2d')
 if(!g?.translate)return null
 for(let i=0;i<frames4[m];i++){g.save();g.translate(i*80,0);g.beginPath();g.rect(0,0,80,72);g.clip();drawPose4(g,r,m,i,worn);g.restore()}
 atlas4.set(key,cv);return cv
}
function hero(x,y,i,z,player=s.p[i],walk=0,phase=null,face=null){
 const r=player.role<0?i%2*2:player.role,now=Date.now()+clockDelta
 let size=({1:18,2:28,4:75,5:115})[z],m=0,p=(now/850+i*.28)%1
 const f=s.f,e=s.history?.[0]
 if(phase!==null){m=s.die>=4?2:1;p=phase}
 else if(s.phase==='end'&&s.winner===i)m=7
 else if(f&&z===4){
 const t=Math.max(0,now-f.last)*s.speed
 if(!(i===s.t?f.x:f.y)){m=5;p=Math.min(1,t/800)}
 else if(f.ultimateAt&&i===s.t&&now-f.ultimateAt<1300){m=6;p=(now-f.ultimateAt)/1300}
 else if(e&&e.from===i&&t<790){m=e.special?6:3;p=t/790}
 else if(e&&e.to===i&&t<420){m=4;p=t/420}
 else if(!f.x||!f.y)m=7
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)p=m===5?1:.5
 const cv=sheet4(r,m,gear450(player)),n=Math.max(0,Math.min(frames4[m]-1,Math.floor(p*frames4[m])))
 shade(x,y,size*.29)
 if(!cv){stamp(art36(r,i),x,y,size);return}
 ctx.save();ctx.translate(x,y)
 if(face??(s.f?i!==s.t:!!(i%2)))ctx.scale(-1,1)
 const hue=(player.look4?.skin||0)*75+(i>=2?-70:0)
 if(hue)ctx.filter='hue-rotate('+hue+'deg)'
 ctx.drawImage(cv,n*80,0,80,72,-size*.47,-size*.91,size*80/72,size)
 ctx.restore()
 if(player.pack&&z>=2){
 const gear=gear450(player),rare=gear.includes(5),scale=size/72
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale)
 if(rare){ctx.strokeStyle='#ff98f2';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,-3,22,5,0,0,7);ctx.stroke();for(let a=0;a<6;a++){const u=still420()?a/6:(now/1400+a/6)%1;rect(Math.cos(a*2)*21,-4-49*u,2,3,'#fed8ff')}}
 if(player.pet>=0&&m!==5&&z!==5){const lv=pet500(player),c=['#bfd7ec','#ff9947','#d96e37'][player.pet],h=still420()?0:Math.sin(now/170)*2;ctx.translate(-24,-10+h);ctx.scale(.7+lv*.14,.7+lv*.14);for(const d of [-1,1]){rect(d*6-2,-8,4,9,c);if(player.pet===1)rect(d*10-4,-4+h,9,4,c)}rect(-7,-4,14,11,c);rect(-4,0,2,3,'#120d24');rect(2,0,2,3,'#120d24');rect(-2,4,4,2,'#fff3c2');if(lv>1)rect(-7,7,14,2,lv===3?gold:'#78e1ff');if(lv===3)rect(-2,-9,4,5,gold)}
 ctx.restore()}
 rect(x-size*.12,y,size*.24,1.5,colors[i])
}

