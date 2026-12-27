const html=require('fs').readFileSync('TacVeZar-v451.html','utf8')
class Element{
 prepend(...x){this.children.unshift(...x)} toDataURL(){return 'data:'} getContext(){return new Proxy({},{get:()=>()=>{}})} children=[];style={};classList={toggle(){}}
 append(...x){this.children.push(...x)}
 replaceChildren(){this.children=[]}
 get childElementCount(){return this.children.length}
 get lastChild(){return this.children.at(-1)}
 get firstChild(){return this.children[0]}
}
global.plays=0;global.AudioContext=class{state='running';currentTime=0;resume(){this.state='running'}suspend(){this.state='suspended'}createGain(){return {connect(){},gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}}}} createOscillator(){return {connect(){},start(){plays++},stop(){},frequency:{setValueAtTime(){},exponentialRampToValueAtTime(){}}}}};global.localStorage={setItem(k,v){this[k]=v},getItem(k){return this[k]||null}};const nodes={}
global.document={body:{},addEventListener(){},getElementById:id=>nodes[id]??=new Element,createElement:()=>new Element,querySelector:()=>global.board??=({getContext:()=>new Proxy({},{get:()=>()=>{}})})}
document.getElementById('filters').append(new Element,new Element,new Element)
global.location={protocol:'file:',search:''};global.setInterval=(fn,ms)=>{if(ms===200)global.loop=fn};global.matchMedia=()=>({matches:false})
global.Image=class{naturalWidth=1254;naturalHeight=1254};new Function([...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n')+`
mode='local';solo=false;s=game();send('class3');send('class1');s.phase='roll'
for(let i=0;i<42;i++){
 let [x,y]=point(i)
 board.onclick({clientX:x+18,clientY:y+72,currentTarget:{getBoundingClientRect:()=>({left:0,top:0,width:324,height:378})}})
 if(marked!==i)throw Error('tile '+i)
}

for(let [i,x,y] of [[0,144,14],[11,286,138],[21,144,262],[32,2,138]]){
 let p=point(i);if(Math.hypot(p[0]-x,p[1]-y)>.01)throw Error('corner '+i)
}
for(let i=0;i<42;i++){
 let [x,y]=point(i),[a,b]=point(i+1)
 if(Math.abs(Math.abs(x-144)/142+Math.abs(y-138)/124-1)>.00001||Math.hypot(a-x,b-y)>19)throw Error('diamond '+i)
 for(let dx of [-7,7]){
 marked=-1;board.onclick({clientX:(x+18+dx)*1.5,clientY:(y+69)*1.5,currentTarget:{getBoundingClientRect:()=>({left:0,top:0,width:486,height:567})}})
 if(marked!==i)throw Error('edge '+i)
 }
}

for(let i=1;i<=6;i++){s.die=i;for(let ms=0;ms<=900;ms+=10)drawDie(ms)}
for(let role=0;role<12;role++){s.p[0].role=role;hero(100,165,0,4);portrait(role,0)}
for(let l=1;l<=5;l++)building(90,80,colors[0],l,1,false)

s.phase='roll';show()

for(let pos=0;pos<42;pos++){
 const [x,y]=trackPoint(pos,0),[u,v]=point(pos)
 if(x!==u||y!==v-3)throw Error('anchor')
 for(let die=1;die<=6;die++){
 const end=SPIN+STEP*die+PAUSE
 for(let ms=0;ms<=end;ms+=25){
 const {cx,cy,zoom}=followCamera(ms,die,pos)
 const [a,b]=trackPoint(pos,Math.max(0,Math.min(die,(ms-SPIN)/STEP)))
 if(Math.abs((a-cx)*zoom)>151||Math.abs((b-cy)*zoom)>150||cy-189/zoom < -131.01||cy+189/zoom>311.01)throw Error('view '+[pos,die,ms])
 if((ms===0||ms===end)&&zoom!==1)throw Error('reset')
 if(ms===SPIN+250&&zoom<1.7)throw Error('zoom')
 }
 }
}
for(let count=2;count<=4;count++){
 s=game({count});s.p.forEach(p=>{p.pos=41;p.role=5});s.phase='roll';paint()
 s.move={start:Date.now()-1100};s.die=4;paint();s.move=null
}
console.log('42 anchors, 252 camera paths, grouped pawns OK')
for(let i=0;i<7;i++){s.cfg.map=i;paint()}
s.r=limit(s);paint();s.phase='end';s.winner=0;paint()
console.log('126 selections, diamond, 6 dice, 12 heroes, buildings, night and victory OK')
`)()