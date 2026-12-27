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
mode='local';s=game();s.phase='roll';s.p[0].role=0;s.p[1].role=2
if(new Set(mapsArt450.map(i=>files[i])).size!==7||mapsArt450.some(i=>!files[i].startsWith('data:image/jpeg')))throw Error('maps')
for(let i=0;i<7;i++){s.cfg.map=i;paint();if(background420()!==pictures[mapsArt450[i]])throw Error('terrain')}
for(let j=0;j<12;j++){
 let a={role:j,worn:[6,7],pack:[{slot:2,rank:2,on:true},{slot:3,rank:1,on:true},{slot:4,rank:0,on:true}]}
 for(let m=0;m<8;m++)sheet4(j,m,gear450(a))
 if(gear450(a).join()!=='4,4,3,2,1')throw Error('worn')
}
for(let id=0;id<8;id++)for(let n=0;n<6;n++){beast(193,166,id,id>2?7:5,n/6);strike404(id,n/6,id>2,194,94)}
for(let i=0;i<5;i++)for(let rank=0;rank<5;rank++)if(!jewel450(i,rank).src.startsWith('data:image/svg+xml'))throw Error('gear')
console.log('7 maps, 96 equipped animations, 48 attack poses, 25 item variants OK')
`)()