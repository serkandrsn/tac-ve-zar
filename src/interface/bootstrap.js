
const $=id=>document.getElementById(id);const surface36=document.querySelector('#board401');let ctx=surface36.getContext('2d'),colors=['#268ffc','#e34742','#35c28f','#bb83fc'],gold='#ffc346',ink='#182838',cream='#fff1bc'
let s=game(),mode='',token='',code='',me=-1,rev=-1,locked=false

const mobile362=matchMedia('(max-width:850px), (pointer:coarse)')
let res362=0,deck362=null
function setRes362(){
 const scale=low500?(mobile362.matches?1:2):mobile362.matches?2:3
 if(scale===res362)return
 res362=scale;deck362=null
 const board=surface36
 board.width=324*scale;board.height=378*scale
 ctx.scale(scale,scale);ctx.translate(18,72);ctx.imageSmoothingEnabled=false
}
setRes362()
mobile362.addEventListener?.('change',setRes362)

const files=["data:image/png;base64,{{binary:images/art-01.png}}","data:image/png;base64,{{binary:images/art-02.png}}","data:image/png;base64,{{binary:images/art-03.png}}","","data:image/png;base64,{{binary:images/art-04.png}}","data:image/png;base64,{{binary:images/art-05.png}}","data:image/png;base64,{{binary:images/art-06.png}}","","","","","data:image/png;base64,{{binary:images/art-07.png}}","data:image/png;base64,{{binary:images/art-08.png}}","data:image/png;base64,{{binary:images/art-09.png}}","","data:image/png;base64,{{binary:images/art-10.png}}","data:image/png;base64,{{binary:images/art-11.png}}","data:image/png;base64,{{binary:images/art-12.png}}","data:image/png;base64,{{binary:images/art-13.png}}","data:image/png;base64,{{binary:images/art-14.png}}","data:image/png;base64,{{binary:images/art-15.png}}","data:image/png;base64,{{binary:images/art-16.png}}","data:image/png;base64,{{binary:images/art-17.png}}","data:image/png;base64,{{binary:images/art-18.png}}","data:image/png;base64,{{binary:images/art-19.png}}","","data:image/png;base64,{{binary:images/art-20.png}}","data:image/png;base64,{{binary:images/art-21.png}}","data:image/png;base64,{{binary:images/art-22.png}}","data:image/png;base64,{{binary:images/art-23.png}}","data:image/png;base64,{{binary:images/art-24.png}}","data:image/png;base64,{{binary:images/art-25.png}}","data:image/jpeg;base64,{{binary:images/art-26.jpeg}}"]
// Use intact companion sprites for damaged PNGs in the original asset set.
for(const [bad,good] of [[3,2],[7,6],[8,12],[9,13],[10,11],[14,15],[25,23]])files[bad]=files[good]
const firstHero36=files.length
files.push(...["data:image/png;base64,{{binary:images/art-27.png}}","data:image/png;base64,{{binary:images/art-28.png}}","data:image/png;base64,{{binary:images/art-29.png}}","data:image/png;base64,{{binary:images/art-30.png}}","data:image/png;base64,{{binary:images/art-31.png}}","data:image/png;base64,{{binary:images/art-32.png}}","data:image/png;base64,{{binary:images/art-33.png}}","data:image/png;base64,{{binary:images/art-34.png}}","data:image/png;base64,{{binary:images/art-35.png}}"])
files.push('data:image/jpeg;base64,{{binary:images/art-36.jpeg}}','data:image/jpeg;base64,{{binary:images/art-37.jpeg}}')
files.push(...["data:image/png;base64,{{binary:images/art-38.png}}","data:image/png;base64,{{binary:images/art-39.png}}","data:image/png;base64,{{binary:images/art-40.png}}","data:image/png;base64,{{binary:images/art-41.png}}","data:image/png;base64,{{binary:images/art-42.png}}"])
files.push(...["data:image/jpeg;base64,{{binary:images/art-43.jpeg}}","data:image/jpeg;base64,{{binary:images/art-44.jpeg}}","data:image/jpeg;base64,{{binary:images/art-45.jpeg}}","data:image/jpeg;base64,{{binary:images/art-46.jpeg}}","data:image/jpeg;base64,{{binary:images/art-47.jpeg}}","data:image/jpeg;base64,{{binary:images/art-48.jpeg}}"])
const pictures=files.map(url=>{if(typeof Image==='undefined')return null;let img=new Image();img.src=url;return img})
function picture(id,cl=''){
 let img=document.createElement('img');img.src=files[id];img.alt='';img.className=cl;return img
}
function stamp(id,x,base,w,flip=false){
 let img=pictures[id];if(!img?.naturalWidth)return
 ctx.save()
 ctx.fillStyle='#15212d42'
 ctx.beginPath();ctx.ellipse(x-w*.14,base-w*.076,w*.44,w*.105,-.12,0,Math.PI*2);ctx.fill()
 ctx.shadowColor='#16192580';ctx.shadowBlur=w<42?0:w*.10;ctx.shadowOffsetX=-w*.14;ctx.shadowOffsetY=w*.095
 ctx.translate(x,base);if(flip)ctx.scale(-1,1)
 if(id===14)ctx.filter='hue-rotate(215deg)'
 ctx.drawImage(img,-w/2,-w,w,w);ctx.restore()
}
function shade(x,y,w){
 ctx.save();ctx.fillStyle='#10252d70';ctx.beginPath();ctx.ellipse(x,y,w,w*.23,0,0,7);ctx.fill();ctx.restore()
}
function frame(x,y,w,h,color='#efbe68'){
 rect(x-1,y-1,w+2,h+2,'#0d1925');rect(x,y,w,h,color)
 rect(x+1,y+1,w-2,h-2,'#142337')
 rect(x+2,y+2,w-4,1,'#39516a')
 for(let a of [x,x+w-3])for(let b of [y,y+h-3])rect(a,b,3,3,color)
}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function sprite(x,y,rows,pal,z=2){rows.split('/').forEach((r,b)=>[...r].forEach((v,a)=>{if(v!=='.')rect(x+a*z,y+b*z,z,z,pal[parseInt(v,16)])}))}
