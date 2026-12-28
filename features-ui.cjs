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
let player35=s.p[0];player35.g=5000;player35.lvl=5;drawItem(player35);show()
for(let id of ['tree','path','finance','fort','workshop','pack','store']){
 shop=id;show()
 if($('actions').children.some(x=>String(x.textContent).includes('undefined')))throw Error(id)
}
send('path1');send('firm');send('fort');send('chart');s.run.rooms[0]=2;send('deeper');send('ultimate');paint()
if(!player35.spent||!player35.firm||player35.fort!==2||player35.path!==1||!loadMatch(false).s.run)throw Error('state')
console.log('12 cards, menus, chart, save and ultimate UI OK')
`)()