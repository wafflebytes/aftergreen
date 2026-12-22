(()=>{
const all=s=>[...document.querySelectorAll(s)],one=s=>document.querySelector(s)
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),scene=one('#case'),chapter=one('.chapter'),steps=all('article'),shots=all('.shot'),controls=all('[data-step]')
let active=-1
function select(i){
 if(active===i)return
 const prev=active,dir=i>prev?1:-1
 active=i
 controls.forEach((button,k)=>{
  button.setAttribute('aria-current',k===i)
  steps[k].setAttribute('aria-hidden',k!==i)
  shots[k].setAttribute('aria-hidden',k!==i)
 })
 const enter=[steps[i],shots[i]],others=[...steps,...shots].filter(el=>!enter.includes(el))
 if(window.gsap) gsap.killTweensOf([...steps,...shots])
 others.forEach(el=>el.style.visibility='hidden')
 if(!window.gsap||reduce.matches||prev<0){enter.forEach(el=>el.style.cssText='visibility:visible;opacity:1;transform:none');return}
 gsap.fromTo(steps[i],{autoAlpha:0,y:16*dir},{autoAlpha:1,y:0,duration:.38,ease:'power3.out'})
 gsap.fromTo(shots[i],{autoAlpha:0,y:22*dir,scale:.98},{autoAlpha:1,y:0,scale:1,duration:.46,ease:'power3.out'})
}
function start(){return scene.offsetTop+parseFloat(getComputedStyle(scene).paddingTop)}
function range(){return scene.offsetHeight-parseFloat(getComputedStyle(scene).paddingTop)-chapter.offsetHeight}
function draw(){select(Math.min(2,Math.max(0,Math.floor((scrollY-start())/Math.max(range(),1)*3))))}
controls.forEach((btn,i)=>btn.onclick=()=>scrollTo({top:start()+range()*(i+.42)/3,behavior:reduce.matches?'instant':'smooth'}))
addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);draw()
if(window.gsap&&!reduce.matches){
 gsap.from('.cast img',{opacity:0,y:16,duration:.68,ease:'power3.out',stagger:.06})
 gsap.from('.stage',{y:24,duration:.7,ease:'power3.out'})
 const observer=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{if(isIntersecting){if(!reduce.matches)gsap.from(target,{y:22,opacity:0,duration:.55,ease:'power3.out'});observer.unobserve(target)}}))
 all('blockquote,.jira-shot,.end h2,.tabs-art,.before-copy').forEach(el=>observer.observe(el))
}
one('#copy').onclick=async()=>{
 const text=one('#answer')
 try{await navigator.clipboard.writeText(text.textContent.slice(1,-1));one('#status').textContent='Reply copied'}
 catch{const r=document.createRange();r.selectNodeContents(text);getSelection().removeAllRanges();getSelection().addRange(r);one('#status').textContent='Reply selected. Use your copy shortcut.'}
}
})();

/* Keep fine-print provenance legible without losing the reader's place. */
(() => {
 const dialog = document.createElement('dialog')
 dialog.className = 'reader'
 dialog.setAttribute('aria-label','Enlarged checkout evidence')
 dialog.innerHTML = '<form method="dialog"><button type="button" aria-pressed="false">Zoom in</button><button autofocus>Close</button></form><div class="reading"></div>'
 document.body.append(dialog)
 const reading = dialog.querySelector('.reading')
 const zoom = dialog.querySelector('button')
 function zoomTo(full){
  reading.dataset.zoom=full
  zoom.textContent=full?'Fit to screen':'Zoom in'
  zoom.setAttribute('aria-pressed',String(full))
  reading.scrollTo(0,0)
 }
 zoom.onclick=()=>zoomTo(reading.dataset.zoom!=='true')
 const trigger = document.createElement('button')
 trigger.className = 'enlarge'
 trigger.setAttribute('aria-label','Enlarge evidence')
 trigger.setAttribute('aria-haspopup','dialog')
 trigger.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 7v6m-3-3h6"/></svg>'
 document.querySelector('.evidence').append(trigger)
 trigger.onclick=()=>{
  const image=document.querySelector('.shot[aria-hidden="false"]')
  if(!image)return
  const copy=image.cloneNode(true)
  copy.removeAttribute('style')
  copy.classList.remove('shot')
  reading.replaceChildren(copy)
  zoomTo(false)
  dialog.showModal()
  reading.scrollTo(0,0)
 }
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
})();

;(()=>{
 const hero=document.querySelector('.hero')
 const heading=hero.querySelector('h1'),desc=hero.querySelector('p')
 const people=[...document.querySelectorAll('.cast')]
 const views=[
  ['Maya paid once.', '“Should I try again?”','My bank shows a charge. I’ve checked my inbox twice. I just need to know if my order went through.'],
  ['Arjun finds it.', '“It’s right here.”','CK-8041 is in the order file. I can tell Maya she doesn’t need to pay again. Now I need to check the warehouse.']
 ]
 const original=[heading.firstChild.textContent,heading.querySelector('em').textContent,desc.textContent]
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 hero.setAttribute('aria-live','polite')
 function set(index){
  const [first,quote,copy]=views[index]||original
  heading.firstChild.textContent=first
  heading.querySelector('em').textContent=quote
  desc.textContent=copy
  people.forEach((person,i)=>{
   person.setAttribute('aria-pressed',String(index===i))
   person.querySelector('b').textContent=index===i?'−':'+'
  })
  if(window.gsap&&!reduce.matches)gsap.fromTo([heading,desc],{y:7,opacity:.4},{y:0,opacity:1,duration:.32,ease:'power3.out',overwrite:true})
 }
 people.forEach((person,i)=>person.onclick=()=>set(person.getAttribute('aria-pressed')==='true'?-1:i))
 document.querySelector('.opening').addEventListener('keydown',e=>{if(e.key==='Escape')set(-1)})
 const end=document.querySelector('.resolution')
 if(window.gsap&&window.IntersectionObserver){
  const observer=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return
   if(!reduce.matches)gsap.from(end.querySelector('p'),{autoAlpha:0,y:10,duration:.45,delay:.12,ease:'power3.out'})
   observer.disconnect()
  },{threshold:.35})
  observer.observe(end)
 }
})()
