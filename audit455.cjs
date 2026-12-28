const fs=require('fs'),a=require('node:assert/strict')
let seed=455
const rng=Object.create(Math)
rng.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const {game,act,playAction,migrate455,guard455,points455,beast455,active,impact,clash,skill455}=Function('Math',fs.readFileSync('src/engine/rules.js','utf8')+';return {game,act,playAction,migrate455,guard455,points455,beast455,active,impact,clash,skill455}')(rng)
function start(role=2){
 const s=game();act(s,0,'class'+role);act(s,1,'class'+(role+1)%12);return s
}
for(const slot of [0,1]){
 const s=start(),p=s.p[0],stat=slot?'def':'a',base=slot*3,k=(cmd)=>act(s,0,cmd)
 p.g=2000;p.bag=[base];p.pack=[{slot,stat:slot,set:2,rank:1,plus:2,on:false}]
 const value=p[stat]
 k('wear'+base);const equipped=p[stat]
 k('vendor-'+base);a.equal(p.bag.length,1);k('raise-'+base);a.equal(p[stat],equipped+1)
 k('put-0');a.equal(p.worn[slot],-1);a.equal(p[stat],value);a.equal(active(p).length,1)
 k('cashout-0');a.equal(active(p).length,1);k('forge-0');a.equal(p.pack[0].plus,3)
 k('wear'+base);a.equal(active(p).length,0);a.equal(p[stat],equipped+1)
 p.pack[0].on=true;migrate455(s);a.equal(active(p).length,0);a.equal(p.pack[0].plus,3)
 k('unwear'+slot);a.equal(p[stat],value);k('vendor-'+base);a.equal(p.bag.length,0)
 k('cashout-0');a.equal(p.pack.length,0)
}
{
 let s=start();act(s,0,'stance2');s.phase='ev';act(s,0,'pass');a.equal(s.stance,0)
 act(s,1,'stance1');s.phase='ev';act(s,1,'pass');a.equal(s.stance,2)
 s=JSON.parse(JSON.stringify(s));migrate455(s);a.deepEqual(s.p.map(v=>v.stance),[2,1])
 s.phase='move';s.tiles[1]='canavar';s.beasts[1]=3;s.die=1;s.move={at:0};s.p[0].a=500;s.raid={hp:98,hits:[10,42]}
 act(s,0,'tick');a.equal(s.f.category,'Tahta bossu')
 while(s.f){s.f.at=0;playAction(s,0,'tick')}
 a.equal(s.cue361.kind,'localBoss');a.equal(s.report451.source,'board');a.equal(s.raid.hp,98)
}
for(const branch of [0,1]){
 const s=start(),p=s.p[0];p.lvl=8
 const choose=n=>act(s,0,'node'+n)
 choose(branch);a.equal(points455(p),7)
 act(s,0,'tree'+branch);choose(4+branch);a.equal(points455(p),6)
 for(const n of branch?[1,2,5]:[0,3,4]){choose(n);choose(n);a(skill455(p,n))}
 a.equal(points455(p),2);a.equal(p.h,branch?116:100)
 const f={hits:[0,0],type:'canavar',species:0,x:60,y:90,max:[p.h,90],armor:2,b:12,target:1}
 s.f=f
 const strike=atk=>clash(s,f,p,s.p[1],atk,false,impact(s,false,atk),[])
 const old=rng.random;rng.random=()=>.8
 if(branch){f.hits=[2,2];a.equal(strike(false),8);strike(true);a.equal(f.x,69)}
 else a.equal(strike(true),p.a+5)
 rng.random=old
}
let count=0
for(const stage of [1,7]){
 const rows=[]
 for(let role=0;role<12;role++){
 let wins=0,hp=0
 for(let n=0;n<90;n++){
 const s=start(role),p=s.p[0];p.lvl=stage;s.r=stage===1?1:15;p.a+=2*(stage-1);p.def+=stage-1;p.h+=6*(stage-1);p.hp=p.h
 p.pos=0;s.tiles[1]='canavar';s.beasts[1]=n%3;s.phase='move';s.move={at:0};s.die=1
 act(s,0,'tick');for(let j=0;s.f&&j<120;j++){s.f.at=0;act(s,0,'tick')}
 a(!s.f);wins+=p.w;hp+=p.w?p.hp:0;count++
 }
 rows.push([wins,Math.round(hp/90)])
 }
 console.log(stage,JSON.stringify(rows))
}
let results=[]
for(const fort of [1,5,10]){
 let wins=0
 for(const power of [12,24,45,80]){
 let s=start(),[p,q]=s.p;q.fort=fort;q.buildings=fort>1?[0,1,2,3]:[];p.a=power;p.def=5;p.h=p.hp=160
 const g=guard455(p,q)
 q.pos=17;p.pos=20;s.die=1;s.phase='move';s.move={at:0};act(s,0,'tick')
 a.equal(s.f.type,'kuşatma');a.equal(s.f.y,g.hp);a.equal(s.f.armor,g.armor)
 while(s.f){s.f.at=0;act(s,0,'tick')}
 wins+=p.w
 }
 results.push(wins)
}
a(results[0]>results[2]&&results[2]>0)
console.log(count,'encounters, sieges won per level',results,'equipment, stance, raid isolation, skills OK')

