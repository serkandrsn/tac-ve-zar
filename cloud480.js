const fs=require('fs'),dest=process.argv[2]
if(!dest)throw Error('Hedef dizin gerekli')
const html=fs.readFileSync('TacVeZar-v610.html','utf8'),engine=html.split('<script id="engine">')[1].split('</script>')[0]
fs.mkdirSync(dest+'/dist/server',{recursive:true})
fs.mkdirSync(dest+'/drizzle/meta',{recursive:true})
fs.writeFileSync(dest+'/dist/server/index.js',engine+'\n'+fs.readFileSync('src/cloud.mjs','utf8')+'\nconst html480='+JSON.stringify(html))
fs.writeFileSync(dest+'/drizzle/0000_rooms.sql','CREATE TABLE rooms480(code TEXT PRIMARY KEY, version INTEGER NOT NULL, touched INTEGER NOT NULL, data TEXT NOT NULL);')
fs.writeFileSync(dest+'/drizzle/meta/_journal.json',JSON.stringify({version:'7',dialect:'sqlite',entries:[{idx:0,version:'6',when:1798470000000,tag:'0000_rooms',breakpoints:true}]}))
