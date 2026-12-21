// Small-scale models in y-up coordinates. Repeated elements share geometry and material.
function diorama(build){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!gl)return unavailable()
 const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,120)
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const stone=new Map(),shapes=new Map()
 function mesh(parent,geom,color,x,y,z,rx=0,ry=0,rz=0){
  if(!stone.has(color))stone.set(color,new T.MeshStandardMaterial({color,roughness:.83,side:T.DoubleSide}))
  const m=new T.Mesh(geom,stone.get(color))
  m.position.set(x,y,z);m.rotation.set(rx,ry,rz)
  m.castShadow=m.receiveShadow=true
  parent.add(m);return m
 }
 function part(g,x=0,y=0,z=0){
  const p=new T.Group();p.position.set(x,y,z);g.add(p);return p
 }
 function form(type,...args){
  const key=type.name+':'+args.join()
  if(!shapes.has(key))shapes.set(key,new type(...args))
  return shapes.get(key)
 }
 function box(g,c,x,y,z,w,h,d,...r){
  return mesh(g,form(T.BoxGeometry,w,h,d),c,x,y,z,...r)
 }
 function cyl(g,c,x,y,z,a,b,h,n=48,...r){
  return mesh(g,form(T.CylinderGeometry,a,b,h,n),c,x,y,z,...r)
 }
 function bush(g,c,x,y,z,r,h=r,d=r){
  const b=mesh(g,form(T.DodecahedronGeometry,1,0),c,x,y,z)
  b.scale.set(r,h,d);return b
 }
 function patch(g,c,points,d,x,y,z){
  const s=new T.Shape()
  points.forEach(([u,v],i)=>i?s.lineTo(u,v):s.moveTo(u,v))
  s.closePath()
  return mesh(g,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),c,x,y,z)
 }
 function batch(root){
  // Freeze the static parts in local space, leaving rotating subassemblies independent.
  const groups=new Map()
  root.updateMatrixWorld(true)
  const inv=new T.Matrix4().copy(root.matrixWorld).invert()
  root.traverse(m=>{
   if(!m.isMesh)return
   const key=m.material.id+'-'+m.geometry.id
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push(m)
  })
  for(const ms of groups.values()){
   if(ms.length<3)continue
   const inst=new T.InstancedMesh(ms[0].geometry,ms[0].material,ms.length)
   ms.forEach((m,i)=>{inst.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,m.matrixWorld));m.removeFromParent()})
   inst.castShadow=inst.receiveShadow=true;root.add(inst)
  }
 }
 const sun=new T.DirectionalLight(0xffedd2,2.65),sky=new T.HemisphereLight(0xfff6ef,0xe3a577,1.75)
 sun.position.set(-5,10,5);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:32})
 sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.012
 scene.add(sun,sky)
 let seed=14
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const view=build({T,scene,cam,sun,sky,mesh,part,box,cyl,bush,patch,random,batch})
 let width,height
 animate((t,dt)=>{
  if(width!==innerWidth||height!==innerHeight){
   width=innerWidth;height=innerHeight
   renderer.setPixelRatio(Math.min(1.65,devicePixelRatio))
   renderer.setSize(width,height,false)
   cam.aspect=width/height;cam.updateProjectionMatrix()
  }
  const active=view(t,dt,cam.aspect)
  renderer.render(scene,cam)
  return active
 })
}
