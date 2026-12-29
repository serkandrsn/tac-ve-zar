// Track numeric changes independently of card replacement and online redraws.
const feedback610={match:'',turn:'',page:'',previous:[],ultimate:null}
function animate610(node,frames,duration,delay=0){
 if(!node?.animate||document.hidden||low500||paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 node.animate(frames,{duration,delay,easing:'cubic-bezier(.22,.68,.28,1)'})
}
function feedbackFrame610(stats,actions,page){
 const f=feedback610,match=s.uid+'-'+s.match,turn=match+'-'+s.r+'-'+s.t
 document.body.classList.toggle('quiet610',!!low500||!!paused)
 if(f.match!==match){f.match=match;f.previous=[];f.turn=f.page='';f.ultimate=null}
 for(let i=0;i<s.p.length;i++){
  const p=s.p[i],last=f.previous[i],card=stats.children[i]
  f.previous[i]={hp:p.hp,h:p.h,g:p.g,c:p.c,l:p.lvl}
  if(!last||!card)continue
  if(p.hp!==last.hp||p.h!==last.h){
   const bar=card.querySelector('.bar456 div')
   if(bar)animate610(bar,[{width:Math.min(100,100*last.hp/Math.max(1,last.h))+'%'},{width:bar.style.width}],330)
   animate610(card.querySelector('.attributes456 span'),[{color:p.hp<last.hp?'#ff937f':'#96ffbb',scale:'1.13'},{scale:'1'}],460)
  }
  if(p.g!==last.g)animate610(card.querySelector('.money456 strong'),[{scale:'1'},{scale:'1.08',color:p.g>last.g?'#fff3a5':'#ffc09a'},{scale:'1'}],430)
  if(p.c!==last.c)animate610(card.querySelector('.money456 span'),[{color:p.c<last.c?'#ff978a':'#91ffc5'},{}],520)
  if(p.lvl>last.l)animate610(card.querySelector('.face456'),[{filter:'brightness(1)'},{filter:'brightness(1.55) drop-shadow(0 0 4px #ffdc77)'},{filter:'brightness(1)'}],760)
 }
 const roll=actions.querySelector('.roll451:not(:disabled)')
 if(roll&&!page&&!paused&&!cue361()&&s.phase==='roll'&&f.turn!==turn){
  f.turn=turn
  animate610(roll.querySelector('i'),[{rotate:'0deg'},{rotate:'-24deg',scale:'1.2'},{rotate:'14deg'},{rotate:'-6deg'},{rotate:'0deg'}],660)
  animate610(roll,[{filter:'brightness(1)'},{filter:'brightness(1.25)'},{filter:'brightness(1)'}],850)
 }
 if(page!==f.page){
  f.page=page
  if(page)animate610(document.querySelector('#panel .active351,#jump402 .chosen454,#actions .special453[aria-expanded=true]'),[{translate:'0 -4px',opacity:.75},{translate:'0 0',opacity:1}],220)
 }
 if(s.f&&s.phase==='fight'){
  const ultBtn=Array.from(actions.children).find(b=>b.tagName==='BUTTON'&&b.textContent.startsWith('✦ '+ult[s.p[s.t].role]))
  if(ultBtn){
   const id=match+'-'+s.r+'-'+s.t+'-'+s.f.type+'-'+s.f.target+'-'+s.run?.depth
   if(f.ultimate!==id)animate610(ultBtn,[{filter:'brightness(1)'},{filter:'brightness(1.4)',boxShadow:'inset 0 0 14px #f5bf5866'},{filter:'brightness(1)'}],820)
   f.ultimate=id
  }
 }
}
