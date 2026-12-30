'use strict';
(() => {
 const $=(s,e=document)=>e.querySelector(s), all=(s,e=document)=>Array.from(e.querySelectorAll(s))
 const root=document.documentElement, bar=$('.top'), menu=$('.mob')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const theme=$('[data-theme-btn]')
 function paint(){
   const dark=root.dataset.theme==='dark'
   theme.setAttribute('aria-label','Switch to '+(dark?'light':'dark')+' appearance')
   $('meta[name=theme-color]').content=dark?'#0a101b':'#f7faff'
   window.dispatchEvent(new Event('scene-paint'))
 }
 theme?.addEventListener('click',()=>{
   root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
   try{localStorage.setItem('theme',root.dataset.theme)}catch{}
   paint()
 })
 if(theme)paint()
 const media=matchMedia('(max-width:830px)')
 media.addEventListener('change',()=>{if(menu)setMenu(false)})
 function setMenu(open){
   bar.classList.toggle('open',open)
   menu.setAttribute('aria-expanded',String(open))
 }
 menu?.addEventListener('click',()=>setMenu(!bar.classList.contains('open')))
 document.addEventListener('click',e=>{if(menu&&!e.target.closest('.mob'))setMenu(false)})
 document.addEventListener('keydown',e=>{if(menu&&e.key==='Escape'&&bar.classList.contains('open')){setMenu(false);menu.focus()}})
 const dock=$('.dock'), slides=all('.slide'), apps=all('.dock-app')
 let index=0
 function select(n,focus=false){
   const next=(n+slides.length)%slides.length, sign=n>index?1:-1
   if(next===index)return
   index=next
   for(const [j,slide] of slides.entries()){
     slide.hidden=j!==index
     apps[j].setAttribute('aria-pressed',j===index)
   }
   if(focus)apps[next].focus({preventScroll:true})
   if(!reduce.matches){
     const slide=slides[next]
     $('.intro',slide).animate([{opacity:.2,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})
     $('.device',slide).animate([{opacity:0,transform:'translateX('+sign*55+'px) scale(.94)'},{opacity:1,transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.9,.2,1)'})
   }
 }
 const keys=(e,fn)=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();fn(e.key==='ArrowLeft'?-1:1)}}
 const swipe=(region,fn)=>{
   let start=null
   region.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
   region.addEventListener('touchend',e=>{
     if(!start)return
     const d=start.clientX-e.changedTouches[0].clientX
     if(Math.abs(d)>45&&Math.abs(d)>Math.abs(start.clientY-e.changedTouches[0].clientY)*1.6)fn(Math.sign(d))
     start=null
   },{passive:true})
 }
 if(dock){
   apps.forEach((b,i)=>b.onclick=()=>select(i))
   all('[data-turn]').forEach(b=>b.onclick=()=>select(index+(b.dataset.turn==='next'?1:-1)))
   $('.show').addEventListener('keydown',e=>keys(e,d=>select(index+d,dock.contains(e.target))))
   swipe($('.scene'),d=>select(index+d))
   dock.onpointermove=e=>{
     if(reduce.matches||e.pointerType!=='mouse')return
     const positions=apps.map(b=>b.getBoundingClientRect())
     positions.forEach(({x,width},j)=>apps[j].style.setProperty('--lift',Math.exp(-(((x+width/2-e.clientX)/width)**2))))
   }
   dock.onpointerleave=()=>apps.forEach(b=>b.style.removeProperty('--lift'))
 }
 const filters=$('.filters')
 if(filters){
   function sync(){
     const b=$('[aria-pressed=true]',filters)
     filters.style.setProperty('--left',b.offsetLeft+'px')
     filters.style.setProperty('--w',b.offsetWidth+'px')
     filters.classList.add('live')
   }
   all('[data-filter]').forEach(b=>b.onclick=()=>{
     all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b))
     all('[data-platform]').forEach(x=>x.hidden=b.dataset.filter!=='all'&&!x.dataset.platform.split(' ').includes(b.dataset.filter))
     sync()
   })
   new ResizeObserver(sync).observe(filters)
   document.fonts.ready.then(sync)
 }
 const form=$('#enquiry')
 if(form)form.onsubmit=e=>{
   e.preventDefault()
   location.href='mailto:rgdev.ke@gmail.com?subject='+encodeURIComponent(form.elements.subject.value)+'&body='+encodeURIComponent(form.elements.message.value)
 }
 const search=$('.searchbox')
 if(search){
   const input=$('input',search), result=$('.matches'), cards=all('.product')
   function find(){
     const q=input.value.trim().toLowerCase()
     result.replaceChildren()
     for(const a of cards.filter(a=>(a.dataset.name+' '+a.textContent).toLowerCase().includes(q))){
       const item=document.createElement('a')
       item.href=a.href
       item.append($('img.appicon',a).cloneNode(),$('h3',a).textContent,$('.go',a).cloneNode(true))
       result.append(item)
     }
     $('p',search).hidden=!!result.children.length
   }
   const open=()=>{input.value='';find();search.showModal();input.focus()}
   $('[data-search]').onclick=open
   input.oninput=find
   input.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();search.close();return}if(e.key==='Enter')result.firstElementChild?.click();if(e.key==='ArrowDown'){e.preventDefault();result.firstElementChild?.focus()}}
   document.addEventListener('keydown',e=>{if(!search.open&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'||e.key==='/')){e.preventDefault();open()}})
 }
 all('dialog').forEach(d=>{
   $('[data-dismiss]',d).onclick=()=>d.close()
   d.onclick=e=>{if(e.target===d&&e.target.closest('dialog')===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}
 })
 // GALLERY
 const viewer=$('.viewer')
 if(viewer){
   const box=$('.lightbox'), big=$('.fullshot',box), screen=$('.pane img',viewer), picks=all('.pick',viewer)
   let current=0
   function change(n){
     current=(n+picks.length)%picks.length
     const item=picks[current], label=item.getAttribute('aria-label')
     picks.forEach(b=>b.setAttribute('aria-pressed',b===item))
     all('[data-caption]').forEach(e=>e.textContent=label)
     screen.src=item.dataset.image
     screen.alt=$('.copy h1').textContent+' · '+label
     if(box.open){big.src=screen.src;big.alt=screen.alt}
     if(!reduce.matches)(box.open?big:screen).animate([{opacity:.34},{opacity:1}],{duration:240})
   }
   picks.forEach((b,i)=>b.onclick=()=>change(i))
   all('[data-step]').forEach(b=>b.onclick=()=>change(current+(b.dataset.step==='prev'?-1:1)))
   for(const region of [viewer,box]){
     region.addEventListener('keydown',e=>keys(e,d=>change(current+d)))
     swipe(region,d=>change(current+d))
   }
   $('[data-expand]').onclick=()=>{big.src=screen.src;big.alt=screen.alt;box.showModal()}
 }
 for(const block of all('details[id]')){
   const reveal=()=>{if(location.hash.slice(1)===block.id||block.contains(document.getElementById(location.hash.slice(1))))block.open=true}
   window.addEventListener('hashchange',reveal)
   reveal()
 }
 const canvas=$('.water')
 if(canvas){
   const script=document.createElement('script')
   script.src=new URL('water.js',document.currentScript.src)
   document.head.appendChild(script)
 }
})()
