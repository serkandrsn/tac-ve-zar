const html=require('fs').readFileSync('TacVeZar-v454.html','utf8')
class Element{
 prepend(...x){this.children.unshift(...x)} toDataURL(){return 'data:'} getContext(){return new Proxy({},{get:()=>()=>{}})} children=[];style={};classList={toggle(){}}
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



mode='local';solo=false;s=game();show()
if($('actions').children.length!==12)throw Error('class count')
for(let card of $('actions').children)if(card.textContent.includes('undefined'))throw Error('symbol')
$('actions').children[11].onclick();$('nick').value='A';$('pick4').onclick();$('actions').children[8].onclick();$('nick').value='B';$('pick4').onclick()

const rows403=()=>$('actions').children
const names403=()=>rows403().map(el=>el.textContent).join('|')
for(const [key,x,y] of [['Ekonomi','Şirket ve yatırım','Banka'],['Diplomasi','Ticaret','Anlaşma ve ittifak']]){
const find403=()=>rows403().find(el=>el.textContent.includes(key))
const before403=names403()
find403().onclick()
if(!names403().includes(x)||!names403().includes(y)||rows403().filter(el=>el.className==='group403').length!==2)throw Error(key+' '+names403())
find403().onclick()
if(names403()!==before403)throw Error('close '+key)
}
$('gear402').onclick()
if(!$('bag').open||!$('bagtitle').textContent.includes('Ekipman')||!$('bagtitle').textContent.includes('Donanım'))throw Error('Unified gear')
console.log('Inventory and 2 menu groups, 4 sections, return to original menu OK')
`)()
