const html=require('fs').readFileSync('TacVeZar-v451.html','utf8')
new Function(html.split('<script>')[1].split('</script>')[0])
const {game,act,landCost}=Function(html.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act,landCost}')()
for(let n=0;n<100;n++){
let s=game()
for(let a=0;a<2000&&s.phase!=='end';a++){
if(s.move)s.move.at=0
if(s.f)s.f.at=0
let o=s.owners[s.p[s.t].pos]
act(s,s.t,({class:'class'+(n+s.t)%4,perk:'perk'+s.options?.[0],move:'tick',roll:'roll',fight:(s.p[s.t].g<140||s.f?.hit||s.f?.pending)?'tick':'skill',chance:'safe',kristal:'atk',ev:o&&o.i!==s.t?'battle':!o&&s.p[s.t].g>=landCost(s,s.p[s.t].pos)?'buy':'pass'})[s.phase])
}
if(s.phase!=='end')throw Error(JSON.stringify(s))}
console.log('100 games OK')
async function post(d){return (await fetch('http://localhost:8080/api',{method:'POST',body:JSON.stringify(d)})).json()}
;(async()=>{
let a=await post({join:true,code:''}),code=a.code,b=await post({join:true,code})
for(let u of [a,b])b={...b,...await post({code,token:u.token,ready:true}),token:b.token}
let v=await post({code,token:b.token,k:'roll',rev:b.rev})
if(v.rev!==b.rev)throw Error('turn')
v=await post({code,token:a.token,k:'class0|Serkan',rev:b.rev})
v=await post({code,token:b.token,k:'class3|Ece',rev:v.rev})
if(v.s.names.join(',')!=='Serkan,Ece')throw Error('names')
if(v.s.p[0].role!==0||v.s.p[1].role!==3)throw Error('classes')
v=await post({code,token:a.token,k:'roll',rev:v.rev})
let u=await post({code,token:b.token})
if(!v.s.die||JSON.stringify(u.s)!==JSON.stringify(v.s))throw Error('sync')
console.log('online OK')})()
