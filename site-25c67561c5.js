// Public site credit
{
 const row = document.querySelector('footer .row');
 if (row && !row.querySelector('[data-design-credit]')) {
  const credit = document.createElement('a');
  credit.dataset.designCredit = 'true';
  credit.href = 'https://webanddone.co.uk/?utm_source=grimsby_ra&utm_medium=referral&utm_campaign=site_credit';
  credit.rel = 'nofollow noopener';
  credit.target = '_blank';
  credit.textContent = 'Built by Web & Done';
  credit.style.cssText = 'font-size:14px;text-decoration:underline;text-underline-offset:3px';
  row.insertBefore(credit, row.querySelector('a[href="#top"]'));
 }
}
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const day=86400000,pretty=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Europe/London'});
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function save(name,mime,text){let a=document.createElement('a'),u=URL.createObjectURL(new Blob([text],{type:mime}));a.download=name;a.href=u;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}
function byDate(d=today()){
let now=Date.parse(d),monday=now-((new Date(now).getUTCDay()+6)%7)*day;
return {week:Math.floor((monday-Date.UTC(2026,11,14))/(7*day)),upcoming:meetings.filter(e=>e.date>=d).sort((a,b)=>a.date.localeCompare(b.date)),publicGames:appointments.filter(e=>e.adult===true&&e.publicApproval===true&&Date.parse(e.date)>=monday+4*day&&Date.parse(e.date)<monday+7*day).sort((a,b)=>a.date.localeCompare(b.date)),sat:new Date(monday+5*day).toISOString().slice(0,10)}
}
function init(){
const page=document.body.dataset.page,solo=typeof pages!=='undefined';
if(page==='index'&&!solo){let old={'#mentoring':'development.html#mentoring','#membership':'membership.html','#contact':'contact.html','#who-we-are':'about.html','#events':'events.html','#gtfc-academy':'development.html#academy','#referees-course':'parents.html','#resources':'hub.html','#constitutions':'documents.html','#our-members':'news.html','#welfare':'welfare.html','#facebook-updates':'news.html'};window.onhashchange=()=>{if(old[location.hash])location.replace(old[location.hash])};if(old[location.hash]){location.replace(old[location.hash]);return}}
const nav=$('nav'),menu=$('.menu');menu.onclick=()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open')));document.onkeydown=e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu.click();menu.focus()}};
const {week,upcoming,publicGames,sat}=byDate(),index=((week%scenarios.length)+scenarios.length)%scenarios.length;
if($('[data-question]'))$('[data-question]').textContent=scenarios[index][1];
if($('#fixtures')){let node=$('#fixtures');node.querySelector('h2').textContent='Weekend of '+pretty(sat).replace('Saturday ','');node.insertAdjacentHTML('beforeend',publicGames.map(e=>`<div class="line"><span>${esc(e.name)} · ${esc(e.role)}<em>${esc(e.competition)} · ${pretty(e.date)}</em></span></div>`).join('')||'<p>Use the league fixture list for this weekend. Individual appointments appear here only when members have agreed to share them.</p>')}
if($('#dates')&&upcoming.length)$('#dates').innerHTML='<div class="box"><small>Choose a date to save it or RSVP</small>'+upcoming.map(x=>'<div class="line"><span>'+pretty(x.date)+'<em>'+esc(x.title)+((x.time&&x.venue)?' · '+esc(x.time==='19:00'?'7 pm':x.time)+' · '+esc(x.venue):'')+'</em></span><button class="pill" data-goto="'+x.date+'" aria-label="View '+pretty(x.date)+'">View date →</button></div>').join('')+'</div>';
if($('#offers'))$('#offers').innerHTML=memberOffers.filter(x=>x.expires>=today()&&x.url.startsWith('https://')).map(x=>'<div class="box"><a href="'+esc(x.url)+'">'+esc(x.name)+'</a><p>'+esc(x.description)+'</p><small>Until '+pretty(x.expires)+'</small></div>').join('');
if($('#remindDate')){
 let input=$('#remindDate');input.min=today()
 $('#remindBtn').onclick=()=>{
 if(!input.reportValidity())return;
 let d=input.value.replaceAll('-',''),stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 save('RA-renewal.ics','text/calendar;charset=utf-8',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Grimsby RA//Membership//EN','BEGIN:VEVENT','UID:renew-'+d+'@grimsbyreferees.co.uk','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+d,'SUMMARY:Check Grimsby RA membership','URL:https://grimsbyreferees.co.uk/membership.html','BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY','DESCRIPTION:Check Grimsby RA membership','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n'))
 $('#remindStatus').textContent='Open the downloaded calendar file to add your reminder.'
 }}
const eventBox=$('[data-events]'),cal=$('#calendar');
if(eventBox){
let chosen=upcoming[0],cursor=new Date((chosen?.date||today()).slice(0,7)+'-01T12:00:00Z');
function paint(){
if(chosen){
let e=chosen,dt=pretty(e.date),message='I would like to attend the '+e.title+' on '+dt+'. Please confirm the arrangements.',href='mailto:chair@grimsbyra.co.uk?subject='+encodeURIComponent('RSVP – '+dt)+'&body='+encodeURIComponent(message);
eventBox.innerHTML=`<small>${e===upcoming[0]?'Next meeting':'Selected meeting'}</small><h2>${dt}</h2><p><b>${esc(e.title)}</b><br>${esc(e.time==='19:00'?'7 pm':e.time||'Time to be confirmed')} · ${esc(e.venue||'Venue to be confirmed')}${e.topic?'<br>'+esc(e.topic):''}</p>${cal?'<div class="actions"><button class="btn" id="ical">Add to calendar</button><a href="'+href+'">RSVP by email →</a></div><p class="muted">Send the draft to request a place. '+(e.time?'':'The calendar file saves the date as an all-day reminder. ')+'</p>':'<a href="'+(solo?'#events':'events.html')+'">Details &amp; calendar →</a>'}`;
if($('#ical'))$('#ical').onclick=()=>{
const clean=x=>x.replaceAll('\\','\\\\').replaceAll(',','\\,').replaceAll(';','\\;').replace(/\r?\n/g,'\\n');
let d=e.date.replaceAll('-',''),stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
save('Grimsby-RA-'+d+'.ics','text/calendar;charset=utf-8',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Grimsby RA//Events//EN','BEGIN:VEVENT','UID:'+d+'@grimsbyreferees.co.uk','DTSTAMP:'+stamp,e.time?'DTSTART;TZID=Europe/London:'+d+'T'+e.time.replace(':','')+'00':'DTSTART;VALUE=DATE:'+d,'SUMMARY:'+clean(e.title),'DESCRIPTION:'+clean(e.topic||'Grimsby Referees’ Association'),'LOCATION:'+clean(e.venue||'To be confirmed'),'END:VEVENT','END:VCALENDAR',''].join('\r\n'))}
}else eventBox.innerHTML='<small>Events</small><h2>Next date to be announced</h2><p><a href="mailto:secretary@grimsbyra.co.uk?subject=Meeting%20dates">Ask the Secretary about meetings →</a></p>';
if(!cal)return;
let prefix=cursor.toISOString().slice(0,7),len=new Date(Date.UTC(cursor.getUTCFullYear(),cursor.getUTCMonth()+1,0)).getUTCDate(),tag=cursor.toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
cal.innerHTML=`<div class="row"><button class="pill" id="prev" aria-label="Previous month">‹</button><b aria-live="polite">${tag}</b><button class="pill" id="next" aria-label="Next month">›</button></div><div class="month">${[...'MTWTFSS'].map(d=>'<b>'+d+'</b>').join('')}${'<span></span>'.repeat((cursor.getUTCDay()+6)%7)}${Array.from({length:len},(_,i)=>{let d=prefix+'-'+String(i+1).padStart(2,'0');return upcoming.some(e=>e.date===d)?`<button aria-label="Meeting ${pretty(d)}" data-day="${d}">${i+1}</button>`:'<span>'+(i+1)+'</span>'}).join('')}</div><button id="up" class="pill">${upcoming.length?'Next meeting':'This month'}</button>`;
if(!upcoming.some(x=>x.date.startsWith(prefix)))cal.innerHTML+='<p class="muted">No meetings listed for this month.</p>';
for(let [key,delta] of [['prev',-1],['next',1]])$('#'+key).onclick=()=>{cursor.setUTCMonth(cursor.getUTCMonth()+delta);paint();$('#'+key).focus()};
$('#up').onclick=()=>{chosen=upcoming[0];cursor=new Date((chosen?.date||today()).slice(0,7)+'-01T12:00:00Z');paint();eventBox.scrollIntoView()};
all('[data-day]').forEach(b=>b.onclick=()=>{chosen=upcoming.find(e=>e.date===b.dataset.day);paint();eventBox.scrollIntoView()})
}paint();all('[data-goto]').forEach(b=>b.onclick=()=>{chosen=upcoming.find(x=>x.date===b.dataset.goto);cursor=new Date(chosen.date.slice(0,7)+'-01T12:00:00Z');paint();eventBox.scrollIntoView({block:'center'});$('#ical')?.focus({preventScroll:true})})
}
all('[data-filter]').forEach(b=>b.onclick=()=>{all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));all('[data-kind]').forEach(x=>x.hidden=b.dataset.filter!=='All'&&x.dataset.kind!==b.dataset.filter)});
if($('#find'))$('#find').oninput=e=>{let synonyms={'red card':'misconduct','yellow card':'misconduct','sending off':'misconduct','caution':'misconduct','cards':'misconduct','dismissal':'misconduct','insurance':'benefits','cover':'benefits','promotion':'pathway','fitness':'pathway','dbs check':'dbs','dbs checks':'dbs','offside':'laws','foul':'laws','handball':'laws','kit':'checklist','welfare':'safeguarding','fixtures':'local fixtures','mental health':'champions','law changes':'season changes','course':'referee course','become a referee':'referee course','training':'referee course','reports':'report','mentoring':'mentor','safeguarding children':'safeguarding'};
let term=e.target.value.trim().toLowerCase().replace(/[- ]+/g,' '),q=synonyms[term]||term,n=0;all('.resource').forEach(x=>{x.hidden=!x.textContent.toLowerCase().includes(q);if(!x.hidden)n++});$('#found').textContent=n?n+' matching resource'+(n===1?'':'s'):'No results. Try “report”, “FA” or “laws”.'};
if($('#count')){let boxes=all('.check input');function refresh(){let n=boxes.filter(x=>x.checked).length;$('#count').textContent=n+' of '+boxes.length+' complete';$('progress').value=n}boxes.forEach(x=>x.onchange=refresh);$('#reset').onclick=()=>{boxes.forEach(x=>x.checked=false);refresh()};$('[data-print]').onclick=()=>window.print();$('#save').onclick=()=>save('Referee-reflection.txt','text/plain',all('textarea').map(x=>x.labels[0].innerText+'\n'+x.value).join('\n\n'))}
if($('#enquiry'))$('#enquiry').onsubmit=e=>{e.preventDefault();let o=$('#topic').selectedOptions[0],to=o.value.includes('@')?o.value:o.value+'@grimsbyra.co.uk';$('#draft').textContent='If your email app doesn’t open, use '+to+'. Nothing has been sent yet.';location.href='mailto:'+to+'?subject='+encodeURIComponent(o.textContent)+'&body='+encodeURIComponent($('#message').value)};
if($('#copyText'))$('#copyText').onclick=async()=>{let o=$('#topic').selectedOptions[0],to=o.value.includes('@')?o.value:o.value+'@grimsbyra.co.uk',msg=to+'\n'+o.textContent+'\n'+$('#message').value;try{await navigator.clipboard.writeText(msg);$('#draft').textContent='Copied. Paste into your email app and send.'}catch{$('#draft').textContent=msg}};
let game=$('#game');
if(game){let league=solo?null:setupLeague(week),n=0,score=0,answers=[];function ask(){
let ix=(index+n*7)%scenarios.length,[law,q,opts,right,why]=scenarios[ix],list=opts.split('|'),offset=(ix*ix+Math.floor(ix/2)+n)%4;list=list.slice(offset).concat(list.slice(0,offset));right=(right+4-offset)%4;
game.innerHTML=`<small>Question ${n+1} of 5 · Score ${score}</small><h3>${esc(q)}</h3><div class="pad">${list.map((x,i)=>`<button class="choice">${'ABCD'[i]}.　${esc(x)}</button>`).join('')}</div><div id="result"></div>`;
if(n)all('.choice')[0]?.focus();all('.choice').forEach((b,i)=>b.onclick=()=>{if(b.disabled)return;if(n===0)league?.start();answers[n]='ABCD'[i];let ok=i===right;if(ok)score++;all('.choice').forEach((x,j)=>{x.disabled=true;if(j===right)x.classList.add('yes');else if(x===b)x.classList.add('no')});
$('#result').innerHTML=`<strong>${ok?'Correct':'The call is '+esc(list[right])} · ${score}/${n+1}</strong><p>${esc(why)} <a href="https://www.theifab.com/laws/latest/${laws[law]}/" target="_blank" rel="noopener">IFAB Law ${law} ↗</a></p><p id="votes" class="muted"></p><button class="btn" id="advance">${n===4?'See result':'Next decision →'}</button>`;
if(n===4)league?.finish(answers);$('#advance').focus();$('#advance').onclick=()=>{if(++n<5)ask();else{game.innerHTML=`<small>Round complete</small><h2>${score} out of 5</h2><p>${score===5?'Five correct calls. Bring a challenge for the next session.':'Try the round again or bring a tricky call to the next meeting.'}</p><button class="btn" id="again">Play again</button>`;if(league)game.insertAdjacentHTML('beforeend',league.summary());$('#again').focus();$('#again').onclick=()=>{league?.reset();score=0;n=0;answers=[];ask();all('.choice')[0]?.focus()}}};
if(n===0){
let el=$('#votes');try{
let key='gra-four-weekly-poll',saved=JSON.parse(localStorage.getItem(key)||'null'),totals=saved?.week===week?saved.totals:[0,0,0,0];totals[i]++;
localStorage.setItem(key,JSON.stringify({week,totals}));let total=totals.reduce((a,b)=>a+b,0);
el.textContent='This device · '+total+' opening '+(total===1?'answer':'answers')+' this week · '+totals.map((v,j)=>'ABCD'[j]+' '+Math.round(v*100/total)+'%').join(' · ');
let clear=document.createElement('button');clear.className='pill';clear.textContent='Clear local votes';clear.onclick=()=>{localStorage.removeItem(key);el.textContent='Local results cleared.'};el.append(document.createElement('br'),clear)
}catch{el.textContent='This round is private to this page.'}
}
if(!solo&&n===0&&typeof pollEnabled!=='undefined'&&pollEnabled){let el=$('#votes');fetch('/api/vote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({week,answer:i})}).then(r=>r.json()).then(x=>{if(x.counts?.length===4){let total=x.counts.reduce((a,b)=>a+b,0);el.textContent='All visitors · '+total+' responses · '+x.counts.map((v,j)=>'ABCD'[j]+' '+Math.round(v*100/total)+'%').join(' · ')}}).catch(()=>{})}
})}ask()}
}
function setupLeague(week){
 const key='gra-2627-profile',area=$('#ranked'),msg=$('#rankStatus'),boards=$('#boards'),slot=$('#playerInfo')
 const read=()=>{try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}}
 const keep=v=>{try{localStorage.setItem(key,JSON.stringify(v));return true}catch{return false}}
 const label=n=>'Ref '+String(n).padStart(3,'0')
 let finished=null
 let profile=read(),active=null,busy=false,seq=0,timer,current=null
 const client=async payload=>{
  const res=await fetch('https://aweznnljnhmrdbkcqwcb.supabase.co/rest/v1/rpc/gra_quiz',{method:'POST',headers:{apikey:'sb_publishable_JNZFhfHo9gAFSpSDlnpXYA_5imrx8d6','Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(12000)})
  if(!res.ok)throw Error('offline')
  return res.json()
 }
 function render(x){
  current=x
  const mine=x.entries.find(r=>r.id===x.me)
  for(const side of ['member','guest']){
   let data=x.entries.filter(r=>r.side===side)
   $('#'+side+'Rows').innerHTML=data.length?data.map(r=>'<tr class="'+(r.id===x.me?'myrow':'')+'"><td>'+r.place+'</td><th scope="row">'+label(r.id)+(r.id===x.me?' · You':'')+'</th><td>'+r.played+'</td><td>'+(r.latest??'–')+'</td><td><b>'+r.total+'</b></td></tr>').join(''):'<tr><td colspan="5">No scores yet this season.</td></tr>'
  }
  $('#updated').textContent='Updated '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'})+' · Refreshes every 30 seconds'
  if(mine)slot.textContent=label(mine.id)+' · '+(mine.side==='member'?'Member':'Non-member')+' · Rank '+mine.place+' · '+mine.total+' pts'+(mine.latest!=null?' · This week '+mine.latest+'/5':'')
  else slot.textContent=profile?'Ready for your first score':''
  if(x.week!==week)msg.textContent='A new round is available. Reload the page before playing.'
 }
 async function sync(){
  if(busy||!area.isConnected)return
  const serial=++seq
  try{const x=await client({pass:profile?.pass||null});if(seq===serial)render(x)}
  catch{if(seq===serial)$('#updated').textContent='Live scores unavailable. Retrying automatically.'}
 }
 function configure(){
  area.querySelectorAll('[data-team]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.team===profile?.side)))
  $('#identity').hidden=!profile;$('#restore').hidden=!!profile
  if(profile){$('#code').value=profile.pass;msg.textContent='Playing as a '+(profile.side==='member'?'Grimsby RA member':'non-member')+'. Your first completed round each week counts.'}
  else msg.textContent='Choose your group before you start, or play for fun without entering.'
 }
 function choose(side){
  if(profile&&profile.side!==side){msg.textContent='Your group stays the same for the season. Use your own code on a shared device.';return}
  if(profile)return
  profile={pass:crypto.randomUUID().replaceAll('-',''),side}
  const ok=keep(profile);configure()
  if(finished){profile.pending={week,letters:finished};keep(profile);submit(profile,finished,week);finished=null}
  if(!ok)msg.textContent='Storage unavailable. Save the private code below to keep your scores.'
 }
 area.querySelectorAll('[data-team]').forEach(b=>b.onclick=()=>choose(b.dataset.team))
 $('#recover').onclick=async()=>{
  const pass=$('#recovery').value.toLowerCase().replace(/[\s-]/g,'')
  if(!/^[0-9a-f]{32}$/.test(pass)){msg.textContent='Check your 32-character player code.';return}
  try{const x=await client({pass});if(!x.me){msg.textContent='No submitted score found for this code.';return}
  profile={pass,side:x.side};keep(profile);$('#recovery').value='';seq++;configure();render(x)}catch{msg.textContent='Unable to restore right now. Please try again.'}
 }
 $('#forget').onclick=()=>{if(confirm('Save your private code before switching. Your recorded scores will stay on the board. Switch player?')){try{localStorage.removeItem(key)}catch{}location.reload()}}
 $('#manualRefresh').onclick=sync
 async function submit(person,letters,round){
  if(busy)return
  busy=true;seq++
  const state=$('#saveStatus'),retry=$('#retry')
  if(state)state.textContent='Checking your answers…'
  if(retry)retry.hidden=true
  try{
   const x=await client({pass:person.pass,side_in:person.side,week_in:round,picks:letters})
   const row=x.entries.find(r=>r.id===x.me)
   if(!row||row.latest==null)throw Error()
   if(profile?.pass===person.pass){delete profile.pending;keep(profile)}
   render(x)
   if(state)state.textContent=(x.added?'Score recorded. ':'Your first score already counts. ')+label(row.id)+' · '+row.latest+'/5 this week · '+row.total+' season points.'
  }catch{
   if(state)state.textContent='Score not confirmed. Retry before the week ends.'
   if(retry){retry.hidden=false;retry.onclick=()=>submit(person,letters,round)}
  }finally{busy=false}
 }
 configure()
 if(profile?.pending?.week===week)submit(profile,profile.pending.letters,week)
 else sync()
 timer=setInterval(()=>{if(!area.isConnected)return clearInterval(timer);if(!document.hidden)sync()},30000)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()})
 return {
 summary(){return profile?'<p><a href="#ranked">Check your entry</a> · <a href="#leaderboard">See the standings</a></p>':'<p><a class="btn" href="#ranked">Join with this score</a></p><p>Pick your group to enter. Playing again discards this practice result.</p>'},
 start(){active=profile;area.querySelectorAll('[data-team]').forEach(b=>b.disabled=true);$('#recover').disabled=true;$('#forget').disabled=true;msg.textContent=active?'Competition round · Your first result counts.':'Choose your group after question five to enter.'},
 finish(answers){
  const person=active
  if(!person){
   finished=answers.join('')
   area.querySelectorAll('[data-team]').forEach(b=>b.disabled=false)
   msg.textContent='Choose your group now to add this score, or keep it private.'
   return
  }
  const letters=answers.join('')
  if(!person.pending||person.pending.week!==week)person.pending={week,letters}
  keep(person)
  submit(person,person.pending.letters,week)
 },
 reset(){finished=null;area.querySelectorAll('button').forEach(b=>b.disabled=false);configure();active=null}
 }
}

// START
init();
