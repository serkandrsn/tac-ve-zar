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
 if(kind==='mülk')kind='kuşatma'
 if(kind==='şans'&&s?.cue361?.outcome){
  const text=s.cue361.text||''
  if(/Işınlan|Kalene dön/.test(text))kind='portal'
  else if(/Haraç|haraç|kese/.test(text))kind='coins'
  else if(/El koy|Zorunlu satış/.test(text))return detail610('seal')
  else if(/Usta demirci/.test(text))return detail610('forge')
  else if(/Yaşam pınarı/.test(text))kind='şifa'
  else if(/Taş tılsım/.test(text))return detail610('rune')
 }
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
// Short, non-musical foley. Offsets are in audio-clock seconds, never timers.
let lastUi610=-1,lastAction610=-1
function detail610(kind){
 if(!ac||muted||paused||document.hidden||ac.state!=='running')return
 const thud=(start,end,len,at=0,level=.017)=>effect(start,end,len,'triangle',at,level)
 const glass=(start,end,len,at=0,level=.016)=>effect(start,end,len,'sine',at,level)
 switch(kind){
 case 'forge':
  noiseHit362(1330,.075,.09);thud(384,82,.12);glass(1120,1050,.27,.024)
  noiseHit362(860,.085,.07,.14);glass(1365,1330,.29,.145,.011);break
 case 'craft':
  noiseHit362(420,.13,.12);thud(210,76,.15);noiseHit362(1250,.22,.09,.105);glass(475,1060,.28,.11);break
 case 'scrap':
  thud(255,65,.14);noiseHit362(1050,.15,.12);noiseHit362(720,.18,.08,.08);break
 case 'build':
  thud(155,58,.13);noiseHit362(470,.12,.12);thud(220,78,.12,.13);noiseHit362(705,.12,.09,.13);glass(765,730,.22,.21,.009);break
 case 'equip':
  noiseHit362(850,.085,.09);thud(305,125,.095);glass(718,547,.12,.048,.011);break
 case 'potion':
  glass(275,575,.11);glass(369,789,.12,.087);noiseHit362(690,.28,.044,.02);break
 case 'reward':
  glass(468,999,.19);noiseHit362(1450,.22,.058);glass(1082,1076,.34,.122);break
 case 'seal':
  noiseHit362(940,.11,.07);thud(158,69,.14,.073);noiseHit362(380,.13,.11,.08);break
 case 'depth':
  thud(175,75,.23);noiseHit362(430,.25,.115);thud(138,60,.3,.165,.012);break
 case 'secret':
  noiseHit362(520,.39,.095);glass(164,721,.38,.06);glass(997,985,.27,.32,.009);break
 case 'ally':
  noiseHit362(960,.19,.064);glass(288,660,.16,.045,.014);break
 case 'stance':
  thud(247,121,.09,0,.013);noiseHit362(910,.1,.053);break
 case 'rune':
  glass(210,994,.24);glass(1030,808,.28,.096,.009);noiseHit362(1150,.21,.038);break
 }
}
const actionProfiles610={
 forge:'forge',raise:'forge',temper:'forge',make:'craft',fuse:'craft',scrap:'scrap',
 plan:'build',build:'build',keep:'build',fort:'build',guild:'build',wall:'build',guard:'build',
 wear:'equip',unwear:'equip',put:'equip',equip:'equip',sword:'equip',
 brew:'potion',small:'potion',big:'potion',drink:'potion',herbs:'potion',
 claim:'reward',ascend:'reward',ally:'seal',extend:'seal',pact:'seal',peace:'seal',swap:'seal',
 chart:'depth',enter:'depth',deeper:'depth',detour:'depth',secret:'secret',pet:'ally',stance:'stance',
 gem:'rune',rune:'rune',node:'rune',focus:'rune',tree:'rune',path:'rune',perk:'rune'
}
function actionSound362(){
 const a=s.audio362
 if(!a||!mode)return
 const id=s.uid+':'+a.seq
 if(id===heardAction362)return
 heardAction362=id
 const key=a.key
 if(Date.now()+(mode==='net'?clockDelta:0)-a.at>1600||key==='chest'||key==='card')return
 if(ac){
  if(ac.currentTime>=lastAction610&&ac.currentTime-lastAction610<.09)return
  lastAction610=ac.currentTime
 }
 if(Object.hasOwn(actionProfiles610,key))detail610(actionProfiles610[key])
 else if(/^(buy|pay|bid|auction|invest|loan|cash|accept|sell|firm|route|trade|insure|vendor|mort|lot|lend|merchant|underground)/.test(key))eventSound362('coins')
 else if(/^(battle|raidland)/.test(key))eventSound362('metal')
 else if(/^(ult|cast|skill|atk|raid)/.test(key))eventSound362('magic')
 else if(key==='hp')eventSound362('şifa')
 else eventSound362(key==='risk'?'şans':'choice')
}
let ac,muted=false,previous='',priorHit=0,priorStep=-1
function unlock(){
 if(muted)return
 try{ac??=new (globalThis.AudioContext||globalThis.webkitAudioContext)();if(ac.state==='suspended'||ac.state==='interrupted')ac.resume()}catch{}
}
function effect(start,end,duration,shape='triangle',offset=0,peak=.026){
 if(!ac||muted||document.hidden||paused||ac.state!=='running')return
 const osc=ac.createOscillator(),vol=ac.createGain(),a=ac.currentTime+offset
 osc.type=shape==='sine'?'sine':'triangle';start=Math.min(1500,start);end=Math.min(1650,end);osc.frequency.setValueAtTime(start,a);osc.frequency.exponentialRampToValueAtTime(end,a+duration)
 vol.gain.setValueAtTime(.001,a);vol.gain.linearRampToValueAtTime(peak,a+.013);vol.gain.exponentialRampToValueAtTime(.0001,a+duration)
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

// Only controls outside btn() need a navigation click. Preserve mute and pause.
document.addEventListener('click',e=>{
 const b=e.target?.closest?.('#jump402 button,#settings455,#done455,#filters button,#players454 button,#actions.front457 button,#items .tile402 [aria-expanded]')
 if(!b||b.disabled||muted||paused||document.hidden||!ac||ac.state!=='running')return
 if(ac.currentTime>=lastUi610&&ac.currentTime-lastUi610<.095)return
 lastUi610=ac.currentTime
 const closing=b.id==='done455'||b.getAttribute('aria-expanded')==='true'
 effect(closing?472:302,closing?242:517,.082,'sine',0,.012)
 noiseHit362(740,.067,.043)
},true)
