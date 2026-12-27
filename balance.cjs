const html=require('fs').readFileSync('TacVeZar-v362.html','utf8')
const {game,act,computer}=Function(html.split('<script id="engine">')[1].split('</script>')[0]+';return {game,act,computer}')()
let totals=[0,0,0],rounds=0
for(let n=0;n<700;n++){
 let s=game({map:n%7})
 for(let j=0;j<2500&&s.phase!=='end';j++){
 let k=computer(s,1)
 if(!k){(s.f||s.move).at=0;k='tick'}
 act(s,s.t,k)
 }
 if(s.phase!=='end')throw Error('stall')
 totals[s.winner+1]++;rounds+=s.r
}
console.log('Draw/P1/P2',totals,'mean rounds',rounds/700)
