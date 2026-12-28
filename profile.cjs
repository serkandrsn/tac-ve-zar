const html=require('fs').readFileSync('TacVeZar-v456.html','utf8')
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
let book=$('book30');book.showModal=()=>book.open=true;book.close=()=>book.open=false
lesson30()
for(let x of [1,0,0,1])book.children.slice(-2)[x].onclick()
if(book.children[2].textContent!=='Eğitim tamamlandı')throw Error('tutorial')
profilePage30()
book.children.find(v=>v.textContent==='Profili kullan').onclick()
s=game();mode='local';act(s,0,'class4|Serkan');act(s,1,'class5|Ece')
saveMatch();s.r++;saveMatch()
localStorage.setItem(slot(solo),'bad')
if(loadMatch(solo).s.r!==1)throw Error('backup')
s.phase='end';s.winner=0;remember30();recorded30='';remember30()
let list=read30('tz30history',[])
if(list.length!==2||list[1].name!=='Ece'||list[1].awards.includes('Taç sahibi')||list[0].events.some(e=>e.includes('Ece'))||!list[0].awards.includes('Taç sahibi'))throw Error('duplicate')
console.log('Tutorial, profile, awards, history and backup OK')
`)()
