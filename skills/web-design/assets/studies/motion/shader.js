// Full-bleed fragment studies use a common pixel budget, pointer coordinates and texture upload.
function shade(fragment,draw=()=>{},source=null){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false})
 if(!gl||!gl.getExtension('OES_standard_derivatives'))return unavailable()
 const program=gl.createProgram()
 function compile(type,code){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,code);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader)
 }
 compile(gl.VERTEX_SHADER,'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}')
 compile(gl.FRAGMENT_SHADER,`#extension GL_OES_standard_derivatives : enable
 precision highp float;
 uniform vec2 res,mouse;
 uniform sampler2D photo;
 uniform float time;
 float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float noise(vec2 p){
  vec2 a=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(mix(hash(a),hash(a+vec2(1,0)),u.x),mix(hash(a+vec2(0,1)),hash(a+1.),u.x),u.y);
 }
 mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 ${fragment}
 void main(){
  vec3 rgb=scene(gl_FragCoord.xy/res);
  gl_FragColor=vec4(rgb,1.);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const loc=name=>gl.getUniformLocation(program,name)
 const verts=gl.createBuffer()
 gl.bindBuffer(gl.ARRAY_BUFFER,verts)
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const v=gl.getAttribLocation(program,'v')
 gl.enableVertexAttribArray(v);gl.vertexAttribPointer(v,2,gl.FLOAT,false,0,0)
 if(source){
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)
 }
 let x=.5,y=.5,px=x,py=y,w=0,h=0
 addEventListener('pointermove',e=>{x=e.clientX/innerWidth;y=1-e.clientY/innerHeight;refresh()})
 function start(){
  animate((t,dt)=>{
   const resized=w!==innerWidth||h!==innerHeight
   if(resized){
    w=innerWidth;h=innerHeight
    const scale=Math.min(devicePixelRatio,2,Math.sqrt(1700000/w/h))
    gl.viewport(0,0,canvas.width=Math.round(w*scale),canvas.height=Math.round(h*scale))
    gl.uniform2f(loc('res'),canvas.width,canvas.height)
   }
   const ease=reduce?1:1-Math.exp(-8*dt)
   px+=(x-px)*ease;py+=(y-py)*ease
   gl.uniform2f(loc('mouse'),px,py)
   gl.uniform1f(loc('time'),t)
   const active=draw({gl,loc,t,dt,resized})
   if(source&&(resized||source.dirty)){
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source)
    source.dirty=false
   }
   gl.drawArrays(gl.TRIANGLES,0,3)
   return active||Math.abs(px-x)+Math.abs(py-y)>.001
  })
 }
 if(source instanceof HTMLImageElement)source.decode().then(start,unavailable)
 else start()
}
