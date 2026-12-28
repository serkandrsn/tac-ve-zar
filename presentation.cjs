const html=require('fs').readFileSync('TacVeZar-v454.html','utf8')
class Element{
 prepend(...x){this.children.unshift(...x)} toDataURL(){return 'data:'} getContext(){return new Proxy({},{get:()=>()=>{}})} children=[];style={setProperty(){}};classList={toggle(){}}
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




mode='local';solo=false;s=game();send('class3');send('class1')
const player=s.p[0],actions=$('actions')
player.lvl=3;player.perks.push(69);s.raid={hp:50,hits:[0,0]};show()
let labels=()=>actions.children.map(x=>x.textContent)
const initial=labels(),menus=initial.filter(x=>x.startsWith('▾ '))
if(menus.length!==8)throw Error(menus)
for(const title of menus){
 actions.children[labels().indexOf(title)].onclick()
 let selected=title.replace('▾','▴')
 if(labels()[0]!==initial[0]||labels()[1]!==initial[1]||labels()[2]!==selected||labels().slice(3).some(x=>/^(▴|▾|Titan|Şanslı zar)/.test(x)))throw Error(labels())
 if(title.includes('Kervan')&&!labels()[3].includes('Ustalık'))throw Error('order')
 if(title.includes('Ekonomi')&&!labels().some(x=>x.includes('Kredi')))throw Error('bank')
 actions.children[2].onclick()
 if(JSON.stringify(labels())!==JSON.stringify(initial))throw Error('close')
}
console.log('8 menus, toggle, Kervan, bank, roll order OK')

let now361=Date.now()
Date.now=()=>now361
unlock()
let beforeAudio=plays
send('chest')
if(!cue361()?.prize||cue361().prize.extra!==null||player.pack.length!==0||player.bag.length!==1||plays-beforeAudio!==5)throw Error('store chest')
let afterAudio=plays;show();if(plays!==afterAudio)throw Error('duplicate sound')
let data=JSON.parse(JSON.stringify(s))
mode='net';me=1;s=data;s.ready=true;heard361='';muted=true;show()
if(!cue361()?.prize||plays!==afterAudio)throw Error('other seat')
now361+=5200;loop();if(cue361())throw Error('expired')
mode='local';s=game();send('class3');send('class2')
s.tiles[1]='sandık';s.phase='move';s.move={at:0};s.die=1;send('tick')
if(cue361().prize.coins!==160||cue361().i!==0)throw Error('tile chest')
let snapshot=JSON.stringify(s)
send('roll');if(JSON.stringify(s)!==snapshot)throw Error('early move')
for(let age of [0,240,550,990,1470,3900,5030]){now361=s.cue361.start+age;paint()}
now361=s.cue361.until+1;loop();if(cue361())throw Error('still showing')
for(let i=0;i<42;i++){let [x,y]=point(i);if(x<0||x>288||y<0||y>262)throw Error('bounds')}
console.log('Store and board chests, sound, mute, second seat, deduplication and bounds OK')
`)()
