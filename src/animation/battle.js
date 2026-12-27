const metals450=['#c78250','#80d6ff','#d697ff','#ffd358','#71ffe2']
function gear450(player){
 let a=player.worn||[],key=[0,1,2,3,4].map(i=>i<2&&a[i]>=0?tier(a[i]):0)
 for(let piece of player.pack||[])if(piece.on)key[piece.slot]=Math.max(key[piece.slot],piece.rank+1)
 return key
}
function plate450(g,worn,x,y){
 let c=metals450[worn[1]-1],h=metals450[worn[2]-1]
 const dot=(a,b,w,k)=>{g.fillStyle=k;g.fillRect(Math.round(a),Math.round(b),w,2)}
 if(c){
 for(let j=0;j<5;j++){dot(x+j-6,y-3+j,3,c);dot(x+4-j,y-3+j,3,c)}
 dot(x-1,y+1,3,'#fffce1')
 }
 if(h){dot(x-6,y-29,13,h);dot(x-2,y-31,5,h);dot(x,y-32,2,'#fffad1')}
 if(worn[4]){dot(x-2,y-5,5,'#251b38');dot(x-1,y-5,3,metals450[worn[4]-1])}
}
function impact450(f,e,u,dir,i){
 if(!e||still420()||i!==e.to||!e.damage||u>.56)return 0
 const kick=Math.sin(Math.PI*Math.min(1,u/.56))*(1-u)
 return -dir*kick*(e.critical?16:e.special?11:6)
}
function entry450(f,t){
 const p=still420()?1:Math.min(1,Math.max(0,(performance.now()-battleStart36)/640))
 if(p<1){
 rect(-45,-98,390,80*(1-p),'#080915')
 rect(-45,328-80*(1-p),390,80,'#080915')
 for(let j=0;j<8;j++)disk420(144,146,8+j*p*11,2+j*p*2.8,'#ffe28912')
 }
 if(f.boss){
 const fire=['#f4a133','#e99b93','#93d5ff','#ff6b22','#82e5ff','#dc77ff','#85ffce','#ec3661'][f.species]||gold
 for(let j=0;j<24;j++){
 const p=(j*.083+(still420()?0:t*.32))%1
 const x=(j%2?257:31)+Math.sin(j*7+p*3)*9
 rect(x,175-p*114,1.7,2.2,fire)
 }
 }
}
function finale450(win,v){
 if(win<0)return
 const c=colors[win]
 for(let j of [-1,1]){
 let x=144+j*74
 rect(x-13,68,26,56,c)
 polygon([[x-13,124],[x+13,124],[x,136]],c)
 rect(x-15,67,30,3,gold)
 ctx.textAlign='center';ctx.fillStyle=cream;ctx.font='bold 17px Georgia';ctx.fillText('♛',x,103)
 }
 if(s.p.length===2){
 const other=1-win
 ctx.save();ctx.globalAlpha=.69
 const sheet=sheet4(s.p[other].role,5)
 if(sheet)ctx.drawImage(sheet,Math.floor(v*7)*80,0,80,72,178,103,44,40)
 ctx.restore()
 }
}
let lastContact450=''
function contact450(f,e,u){
 if(!e||u<.22||u>.55||lastContact450===s.uid+'-'+f.last)return
 lastContact450=s.uid+'-'+f.last
 if(e.damage===0)return
 noiseHit362(e.critical?1700:580,.095,e.critical?.115:.055)
 if(!e.after)effect(156,38,.55,'triangle')
}
function menu450(t){
 if(still420())return
 ctx.save()
 for(let j=0;j<22;j++){
 let y=178-(t*4+j*17)%148
 ctx.globalAlpha=.32+.25*Math.sin(t+j)
 disk420(16+j*53%260+Math.sin(t+j)*5,y,1,1.4,j%3?'#ffda82':'#90f8ff')
 }
 ctx.restore()
}

