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
global.location={protocol:'file:',search:''};global.setInterval=(fn,ms)=>{if(ms===200)global.loop=fn};global.matchMedia=()=>({matches:false})
global.Image=class{naturalWidth=1254;naturalHeight=1254};new Function([...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n')+`

mode='local';s=game();unlock()
let bursts=0,stopped=0
ac.sampleRate=44100
ac.createBuffer=(channels,size)=>({getChannelData:()=>new Float32Array(size)})
ac.createBiquadFilter=()=>({frequency:{},Q:{},connect(){}})
ac.createBufferSource=()=>({connect(){},start(){bursts++},stop(at){if(!at)stopped++}})
for(let k of ['ev','kale','kuşatma','canavar','arena','düello','zindan','mezarlık','portal','hazine','kristal','tapınak','şifa','şans','demirci','kara borsa','kumarhane']){
 let n=bursts;eventSound362(k);if(bursts<=n)throw Error(k)
}
let total=bursts
$('sound').onclick();eventSound362('kristal')
if(stopped!==total||bursts!==total||voices362.size)throw Error('mute')
$('sound').onclick()
document.hidden=true;eventSound362('ev');if(bursts!==total)throw Error('hidden')
document.hidden=false;eventSound362('ev');if(bursts!==total+1)throw Error('unmute')
console.log('17 filtered sound profiles, stop, hide and unmute OK')
for(const [key,profile] of Object.entries(actionProfiles610)){
 const total=plays+bursts
 ac.currentTime+=1
 s.audio362={key,seq:ac.currentTime,at:Date.now()}
 actionSound362();let count=plays+bursts
 if(count<=total)throw Error(profile)
 actionSound362();if(count!==plays+bursts)throw Error('duplicate')
}
console.log(Object.keys(actionProfiles610).length,'actions OK')
let calls=0
const node610={animate(){calls++},style:{width:'50%'},querySelector(){return this}}
const stats610={children:[node610,node610]}, panel610={querySelector:()=>node610}
document.body.classList={toggle(){}}
s.phase='roll';s.cue361=null;low500=false
feedbackFrame610(stats610,panel610,'')
if(calls!==2)throw Error('roll feedback '+calls)
feedbackFrame610(stats610,panel610,'')
if(calls!==2)throw Error('duplicate roll')
s.p[0].hp--;s.p[0].g+=5;s.p[0].c--;s.p[0].lvl++
feedbackFrame610(stats610,panel610,'')
if(calls!==7)throw Error('stats feedback '+calls)
low500=true;s.p[0].hp--
feedbackFrame610(stats610,panel610,'')
if(calls!==7)throw Error('low')
console.log('UI animations OK')
`)()