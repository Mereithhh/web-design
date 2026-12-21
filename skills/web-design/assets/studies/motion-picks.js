// Original miniatures. No outside assets are loaded when browsing the collection.
function drawMotion(canvas, slug, t) {
  const c = canvas.getContext('2d')
  const {sin, cos, PI} = Math
  const turn = PI * 2
  const u = (1 - cos(t * turn)) / 2
  c.setTransform(2, 0, 0, 2, 0, 0)
  const box = (x,y,w,h,color) => { c.fillStyle=color; c.fillRect(x,y,w,h) }
  const disc = (x,y,r,color) => {
    c.beginPath(); c.arc(x,y,r,0,turn); c.fillStyle=color; c.fill()
  }
  const shape = (points,color) => {
    c.beginPath()
    points.forEach(([x,y],i) => i ? c.lineTo(x,y) : c.moveTo(x,y))
    c.closePath(); c.fillStyle=color; c.fill()
  }
  const gradient = (...colors) => {
    const g=c.createLinearGradient(0,0,0,270)
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  const label = (text,x,y,font,color) => {
    c.font=font; c.textAlign='center'; c.fillStyle=color; c.fillText(text,x,y)
  }
  c.save()
  switch (slug) {
    case 'scroll-world': {
      box(0,0,480,270,gradient('#fedb9a','#ffeec9'))
      disc(346-u*32,79,35,'#f96b42')
      ;['#ebb16a','#bd6747','#683c44','#163c3f','#072e32'].forEach((color,i)=>{
        const path=[[0,270]]
        for(let x=0;x<=480;x+=3){
          const a=x+u*(i+1)**2*14
          path.push([x,114+i*30+23*sin(.014*a+i*3)+12*cos(.036*a-i)])
        }
        shape([...path,[480,270]],color)
      })
      for(let i=0;i<68;i++){
        const x=(i*41+580-465*u)%580-50, y=230+19*sin((x+465*u)*.028)
        const h=14+25*(1+sin(i*23))
        shape([[x-9,y+15],[x,y-h],[x+9,y+15]],'#072e32')
      }
      for(let i=0;i<3;i++){
        const x=100+23*i+u*65,y=52+15*sin(i*5+t*turn)
        shape([[x-10,y-4],[x,y],[x+9,y-5],[x,y+4]],'#683c44')
      }
      break
    }
    case 'papercraft': {
      box(0,0,480,270,gradient('#f2b59a','#fff1d9'))
      shape([[42,172],[269,110],[442,173],[222,245]],'#cf8869')
      shape([[42,166],[269,104],[442,167],[222,239]],'#fff6dd')
      for(const [x,y,s,col] of [[304,144,.72,'#008578'],[167,169,.83,'#f69b22'],[249,199,1.08,'#e84627']]){
        c.save(); c.translate(x,y); c.scale(s,s)
        const rise=Math.min(1, Math.max(0,(u-(1.1-s)*.42)*1.32))
        const a=.06+1.51*rise, h=69
        const wall=[[0,0],[-58,-17],[-58,-17-h],[0,-h]]
        shape([[0,0],[45,-15],[45+h*.8*rise,-15-h*.25*rise],[h*.8*rise,-h*.32*rise]],'#c7896c55')
        c.transform(1,0,-.56*cos(a),sin(a)+.15*cos(a),0,0)
        shape(wall,col)
        shape([[0,0],[44,-14],[44,-14-h],[21,-h-37],[0,-h]],'#faf0cf')
        shape([[0,-h],[-58,-17-h],[-37,-54-h],[21,-37-h]],'#593b49')
        shape([[21,-37-h],[44,-14-h],[48,-13-h],[24,-38-h]],'#bb5841')
        for(let j=0;j<3;j++)box(-49+16*j,-13-j*(-4)-h*.68,8,14,'#fff1c0')
        box(13,-32,12,25,'#352d3d');disc(21,-h-10,6,col)
        c.restore()
      }
      break
    }
    case 'react-bits': {
      box(0,0,480,270,'#16151a')
      for(let i=-3;i<=4;i++){
        const d=i-2*t, n=(i+6)%2
        c.save();c.translate(240+d*139,132+11*d*d);c.rotate(.11*d)
        c.scale(1-.043*d*d,1-.04*d*d)
        box(-65,-90,130,180,n?'#f7b504':'#a4b7ff')
        c.beginPath();c.rect(-65,-90,130,180);c.clip()
        for(let k=0;k<7;k++)disc(-20+n*52,-12+k*10,61-k*6,k%2?'#181718':n?'#fa6237':'#e5f38f')
        label(n?'SOL':'LUNA',0,80,'bold 30px Georgia','#181718')
        c.restore()
      }
      break
    }
    case 'kage': {
      box(0,0,480,270,gradient('#090d28','#304887','#ed9876','#1c2244'))
      for(let i=0;i<95;i++)disc((i*139)%480,(i*67)%124,.3+i%3*.32,'#fffade95')
      disc(242,89,30+u*5,'#fff4cd')
      box(0,157,480,113,gradient('#50639a','#16213d'))
      for(let i=1;i<=55;i++){
        const x=242+sin(i*38+t*turn)*i*.35
        box(x-6-i%9,157+2*i,12+i%9*2,1.3,'#ffcd938a')
      }
      for(let i=12;i>=0;i--){
        const z=1/(i+1-.6*u)
        for(const sign of [-1,1]){
          const x=240+sign*z*162,y=156+z*84
          box(x-12*z,y-225*z,23*z,325*z,'#101531')
          disc(x-sign*17*z,y-106*z,7*z,'#ffb629')
          disc(x-sign*17*z,y-106*z,3*z,'#fffbd8')
        }
      }
      break
    }
    case 'pixelfx': {
      box(0,0,480,270,'#201637')
      for(let i=0;i<54;i++)box(i*109%480,i*137%270,3,3,'#755698')
      const p=(t*3)%1
      for(let i=0;i<62;i++){
        const a=2.4*i,d=(1-(1-p)**4)*(48+(i*29)%98)
        const x=240+cos(a)*d*1.22,y=136+sin(a)*d*.76+p*p*41
        const s=6*Math.ceil((1-p)*(1+i%3))
        box(Math.floor(x/6)*6,Math.floor(y/6)*6,s,s,['#ff5053','#ffd13d','#ff8149','#ffe599'][i%4])
      }
      for(let i=-9;i<=9;i++){
        const w=Math.round((1-Math.sqrt(Math.abs(i)/9))*9)*7+4
        box(240-w,134+i*7,2*w,7,p<.2?'#fffde2':'#fff180')
      }
      break
    }
    case 'fancy': {
      box(0,0,480,270,'#deddd4')
      for(let i=0;i<825;i++)disc(i%33*15,Math.floor(i/33)*15,.85,'#94978f')
      for(const [i,x,y,angle,bg,text] of [[0,127,143,-.36,'#f87728','PLAY'],[1,290,156,.17,'#bbdc40','GOOD'],[2,215,122,.36,'#5054ed','OK!']]){
        const phase=(t+i*.13)%1
        const lift=phase<.4?80*4*(phase/.4)*(1-phase/.4):phase<.6?21*4*((phase-.4)/.2)*(1-(phase-.4)/.2):0
        c.save(); c.translate(x+lift*.38,y-lift);c.rotate(angle+lift*.005)
        c.beginPath();c.roundRect(-78,-38,156,76,37);c.fillStyle=bg;c.fill()
        c.strokeStyle='white';c.lineWidth=4;c.stroke()
        label(text,0,13,'italic 900 37px Arial',i===2?'#fff':'#222')
        c.restore()
      }
      break
    }
    case 'shadergradient': {
      box(0,0,480,270,'#eee7ed')
      const a=t*turn, x=240+20*cos(a),y=133+9*sin(a)
      c.save();c.translate(x,y);c.scale(1,.15)
      const shadow=c.createRadialGradient(0,685,0,0,685,112)
      shadow.addColorStop(0,'#6e407679');shadow.addColorStop(1,'#be8bdf00')
      box(-115,570,230,230,shadow);c.restore()
      disc(x,y,96,gradient('#504cf1','#ff9d99','#ffd094'))
      c.clip()
      for(let i=0;i<5;i++){
        const a=t*turn+i*turn/5,px=x+76*cos(a),py=y+68*sin(a)
        const g=c.createRadialGradient(px,py,0,px,py,123)
        const color=['#ffe9bf','#ff735b','#8617ec','#2766ff','#fff4ef'][i]
        g.addColorStop(0,color);g.addColorStop(1,color+'00')
        box(0,0,480,270,g)
      }
      const sheen=c.createRadialGradient(x-31,y-36,7,x,y,98)
      sheen.addColorStop(0,'#ffffff7a');sheen.addColorStop(.64,'#ffffff00');sheen.addColorStop(.91,'#43186942');sheen.addColorStop(1,'#ffebf977')
      box(0,0,480,270,sheen)
      break
    }
    case 'uvcanvas': {
      box(0,0,480,270,'#100e32')
      c.globalCompositeOperation='lighter'
      for(let i=0;i<125;i++){
        const f=i/125
        c.beginPath()
        for(let x=0;x<=486;x+=6){
          const y=125+76*sin(x*.012+f*2+t*turn)+57*cos(x*.006-f*3-t*turn)+f*64
          c.lineTo(x,y)
        }
        c.strokeStyle='hsla('+(192+f*123)+',95%,57%,'+(.04+.14*(1-f))+')'
        c.lineWidth=1.8;c.stroke()
      }
      break
    }
    case 'clearwater': {
      box(0,0,480,270,gradient('#08787e','#1baea4','#b8eabe'))
      for(let j=-1;j<=10;j++){
        c.beginPath()
        for(let x=0;x<=485;x+=4){
          const y=j*30+12*sin(.027*x+t*turn+j)+7*cos(x*.052-t*turn+j*2.5)
          c.lineTo(x,y)
        }
        c.strokeStyle='#ebffcf52';c.lineWidth=2.5;c.stroke()
      }
      for(let j=0;j<3;j++){
        const f=(t+j/3)%1
        c.beginPath();c.ellipse(242,131,172*f,86*f,0,0,turn)
        c.strokeStyle='rgba(255,255,230,'+(1-f)+')';c.lineWidth=4-3*f;c.stroke()
        c.translate(0,4);c.strokeStyle='rgba(0,83,98,'+(.55*(1-f))+')';c.stroke()
        c.translate(0,-4)
      }
      break
    }
    case 'liquid-glass': {
      function stripes(){
        box(0,0,480,270,'#f4c8a4')
        for(let i=-15;i<22;i++){
          const x=i*26
          shape([[x,0],[x+14,0],[x+160,270],[x+146,270]],'#2b3481')
        }
      }
      stripes()
      const x=112+256*u
      disc(x,135,85,'#fffbeb47')
      c.save();c.clip();c.translate(x,135);c.scale(1.22,1.22);c.translate(-x,-135);stripes()
      const g=c.createRadialGradient(x,135,27,x,135,71)
      g.addColorStop(0,'#faf7fb05');g.addColorStop(.7,'#f4ffff4d');g.addColorStop(.85,'#10204136');g.addColorStop(1,'#fffeeaec')
      box(0,0,480,270,g);c.restore()
      c.strokeStyle='#fffde9';c.lineWidth=2.4;c.stroke()
      break
    }
  }
  c.restore()
}

function motionCard(pick, i, showRelated) {
  const card=document.createElement('article')
  card.className='motion-card'
  card.innerHTML='<button class="sketch"><canvas width="960" height="540" aria-hidden="true"></canvas><span></span></button>'+
    '<div class="motion-title"><i class="mono"></i><h2></h2><small></small></div><p></p><nav></nav>'
  const el=s=>card.querySelector(s)
  el('i').textContent=String(i+1).padStart(2,'0')
  el('h2').textContent=pick.name
  el('small').textContent=pick.style
  el('p').textContent=pick.note
  const report='https://stringers.io/skills/reports/'+pick.slug+'/'
  for(const [name,url] of [['原站演示 ↗',report+pick.demo],['实测',report],['GitHub','https://github.com/'+pick.repo]]){
    const link=document.createElement('a')
    link.href=url;link.textContent=name;link.target='_blank';link.rel='noopener noreferrer'
    link.setAttribute('aria-label',pick.name+' '+name)
    el('nav').append(link)
  }
  if(pick.study){
    const button=document.createElement('button')
    button.textContent='本地案例'
    button.onclick=()=>showRelated(pick.study)
    el('nav').append(button)
  }
  const canvas=el('canvas'),play=el('button')
  let time=pick.slug==='papercraft' ? .4 : .23, start=0, raf=0
  function draw(){
    drawMotion(canvas,pick.slug,time)
  }
  function animate(now){
    const rect=canvas.getBoundingClientRect()
    if(!rect.width||rect.bottom<=0||rect.top>=innerHeight||document.hidden){stop();return}
    if(!start)start=now
    time=(time+Math.min(66,now-start)/5200)%1
    start=now
    draw()
    raf=requestAnimationFrame(animate)
  }
  function state(playing){
    play.setAttribute('aria-label',(playing?'暂停':'播放')+pick.name+' 动效示意')
    el('span').textContent=playing?'Ⅱ 暂停':'▶  播放'
  }
  function stop(){
    cancelAnimationFrame(raf);raf=0;start=0;state(false)
  }
  play.onclick=()=>{
    if(raf){stop();return}
    if(activeSketch)activeSketch()
    activeSketch=stop
    state(true)
    raf=requestAnimationFrame(animate)
  }
  state(false);draw()
  return card
}
let activeSketch=null
