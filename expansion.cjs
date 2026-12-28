const assert=require('assert/strict'),html=require('fs').readFileSync('TacVeZar-v456.html','utf8')
const {game,act,computer,drawItem,rent,talents,sites}=Function(html.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act,computer,drawItem,rent,talents,sites}')()
assert.equal(talents.length,156)
let s=game(),[a,b]=s.p,doit=k=>act(s,s.t,k)
doit('class5');doit('class4');doit('loan');assert.equal(a.debt,360)
let [x,y]=s.regions[0]
s.owners[x]={i:0,l:4};s.owners[y]={i:1,l:1}
doit('build-'+x);assert.equal(s.owners[x].l,5)
doit('mort-'+x);assert.equal(rent(s,x),0);doit('mort-'+x);assert.equal(rent(s,x),450)
doit('swap-m-'+x+'-1-'+y);doit('accept');assert.equal(s.owners[x].i,1)
s.traded=false;drawItem(a);drawItem(b);a.pack[0].on=b.pack[0].on=false
let v=a.pack[0];doit('swap-g-0-1-0');doit('accept');assert.equal(b.pack[0],v)
s.phase='ev';a.pos=s.regions[1][0];doit('auction');doit('bid');doit('fold');assert.equal(s.owners[a.pos].i,1);assert.equal(s.ledger453[1].out,80);assert(s.missions[1].includes(0));assert.equal(b.g,445+110);assert.equal(s.events.find(e=>e.text.includes('İhale 80')).id,1)
for(let role=0;role<6;role++){
 s=game();doit('class'+role);doit('class3');let p=s.p[0],q=s.p[1];p.pos=10;p.hp=70;s.phase='move';s.move={at:0};s.die=1;doit('tick');let before=structuredClone(q)
 doit('cast');doit('speed2');doit('drink');assert.equal(p.g,170);assert.equal(p.hp,Math.min(105,p.h));assert.equal(s.speed,2);s.f.at=0;doit('tick');assert.deepEqual(q,before);assert(!s.f.cast)
}
for(let n=0;n<420;n++){
 s=game({map:3+n%4,count:2+n%3,rule:n%4})
 for(let v of Object.keys(sites))assert(s.tiles.includes(v))
 for(let j=0;j<3000&&s.phase!=='end';j++){
 let k=computer(s,n%3)
 if(!k){assert(s.f||s.move);(s.f||s.move).at=0;k='tick'}
 doit(k)
 for(let p of s.p)assert(Number.isFinite(p.g+p.hp+p.a+p.def))
 }
 assert.equal(s.phase,'end')
}
console.log('420 expansion matches, barter, auction, mortgages, cast, clones OK')

