const html=require('fs').readFileSync('TacVeZar-v362.html','utf8')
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

global.innerWidth=1280
mode='local';solo=false;s=game();send('class0');send('class2')
s.phase='roll'
const unique36=new Set()
for(let role=0;role<12;role++){
 let src=portrait(role,0).src
 if(!src||!src.startsWith('data:image/png;base64,'))throw Error('portrait '+role)
 unique36.add(src)
}
if(unique36.size!==12||portrait(0,0).src!==files[0]||portrait(2,0).src!==files[2])throw Error('art mismatch')
for(let i=0;i<42;i++){
 let [x,y]=point(i)
 board.onpointermove({clientX:x+18,clientY:y+69,currentTarget:{getBoundingClientRect:()=>({left:0,top:0,width:324,height:378})}})
 if(hover36!==i||$('tip36').hidden||!$('tip36').textContent.includes(describeTile(i)))throw Error('hover '+i)
 board.onpointerleave();if(hover36!==-1||!$('tip36').hidden)throw Error('leave')
}
for(let role=0;role<12;role++){
 s=game();s.p[0].role=role;s.p[1].role=1;s.p[1].pos=1;s.die=1
 s.phase='move';s.move={at:0,start:Date.now()-2500}
 act(s,0,'tick')
 if(!s.f)throw Error('no fight')
 paint()
 s.f.last=Date.now()+role;s.history=[{from:0,to:1,damage:10,after:75,before:85,special:false,critical:true}]
 seenHit=s.f.last;shownAt=performance.now()-180;battleStart36=performance.now()-700
 paint();if(battleZoom36<1.3)throw Error('zoom')
 s.f.y=0;s.f.at=Date.now();paint();if(battleZoom36!==1)throw Error('return')
 s.f=null;s.phase='roll';paint()
}
for(let r=1;r<=12;r++){s.r=r;weather30(28)}
console.log('12 unique portraits, reference IDs, 42 tooltips, 12 attacks, camera return, weather OK')
`)()
