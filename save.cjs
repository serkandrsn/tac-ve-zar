const html=require('fs').readFileSync('TacVeZar-v451.html','utf8')
class Element{
 prepend(...x){this.children.unshift(...x)} getContext(){return new Proxy({},{get:()=>()=>{}})} children=[];style={};classList={toggle(){}}
 append(...x){this.children.push(...x)}
 replaceChildren(){this.children=[]}
 get childElementCount(){return this.children.length}
 get lastChild(){return this.children.at(-1)}
 get firstChild(){return this.children[0]}
}
global.plays=0;global.AudioContext=class{state='running';currentTime=0;resume(){this.state='running'}suspend(){this.state='suspended'}createGain(){return {connect(){},gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}}}} createOscillator(){return {connect(){},start(){plays++},stop(){},frequency:{setValueAtTime(){},exponentialRampToValueAtTime(){}}}}};global.localStorage={setItem(k,v){this[k]=v},getItem(k){return this[k]||null}};const nodes={}
global.document={body:{},addEventListener(){},getElementById:id=>nodes[id]??=new Element,createElement:()=>new Element,querySelector:()=>({getContext:()=>new Proxy({},{get:()=>()=>{}})})}
document.getElementById('filters').append(new Element,new Element,new Element)
global.location={protocol:'file:',search:''};global.setInterval=(fn,ms)=>{if(ms===200)global.loop=fn};global.matchMedia=()=>({matches:false})
new Function([...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n')+`


startMatch(true,2);send('class1|Serkan');send('class3|Bilgisayar')
s.tiles.fill('canavar');send('roll')
let die=s.die;pauseGame();backHome();let data=loadMatch(true)
startMatch(false,1);send('class0|Deniz');pauseGame();backHome()
startMatch(true,0,data)
if(s.phase!=='move'||s.die!==die||difficulty!==2||loadMatch(false).s.names[0]!=='Deniz')throw Error('slots')
s.move.at=0;send('tick');s.cue361.until=0;show();send('skill');pauseGame();backHome()
startMatch(true,1,loadMatch(true))
if(!s.f.pending||s.p[0].g!==260)throw Error('skill')
s.f.at=0;send('tick');if(!s.f.hit||s.p[0].g!==260)throw Error('charge')
pauseGame();let before=JSON.stringify(s);send('tick');loop()
if(JSON.stringify(s)!==before)throw Error('pause')
console.log('Separate slots, movement, pending skill, pause OK')

`)()