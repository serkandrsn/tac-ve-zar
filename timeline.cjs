const html=require('fs').readFileSync('TacVeZar-v362.html','utf8')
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

let clock361=100000
Date.now=()=>clock361
mode='local';solo=false
for(let tile of ['ev','sandık','kristal','tapınak','canavar','şans','arena',...Object.keys(sites)]){
 s=game();send('class0');send('class1')
 send('roll');let die=s.die,base=s.move.start;let target=tile==='ev'?s.tiles.indexOf('ev'):die;let origin=(target+42-die)%42;s.p[0].pos=origin;s.tiles[target]=tile
 for(let ms of [0,949,950,1749,1750,SPIN+STEP*die,SPIN+STEP*die+PAUSE-1]){
 clock361=base+ms;paint();send('tick')
 if(!s.move||s.p[0].pos!==origin)throw Error('early arrival')
 if(ms<SPIN&&Math.max(0,(ms-SPIN)/STEP)!==0)throw Error('early step')
 }
 clock361++;send('tick')
 let c=cue361()
 if(!c||c.i!==0||c.tilePos!==target)throw Error(tile)
 if(tile==='sandık'&&(!c.prize||c.prize.coins!==160))throw Error('reward')
 if(s.f&&s.f.at<=c.until)throw Error('fight overlaps')
 const before=JSON.stringify(s);send('roll');loop()
 if(JSON.stringify(s)!==before)throw Error('action overlap')
 clock361+=260;paint();pauseGame();clock361+=6000;pauseGame()
 if(!cue361()||Date.now()-s.cue361.start!==260)throw Error('resume')
 clock361=s.cue361.until;loop();if(cue361()||cueShown361)throw Error('expiry')
 clock361+=2000
}
console.log('Dice hold, landing delay, tile events, input lock, pause/resume and expiry OK')
`)()
