const fs=require('fs'),path=require('path')
function render(file){
 return fs.readFileSync(path.join(__dirname,'src',file),'utf8').replace(/\{\{(source|binary):([a-zA-Z0-9./_-]+)\}\}/g,(_,type,p)=>type==='binary'?fs.readFileSync(path.join(__dirname,'src',p)).toString('base64'):render(p)+'\n')
}
const page=render('page.html')
fs.writeFileSync(path.join(__dirname,'TacVeZar-v610.html'),page)
