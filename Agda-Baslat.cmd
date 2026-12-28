@echo off
cd /d "%~dp0"
set "HOST=0.0.0.0"
set "PORT=8080"
echo Guvenilir yerel agda kullanin. Pencereyi oyun boyunca acik tutun.
echo Ayni agdaki herkes asagidaki ayni adresi acmalidir.
node -e "for(const i of Object.values(require('node:os').networkInterfaces()).flat())if(i.family==='IPv4'&&!i.internal)console.log('http://'+i.address+':8080/')"
node server.cjs
pause
