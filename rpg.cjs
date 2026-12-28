const h=require('fs').readFileSync('TacVeZar-v456.html','utf8'),assert=require('node:assert/strict')
const {game,act}=Function(h.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act}')()
for(let n=0;n<4;n++){
let s=game(),p=s.p[0]
act(s,0,'class'+n);act(s,1,'class1')
assert.equal(p.a,n===0?15:12);assert.equal(p.hp,n===1?120:100)
p.bag=[0,1,2,3,4,5]
let a=p.a,d=p.def
for(let k=0;k<5;k++)for(let j of p.bag)act(s,0,'wear'+j)
assert.equal(p.a,a+6);assert.equal(p.def,d+3)
s.beasts={};s.tiles.fill('canavar');act(s,0,'roll');s.move.at=0;act(s,0,'tick')
let rng=Math.random;Math.random=()=>.8;act(s,0,'skill');s.f.at=0;act(s,0,'tick')
Math.random=rng;assert.equal(s.f.y,Math.max(0,s.f.max[1]+s.f.armor-Math.round(p.a*(n===2?3.6:2))))
for(let k=0;k<7;k++){
s.t=0;s.phase='kristal';s.f=null;p.xp=80;act(s,0,'cash')
assert.equal(new Set(s.options).size,3)
let choice=s.options[0]
act(s,1,'perk'+choice);assert.equal(p.perks.length,k)
act(s,0,'perk'+choice);assert.equal(s.t,1)
assert.equal(new Set(p.perks).size,k+1)
}
}
console.log('RPG OK')
