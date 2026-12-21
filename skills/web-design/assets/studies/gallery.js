const $=s=>document.querySelector(s)
const bundle=$('#study-assets')
const offline=bundle?JSON.parse(bundle.textContent):null
const pageLinks=new Map()
const number=i=>String(i+1).padStart(2,'0')
const topics=new Map([['all','全部'],['picks','X 选集'],['motion','动态'],['stringers','动效收藏'],['brand','品牌'],['tools','工具'],['reading','阅读'],['lab','实验']])
const compare=$('#compare')
for(const [id,title] of contrasts)compare.add(new Option(title,id))
const findStudy=id=>studies.find(s=>s[0]===id)
function currentSet(){return contrasts.find(row=>row[0]===category)}
const dialog=$('dialog'), frame=$('iframe')
let category='全部', phone=false, narrow=false, sequence=studies, selected=0

function isSelected(button,yes){button.setAttribute('aria-pressed',String(yes))}
function switchMode(showRules){
 isSelected($('#showRules'),showRules);isSelected($('#showCases'),!showRules)
 $('#gallery').hidden=showRules
 $('#rules').hidden=!showRules
 const set=currentSet()
 let title='网页设计样本集',intro='从构图、字形到一次点击后的变化。<br>选「同题对照」，看同一任务的不同做法。'
 if(category==='动态'){title='动态设计样本';intro='让手势、滚动和声音改变画面。<br>选一张打开，试试底下的操作提示。'}
 if(category==='动效收藏'){title='动效收藏';intro='<a href="https://stringers.io/skills/#cat=motion" target="_blank" rel="noopener noreferrer">Stringers 动效与 3D ↗</a> · 精选十项<br>'+(localCollection?'点图试玩离线案例，原片需联网。':'<span class="pointer">移入预览，</span>点图看原片。点「试玩」体验独立案例。')}
 if(category==='X 选集'){title='X 设计选集';intro='从创作者的帖子出发，重新设计十个本地样例。<br>2026 年 11 — 12 月　／　编辑选取'}
 if(set){title=set[1];intro=set[2]}
 if(showRules)stopPreview()
 if(showRules){title='设计原则';intro='卡住时，选一个问题回到页面里试。<br>这些观察可以帮助取舍，风格由内容决定。'}
 $('h1').innerHTML=title+'<sup>'+(showRules?principles.length:visibleStudies().length)+'</sup>'
 $('.intro p').innerHTML=intro
 compare.value=set?category:''
}
$('#showRules').onclick=()=>switchMode(true)
$('#showCases').onclick=()=>switchMode(false)
function visibleStudies(key=category){
 const set=contrasts.find(row=>row[0]===key)
 if(set)return set.slice(3).map(findStudy)
 if(key==='动效收藏')return motionPicks
 if(key==='X 选集')return picks.map(findStudy)
 return studies.filter(s=>key==='全部'||s[2]===key)
}
function choose(id){
 const target=id==='all'?'':id
 if(location.hash.slice(1)!==target)location.hash=target
 syncFilter()
}
compare.onchange=()=>choose(compare.value)
function cards(){
 const collection=category==='动效收藏'
 document.body.classList.toggle('collection',collection)
 stopPreview()
 toggle.hidden=collection
 $('#grid').classList.toggle('phone',phone&&!collection)
 $('#grid').replaceChildren()
 for(const button of document.querySelectorAll('[data-group]'))isSelected(button,button.dataset.group===category)
 const list=visibleStudies()
 if(collection){
  const related=motionPicks.map(pick=>findStudy(pick.study))
  const showRelated=id=>openCase(findStudy(id),related,window.innerWidth<=680)
  list.forEach((pick,i)=>$('#grid').append(motionCard(pick,i,showRelated)))
  return
 }
 for(const item of list){
  const [id,name,,style]=item, btn=document.createElement('button')
  btn.className='card'
  const image=id+(phone?'-phone':'')+'.webp'
  btn.innerHTML='<span class="art"><img alt=""></span><span class="row caption"><i>'+number(studies.indexOf(item))+'</i><span>'+name+'</span><small>'+style+'　↗</small></span>'
  btn.querySelector('img').src=offline?offline.images[image]:'preview/'+image
  btn.onclick=()=>openCase(item,list,phone||window.innerWidth<=680)
  $('#grid').append(btn)
 }
}
for(const [id,key] of topics){
 const btn=document.createElement('button')
 btn.dataset.group=key
 btn.innerHTML=key+'<small>'+visibleStudies(key).length+'</small>'
 btn.onclick=()=>choose(id)
 $('#filters').append(btn)
}
const toggle=document.createElement('button')
toggle.id='toggle';toggle.textContent='看手机'
toggle.onclick=()=>{
 phone=!phone
 toggle.textContent=phone?'看桌面':'看手机'
 toggle.classList.toggle('desktop',phone)
 cards()
}
$('#filters').append(compare,toggle)
for(const [i,[title,body,...ids]] of principles.entries()){
 const rule=document.createElement('article')
 rule.className='rule'
 rule.innerHTML='<span class="mono">'+number(i)+'</span><h2>'+title+'</h2><div><p>'+body+'</p></div>'
 for(const id of ids){
  const btn=document.createElement('button'), sample=studies.find(s=>s[0]===id)
  btn.textContent=sample[1]+' ↗'
  btn.onclick=()=>openCase(sample,studies,window.innerWidth<=680)
  rule.querySelector('div').append(btn)
 }
 $('#rules').append(rule)
}
function resize(){
 if(!dialog.open)return
 const stage=$('#stage'), available=stage.clientWidth-24, height=stage.clientHeight-24
 const width=narrow?390:1100
 const scale=Math.max(.1,Math.min(1,available/width))
 const h=Math.max(260,Math.floor(height/scale))
 $('#slot').style.cssText='width:'+width*scale+'px;height:'+h*scale+'px'
 frame.style.cssText='width:'+width+'px;height:'+h+'px;transform:scale('+scale+')'
 isSelected($('#narrow'),narrow);isSelected($('#wide'),!narrow)
}
function show(){
 const item=sequence[selected], [id,title,,style,why,action]=item
 $('#label').textContent=number(studies.indexOf(item))+'　'+title
 const detail=document.createElement('span')
 detail.textContent=' · '+style;$('#label').append(detail)
 $('#why').textContent=why;$('#action').textContent=action
 frame.title=title
 const pick=motionPicks.find(row=>row.study===id)
 $('#watch').hidden=!pick
 if(pick)$('#watch').onclick=()=>showFilm(pick)
 if(offline){
  const html=offline.pages[id]
  if(!pageLinks.has(id))pageLinks.set(id,URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'})))
  $('#direct').href=pageLinks.get(id)
  frame.srcdoc=html
 }else{
  $('#direct').href=frame.src=id+'.html'
 }
 resize()
}
function openCase(item,list,mobile){
 stopPreview()
 sequence=list;selected=list.indexOf(item);narrow=mobile
 dialog.showModal();show()
}
$('#wide').onclick=()=>{narrow=false;resize()}
$('#narrow').onclick=()=>{narrow=true;resize()}
$('#next').onclick=()=>{selected=(selected+1)%sequence.length;show()}
$('#prev').onclick=()=>{selected=(selected+sequence.length-1)%sequence.length;show()}
$('#close').onclick=()=>dialog.close()
dialog.onclose=()=>{
 if(dialog.open)return
 frame.remove()
 frame.removeAttribute('src')
 frame.removeAttribute('srcdoc')
 $('#slot').append(frame)
}
new ResizeObserver(resize).observe($('#stage'))
function syncFilter(){
 const key=location.hash.slice(1)
 const next=topics.get(key)||contrasts.find(row=>row[0]===key)?.[0]||'全部'
 if(next===category&&$('#grid').childElementCount)return
 category=next
 switchMode(false);cards()
}
window.addEventListener('hashchange',syncFilter)
syncFilter()
