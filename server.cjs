const http=require('node:http'),crypto=require('node:crypto'),fs=require('node:fs')
const html=fs.readFileSync(__dirname+'/TacVeZar-v500.html','utf8')
const create=Function(html.split('<script id="engine">')[1].split('</script>')[0]+';return roomService457')()
const rooms=create({
 code:()=>crypto.randomBytes(3).toString('hex').toUpperCase(),
 token:()=>crypto.randomUUID(),
 lock(password){const salt=crypto.randomBytes(16);return {salt,hash:crypto.scryptSync(password,salt,32)}},
 verify:(password,{salt,hash})=>crypto.timingSafeEqual(hash,crypto.scryptSync(password,salt,32))
})
const compressed=require('node:zlib').gzipSync(html),traffic=new Map()
setInterval(rooms.tick,150)
setInterval(()=>traffic.clear(),10000).unref()
http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 if(req.method==='GET'){res.setHeader('Content-Type','text/html;charset=utf-8');res.setHeader('Vary','Accept-Encoding');if(/\bgzip\b/.test(req.headers['accept-encoding']||'')){res.setHeader('Content-Encoding','gzip');return res.end(compressed)}return res.end(html)}
 function fail(m){res.statusCode=400;res.end(m)}
 if(req.method!=='POST'||req.url!=='/api'||req.headers['sec-fetch-site']==='cross-site')return fail('Geçersiz istek.')
 try{
  let body='';req.setEncoding('utf8');for await(const b of req){body+=b;if(body.length>3000)return fail('İstek çok uzun')}
  const data=JSON.parse(body),addr=req.socket.remoteAddress
  const cost=(traffic.get(addr)||0)+(data.join||data.edit?.key==='password'?10:1)
  traffic.set(addr,cost);if(cost>600){res.statusCode=429;return res.end('İstek sınırı. Birkaç saniye bekle.')}
  const response=rooms.handle(data)
  res.setHeader('Content-Type','application/json')
  res.end(JSON.stringify(response))
 }catch(e){fail(e.constructor===Error?e.message:'Geçersiz istek.')}
}).listen(Number(process.env.PORT)||8080,process.env.HOST||'127.0.0.1',()=>console.log('Taç ve Zar v5.0.0 hazır'))
