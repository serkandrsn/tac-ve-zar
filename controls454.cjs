const prefix=require('fs').readFileSync('menu.cjs','utf8').split("$('actions').firstChild.onclick()")[0]
eval(prefix+`
let checks=0
function verify454(test,label){if(!test)throw Error(label);checks++}
for(let count=2;count<=4;count++){
 mode='local';solo=false;s=game({count});s.phase='roll';s.p.forEach((v,i)=>{v.role=i;v.g=5000;v.lvl=6})
 for(let i=0;i<count;i++){
 s.t=i;show()
 verify454($('players454').children.length===count,'history')
 for(const [id,page] of Object.entries(pages454)){
 const b=$(id)
 b.onclick()
 verify454(!$('jump402').hidden&&!b.hidden&&$(page).hidden===false&&$('actions').hidden,page)
 for(const [other,section] of Object.entries(pages454))if(id!==other)verify454($(other).hidden&&$(section).hidden,'shared')
 if(page==='bag')verify454(owner453()===i,'seat')
 b.onclick()
 verify454(!open454&&!$('actions').hidden&&$(page).hidden,'close')
 }
 const actions=()=>$('actions').children
 const labels=actions().filter(b=>b.className==='menu351'||b.className==='special453').map(b=>b.textContent)
 verify454(labels.length>=8,'menus '+labels)
 for(let label of labels){
 actions().find(b=>b.textContent===label).onclick()
 verify454(shop&&$('jump402').hidden,'open '+label)
 let close=actions().find(b=>b.className===(shop==='dice'?'special453':'active351'))
 verify454(close,'close '+label)
 close.onclick()
 verify454(!shop&&!$('jump402').hidden,'return '+label)
 }
 }
}
console.log(checks,'UI checks')
\x60)()`)
