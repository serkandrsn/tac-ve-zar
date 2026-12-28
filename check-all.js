const fs=require('fs'),cp=require('child_process'),dir=__dirname
for(let f of ['features-ui.cjs',...fs.readdirSync(dir).filter(n=>n.endsWith('.cjs')&&!['server.cjs','features-ui.cjs','test.cjs'].includes(n)),'test.cjs']){
 let args=f==='test.cjs'?['-e',"require('./server.cjs');require('child_process').execFile(process.execPath,['test.cjs'],(e,out)=>{console.log(out);if(e)console.error(e.message.slice(0,400));process.exit(e?1:0)})"]:[f]
 let r=cp.spawnSync(process.execPath,args,{cwd:dir,encoding:'utf8',windowsHide:true,timeout:90000})
 console.log(f,r.status,r.stdout.trim(),r.stderr.slice(-430))
 if(r.status!==0)process.exitCode=1
}





