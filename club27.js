// Count a public page load without sending a visitor ID, URL or referrer.
;(() => {
  if (!['grimsbyreferees.co.uk', 'www.grimsbyreferees.co.uk'].includes(location.hostname)) return
  const count = () => {
    const slug = location.pathname.slice(1).replace(/\.html$/, '') || 'index'
    if (!'index events news development hub about contact membership parents awards quiz appointments honours welfare documents'.split(' ').includes(slug)) return
    fetch('https://aweznnljnhmrdbkcqwcb.supabase.co/rest/v1/rpc/gra_count_page', {
      method: 'POST', referrerPolicy: 'no-referrer', credentials: 'omit', keepalive: true,
      headers: {apikey: 'sb_publishable_JNZFhfHo9gAFSpSDlnpXYA_5imrx8d6', 'Content-Type': 'application/json'},
      body: JSON.stringify({page_slug: slug})
    }).catch(() => {})
  }
  if (document.prerendering) document.addEventListener('prerenderingchange', count, {once: true})
  else count()
})();

(() => {
const one=s=>document.querySelector(s), many=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const date=today(), next=byDate(date).upcoming[0]
const until=d=>Math.round((Date.parse(d)-Date.parse(date))/86400000)
const label=d=>until(d)===0?'Today':until(d)===1?'Tomorrow':until(d)+' days to go'
if(next){
 const lane=document.createElement('div'), rail=document.createElement('div'), link=document.createElement('a')
 lane.className='meeting-lane'
 rail.className='meeting-rail'
 link.className='meeting-chip'
 link.href='events.html#dates'
 const shortDate=new Date(next.date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
 link.setAttribute('aria-label','Next meeting, '+pretty(next.date)+', '+label(next.date)+'. View details')
 link.innerHTML='<b>'+shortDate+'</b><span>Next meeting</span><strong>'+label(next.date)+'</strong>'
 rail.append(link)
 lane.append(rail)
 one('header').append(lane)
 if(one('#remaining'))one('#remaining').textContent=label(next.date)+' · '+pretty(next.date)
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let frame
 function place(){
  frame=0
  const distance=Math.max(0,rail.clientWidth-link.offsetWidth)
  const maxScroll=document.documentElement.scrollHeight-document.documentElement.clientHeight
  const fraction=motion.matches||maxScroll<=0 ? 0.5 : Math.min(1,Math.max(0,window.scrollY/maxScroll))
  const shift=Math.round(distance*fraction)
  link.style.transform='translate3d('+shift+'px,0,0)'
  rail.style.setProperty('--progress',shift+link.offsetWidth/2+'px')
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(place)}
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 addEventListener('pageshow',schedule)
 motion.addEventListener('change',schedule)
 if('ResizeObserver' in window){
  const observer=new ResizeObserver(schedule)
  for(const item of [document.body,rail,link])observer.observe(item)
 }
 place()
}
// Allow the stacked logo to scroll away, leaving the full menu and meeting rail.
const mast=one('header'), navigation=one('#primary')
function reserveHeader(){
 const stacked=matchMedia('(max-width:1120px)').matches
 const inset=stacked?Math.max(0,navigation.offsetTop-3):0
 mast.style.setProperty('--logo-height',inset+'px')
 document.documentElement.style.setProperty('--menu-clearance',(mast.offsetHeight-inset+14)+'px')
}
reserveHeader()
if('ResizeObserver' in window){
 const sizeObserver=new ResizeObserver(reserveHeader)
 sizeObserver.observe(mast)
 sizeObserver.observe(navigation)
}
addEventListener('resize',reserveHeader)
const story=one('#latest')
if(story){
 const cards=many('.stories article'), control=one('.controls'), [prev,forward,toggle]=control.querySelectorAll('button')
 let current=0, playing=false,timer,hovered=false
 const cue=()=>{
 clearTimeout(timer)
 if(playing&&!hovered&&!document.hidden&&!story.contains(document.activeElement)) timer=setTimeout(()=>show(current+1),8500)
 }
 function show(n){
 current=(n+cards.length)%cards.length
 cards.forEach((c,i)=>c.hidden=i!==current)
 control.querySelector('span').textContent=(current+1)+' / '+cards.length
 toggle.textContent=playing?'Pause':'Play'
 cue()
 }
 function manual(n){playing=false;show(n)}
 prev.onclick=()=>manual(current-1)
 forward.onclick=()=>manual(current+1)
 toggle.onclick=()=>{playing=!playing;show(current);if(playing)toggle.blur()}
 story.addEventListener('mouseenter',()=>{hovered=true;cue()})
 story.addEventListener('mouseleave',()=>{hovered=false;cue()})
 story.addEventListener('focusin',cue)
 story.addEventListener('focusout',()=>setTimeout(cue,0))
 document.addEventListener('visibilitychange',cue)
 let start
 story.addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
 story.addEventListener('touchend',e=>{if(!start)return;let t=e.changedTouches[0],dx=start.clientX-t.clientX
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(start.clientY-t.clientY))manual(current+Math.sign(dx))
 start=null},{passive:true})
 control.hidden=false
 story.setAttribute('aria-label','Local news carousel')
 control.querySelector('span').setAttribute('aria-live','polite')
 show(0)
}
const awards=one('[data-awards]'),archive=one('#archive')
const leagues={crofts:'Crofts Estate Agents Youth Football League',sunday:'Grimsby, Cleethorpes & District Sunday Football League',gtfc:'GTFC Academy Official of the Month'}
many('footer a[href="news.html#awards"]').forEach(a=>{a.textContent='Monthly awards';a.href='awards.html'})
const monthName=key=>new Date(key+'-01T12:00Z').toLocaleString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'})
const shortTitles={crofts:'Crofts Youth League',sunday:'Sunday League',gtfc:'GTFC Academy'}
const role=id=>id==='gtfc'?'Official of the Month':'Referee of the Month'
const fullName=id=>id==='gtfc'?'GTFC Academy':leagues[id]
function renderAwards(list,month){
 const rows=list.filter(r=>r&&r.approved===true&&Object.hasOwn(leagues,r.league)&&/^20\d\d-(0[1-9]|1[012])$/.test(r.month)&&r.month<=month&&r.name&&r.reason).sort((a,b)=>b.month.localeCompare(a.month))
 const extra=list.filter(r=>r?.league==='special'&&r.source==='declan-ford'&&r.approved===true&&typeof r.name==='string'&&r.name.trim()&&typeof r.reason==='string'&&r.reason.trim()&&/^20\d\d-(0[1-9]|1[012])$/.test(r.month)&&r.month<=month)
 const detail=one('#previous')
 function article(id,result){
  const text=result?'<strong>'+esc(result.name)+'</strong><span class="citation">'+esc(result.reason)+'</span>':'Winner to be announced.'
  return '<article class="recognition"><div><small>'+role(id)+'</small><h3>'+esc(fullName(id))+'</h3></div><p>'+text+'</p></article>'
 }
 if(awards){
  if(detail)one('#awards h2').textContent=monthName(month)
  else {
   let stamp=one('#awards .award-month')
   if(!stamp){stamp=document.createElement('small');stamp.className='award-month';one('#awards h2').before(stamp)}
   stamp.textContent=monthName(month)
  }
  awards.innerHTML=Object.keys(leagues).map(id=>{
   const result=rows.find(r=>r.month===month&&r.league===id)
   if(detail)return article(id,result)
   const status=result?esc(result.name):'To be announced'
   return '<article id="award-'+id+'"><h3>'+shortTitles[id]+'</h3><p>'+status+'</p></article>'
  }).join('')
  if(detail){
   const mentions=extra
   const specialHTML=m=>mentions.filter(r=>r.month===m).map(r=>'<article class="recognition"><div><small>Special mention · Declan Ford</small><h3>'+esc(r.name)+'</h3></div><p class="citation">'+esc(r.reason)+'</p></article>').join('')
   const special=one('#special'), now=specialHTML(month)
   if(special){special.hidden=true;special.replaceChildren()}
   if(special&&now){special.innerHTML='<h2>Special mention</h2>'+now;special.hidden=false}
   const past=[...new Set([...rows,...mentions].map(r=>r.month))].sort().reverse().filter(m=>m<month)
   detail.innerHTML=past.map(m=>'<details><summary>'+monthName(m)+'</summary>'+rows.filter(r=>r.month===m).map(r=>article(r.league,r)).join('')+specialHTML(m)+'</details>').join('')
   one('#past-awards').hidden=!past.length
  }
 }
 if(archive)many('#archive .monthly-result').forEach(el=>el.remove())
 if(archive)archive.insertAdjacentHTML('afterbegin',rows.map(r=>'<div class="line monthly-result"><span>'+esc(r.name)+'<em>'+esc(leagues[r.league])+' · '+esc(r.reason)+'</em></span><b>'+monthName(r.month)+'</b></div>').join(''))
}
if(awards||archive){
 let last='',loading=false
 const readJSON=async (url,options={})=>{
  const res=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(10000),...options})
  if(!res.ok)throw Error('Unavailable')
  return res.json()
 }
 async function refreshAwards(){
  if(loading)return
  loading=true
  try{
   const month=await readJSON('https://aweznnljnhmrdbkcqwcb.supabase.co/rest/v1/rpc/gra_award_month',{method:'POST',headers:{apikey:'sb_publishable_JNZFhfHo9gAFSpSDlnpXYA_5imrx8d6','Content-Type':'application/json'},body:'{}'})
   if(typeof month!=='string'||!/^20\d\d-(0[1-9]|1[012])$/.test(month))throw Error('Invalid month')
   if(last===month)return
   const data=await readJSON('awards.json')
   if(!Array.isArray(data))throw Error('Invalid awards')
   renderAwards(data,month)
   last=month
  }catch{
   if(!last&&awards)awards.innerHTML='<p>Awards temporarily unavailable. Please try again shortly.</p>'
  }finally{loading=false}
 }
 refreshAwards()
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshAwards()})
 addEventListener('pageshow',e=>{if(e.persisted)refreshAwards()})
 setInterval(()=>{if(!document.hidden&&(!last||last<today().slice(0,7)))refreshAwards()},60000)
}
if(!one("#week")&&!reduced&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 io.unobserve(target)
 if(target.getBoundingClientRect().top>0)target.classList.add('entering')
 target.querySelectorAll('[data-count]').forEach(el=>{
 const goal=Number(el.textContent),now=performance.now()
 function tick(t){const f=Math.min(1,Math.max(0,(t-now)/900));el.textContent=Math.round(goal*(1-(1-f)**3));if(f<1)requestAnimationFrame(tick)}
 requestAnimationFrame(tick)
 })
 }),{rootMargin:'0px 0px 40px'})
 many('main>section:not(#latest)').forEach(s=>io.observe(s))
}
many('.gallery img').forEach(img=>{
 const btn=document.createElement('button')
 img.before(btn);btn.append(img);btn.setAttribute('aria-label','Enlarge '+img.alt)
 btn.onclick=()=>{
 const dialog=document.createElement('dialog')
 dialog.innerHTML='<button>Close photo ×</button>'
 dialog.append(img.cloneNode());document.body.append(dialog)
 dialog.onclick=()=>dialog.close()
 dialog.onclose=()=>{dialog.remove();btn.focus()}
 dialog.showModal()
 }
})
const drill=one('#drill')
if(drill&&typeof roundIndex==='function'){startPractice(drill)}else if(drill){
 const bank=[
 ['A corner kick goes straight into the opponents’ goal.','Goal','Goal kick','A goal can be scored directly against the opponents from a corner kick.',17],
 ['A kick-off goes straight into the kicker’s own goal.','Goal','Corner kick','A direct own goal from a kick-off gives the opponents a corner.',8],
 ['A legal throw goes straight into the thrower’s own goal.','Corner kick','Retake','Neither side can score directly from a throw-in.',15],
 ['The ball hits a corner flag, stays on the field and is still moving.','Dropped ball','Play on','Rebounding from a corner flag does not put the ball out of play.',9],
 ['A player in an offside position receives the ball directly from a corner.','Play on','Indirect free kick','There is no offside offence directly from a corner.',11],
 ['Can a player cover a metal ring with tape and wear it during play?','Yes','No','Jewellery must be removed. Tape is not a substitute.',4],
 ['An indirect free kick is correctly signalled and goes untouched into the opponents’ goal.','Goal kick','Goal','Another player must touch the ball before a goal can be scored.',13],
 ['A goalkeeper throws the ball directly into the other team’s goal.','Goal','Goal kick','A direct throw by the goalkeeper cannot score.',10],
 ['A goal kick is kicked and clearly moves but stays inside the penalty area. Is it in play?','Yes','No','The ball no longer has to leave the penalty area.',16],
 ['The ball is over the touchline but part of it still overhangs the line.','Throw-in','Play on','The whole ball must pass over the whole line.',9]]
 let n=0,score=0
 function ask(){
 const [q,a,b,why,law]=bank[n]
 drill.innerHTML='<small>Decision '+(n+1)+' of 10</small><h3>'+esc(q)+'</h3><button class="pill">'+esc(a)+'</button><button class="pill">'+esc(b)+'</button><div aria-live="polite"></div>'
 drill.querySelector('button').focus()
 drill.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
 const correct=i===n%2
 if(correct)score++
 drill.querySelectorAll('button').forEach(b=>b.disabled=true)
 drill.querySelector('div').innerHTML='<p><b>'+(correct?'Correct. ':'The answer is '+esc(n%2?b:a)+'. ')+'</b>'+esc(why)+' <a href="https://www.theifab.com/laws/latest/'+laws[law]+'/">Law '+law+' ↗</a></p><button class="btn">'+(n===9?'Finish':'Next decision →')+'</button>'
 const advance=drill.querySelector('.btn')
 advance.focus()
 advance.onclick=()=>{if(++n<10)return ask()
 drill.innerHTML='<h3>'+score+' out of 10</h3><button class="btn">Try again</button>'
 drill.querySelector('button').focus();drill.querySelector('button').onclick=()=>{n=score=0;ask()}}
 })
 }
 drill.querySelector('button').onclick=ask
}
})()
