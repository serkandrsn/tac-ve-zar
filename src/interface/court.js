const refs453=[0,2,3,4,5,6].map((n,i)=>{
 if(typeof Image==='undefined')return null
 const pic=new Image();pic.src='data:image/webp;base64,'+['{{binary:ref0.webp}}','{{binary:ref2.webp}}','{{binary:ref3.webp}}','{{binary:ref4.webp}}','{{binary:ref5.webp}}','{{binary:ref6.webp}}'][i]
 document.documentElement?.style?.setProperty?.('--ref'+n,'url("'+pic.src+'")')
 return pic
})
let announced453='',until453=0,library453='',observed453={},unread453={}
function owner453(){return mode==='net'?me:solo?0:viewer452>=0&&last452===s.uid+'-'+s.t?viewer452:s.t<s.humans?s.t:0}
function mark453(b,id){b?.classList?.toggle('new453',!!unread453[owner453()]?.[id])}
function ack453(id){
 const badges=unread453[owner453()]
 if(badges)delete badges[id]
 if(id==='gear'||id==='stats')mark453($(id==='gear'?'gear402':'records453'),id)
}
function refresh453(){
 const visible=!!mode&&s.phase!=='class'
 if($('record453'))$('record453').hidden=!visible||open454!=='record453'
 if(!visible){announced453='';until453=0;return}
 if(library453!==s.uid){library453=s.uid;observed453={};unread453={};$('record453').open=false;$('record453').chosen453=null}
 s.p.forEach((v,i)=>{
 const current={gear:[...v.bag.map(n=>'b'+n),...v.pack.map(z=>'p'+z.set+'/'+z.slot+'/'+z.rank),...(v.artifacts||[]).map(n=>'a'+n)],tree:[...(v.nodes455||[]).map(n=>'node'+n),...v.perks.map(n=>'t'+n),'l'+v.lvl,...v.tree.map((n,i)=>i+'t'+n)],pet:[...v.runes,'p'+v.pet,'r'+Math.min(v.lvl,3)],fort:[...(v.buildings||[]),'f'+fort(v)],stats:[v.path,form(v),v.relic,'attack'+v.a,'armor'+v.def,'health'+v.h],path:v.lvl>=2&&v.path==null?['open']:[]}
 const prev=observed453[i],badges=unread453[i]??={}
 if(prev)for(const [k,values] of Object.entries(current)){
 if(k==='stats'&&current.stats.every((val,j)=>val===prev.stats[j]||j>=3&&+val.replace(/\D/g,'')<=+prev.stats[j].replace(/\D/g,'')))continue
 const old=prev[k].slice()
 if(values.some(v=>{const n=old.indexOf(v);if(n<0)return true;old.splice(n,1);return false})){
 badges[k]=true
 if(k==='tree'||k==='pet')badges.stats=true
 }}
 observed453[i]=current
 })
 mark453($('gear402'),'gear');mark453($('records453'),'stats')
}
function turn453(){
 if(!mode||s.phase!=='roll'||s.t>=s.humans||mode==='net'&&(!s.ready||s.t!==me))return
 const key=[s.uid,s.r,s.t].join('/')
 if(announced453===key)return
 announced453=key;until453=Date.now()+2250
 if(mobile362.matches&&!document.hidden)surface36.scrollIntoView?.({block:'nearest',behavior:'instant'})
 effect(588,590,.21,'sine');effect(880,884,.36,'sine',.16)
}
function product453(b,k,l){
 const [title,info,price,id]=({small:['Şifa iksiri','+25 can',60,26],big:['Büyük iksir','+50 can',100,26],chart:['Zindan','5 kat · Kâr garantisi yok',150,19],chest:['Sandık','1 temel eşya',120,23],sword:['Kılıç','+4 hasar',150,28],wall:['Onarım','+30 kale canı',150,14]})[k]||[l,'','',23]
 b.className='market453';b.textContent='';b.setAttribute?.('aria-label',title+' · '+info+' · '+price+' altın')
 if(k==='small'||k==='big')part402(b,'span','','potion453')
 else b.append(picture(id,'symbol453'))
 part402(b,'strong',title);part402(b,'small',info);part402(b,'b','🪙 '+price+' altın')
}
function records453(i){
 const p=s.p[i],box=$('ledger453')
 if(!p||p.role<0||!box)return
 box.replaceChildren()
 let group=part402(box,'div','','owners453')
 s.names.forEach((name,id)=>{const b=part402(group,'button',name);b.disabled=id===i;b.onclick=()=>{records453(id);$('record453').chosen453=id}})
 function card(title,lines){
 const c=part402(box,'section','','entry453')
 part402(c,'h3',title)
 for(let t of lines.filter(Boolean))part402(c,'div',t)
 }
 const book=s.ledger453?.[i]||{in:0,out:0,rounds:{}},row=book.rounds[s.r]||[0,0],net=book.in-book.out
 const crit=Math.min(65,(p.role===4?20:4)+6*countOf(p,5)+bonusOf(p,2)+6*crest(p,6)+relicBonus(p,4))
 card('⚔ '+roles[p.role]+' · Sv '+p.lvl,['♥ '+p.hp+' / '+p.h+' can · '+p.xp+' DP','Saldırı '+p.a+' · Savunma '+p.def,'Kritik %'+crit+' · Kaçınma %'+Math.min(45,(p.role===5?15:0)+countOf(p,6)*4),'Zafer '+p.w+' · Puan '+score(s,i),traits[p.role],p.lvl>=5&&[4,5].includes(p.role)&&'Çift sayılı darbeler +2',p.lvl>=3&&[2,3,6,7,9,11].includes(p.role)&&'Çift sayılı darbeler +'+Math.min(4,1+Math.floor(p.lvl/2)),form(p)])
 card('✦ Yetenekler',[branches[p.role]+' · +'+p.tree[0]*5+' özel hasar','İlk darbede +'+p.tree[1]*5+' kalkan',p.path!=null&&pathText(p,p.path),'Ustalık '+mastery(p)+'/5 · '+ult[p.role]+' · '+ultimateInfo[p.role],...(p.nodes455||[]).map(n=>nodes455[n].slice(0,2).join(' · ')),...p.perks.map(n=>talents[n])])
 card('◆ Ek güçler',['Donanım ve set · +'+(bonusOf(p,0)+setPower(p))+' hasar · '+Math.ceil(bonusOf(p,1)/2)+' hasar azaltma','Taş ve kalıntı · +'+(stone(p,0)+relicBonus(p,0)+(p.relic||0))+' hasar · +'+(stone(p,1)+relicBonus(p,2))+' koruma',p.pet>=0&&pets[p.pet]+' · '+benefits[p.pet],...p.runes.map(n=>runes[n]+' · '+powers[n]),combos[combo(p)],...p.worn.filter(n=>n>=0).map(n=>item(n,p)),...active(p).map(label),...(p.artifacts||[]).map(relicText)])
 const company=p.firm?45+(p.route?Math.max(0,routes(s,i)-1)*18:0):0
 const base=35+(skill455(p,3)?14:0)+40*complete(s,i)+15*level(s,i)+(p.perks.includes(3)?20:0)+25*countOf(p,3)+bonusOf(p,3)*10
 const estimate=Math.round(base*(p.role===3?1.16:1)*(s.climate===3?.5:1))+(p.role===11?15:0)+(p.path===2?25+p.role%5*4:0)+company-Math.ceil(company*.15)+(built(p,4)?25:0)+(built(p,5)?35:0)+stone(p,2)*10+relicBonus(p,1)+24*crest(p,8)+10*p.perks.filter(n=>n>=144).length+(p.pet===2?10+10*pet500(p):0)+(p.keep===0?35:0)+(p.focus===1&&p.role===3?20:0)+(mythic500(p,4)?25:0)+(s.climate===9?60:0)+(p.role===3&&p.firm?(p.focus===0?45:20):0)
 card('🪙 Hazine · '+p.g+' altın',['Sıra başı tahmini +'+estimate+' (taksit öncesi)',company&&'Şirket +'+company+' · Vergi −'+Math.ceil(company*.15),'Borç '+((p.debt||0)+(p.borrow?.due||0))+' · Taksit −'+(Math.min(p.debt||0,60)+Math.min(p.borrow?.due||0,55)),p.deposit&&'Vade · Tur '+p.deposit+' / +255','Bu tur +'+row[0]+' / −'+row[1],'Toplam giriş +'+book.in+' · Çıkış −'+book.out,'Net '+(net>0?'+':'')+net+' · Başlangıç altını hariç'])
 card('♜ Kale · Sv '+fort(p),['Dayanıklılık '+p.c+'/'+maxFort(p),...(p.buildings||[]).map(n=>fortPlans[n][0]+' · '+fortPlans[n][3]),'Tam bölge '+complete(s,i),...Object.keys(s.owners).filter(x=>s.owners[x].i===i).map(x=>'#'+(+x+1)+' · Sv '+s.owners[x].l+' · '+(s.owners[x].loan?'İpotekli':'Kira '+rent(s,x)))])
 card('◷ Tur hareketleri',Object.entries(book.rounds).reverse().map(([n,[a,b]])=>'Tur '+n+'　+'+a+'　−'+b+'　Net '+(a-b)).concat(net||book.in||book.out?[]:['Henüz işlem yok']))
}
