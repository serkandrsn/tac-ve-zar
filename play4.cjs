const html=require('fs').readFileSync('TacVeZar-v451.html','utf8')
class Element{
 prepend(...x){this.children.unshift(...x)} getContext(){return new Proxy({},{get:()=>()=>{}})} children=[];style={};classList={toggle(){}}
 append(...x){this.children.push(...x)}
 replaceChildren(){this.children=[]}
 get childElementCount(){return this.children.length}
 get lastChild(){return this.children.at(-1)}
 get firstChild(){return this.children[0]}
}
global.plays=0;global.AudioContext=class{state='running';currentTime=0;resume(){this.state='running'}suspend(){this.state='suspended'}createGain(){return {connect(){},gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}}}} createOscillator(){return {connect(){},start(){plays++},stop(){},frequency:{setValueAtTime(){},exponentialRampToValueAtTime(){}}}}};const nodes={}
global.document={body:{},addEventListener(){},getElementById:id=>nodes[id]??=new Element,createElement:()=>new Element,querySelector:()=>({getContext:()=>new Proxy({},{get:()=>()=>{}})})}
document.getElementById('filters').append(new Element,new Element,new Element)
global.location={protocol:'file:',search:''};global.setInterval=(fn,ms)=>{if(ms===200)global.loop=fn};global.matchMedia=()=>({matches:false})
new Function([...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n')+`

$('actions').children[2].onclick();config={count:4,bots:3,map:2,level:2};startMatch(true,2)
$('nick').value='Serkan';$('actions').children[0].onclick();$('pick4').onclick()
if(!solo||s.t!==1||s.p.length!==4)throw Error('solo')
for(let n=0;n<4000&&s.phase!=='end';n++){
 if(s.cue361){delete s.cue361;show()}
 if(s.move||s.f)(s.move||s.f).at=0
 if(s.t>=1){aiTime=0;loop()}else send(computer(s)||'tick')
}
if(s.cue361){delete s.cue361;show()}
if(s.phase!=='end')throw Error('stall')
$('actions').firstChild.onclick()
if(!solo||s.phase!=='class'||s.match!==2)throw Error('rematch')
console.log('Solo UI OK')

`)()