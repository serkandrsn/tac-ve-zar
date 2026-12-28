const assert=require('node:assert/strict'),fs=require('fs')
let {game,act,impact,equip}=Function(fs.readFileSync('TacVeZar-v456.html','utf8').split('<script id="engine">')[1].split('</script>')[0]+';return {game,act,impact,equip}')()
for(let [one,two] of [[0,1],[1,2],[2,0]]){
let s=game(),p=s.p[0],q=s.p[1];s.phase='roll'
let play=k=>act(s,0,k)
play('pet0');play('pet1');assert.equal(p.pet,0)
play('rune'+one);assert.equal(p.runes.length,0)
p.lvl=2;play('rune'+one);play('rune'+two);assert.equal(p.runes.length,1)
p.lvl=3;play('rune'+one);play('rune'+two);assert.deepEqual(p.runes,[one,two])
s.phase='move';s.die=1;s.move={at:0};p.pos=10;q.hp=91;play('tick')
let f=s.f
if(one===0)assert.equal(impact(s,false,false),2)
if(one===1){f.hits[0]=1;assert.equal(impact(s,false,true),26)}
if(one===2){f.hits[0]=2;assert.equal(impact(s,false,true),36);f.at=0;const random=Math.random;try{Math.random=()=>.8;play('tick')}finally{Math.random=random}assert.equal(f.y,55);assert.equal(q.hp,91)}
equip(p,2);assert.equal(p.a,12)
p.bag=[2,5,6,7]
for(let i=0;i<4;i++){equip(p,2);equip(p,5);equip(p,6);equip(p,7)}
assert.equal(p.a,20);assert.equal(p.def,4)
}
let s=game();s.phase='roll';s.p[0].hp=50;act(s,0,'pet1');s.p[1].pet=2;s.phase='move';s.die=1;s.tiles[1]='canavar';s.beasts[1]=0;s.move={at:0};act(s,0,'tick');s.f.y=1
for(let n=0;n<2;n++){s.f.at=0;act(s,0,'tick')}
assert.equal(s.p[0].hp,70);assert.equal(s.p[1].g,455)
console.log('Pets, runes and equipment OK')


