// Exercise the same file-mode transport with independent JS contexts.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const {BroadcastChannel}=require('node:worker_threads')
const html=fs.readFileSync(__dirname+'/TacVeZar-v457.html','utf8')
const engine=html.split('<script id="engine">')[1].split('</script>')[0]
const client=fs.readFileSync(__dirname+'/src/interface/lobby457.js','utf8')
function tab(){
 return vm.runInNewContext(engine+'\n'+client+'\n;({call:offlineRequest457,close:stopHost457})',
  {crypto:require('node:crypto').webcrypto,location:{protocol:'file:'},BroadcastChannel,setTimeout,clearTimeout,structuredClone,setInterval,clearInterval})
}
async function test(){
 const a=tab(),b=tab()
 try{
  const host=await a.call({join:true,code:'',name:'Bora'})
  const code=host.code
  const guest=await b.call({join:true,code,name:'Ece'})
  const version=guest.lobby.version
  const poll=await a.call({code,token:host.token})
  assert.equal(poll.lobby.seats[1].name,'Ece')
  await a.call({code,token:host.token,version,ready:true})
  const ready=await b.call({code,token:guest.token,version,ready:true})
  assert.ok(!ready.s.ready)
  await a.call({code,token:host.token,version,start:true})
  const result=await b.call({code,token:guest.token,rev:ready.rev})
  assert.equal(result.me,1)
  assert.equal(result.s.ready,true)
  console.log('Sekmeler arası oda testi geçti')
 }finally{a.close();b.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
