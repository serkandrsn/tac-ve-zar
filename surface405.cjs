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
 const [x,y]=point(i)
 for(let tile of Object.keys(themes404)){
 s.tiles[i]=tile;s.beasts[i]=i%8
 let before=JSON.stringify(s)
 slab(i,false,null,true);slab(i,false,null,false)
 for(let t of [0,1,2.25,5.2,11]){
 ambient405(i,tile,x,y,t,false)
 if(tile==='kristal')crystal405(x,y,t)
 }
 if(before!==JSON.stringify(s))throw Error('renderer changed game')
 }
}
console.log('42 positions × 16 themes × 5 animation times, state preserved')
`)()
