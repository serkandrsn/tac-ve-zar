function jewel450(slot,rank,set=0){
 if(typeof sprite456==="function"&&real456())return equipment456(slot,rank)
 const shell=document.createElement('img')
 shell.className='gearPic'
 shell.alt=slots[slot]
 const color=metals450[rank]||gold
 const shapes=[
 '<path fill="#e5f4fb" d="M26 4L25 11 13 23 9 19 21 7Z"/><path d="M6 16L16 26 18 23 8 13ZM4 25L9 20 12 23 7 28Z"/>',
 '<path d="M5 9L12 5Q16 14 20 5L27 9 24 16 22 14 22 27 10 27 10 14 8 16Z"/><path fill="#fff3cc" d="M10 15L16 18 22 15 16 23Z"/>',
 '<path d="M4 18Q4 4 16 4T28 18L25 26 19 28 19 17 13 17 13 28 7 26Z"/><path d="M5 13H27V16H5Z" fill="#f6edcb"/>',
 '<circle cx="16" cy="19" r="9" fill="none" stroke="'+color+'" stroke-width="4"/><path d="M8 7L13 3H19L24 7 16 16Z"/>',
 '<path d="M4 5L16 19 28 5" fill="none" stroke="'+color+'" stroke-width="3"/><path d="M16 12L23 19 16 29 9 19Z"/>'
 ]
 shell.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="1" y="1" width="30" height="30" rx="7" fill="#152534" stroke="'+color+'"/><g fill="'+color+'" stroke="#1a1223" stroke-linejoin="round">'+shapes[slot]+'</g><circle cx="16" cy="18" r="2" fill="'+hues36[set%12]+'"/></svg>')
 return shell
}
function delta450(el,delta,label){
 const diff=part402(el,'span',(delta>0?'▲ +':delta<0?'▼ ':'＝ ')+delta+' '+label+' · kuşanılana göre','delta450')
 diff.style.color=delta>0?'#9ef3bb':delta<0?'#ffae99':'#d1dedc'
}
function packCompare450(row,v,p){
 let old=p.pack.find(a=>a.on&&a.slot===v.slot)
 if(v.on)return
 const stat=['hasar','savunma','kritik','altın/tur']
 if(v.slot<2&&p.worn[v.slot]>=0){delta450(row,(v.slot?Math.ceil(strength(v)/2):strength(v))-base452(p,p.worn[v.slot]),stat[v.stat]);return}
 if(v.stat===1){delta450(row,Math.ceil(strength(v)/2)-Math.ceil((old?strength(old):0)/2),'savunma');return}
 if(!old||old.stat===v.stat)delta450(row,(strength(v)-(old?strength(old):0))*(v.stat===3?10:1),stat[v.stat])
 else {
 part402(row,'span','▲ '+stat452(v),'plus451')
 part402(row,'span','▼ '+stat452(old).replace('+','−')+' · çıkarılacak','curse402')
 }
}
