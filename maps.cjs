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


mode='local';solo=false
for(let map=0;map<7;map++){
 s=game({map,count:4});show()
 for(let n=0;n<4;n++)send('class'+((n+map)%6))
 for(let n=0;n<5;n++)drawItem(s.p[0])
 for(let id of ['tree','pack','bank','trade','strategy','pact']){shop=id;show()}
 for(let j=0;j<3000&&s.phase!=='end';j++){
  if(s.cue361){s.cue361.until=0;show()}
  if(s.move||s.f)(s.move||s.f).at=0
  send(computer(s,2)||'tick')
 }
 if(s.phase!=='end')throw Error('map '+map)
}
console.log('Seven map UI simulations OK')
`)()