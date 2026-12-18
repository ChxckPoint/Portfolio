const qrGrid = window.portfolioQRGrid || [];
const qrSize = qrGrid.length, qrScale = qrSize / 23.9;
function select(b){for(let el of b.parentNode.querySelectorAll('[aria-pressed]'))el.setAttribute('aria-pressed',el===b)}
const canvas=$('.model'),ctx=canvas.getContext('2d'),palette=[[85,118,149],[23,164,128],[160,192,217],[31,46,59],[199,163,88],[240,247,240],[12,28,40]]
let mesh,theta=.54,tilt=.97,zoom=1,part=-1,spread=1,goal=1,pending=false
function schedule(){if(!pending){pending=true;requestAnimationFrame(paint)}}
function paint(){
 pending=false;if(!mesh)return
 if(Math.abs(goal-spread)>.015){spread+=.28*(goal-spread);schedule()}else spread=goal
 let d=Math.min(devicePixelRatio*1.5,2),w=canvas.width=Math.round(canvas.clientWidth*d),h=canvas.height=Math.round(canvas.clientHeight*d)
 let im=ctx.createImageData(w,h),pixels=new Uint32Array(im.data.buffer),depth=new Float32Array(w*h).fill(-1e5)
 const a=Math.cos(theta),b=Math.sin(theta),c=Math.cos(tilt),s=Math.sin(tilt),k=zoom*Math.min(w/100,h/(part<0?94+spread*18:88)),X=new Float64Array(3),Y=X.slice(),Z=X.slice()
 for(let i=0;i<mesh.length;i+=14){
 let j=mesh[i+13];if(part>=0&&j!==part)continue
 let nx=mesh[i+9]/1e4,ny=mesh[i+10]/1e4,nz=mesh[i+11]/1e4,u=nx*a-ny*b,v=nx*b+ny*a,face=nz*c-v*s
 if(face<0)continue
 let offset=part<0?(j-1)*spread*23:[.8,-1,-6][j]
 for(let m=0;m<3;m++){
 let t=i+m*3,x=mesh[t]/500,y=mesh[t+1]/500,z=mesh[t+2]/500+offset,r=x*b+y*a
 X[m]=(x*a-y*b)*k+w/2;Y[m]=h/2-(r*c+z*s)*k;Z[m]=z*c-r*s
 }
 let x0=X[0],y0=Y[0],dx=X[1]-x0,dy=Y[1]-y0,ex=X[2]-x0,ey=Y[2]-y0,det=dx*ey-dy*ex
 if(!det)continue
 let l=Math.max(0,Math.ceil(Math.min(...X))),r=Math.min(w-1,Math.max(...X)),top=Math.max(0,Math.ceil(Math.min(...Y))),bot=Math.min(h-1,Math.max(...Y))
 let id=mesh[i+12],rgb=palette[id],light=.55+.54*Math.max(0,-.45*u+.75*(v*c+nz*s)+.48*face),shine=35*Math.pow(1-face,4)
 let color=0xff000000|Math.min(255,rgb[0]*light+shine)|Math.min(255,rgb[1]*light+shine)<<8|Math.min(255,rgb[2]*light+shine)<<16
 for(let y=top;y<=bot;y++)for(let x=l;x<=r;x++){
 let f=((x-x0)*ey-(y-y0)*ex)/det,g=((y-y0)*dx-(x-x0)*dy)/det
 if(f<0||g<0||f+g>1)continue
 let z=Z[0]+f*(Z[1]-Z[0])+g*(Z[2]-Z[0]),index=y*w+x
 if(z<depth[index])continue
 depth[index]=z;let col=color
 if(id>=5){
 let px=(mesh[i]+f*(mesh[i+3]-mesh[i])+g*(mesh[i+6]-mesh[i]))/500,py=(mesh[i+1]+f*(mesh[i+4]-mesh[i+1])+g*(mesh[i+7]-mesh[i+1]))/500
 if(id===5&&qrGrid[Math.floor((1-py)*qrScale+qrSize/2)]?.[Math.floor((px+15.85)*qrScale+qrSize/2)])col=0xff16140c
 if(id===6&&px>9&&px<27&&Math.abs(py-10-3*Math.sin(px*1.1)*Math.exp(-.06*(px-18)**2))<.32)col=0xffceff65
 }
 pixels[index]=col
 }
 }
 ctx.putImageData(im,0,0)
 if(!window.thumb){window.thumb=canvas.toDataURL();document.querySelectorAll(".badgeThumb").forEach(el=>el.src=window.thumb)}
}
let last
canvas.onpointerdown=e=>{last=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){theta-=(e.clientX-last[0])*.012;tilt+=(e.clientY-last[1])*.012;last=[e.clientX,e.clientY];schedule()}}
let buttons=[...document.querySelectorAll('.parts button')]
function choose(i){part=i;select(buttons[i<0?0:3-i]);schedule()}
buttons.forEach((btn,i)=>btn.onclick=()=>choose(i?3-i:-1))
for(let btn of [$('#explode'),$('#assemble')])btn.onclick=()=>{select(btn);goal=+(btn.id==='explode');choose(-1)}
$('#more').onclick=()=>{zoom=Math.min(3,zoom*1.23);schedule()}
$('#less').onclick=()=>{zoom=Math.max(.55,zoom/1.23);schedule()}
$('#spin').onclick=()=>{zoom=1;theta=.54;tilt=.97;$('#explode').click()}
new ResizeObserver(schedule).observe(canvas)
fetch('badge.bin').then(r=>r.arrayBuffer()).then(data=>{mesh=new Int16Array(data);schedule()})

const modelToggle = document.getElementById("model-toggle");

modelToggle.addEventListener("click", () => {
  const active = canvas.classList.toggle("is-interacting");

  modelToggle.textContent = active
    ? "Done interacting"
    : "Interact with model";

  modelToggle.setAttribute("aria-pressed", String(active));
});