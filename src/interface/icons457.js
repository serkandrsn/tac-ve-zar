// Remove only pixels connected to the outer matte of each small icon.
// Keep portraits, equipment frames, the original sheets and interior highlights intact.
const sources457=[],waiting457=[],icons457=new Map()
function loadIcons457(page,img){
 sources457[page]=img
 for(const args of waiting457[page]||[])clean457(...args)
 waiting457[page]=[]
}
function clean457(node,page,x,y,w,h){
 if(!page||page===1&&w>40)return
 if(!sources457[page]){(waiting457[page]??=[]).push([node,page,x,y,w,h]);return}
 const key=[page,x,y,w,h].join('-')
 if(!icons457.has(key)){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const g=c.getContext('2d');g.drawImage(sources457[page],x,y,w,h,0,0,w,h)
  const image=g.getImageData(0,0,w,h),a=image.data,seen=new Uint8Array(w*h)
  const sample=[0,w-1,(h-1)*w,w*h-1]
  const bg=[0,1,2].map(j=>sample.map(i=>a[i*4+j]).sort((a,b)=>a-b).slice(1,3).reduce((u,v)=>(u+v)/2))
  const stack=[]
  for(let i=0;i<w;i++)stack.push(i,w*(h-1)+i)
  for(let i=0;i<h;i++)stack.push(i*w,i*w+w-1)
  while(stack.length){
   const n=stack.pop()
   if(seen[n])continue
   seen[n]=1
   const d=Math.hypot(...bg.map((b,j)=>a[n*4+j]-b))
   if(d>64)continue
   a[n*4+3]=Math.max(0,Math.min(255,(d-31)*7.73))
   if(d>46)continue
   if(n%w)stack.push(n-1)
   if(n%w<w-1)stack.push(n+1)
   if(n>=w)stack.push(n-w)
   if(n<w*(h-1))stack.push(n+w)
  }
  // Clear only isolated flecks at the edge, never holes inside an icon.
  for(let n=0;n<w*h;n++){
   const col=n%w,row=Math.floor(n/w)
   if(col>1&&row>1&&col<w-2&&row<h-2)continue
   let count=0
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
    if(col+dx<0||col+dx>=w||row+dy<0||row+dy>=h)continue
    if(a[4*(n+dx+dy*w)+3]>95)count++
   }
   if(count<=1)a[4*n+3]=0
  }
  g.putImageData(image,0,0)
  icons457.set(key,'url('+c.toDataURL()+')')
 }
 Object.assign(node.style,{backgroundImage:icons457.get(key),backgroundPosition:'center',backgroundSize:'100% 100%'})
}
