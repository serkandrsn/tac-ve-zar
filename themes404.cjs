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
const verify404=require404=>{if(!require404)throw Error('theme or attack')}
for(let map=0;map<7;map++){
 s=game({map});s.tiles.forEach(t=>verify404(Object.hasOwn(themes404,t)))
 for(let [j,t] of Object.keys(themes404).entries()){s.tiles[j]=t;slab(j,true,null,false);slab(j,false,null,false)}
}
s.tiles[1]='canavar';s.r=1
for(let n=0;n<8;n++){
 s.beasts[1]=n;verify404(monster404(1)===n);slab(1,false,null,false)
 let before=JSON.stringify(s)
 for(let frame=0;frame<31;frame++){
 let u=frame/30
 beast(194,166,n,n>=3?7:5,u);strike404(n,u,n>=3,194,94)
 }
 verify404(before===JSON.stringify(s))
}
console.log('16 tile themes, 8 dens and 248 monster attack frames, game state preserved')
`)()
