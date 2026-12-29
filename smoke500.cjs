const fs=require('fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('TacVeZar-v610.html','utf8')
const {game,act,computer,roomService457}=Function(html.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act,computer,roomService457}')()
let seed=42
Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const t=game({gold:600,rounds:15}),p=t.p[0]
act(t,0,'class0');act(t,1,'class5');p.ore=20;p.lvl=3
for(const k of ['make-2-3','temper-0','focus-0','ascend','keep-1'])act(t,0,k)
assert.equal(p.pack[0].rank,2);assert.equal(p.keep,1);assert(p.master500);assert.equal(p.g,185)
t.r=3;act(t,0,'lot');act(t,0,'bid');act(t,1,'fold');assert.equal(p.pack.length,2)
for(let rule=0;rule<4;rule++){
 const s=game({rule,count:2+rule%3,rest:rule,loss:10*rule,rounds:10})
 for(let n=0;n<2000&&s.phase!=='end';n++){
 let k=computer(s,2)
 if(!k){(s.f||s.move).at=0;k='tick'}
 const before=JSON.stringify(s)
 act(s,s.t,k)
 if(JSON.stringify(s)===before)throw Error(s.phase+' '+k+' '+s.r)
 }
 assert.equal(s.phase,'end');assert(s.timeline)
}
const server=roomService457({code:()=>Math.random().toString(36).slice(2,8),token:()=>Math.random().toString()})
const rooms=Array.from({length:25},()=>server.handle({code:'',join:true,name:'Test'}))
for(const {code,token,lobby} of rooms)server.handle({code,token,version:lobby.version,edit:{key:'rest',value:1}})
for(let i=0;i<40;i++)for(const {code,token} of rooms)assert.equal(server.handle({code,token}).lobby.config.rest,1)
console.log('4 games, items, skills, auction, 25 rooms / 1000 polls OK')
