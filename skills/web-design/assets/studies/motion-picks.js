// The downloaded gallery stays local until a reader requests a film.
const localCollection=location.protocol==='file:'||!!document.querySelector('#study-assets')
const mediaRoot='https://stringers.io/skills/'
let preview=null
function stopPreview(){
 if(!preview)return
 onScreen.unobserve(preview);preview.pause();preview.hidden=true;preview=null
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPreview()})
const films=document.querySelector('#films')
const player=films.querySelector('video')
function showFilm(pick){
 stopPreview()
 films.querySelector('strong').textContent=pick.name+' · Stringers'
 films.querySelector('a').href=mediaRoot+'reports/'+pick.slug+'/'+pick.demo
 const note=films.querySelector('p')
 note.hidden=true
 player.poster=mediaRoot+pick.poster
 player.src=mediaRoot+pick.clip
 player.onerror=()=>{if(films.open)note.hidden=false}
 films.showModal()
 player.play().catch(()=>{})
}
films.querySelector('button').onclick=()=>films.close()
films.onclose=()=>{
 player.pause();player.removeAttribute('src');player.removeAttribute('poster');player.load()
}
const onScreen=new IntersectionObserver(entries=>{
 for(const entry of entries)if(!entry.isIntersecting&&entry.target===preview)stopPreview()
})
function motionCard(pick,i,showRelated){
 const card=document.createElement('article')
 const el=s=>card.querySelector(s)
 card.className='motion-card'
 card.innerHTML=`<button class="shot"><img alt="" loading="lazy" decoding="async">
 <video hidden muted playsinline loop preload="none"></video><span></span></button>
 <div class="motion-title"><i class="mono"></i><h2></h2><small></small></div>
 <nav><button class="try"></button><button class="film">原片</button></nav>`
 el('i').textContent=number(i)
 el('h2').textContent=pick.name
 el('small').textContent=pick.style
 const report=mediaRoot+'reports/'+pick.slug+'/'
 for(const [name,url] of [['原站演示 ↗',report+pick.demo],['实测',report],['GitHub','https://github.com/'+pick.repo]]){
  const link=document.createElement('a')
  link.href=url;link.textContent=name;link.target='_blank';link.rel='noopener noreferrer'
  link.setAttribute('aria-label',pick.name+' '+name);el('nav').append(link)
 }
 const shot=el('.shot'),thumb=el('img'),clip=el('video')
 const sample=findStudy(pick.study)[1],play=()=>showFilm(pick),tryIt=()=>showRelated(pick.study)
 el('.try').textContent='试玩 · '+sample
 el('.try').onclick=tryIt
 el('.film').onclick=play
 function local(){
  if(preview===clip)stopPreview()
  thumb.onerror=null
  thumb.src=offline?offline.images[pick.study+'.webp']:'preview/'+pick.study+'.webp'
  el('span').textContent='互动 ↗'
  shot.setAttribute('aria-label','试玩 '+sample)
  el('.film').hidden=false;shot.onclick=tryIt
  shot.onpointerenter=null
  shot.classList.add('local')
 }
 if(localCollection){local();return card}
 el('.film').hidden=true
 shot.onclick=play;shot.setAttribute('aria-label','播放 '+pick.name+' 原片')
 el('span').textContent='▶'
 thumb.onerror=local
 thumb.src=mediaRoot+pick.poster
 clip.onerror=local
 shot.onpointerenter=e=>{
  if(e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData)return
  stopPreview()
  preview=clip
  if(!clip.src)clip.src=mediaRoot+pick.clip
  clip.muted=true
  clip.play().then(()=>{if(preview===clip){clip.hidden=false;onScreen.observe(clip)}}).catch(()=>{})
 }
 shot.onpointerleave=()=>{if(preview===clip)stopPreview()}
 return card
}
