const html=require('fs').readFileSync('TacVeZar-v610.html','utf8')
class Element{ before(){} setAttribute(k,v){this[k]=v} removeAttribute(k){delete this[k]} addEventListener(){} querySelectorAll(){return []} focus(){} get value(){return this.v||""} set value(v){this.v=v}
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
global.location={protocol:'file:',search:''};global.setInterval=(fn,ms)=>{if(ms===200)global.loop=fn};global.matchMedia=q=>({matches:q.includes('850px')})
global.Image=class{naturalWidth=1254;naturalHeight=1254};new Function([...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n')+`

let now362=1000000
Date.now=()=>now362
let seed362=362
Math.random=()=>{seed362=seed362*16807%2147483647;return seed362/2147483647}
mode='local';solo=false;unlock()
if(res362!==2||board.width!==648||board.height!==756)throw Error('resolution')
for(let k of ['ev','kale','kuşatma','canavar','arena','düello','zindan','mezarlık','portal','hazine','kristal','tapınak','şifa','şans','demirci','kara borsa','kumarhane']){
 let n=plays;eventSound362(k);if(plays===n)throw Error('silent '+k)
}
$('sound').onclick();const silent=plays;eventSound362('ev');if(plays!==silent)throw Error('muted')
$('sound').onclick()
let moves362=0,fights362=0,cards362=0
for(let map=0;map<7;map++){
 const count=2+map%3
 s=game({map,count,bots:count-1,rule:map%4});difficulty=map%3;show()
 send('class'+(map+1))
 for(let n=0;n<12000;n++){
 if(s.phase==='end'&&!cue361())break
 if(cue361()){
   cards362++;now362+=201;paint()
   if(now362>=s.cue361.until){loop();continue}
   now362=s.cue361.until;loop();continue
 }
 if(s.move){
   moves362++
   for(let age of [0,980,1590,1910,SPIN+s.die*STEP+300]){
    now362=s.move.start+age;paint()
   }
   now362=s.move.at;loop();continue
 }
 if(s.f){
   fights362++
   now362+=210;paint()
   if(s.f.at>now362)now362=s.f.at
   loop();continue
 }
 now362+=900
 if(s.t>=s.humans)loop()
 else{
  let key=computer(s,difficulty)
  if(!key)throw Error('no action '+s.phase)
  send(key)
 }
 if(s.p.some(p=>!Number.isFinite(p.hp+p.g+p.pos)||p.pos<0||p.pos>=42))throw Error('invalid player')
 }
 if(s.phase!=='end')throw Error('stalled '+[map,s.r,s.phase,s.t,s.log])
 console.log('Finished map',map,'players',count,'round',s.r,'winner',s.winner)
}
console.log('Mobile simulation',moves362,'moves',fights362,'combat ticks',cards362,'events')

clockDelta=4200;startMatch(false,1,{s:game(),at:Date.now(),difficulty:1})
if(clockDelta!==0)throw Error('local timing')
send('class0');send('class2');send('roll')
let diceSoundCount=0;const originalFx=effect;effect=(...args)=>{if(args[0]===820&&args[1]===340)diceSoundCount++;originalFx(...args)};now362+=1050;paint()
if(diceSoundCount!==1)throw Error('missing dice result')
pauseGame();now362+=5000;pauseGame();paint()
if(diceSoundCount!==1||Date.now()-s.move.start!==1050)throw Error('roll sound replay')
s.move=null;s.phase='roll';paint()
const cached=deck362
paint();if(deck362!==cached)throw Error('cache miss')
s.owners[3]={i:1,l:1};paint();if(deck362===cached)throw Error('stale owner color')
for(let w of [280,320,375,430,648])for(let i=0;i<42;i++){
 const [x,y]=point(i)
 const ev={pointerType:'touch',clientX:7+(x+18)*w/324,clientY:51+(y+69)*w/324,currentTarget:{getBoundingClientRect:()=>({left:7,top:51,width:w,height:w*7/6})}}
 if(pick36(ev)!==i)throw Error('touch '+w+' '+i)
}
console.log('Local clock, paused dice, cache invalidation, 210 touch targets OK')
`)()
