const assert=require('node:assert/strict')
const {game,act,playAction}=Function(require('fs').readFileSync('src/engine/rules.js','utf8')+';return {game,act,playAction}')()
for(let n=0;n<80;n++){
 const s=game(),p=s.p[0];s.phase='roll';p.g=2000;p.role=1
 for(let j=1;j<=8;j++){
 s.used=false;act(s,0,'chest');assert.equal(p.bag.length,j);assert.equal(p.pack.length,0);assert.equal(new Set(p.bag).size,j);assert.equal(s.chest351.extra,null)
 }
 assert.equal(s.ledger453[0].out,960)
 const old=p.a;act(s,1,'unwear0');assert.equal(p.a,old)
 const id=p.worn[0];act(s,0,'unwear0');assert(p.a<old);act(s,0,'wear'+id);assert.equal(p.a,old)
}
const s=game();s.phase='chance';s.p[1].debt=180;s.p.forEach(p=>p.role=0)
playAction(s,0,'safe')
assert(s.cue361.outcome);assert.match(s.cue361.text,/80/);assert.equal(s.ledger453[0].in,80)
assert.deepEqual(s.ledger453[1].rounds[1],[35,60])
assert.equal(s.p[1].g,375)
assert.equal(JSON.parse(JSON.stringify(s)).p[1].g,375)
console.log('640 single store rewards, turn lock, luck, simultaneous gain and repayment OK')
