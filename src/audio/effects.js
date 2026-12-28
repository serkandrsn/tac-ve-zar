let noise362,heardAction362='',roll362='',ambient362=0
const voices362=new Set()
function silence362(){
 for(const voice of voices362){try{voice.stop()}catch{}}
 voices362.clear()
}
function play362(src,vol,time,len){
 voices362.add(src)
 src.onended=()=>{voices362.delete(src);src.disconnect?.();vol.disconnect?.()}
 src.start(time);src.stop(time+len+.01)
}
function noiseHit362(hz,len,level=.085,delay=0){
 if(!ac?.createBufferSource||!ac.createBiquadFilter||muted||paused||document.hidden||ac.state!=='running')return
 if(!noise362){
 noise362=ac.createBuffer(1,ac.sampleRate,ac.sampleRate)
 let data=noise362.getChannelData(0),seed=77
 for(let j=0;j<data.length;j++){seed=seed*16807%2147483647;data[j]=seed/1073741824-1}
 }
 const source=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain(),at=ac.currentTime+delay
 source.buffer=noise362;filter.type='bandpass';filter.frequency.value=Math.min(1950,hz);filter.Q.value=1.1
 gain.gain.setValueAtTime(.0001,at);gain.gain.linearRampToValueAtTime(Math.min(.044,level*.25),at+.014)
 gain.gain.exponentialRampToValueAtTime(.0001,at+len)
 source.connect(filter);filter.connect(gain);gain.connect(mix480())
 play362(source,gain,at,len)
}
function eventSound362(kind){
 const bank={
 'ev':[235,78,.17,520],'kale':[178,63,.42,300],'kuşatma':[115,38,.55,440],
 'canavar':[139,46,.48,245],'arena':[430,95,.3,1050],'düello':[1270,240,.28,2300],
 'zindan':[153,33,.66,180],'mezarlık':[357,83,.65,670],'portal':[120,1530,.5,1330],
 'hazine':[1560,2020,.32,3500],'kristal':[810,2320,.44,3900],'tapınak':[610,970,.64,2700],
 'şifa':[340,1060,.56,2400],'şans':[445,915,.23,1880],'demirci':[1770,515,.29,3400],
 'kara borsa':[353,131,.26,1300],'kumarhane':[1210,570,.17,3930],
 coins:[1600,1270,.18,3700],metal:[845,238,.2,2200],magic:[275,1070,.41,1470],
 miss:[390,106,.11,1600],break:[165,45,.4,800],choice:[705,438,.12,1900]
 }
 const [a,b,len,hz]=bank[kind]||bank.choice
 effect(a,b,len,hz<600?'sawtooth':hz>2500?'sine':'triangle')
 noiseHit362(hz,len*.9,.16)
 if(hz>=2500)effect(a*1.31,b*1.15,len*.63,'sine',.09)
 if(hz<600)effect(a*.81,b,.23,'triangle',.13)
 if(kind==='şans'||kind==='kumarhane')for(let j=1;j<4;j++)noiseHit362(2400-j*180,.08,.14,j*.074)
}
function actionSound362(){
 const a=s.audio362
 if(!a||!mode)return
 const id=s.uid+':'+a.seq
 if(id===heardAction362)return
 heardAction362=id
 if(Date.now()+(mode==='net'?clockDelta:0)-a.at>1600||a.key==='chest')return
 const key=a.key
 if(/^(buy|pay|bid|auction|invest|loan|cash|accept|sell|firm|route|trade|insure)/.test(key))eventSound362('coins')
 else if(/^(wear|put|sword|wall|fort|fuse|equip|battle)/.test(key))eventSound362('metal')
 else if(/^(rune|gem|ult|cast|skill|perk|path|tree|atk|raid)/.test(key))eventSound362('magic')
 else if(/^(hp|drink|small|big)/.test(key))eventSound362('şifa')
 else eventSound362(key==='risk'?'şans':'choice')
}
let ac,muted=false,previous='',priorHit=0,priorStep=-1
function unlock(){
 if(muted)return
 try{ac??=new (globalThis.AudioContext||globalThis.webkitAudioContext)();if(ac.state==='suspended'||ac.state==='interrupted')ac.resume()}catch{}
}
function effect(start,end,duration,shape='triangle',offset=0){
 if(!ac||muted||document.hidden||paused||ac.state!=='running')return
 const osc=ac.createOscillator(),vol=ac.createGain(),a=ac.currentTime+offset
 osc.type=shape==='sine'?'sine':'triangle';start=Math.min(1500,start);end=Math.min(1650,end);osc.frequency.setValueAtTime(start,a);osc.frequency.exponentialRampToValueAtTime(end,a+duration)
 vol.gain.setValueAtTime(.001,a);vol.gain.linearRampToValueAtTime(.026,a+.013);vol.gain.exponentialRampToValueAtTime(.0001,a+duration)
 osc.connect(vol);vol.connect(mix480());play362(osc,vol,a,duration)
}
document.addEventListener('click',unlock,true)
$('sound').onclick=()=>{
 muted=!muted;persist30('tz455mute',muted);$('sound').textContent=muted?'Ses kapalı':'Ses açık'
 music30();if(muted){silence362();ac?.suspend()}else{unlock();effect(350,900,.14)}
}


let cueShown361=false,heard361=''

var bus480,owner480
function mix480(){if(!ac.createDynamicsCompressor)return ac.destination;if(owner480!==ac){owner480=ac;bus480=ac.createDynamicsCompressor();bus480.threshold.value=-17;bus480.ratio.value=5;bus480.attack.value=.005;bus480.release.value=.19;bus480.connect(ac.destination)}return bus480}
