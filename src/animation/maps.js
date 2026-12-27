const mapsArt450=[42,49,50,51,52,53,54]
const artFor450=m=>pictures[mapsArt450[m]]?.naturalWidth?pictures[mapsArt450[m]]:pictures[42]
function background420(){return artFor450(s.cfg.map)}
function preview450(){
 const wrap=document.createElement('div');wrap.className='regions450'
 for(let i=0;i<maps.length;i++){
 const b=document.createElement('button')
 b.type='button';b.textContent=maps[i];b.setAttribute?.('aria-pressed',String(i===config.map))
 b.prepend(picture(mapsArt450[i],'vista450'))
 b.onclick=()=>{config.map=i;show()}
 wrap.append(b)
 }
 $('actions').append(wrap)
}
function flag450(x,y,o,t){
 let pole=x+5.3,top=y-13-o.l*1.9
 const w=still420()?0:Math.sin(t*2+x)
 rect(pole-.5,top,1.2,y-top-3,'#342222')
 rect(pole,top,.46,y-top-3,'#ffdf9b')
 disk420(pole,top,.95,.95,'#ffc04e')
 for(let k of [1,0]){
 let l=pole+.3,r=l+5.4+k,a=top+.9-.35*k
 polygon([[l,a],[r,a+w],[r-1.35,a+2.1+w],[r,a+4+w+k],[l,a+4+k]],k?'#331c1c':colors[o.i])
 }
 rect(pole+1.1,top+2,1.4,1.3,cream)
}
function rim450(i,front,right){
 const m=s.cfg.map
 const base=['#859041','#c78330','#804038','#359c8c','#e74917','#9eeaff','#d49847'][m]
 for(let edge of [front,right]){
 const spot=(a,b,w,h,c)=>polygon([edge(a,b),edge(a+w,b),edge(a+w,b+h),edge(a,b+h),edge(a,b+h)],c)
 for(let j=0;j<4;j++){
 const u=.1+.2*j,v=.83+.07*Math.sin(i*3+j)
 spot(u,v,.13,.11,'#211b2580')
 spot(u,v,.095,.055,base)
 if((i+j)%3===0)spot(u+.02,v+.035,.036,.11,'#ffe8b999')
 }
 }
}
function regionFX450(t){
 const m=s.cfg.map
 if(still420())t=0
 if(!m)return
 ctx.save()
 if(m===5){
 for(let j=0;j<82;j++){
 const x=j*4-18,y=-50+Math.sin(t*.25+j*.11)*7
 rect(x,-72,4,y+72,j%3?'#46ffc129':'#73adff23')
 }
 }
 if(m===6)for(let j=0;j<22;j++){
 let x=(t*18+j*97)%400-60,y=j*17-65+Math.sin(j+t)*2
 rect(x,y,22+j%7,.55,'#ffdb9294')
 }
 for(let j=0;j<22;j++){
 const p=(j*.217+t*.11)%1,x=j*109%310-10,y=(j*53)%325-44
 if(m===1){if(j<10)rect(x*.29,-44+j*3+Math.sin(t+j)*.6,4+p*5,.52,'#fff8cb9c')}
 if(m===2||m===4){ctx.globalAlpha=1-p;disk420(x+Math.sin(t+j)*2,y-p*40,.9,1.5,'#ffc048')}
 if(m===3){let a=x+Math.sin(t+j)*5,b=y+Math.cos(t*.7+j)*7
 disk420(a,b,3.4,3.4,'#4dfce733');disk420(a,b,.86,.86,'#fffac4')}
 }
 ctx.restore()
}
function soundscape450(m){
 if(m===1){noiseHit362(970,.76,.04,.27);effect(1140,720,.19,'sine',.49)}
 if(m===2){effect(104,47,.63,'triangle');noiseHit362(270,.64,.05,.11)}
 if(m===3){effect(1760,2115,.2,'sine');effect(2340,1910,.18,'sine',.31)}
 if(m===4)for(let j=0;j<5;j++)noiseHit362(450+j*303,.09,.05,j*.17)
 if(m===5){noiseHit362(2400,.15,.042);effect(960,199,.27,'triangle',.13)}
 if(m===6){noiseHit362(1550,.91,.033,.27);noiseHit362(870,.69,.044,.96)}
}

