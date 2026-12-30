// Project the curved edges of translucent glass into the hero. Each edge has
// its own depth, so the reflections separate as the camera follows the pointer.
(() => {
 const canvas=document.querySelector('.water'),hero=canvas.parentElement,ctx=canvas.getContext('2d')
 if(!ctx)return
 const motion=matchMedia('(prefers-reduced-motion:reduce)')
 let w,h,scale,x=0,y=0,tx=0,ty=0,t=0,prev=0,raf=0,on=true,paused=false,dark
 const bands=[
 // Four control points along each edge: horizontal position, height and depth.
 [[[-.15,.16,.2],[.14,.2,.4],[.24,.78,-.15],[1.15,.69,-.25]],
  [[-.15,.77,.05],[.18,.56,-.1],[.51,.95,.19],[1.15,.85,-.4]],.8],
 [[[1.15,.04,-.13],[.71,.24,.25],[.82,.79,.13],[-.15,.67,-.16]],
  [[1.15,.63,.39],[.81,.63,-.32],[.72,.93,.5],[-.15,.86,.2]],.9],
 [[[-.16,.34,-.11],[.19,.77,.34],[.44,.97,-.42],[1.16,.35,.2]],
  [[-.16,1.11,.42],[.15,.76,.1],[.73,1.15,.22],[1.16,.15,-.13]],.82],
 [[[1.18,.44,.2],[.82,.56,-.3],[.93,1.09,.23],[-.18,.38,.33]],
  [[1.18,1,.11],[.68,1.04,.27],[.34,.85,.15],[-.18,.97,-.14]],.61]
 ]
 function gradient(x1,y1,x2,y2,stops){
   const g=ctx.createLinearGradient(x1*w,y1*h,x2*w,y2*h)
   for(const [p,c] of stops)g.addColorStop(p,c)
   return g
 }
 function ribbon([a,b,alpha],i){
   // Vertices are interpolated across a ruled Bézier surface.
   function edge(f){
     return a.map(([u,v,z],j)=>{
       const l=b[j],s=Math.sin(t*.65+i*1.6+j*1.9)
       const X=u+(l[0]-u)*f,Y=v+(l[1]-v)*f,Z=z+(l[2]-z)*f+.13*Math.sin(Math.PI*f)
       const d=1/(1-.16*Z)
       const px=.5+(X-.5+x*Z*.12+s*.025)*d
       let py=.58+(Y-.58+y*Z*.13+.038*Math.cos(t*.53+i+j*2+f)+.032*x*(X-.5))*d
       if(w<700)py=.68+(py-.6)*.66
       return [px*w,py*h]
     })
   }
   function layer(m,n,fill,opacity){
     const p=edge(m),q=edge(n)
     ctx.beginPath();ctx.moveTo(...p[0]);ctx.bezierCurveTo(...p[1],...p[2],...p[3]);ctx.lineTo(...q[3]);ctx.bezierCurveTo(...q[2],...q[1],...q[0]);ctx.closePath()
     ctx.globalAlpha=opacity*alpha;ctx.fillStyle=fill;ctx.fill()
   }
   const off=Math.sin(t*.4+i)*.055+x*.12
   const g=stops=>gradient((i%2?1:0)+off,.54,(i%2?.19:.81)+off,.85,stops)
   const hue=dark?'#1e68ec':'#5c9efa',ink=dark?'#09275b':'#175ed5',light=dark?'#508bf5':'#ffffff'
   layer(0,1,g([[0,hue],[.18,ink],[.36,'#94d6ff'],[.58,light],[.8,hue],[1,'#376dcd']]),.45)
   layer(.014,.82,g([[0,light],[.18,'#70c3ff'],[.38,hue],[.59,ink],[.88,light],[1,hue]]),.62)
   layer(.08,.97,g([[0,hue],[.21,light],[.46,light],[.64,hue],[1,light]]),.44)
   layer(.26,.99,g([[0,ink],[.17,hue],[.39,'#c3edff'],[.53,light],[.75,ink],[1,hue]]),.47)
   const shine=g([[0,light],[.13,light],[.3,'#ffffff00'],[.51,light],[.9,'#ffffff11'],[1,light]])
   layer(.003,.008,shine,.92);layer(.01,.027,shine,.45);layer(.032,.045,shine,.16)
   layer(.094,.099,shine,.53);layer(.25,.26,shine,.34);layer(.94,.988,shine,.41)
   layer(.995,1,shine,.96)
 }
 function draw(){
   ctx.clearRect(0,0,w,h);ctx.globalAlpha=1
   bands.forEach(ribbon)
   ctx.globalAlpha=1
   const c=dark?'#0a101b':'#f8fbff'
   ctx.fillStyle=gradient(0,.1,0,1,[[0,c+'c0'],[.27,c+'33'],[.5,c+'00'],[.78,c+'4a'],[.95,c+'b1'],[1,c+'de']])
   ctx.fillRect(0,0,w,h)
   const glow=ctx.createRadialGradient(w*(.48+x*.16),h*.19,0,w*(.48+x*.16),h*.24,w*.45)
   glow.addColorStop(0,c+'f0');glow.addColorStop(1,c+'00')
   ctx.fillStyle=glow;ctx.fillRect(0,0,w,h)
   hero.style.setProperty('--ry',x*4.5+'deg');hero.style.setProperty('--rx',-y*3.5+'deg')
 }
 function size(){
   dark=document.documentElement.dataset.theme==='dark'
   w=canvas.clientWidth;h=canvas.clientHeight
   scale=Math.min(1.65,devicePixelRatio,Math.sqrt(1550000/(w*h)))
   canvas.width=w*scale;canvas.height=h*scale;ctx.setTransform(scale,0,0,scale,0,0);draw()
 }
 function tick(now){
   const delta=Math.min(60,now-prev)
   if(delta>=44||Math.abs(tx-x)+Math.abs(ty-y)>.01){
     const ease=1-Math.exp(-delta*.011)
     x+=(tx-x)*ease;y+=(ty-y)*ease;t+=delta*.00051;prev=now;draw()
   }
   raf=requestAnimationFrame(tick)
 }
 function sync(){
   cancelAnimationFrame(raf)
   if(!on||document.hidden)return
   if(paused||motion.matches){x=y=tx=ty=0;draw();return}
   raf=requestAnimationFrame(tick)
 }
 window.addEventListener('pointermove',e=>{
   if(motion.matches||paused||e.pointerType!=='mouse')return
   tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1
   const el=e.target.closest('.glass')
   if(el){const r=el.getBoundingClientRect();el.style.setProperty('--gx',e.clientX-r.x+'px');el.style.setProperty('--gy',e.clientY-r.y+'px')}
 },{passive:true})
 document.documentElement.addEventListener('pointerleave',()=>tx=ty=0)
 const btn=hero.querySelector('[data-pause]')
 btn.onclick=()=>{paused=!paused;btn.classList.toggle('paused',paused);btn.setAttribute('aria-label',paused?'Play animation':'Pause animation');sync()}
 window.addEventListener('scene-paint',size)
 document.addEventListener('visibilitychange',sync)
 motion.addEventListener('change',sync)
 new ResizeObserver(size).observe(canvas)
 new IntersectionObserver(([entry])=>{on=entry.isIntersecting;sync()}).observe(hero)
})()
