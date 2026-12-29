const html=require('fs').readFileSync('TacVeZar-v610.html','utf8')
class Element{ before(){} setAttribute(k,v){this[k]=v} removeAttribute(k){delete this[k]} addEventListener(){} querySelectorAll(){return []} focus(){} get value(){return this.v||""} set value(v){this.v=v}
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
global.location={protocol:'file:',search:''};global.setInterval=()=>{};global.matchMedia=()=>({matches:false})
new Function([...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n')+`
$('alias28').value='Serkan';$('actions').children[1].onclick();$('actions').children.find(b=>b.textContent==='Bu cihazda başlat').onclick()
unlock();effect(140,70,.1);$('sound').onclick();effect(140,70,.1);if(plays!==1)throw Error('mute');$('sound').onclick();if(plays!==2)throw Error('unmute')
$('nick').value='Serkan';$('actions').children[2].onclick();$('pick4').onclick()
$('nick').value='Ece';$('actions').children[3].onclick();$('pick4').onclick()
if(s.names.join('/')!=='Serkan/Ece'||s.phase!=='roll')throw Error('name UI')
s.beasts={};s.tiles.fill('canavar');send('roll');s.move.at=0;send('tick');s.cue361.until=0;show()

Math.random=()=>.82
for(let a=0;a<4;a++){s.f.at=0;send('tick')}
if(!$('stats').innerHTML.includes(s.p[0].hp+'/'+s.p[0].h)||s.p[0].hp>=s.p[0].h||s.p[0].hp<=0)throw Error('UI')
$('filters').children[1].onclick()
let expected=s.events.filter(e=>e.cat==='savaş'&&e.text.includes('canavar başladı'))
if(expected.length!==1||$('hits').children.length!==1||$('hits').firstChild.lastChild!==expected[0].text)throw Error('filter '+JSON.stringify($('hits').children))
$('players454').children[1].onclick()
if($('hits').childElementCount)throw Error('unrelated fight')
$('players454').children[1].onclick()
if($('hits').childElementCount!==1)throw Error('clear')
console.log('mock UI OK')
`)()
