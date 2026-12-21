// Shared timing and input. Resting or hidden compositions don't need a render loop.
const $=s=>document.querySelector(s), canvas=$('canvas')
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n))
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let running=!reduce, elapsed=0, tick, raf, last=0
function paint(now){
 raf=0
 const dt=last?Math.min(.05,(now-last)/1000):0
 last=now
 if(running)elapsed+=dt
 if(tick(elapsed,dt)||running)refresh()
}
function refresh(){if(tick&&!raf&&!document.hidden)raf=requestAnimationFrame(paint)}
function animate(fn){tick=fn;refresh()}
document.addEventListener('visibilitychange',()=>{last=0;refresh()})
addEventListener('resize',refresh)
function playButton(){
 const button=$('#play')
 if(!button)return
 button.textContent=running?'暂停':'播放'
 button.onclick=()=>{running=!running;last=0;playButton();refresh()}
}
playButton()
function drag(el,start,move,end=()=>{}){
 let id=null
 el.onpointerdown=e=>{
  if(id!==null||e.button!==0)return
  id=e.pointerId;el.setPointerCapture(id);start(e);refresh()
 }
 el.onpointermove=e=>{if(e.pointerId===id){move(e);refresh()}}
 el.onlostpointercapture=e=>{if(e.pointerId===id){id=null;end(e);refresh()}}
}
function unavailable(){
 const help=document.createElement('p')
 help.textContent='当前浏览器未启用 WebGL，显示静态预览。'
 help.style='position:fixed;inset:auto 0 0;text-align:center;color:white;background:#222;padding:8px;font:14px sans-serif'
 const poster=$('#still')
 poster.hidden=false
 poster.style='width:100vw;height:100dvh;object-fit:contain;background:#171714'
 document.body.replaceChildren(poster,help)
}
