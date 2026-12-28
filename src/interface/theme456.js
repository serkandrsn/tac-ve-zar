// Reference sheets, in export order. All coordinates are in the original 2048 × 1152 space.
const dom456=typeof window!=='undefined'&&!!document.documentElement?.style&&typeof document.createElement('canvas').toDataURL==='function'
function real456(){return dom456}
const refs456=['{{binary:design/d0.webp}}','{{binary:design/d1.webp}}','{{binary:design/d2.webp}}','{{binary:design/d3.webp}}']
function sprite456(page,x,y,w,h){
 const node=document.createElement('i')
 node.className='sprite456';node.setAttribute('aria-hidden','true')
 Object.assign(node.style,{backgroundImage:'var(--sheet'+page+')',backgroundSize:204800/w+'% '+115200/h+'%',backgroundPosition:100*x/(2048-w)+'% '+100*y/(1152-h)+'%',aspectRatio:w+'/'+h})
 return node
}
// x, y, width, height, horizontal and vertical caps, blank column and blank row.
// Extract the four original corners and repeat only the text-free edge pixels.
const skins456=[
 {outer:[30,30,1988,1092,150,150,320,300,32]},
 {board:[78,182,896,906,61,62,212,500,13],history:[1677,164,313,932,25,25,1850,465,7],
  blue:[998,225,322,131,14,14,1190,253,6],red:[1334,225,322,131,14,14,1490,253,6],
  banner:[1013,435,628,73,40,12,1055],turn:[282,156,486,77,58,13,341],
  button:[1017,670,304,40,11,8,1302],roll:[1015,519,304,51,14,10,1056],
  neutral:[1016,586,200,55,12,10,1047],attack:[1229,586,197,55,12,10,1252],guard:[1439,586,198,55,12,10,1458],
  boss:[1332,818,307,53,10,9,1630],exit:[1565,172,90,36,10,8,1575]},
 {paper:[105,773,430,77,15,11,503],frame:[78,219,932,407,42,41,231,370,7],tab:[383,190,322,66,69,11,454],info:[1282,729,445,43,33,7,1316]},
 {wide:[265,170,562,59,83,9,350],dark:[81,197,930,416,33,32,140,380,6],skill:[1062,390,210,92,10,10,1069],select:[553,325,434,118,15,14,583]}
]
const castles456=[]
function atlas456(d){
 const root=document.documentElement.style,pic=new Image()
 root.setProperty('--sheet'+d,'url("data:image/webp;base64,'+refs456[d]+'")')
 pic.onload=()=>{
 const c=document.createElement('canvas'),g=c.getContext('2d')
 for(const [id,[x,y,w,h,a,b,u,v,edge]] of Object.entries(skins456[d])){
 c.width=2*a+2;c.height=v?2*b+2:h
 for(const [sx,sw,tx] of [[x,a,0],[u,2,a],[x+w-a,a,a+2]]){
 if(!v){g.drawImage(pic,sx,y,sw,h,tx,0,sw,h);continue}
 for(const [sy,sh,ty] of [[y,b,0],[v,2,b],[y+h-b,b,b+2]]){
 if(sx===u&&sy===v)continue
 g.drawImage(pic,sx,sy,sw,sh,tx,ty,sw,sh)
 }
 }
 // Exclude the playfield and baked labels from border-only frames.
 if(id==='outer'){for(const xx of [0,c.width-a])for(const yy of [0,c.height-b]){g.clearRect(xx?xx:44,yy?yy:44,a-44,b-44)}g.clearRect(a,32,2,c.height-64);g.clearRect(32,b,c.width-64,2)}
 if(edge&&id!=="outer")g.clearRect(edge,edge,c.width-2*edge,c.height-2*edge)
 root.setProperty('--'+id+'456','url('+c.toDataURL()+') '+b+' '+a+(v?'':' fill'))
 }
 // Silhouettes from the two castle crops, without adjacent random tiles.
 if(d===1){
 for(const [x,y,w,h,points] of [
 [477,250,97,122,[[2,110],[2,71],[8,62],[7,54],[15,54],[22,33],[27,52],[32,57],[40,39],[47,0],[56,42],[63,53],[70,35],[78,58],[86,57],[91,75],[96,78],[93,113],[80,119],[21,119]]],
 [447,884,156,178,[[1,125],[1,77],[12,66],[26,76],[31,72],[31,50],[42,30],[51,45],[55,35],[71,8],[77,0],[91,6],[82,10],[98,39],[109,29],[117,49],[125,68],[132,56],[153,72],[152,123],[77,177]]]
 ]){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h
 const pen=cv.getContext('2d');pen.beginPath()
 points.forEach(([a,b])=>pen.lineTo(a,b));pen.closePath();pen.clip()
 pen.drawImage(pic,x,y,w,h,0,0,w,h);castles456.push(cv)
 }
 }
 // The game title is part of the supplied banner. Replace the old build number only.
 if(d===1){
 c.width=610;c.height=160
 g.beginPath()
 ;[[2,80],[60,49],[76,24],[110,36],[202,36],[222,19],[277,18],[305,0],[332,18],[397,19],[407,36],[500,36],[535,24],[554,50],[610,81],[565,108],[533,142],[506,128],[409,130],[385,150],[332,148],[305,160],[278,148],[216,148],[193,128],[112,128],[76,142],[51,112]].forEach(([x,y])=>g.lineTo(x,y))
 g.closePath();g.clip();g.drawImage(pic,719,5,610,160,0,0,610,160)
 g.drawImage(pic,1143,79,6,28,430,74,62,28)
 root.setProperty('--title456','url('+c.toDataURL()+')')
 }
 }
 pic.src='data:image/webp;base64,'+refs456[d]
}
if(real456()){
 for(let d=0;d<4;d++)atlas456(d)
 const gallery=$('myths456')
 gallery.onclick=()=>gallery.close()
 const map=document.createElement('div');map.id='map456'
 surface36.before(map);map.append(surface36);part402(map,'div','','').id='ribbon456'
 const title=document.querySelector('main>header h1')
 if(title){const v=title.querySelector('small');title.setAttribute('aria-label',title.textContent);title.replaceChildren(v)}
}
const icons456={finance:[1027,677,26,25],fort:[1344,677,24,25],store:[1027,725,25,26],land:[1343,726,25,25],trade:[1027,775,25,26],tree:[1343,775,25,25],pet:[1027,831,25,25],raid:[1342,825,28,32],quest402:[1027,886,26,26],gear402:[1342,885,27,27],records453:[1027,935,26,26],scores454:[1342,934,26,26],dice:[1430,531,26,26],roll:[1102,531,28,28]}
const arts456={firm:[118,373,54,54],invest:[341,371,52,57],insure:[562,370,52,57],lend:[781,376,57,48],loan:[120,527,57,62],fort:[1080,356,68,74],plan0:[1390,355,46,77],plan1:[1676,356,62,73],plan2:[1080,482,68,66],plan4:[1379,474,68,80],plan5:[1674,478,70,70],small:[120,782,54,57],big:[120,782,54,57],chest:[120,921,56,56],sword:[565,920,58,56],wall:[117,1006,59,60],chart:[569,1007,48,58]}
const myth456={'Silah':[90,393],'Zırh':[497,344],'Kolye':[852,345],'Kalkan':[1207,346],'Asa':[1564,398]}
function inspectMyth456(el,name){
 const b=document.createElement('button');b.type='button';b.className='illustration456'
 b.setAttribute('aria-label',name+' · Mitik ekipmanları görüntüle')
 b.title='Mitik ekipmanları görüntüle';b.append(el)
 b.onclick=()=>$('myths456').showModal()
 return b
}
function equipment456(slot,rank){
 const myth=rank===4&&myth456[slots[slot]]
 const [x,y]=[[116,879],[415,879],[712,879],[116,986],[415,986]][slot]
 const el=myth?sprite456(0,myth[0],346,myth[1],504):sprite456(3,x,y,39,40)
 el.classList.add(myth?'myth456':'gear456')
 return el
}
function player456(p,i,box){
 box.style.removeProperty('border-left')
 box.replaceChildren()
 box.classList.toggle('down456',!!p.down456)
 const pic=p.role===5&&!p.look4?.skin?sprite456(1,1013,239,72,75):portrait(Math.max(0,p.role),i)
 pic.classList.add('face456');box.append(pic)
 const data=part402(box,'div','','data456')
 part402(data,'b',s.names[i]+(p.out?' · ELENDİ':' · '+score(s,i)+' puan'))
 part402(data,'small',p.down456?(p.down456>1?'İzleyici · '+(p.down456-1)+' hamle':'Sonraki sırada canlanır'):roles[p.role]+(form(p)?' · '+form(p):'')+' · Sv '+p.lvl+' · '+(p.lvl===8?'MAX':p.xp+' DP'))
 const coins=part402(data,'div','','money456')
 coins.append(sprite456(1,1096,284,18,19));part402(coins,'strong',p.g+' ALTIN')
 coins.append(sprite456(1,1210,282,19,21));part402(coins,'span',p.c+' (Sv '+fort(p)+')')
 const health=part402(data,'div','','bar456')
 part402(health,'div','').style.width=Math.max(0,100*p.hp/p.h)+'%'
 const row=part402(box,'div','','attributes456')
 ;[p.hp+'/'+p.h,p.a,p.def,level(s,i)].forEach((value,n)=>{
 row.append(sprite456(1,[1012,1102,1153,1196][n],323,19,21));part402(row,'span',value)
 })
}
function label456(b,id,label){
 if(!b||!icons456[id])return
 if(b.firstElementChild?.classList.contains('sprite456')&&b.textContent===label)return
 b.replaceChildren(sprite456(1,...icons456[id]));part402(b,'span',label)
}
function product456(b,section){
 const k=b.dataset.key,l=b.dataset.label
 if(!k||b.classList.contains('card456'))return
 if(k==='raid'){label456(b,'raid',l);return}
 const icon=arts456[k.replace(/^lend\d+$/,'lend')]
 const skill=/^(tree|node)/.test(k),deal=/^(pact|ally)/.test(k)
 if(!icon&&!skill&&!deal){if(/^plan/.test(k)||k==='route')b.classList.add('extra456');return}
 const [title,...details]=(section==='store'?b.getAttribute('aria-label'):l).split(' · ')
 b.className='card456 '+(icon?'paper456':'night456')
 b.replaceChildren()
 if(icon)b.append(sprite456(2,...icon))
 const body=part402(b,'div','')
 const h=part402(body,'strong',skill?title.replace(/^[⚔⛨♥◉◆✚] /,''):title)
 if(skill){
 const n=Number(k.slice(4))+(k.startsWith('node')?2:0)
 h.prepend(sprite456(3,[1112,1331,1574,1794][n%4],n<4?401:509,24,25))
 }
 if(deal)h.prepend(sprite456(3,k.startsWith('pact')?251:696,342,35,30))
 const info=part402(body,'small',details.join(' · '))
 if(section==='store'){info.replaceChildren(details[0]+' · ',sprite456(2,268,811,21,26),details[1])}
}
function decorate456(){
 if(!real456())return
 const a=$('actions'),panel=$('panel')
 const quick=open454==='scores'||open454==='record453'
 const page=paused?'':shop||open454
 panel.dataset.page=page
 panel.classList.toggle('paperPanel456',['finance','land','fort','store'].includes(page))
 panel.classList.toggle('compare456',quick)
 document.querySelectorAll('#form28 input,#form28 button,#emoji28 button').forEach(el=>el.disabled=!!(mode==='net'&&s.phase!=='end'&&watching456(s,me)))
 if($('myths456').open&&open454!=='bag')$('myths456').close()
 if(!mode||s.phase==='class'){if($('settings455').querySelector('i')){$('settings455').textContent='⚙';$('home452').textContent='⏏ Çıkış';$('sound').querySelector('i')?.remove()}return}
 if(quick&&$('scores').parentElement===$('panel'))$('record453').after($('scores'))
 if(quick){
 records453($('record453').chosen453??owner453());scorePanel()
 $('scores').hidden=$('record453').hidden=false
 }
 const r=$('ribbon456')
 r.hidden=!!(s.move||cue361()||s.phase==='end'||(Date.now()<until453&&s.phase==='roll'))
 r.textContent='✦ Tur '+s.r+'/'+limit(s)+' · '+s.names[s.t]+' · Zar '+(s.die||'–')+' ✦'
 const stats=$('stats')
 if(stats.children.length!==s.p.length)stats.replaceChildren(...s.p.map(()=>document.createElement('article')))
 s.p.forEach((p,i)=>{
 const card=stats.children[i];card.classList.toggle('active',i===s.t)
 const signature=[s.names[i],p.role,p.look4?.skin,p.lvl,p.xp,p.out,p.down456,p.c,p.g,p.hp,p.h,p.a,p.def,level(s,i),score(s,i),form(p),fort(p)].join('|')
 if(card.dataset.values!==signature){player456(p,i,card);card.dataset.values=signature}
 })
 const turn=s.uid+'-'+s.t
 if(stats.dataset.turn!==turn&&mobile362.matches&&s.p.length>2){
 stats.scrollLeft=Math.max(0,stats.children[s.t].offsetLeft-stats.offsetLeft-5)
 }
 stats.dataset.turn=turn
 if(!muted&&!document.querySelector('#sound .sprite456'))$('sound').prepend(sprite456(1,1006,179,26,23))
 $('settings455').replaceChildren(sprite456(1,1522,178,26,25))
 if(!$('home452').querySelector('i')){$('home452').replaceChildren(sprite456(1,1574,178,24,24),' Çıkış')}
 for(const b of a.querySelectorAll('[data-market]'))label456(b,b.dataset.market,b.textContent.replace(/^[▴▾] /,'').replace('Yetenek ağacı','Yetenek Ağacı'))
 label456(a.querySelector('.roll451'),'roll',s.names[s.t]+' · Zar At')
 label456(a.querySelector('.special453'),'dice','Özel Zar')
 for(const id of Object.keys(pages454)){
 const b=$(id)
 label456(b,id,quick&&!b.hidden?'İstatistikler & Puan Tablosu':id==='scores454'?'Puan Tablosu':id==='records453'?'İstatistikler':b.textContent.replace(/^⚑ /,''))
 }
 a.querySelectorAll('.stances453 button').forEach((b,n)=>{
 if(b.querySelector('i'))return
 const sub=b.querySelector('small');sub.textContent='('+sub.textContent+')'
 b.replaceChildren(sprite456(1,[1071,1281,1486][n],592,24,25),['Dengeli','Hücum','Savunma'][n],sub)
 })
 a.querySelectorAll('button[data-key]').forEach(b=>product456(b,page))
 a.querySelectorAll('.villa455:empty').forEach(b=>b.append(sprite456(2,1073,797,103,77)))
 if(page==='fort'||page==='land')a.querySelectorAll('.caption').forEach(el=>{
 if(/Dayanıklılık|Tam bölge/.test(el.textContent)){el.classList.add('info456');el.textContent=el.textContent.replace('🏰 ','')}
 })
}

