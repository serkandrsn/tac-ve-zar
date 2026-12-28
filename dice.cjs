const html=require('fs').readFileSync('TacVeZar-v454.html','utf8')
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
global.location={protocol:'file:',search:''};global.setInterval=()=>{};global.matchMedia=()=>({matches:false})
new Function([...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n')+`
$('actions').firstChild.onclick()
unlock();effect(140,70,.1);$('sound').onclick();effect(140,70,.1);if(plays!==1)throw Error('mute');$('sound').onclick();if(plays!==2)throw Error('unmute')
$('nick').value='Serkan';$('actions').children[2].onclick();$('pick4').onclick()
$('nick').value='Ece';$('actions').children[3].onclick();$('pick4').onclick()
if(s.names.join('/')!=='Serkan/Ece'||s.phase!=='roll')throw Error('name UI')

function press(txt){let b=$('actions').children.find(b=>b.textContent?.includes(txt)&&b.onclick);if(!b)throw Error(txt);b.onclick()}
press('Özel zar');press('Kısa');if(s.p[0].g!==400||forecast(preview).spots.length!==3)throw Error('preview')
press('Vazgeç')
let t=$('actions').children.find(b=>b.textContent==='6');t.onclick()
if(preview!=='pick6'||s.p[0].g!==400)throw Error('preview6')
press('Onayla')
if(s.p[0].g!==220||s.die!==6||s.phase!=='move')throw Error('confirm')
console.log('Preview OK')

`)()