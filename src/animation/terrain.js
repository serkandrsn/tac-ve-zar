let lastWind420=-1
function light420(t){
 const m=s.cfg.map,night=night4(s),still=still420()
 const phase=(s.r-1+(still?0:(1+Math.sin(t*.044))*.22))/Math.max(1,limit(s))
 const dark=night?.42:Math.min(.33,Math.max(0,(phase-.36)*.95))
 ctx.save()
 ctx.globalAlpha=dark
 rect(-18,-72,324,378,'#101447')
 ctx.globalAlpha=1
 if(!night&&phase>.32)rect(-18,-72,324,378,'#ff89421b')
 for(let [x,y] of [[90,-7],[198,-7],[273,65],[17,227],[279,240],[235,277]]){
 const pulse=still?0:Math.sin(x+t*5)
 for(let k=6;k>0;k--)disk420(x,y,k*(1.8+dark*2)+pulse*.6,k*2,'#ffb93215')
 disk420(x,y,1,1.7+pulse*.5,'#fff8a0')
 }
 if(!still)for(let j=0;j<22;j++){
 let x=(j*139+12*Math.sin(t*.3+j)+324)%324-18,y=(j*131+t*[1,2,3,1,-6,4,1][m]+378000)%378-72
 if(y< -72)y+=378
 ctx.globalAlpha=.5+.4*Math.cos(j+t)
 const c=['#ffffa2','#ffcc68','#fd8967','#aaffed','#ff7125','#ffffff','#ffdead'][m]
 disk420(x,y,m===6?2:.72,m===4?1.4:.7,c)
 }
 ctx.restore()
 if(Math.floor(t/23)!==lastWind420&&!s.f){
 lastWind420=Math.floor(t/23)
 noiseHit362([570,840,320,1200,170,730,495][m],1.25,.032)
 soundscape450(m);if(night)effect(523,340,.28,'sine',.28)
 }
}


const valley407=()=>!!mode&&!!s.cfg
const painted407=()=>valley407()&&pictures[42]?.naturalWidth>0&&pictures[43]?.naturalWidth>0
const gates407=i=>painted407()&&(i===0||i===21)&&s.tiles[i]==='kale'
const sprites407=[
 [80,124,[[42,53],[68,26],[90,37],[91,29],[106,32],[106,51],[131,77],[108,84],[108,109],[83,124],[63,115],[63,52]]],
 [90,142,[[40,113],[46,65],[55,71],[55,43],[65,56],[89,33],[117,59],[132,55],[137,99],[127,114],[106,137],[73,142]]],
 [79,109,[[40,60],[47,47],[60,41],[78,47],[92,40],[106,42],[118,55],[117,71],[79,110],[44,76]]],
 [83,122,[[54,69],[57,55],[71,45],[88,43],[104,51],[113,67],[108,80],[90,95],[94,109],[87,122],[76,122],[67,113],[72,99],[77,97],[75,88],[84,72],[77,66],[69,77],[59,76]]],
 [77,127,[[21,86],[26,73],[75,40],[122,77],[120,89],[113,92],[111,116],[85,128],[55,116],[57,85],[38,93]]],
 [75,129,[[34,53],[79,81],[119,54],[96,94],[111,112],[98,126],[75,105],[52,130],[40,112],[57,94]]],
 null,
 [88,122,[[30,28],[57,35],[75,25],[116,28],[124,36],[129,18],[139,6],[146,42],[136,47],[131,112],[120,119],[113,103],[95,120],[76,113],[67,126],[42,120],[35,104],[37,82],[21,74],[36,61]]],
 [96,143,[[29,92],[50,73],[51,44],[71,55],[90,36],[115,37],[127,54],[144,42],[143,79],[158,95],[157,120],[142,132],[113,132],[97,145],[79,135],[62,136],[43,130],[35,117]]],
 [74,135,[[1,65],[14,37],[9,14],[22,21],[31,40],[49,50],[46,40],[62,49],[75,28],[89,48],[108,39],[123,25],[137,17],[135,36],[150,73],[144,121],[116,112],[111,132],[80,135],[64,128],[30,134],[21,114],[2,119]]],
 [94,145,[[31,124],[40,105],[60,99],[54,71],[56,36],[68,34],[68,40],[81,40],[81,26],[94,25],[94,40],[108,34],[118,52],[128,45],[144,49],[157,63],[152,82],[137,87],[134,131],[112,140],[83,133],[49,149]]],
 [66,132,[[4,89],[21,73],[32,53],[50,45],[76,49],[87,56],[97,48],[96,19],[113,19],[122,63],[109,77],[109,126],[100,135],[78,130],[52,135],[32,121],[17,127]]]
]
const cuts407=[]
function icon407(n,x,y,w){
 const [cx,cy,outline]=sprites407[n]
 if(!cuts407[n]){
 const cv=document.createElement('canvas');cv.width=cv.height=160
 const g=cv.getContext('2d')
 g.beginPath();g.moveTo(...outline[0]);for(const p of outline.slice(1))g.lineTo(...p)
 g.closePath();g.clip()
 g.drawImage(pictures[43],n%4*160,Math.floor(n/4)*160,160,160,0,0,160,160)
 cuts407[n]=cv
 }
 const z=w/160
 ctx.save();ctx.imageSmoothingEnabled=true
 ctx.drawImage(cuts407[n],x-cx*z,y-cy*z,w,w);ctx.restore()
}
function grounds407(t){
 const art=background420()
 ctx.save();ctx.imageSmoothingEnabled=true
 ctx.drawImage(art,-18,-72,324,378)
 if(s.move){
 for(let u of [-1,0,1])for(let v of [-1,0,1])if(u||v){
 ctx.save();ctx.translate(u<0?-36:u?612:0,v<0?-144:v?612:0);ctx.scale(u?-1:1,v?-1:1)
 ctx.drawImage(art,-18,-72,324,378);ctx.restore()
 }}
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 for(const [a,b] of [[184,100],[366,100],[60,459],[503,478],[429,540],[494,210]]){
 let x=a*324/550-18,y=b*378/580-72
 ctx.globalAlpha=.48+.18*Math.sin(t*4+a)
 ctx.fillStyle='#ffc83d';ctx.shadowColor='#ff8415';ctx.shadowBlur=10
 ctx.beginPath();ctx.ellipse(x,y,1.1,2+.65*Math.sin(t*7+b),0,0,7);ctx.fill()
 }
 ctx.shadowBlur=0
 for(let j=0;j<15;j++){
 let x=(j*73+t*2.1)%320-16,y=-65+(j*27+t*4)%350
 ctx.globalAlpha=.5+.23*Math.sin(j+t)
 line30(x,y,x+Math.cos(j+t)*1.7,y+.65,j%3?'#dabd62':'#95b446',.72)
 }
 }
 ctx.restore()
}
function masonry407(i,tile,at,front,right,cap,path,owner){
 const id=tile==='canavar'?monster404(i):-1
 const home=tile==='ev',ice=tile==='kristal',fire=id===3||id===7||tile==='demirci',wood=tile==='sandık'||tile==='hazine',arena=tile==='arena'
 const [body,shade,rim,light]=home||arena?['#8c7964','#3c302d','#c6ad85','#e9d7ae']:ice?['#255c75','#0c2a42','#67cee0','#d6ffff']:wood?['#845030','#39242a','#dea94d','#fff2a1']:palette405(tile,id)
 const tone=owner||rim
 for(const side of [front,right]){
 const strip=(a,b,c,d,col)=>polygon([side(a,b),side(c,b),side(c,d),side(a,d)],col)
 strip(0,0,1,1,shade)
 for(let j=0;j<3;j++)for(let k=-1;k<3;k++){
 const a=k*.42+(j%2)*.21+.018,b=j*.295+.05,l=Math.max(.01,a),r=Math.min(.99,a+.395)
 if(l>=r)continue
 strip(l,b,r,b+.258,body);strip(l,b,r,b+.032,rim)
 strip(l,b,l+.026,b+.24,'#ffeab937')
 strip(l,b+.193,r,b+.26,'#25142644')
 if(hash405(i*39+j*11+k)>.52)strip(l,b,r,b+.25,'#24172a33')
 }
 if(ice||fire||id>=0)relief405(i,tile,side,side===right,body,shade,rim,light,body,id)
 if(fire)for(let v of [.25,.7]){
 const pts=[side(v,0),side(v-.14,.33),side(v+.02,.56),side(v-.1,.95)]
 for(let j=0;j<3;j++)line30(...pts[j],...pts[j+1],'#ff7420',.65)
 }
 if(side===right)strip(0,0,1,1,'#2017294c')
 strip(.01,.9,.99,1,shade);strip(.025,.9,.975,.94,'#ead7a057')
 if(home||wood){
 strip(.33,.14,.67,.71,'#32212a');strip(.36,.16,.63,.64,owner||['#8c3430','#9c5827','#396552','#355275'][s.zones[i]%4]||body)
 const [u,v]=side(.5,.4)
 polygon([[u,v-1.7],[u+1.35,v],[u,v+1.7],[u-1.35,v]],light)
 }
 }
 cap(.5,.1,'#291d21');cap(.497,1.7,body);cap(.491,2.95,shade)
 cap(.48,3.5,path?'#fff57f':owner||light);cap(.446,3.54,path?'#ffb83d':tone)
 cap(.415,3.55,home?'#cebb93':arena?'#764b47':ice?'#3186a5':body)
 for(let n=0;n<13;n++){
 const [u,v]=at(hash405(i*77+n)*.72-.36,hash405(n*12+i)*.72-.36)
 rect(u,v-3.7,1,.6,n%2?'#fffadd33':'#34222733')
 }
 if(arena)for(let j of [-1,1])for(let u of [-.36,0,.36]){
 const [x,y]=at(u,j*.42);chip405(x,y-3,1.65,2.85,light,body,shade)
 }
}
function prop407(i,tile,x,y,id,o,t){
 if(!painted407())return false
 if(tile==="kale")return false
 if(tile==='ev'&&o&&pictures[44]?.naturalWidth){
 shade(x,y+1,7);figure420(43+o.l,x,y+2,16+o.l*1.75)
 return true
 }
 if(tile==='ev'&&(!o||o.l===1)){
 shade(x,y+1,6.2)
 icon407(0,x-.3,y+1,24)
 return true
 }
 if(tile==='canavar'){
  const index=[7,11,8,9,10][id]
 if(index==null)return false
 shade(x,y+1,7)
 icon407(index,x,y+1+(matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.sin(t*1.7+i)*.55),id===3?19:21)
 return true
 }
 const n=({kristal:1,tapınak:2,'şans':3,'sandık':4,arena:5,hazine:4})[tile]
 if(n==null)return false
 shade(x,y+1,5)
 icon407(n,x,y+1,[0,24,22,23,21,22][n])
 return true
}


function point(i){
 i%=42
 let row=i<11?0:i<21?i-11:i<32?10:42-i,col=i<11?i:i<21?11:i<32?32-i:0
 return project(col,row)
}
let clockDelta=0
function polygon(points,c){
 ctx.beginPath();ctx.moveTo(...points[0]);for(let k=1;k<points.length;k++)ctx.lineTo(...points[k])
 ctx.closePath();ctx.fillStyle=c;ctx.fill()
}
