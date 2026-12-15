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
if(page==='index'&&!solo){let old={'#mentoring':'development.html#mentoring','#membership':'membership.html','#contact':'contact.html','#who-we-are':'about.html','#events':'events.html','#gtfc-academy':'development.html#academy','#referees-course':'parents.html','#resources':'hub.html','#constitutions':'documents.html','#our-members':'news.html','#welfare':'welfare.html','#facebook-updates':'news.html'};if(old[location.hash]){location.replace(old[location.hash]);return}}
const nav=$('nav'),menu=$('.menu');menu.onclick=()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open')));document.onkeydown=e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu.click();menu.focus()}};
const {week,upcoming,publicGames,sat}=byDate(),index=((week%scenarios.length)+scenarios.length)%scenarios.length;
if($('[data-question]'))$('[data-question]').textContent=scenarios[index][1];
if($('#fixtures')){let node=$('#fixtures');node.querySelector('h2').textContent='Weekend of '+pretty(sat).replace('Saturday ','');node.insertAdjacentHTML('beforeend',publicGames.map(e=>`<div class="line"><span>${esc(e.name)} · ${esc(e.role)}<em>${esc(e.competition)} · ${pretty(e.date)}</em></span></div>`).join('')||'<p>No member appointments have been shared here for this weekend. Full-Time lists the league fixtures.</p>')}
const eventBox=$('[data-events]'),cal=$('#calendar');
if(eventBox){
let chosen=upcoming[0],cursor=new Date((chosen?.date||today()).slice(0,7)+'-01T12:00:00Z');
function paint(){
if(chosen){
let e=chosen,dt=pretty(e.date),message='I would like to attend the Grimsby RA meeting on '+dt+'. Please confirm the arrangements.',href='mailto:secretary@grimsbyra.co.uk?subject='+encodeURIComponent('RSVP – '+dt)+'&body='+encodeURIComponent(message);
eventBox.innerHTML=`<small>${e===upcoming[0]?'Next meeting':'Selected meeting'}</small><h2>${dt}</h2><p><b>${esc(e.title)}</b><br>${esc(e.time||'Time to be confirmed')} · ${esc(e.venue||'Venue to be confirmed')}${e.topic?'<br>'+esc(e.topic):''}</p>${cal?'<div class="actions"><button class="btn" id="ical">Add to calendar</button><a href="'+href+'">RSVP by email →</a></div><p class="muted">Send the draft to request a place. '+(e.time?'':'The calendar file saves the date as an all-day reminder. ')+'Check back before travelling.</p>':'<a href="'+(solo?'#events':'events.html')+'">Details &amp; calendar →</a>'}`;
if($('#ical'))$('#ical').onclick=()=>{
const clean=x=>x.replaceAll('\\','\\\\').replaceAll(',','\\,').replaceAll(';','\\;').replace(/\r?\n/g,'\\n');
let d=e.date.replaceAll('-',''),stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
save('Grimsby-RA-'+d+'.ics','text/calendar;charset=utf-8',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Grimsby RA//Events//EN','BEGIN:VEVENT','UID:'+d+'@grimsbyreferees.co.uk','DTSTAMP:'+stamp,e.time?'DTSTART;TZID=Europe/London:'+d+'T'+e.time.replace(':','')+'00':'DTSTART;VALUE=DATE:'+d,'SUMMARY:'+clean(e.title),'DESCRIPTION:'+clean(e.topic||'Check the Grimsby RA website before travelling.'),'LOCATION:'+clean(e.venue||'To be confirmed'),'END:VEVENT','END:VCALENDAR',''].join('\r\n'))}
}else eventBox.innerHTML='<small>Events</small><h2>Next date to be announced</h2><p><a href="mailto:secretary@grimsbyra.co.uk?subject=Meeting%20dates">Ask the Secretary about meetings →</a></p>';
if(!cal)return;
let prefix=cursor.toISOString().slice(0,7),len=new Date(Date.UTC(cursor.getUTCFullYear(),cursor.getUTCMonth()+1,0)).getUTCDate(),tag=cursor.toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
cal.innerHTML=`<div class="row"><button class="pill" id="prev" aria-label="Previous month">‹</button><b aria-live="polite">${tag}</b><button class="pill" id="next" aria-label="Next month">›</button></div><div class="month">${[...'MTWTFSS'].map(d=>'<b>'+d+'</b>').join('')}${'<span></span>'.repeat((cursor.getUTCDay()+6)%7)}${Array.from({length:len},(_,i)=>{let d=prefix+'-'+String(i+1).padStart(2,'0');return upcoming.some(e=>e.date===d)?`<button aria-label="Meeting ${pretty(d)}" data-day="${d}">${i+1}</button>`:'<span>'+(i+1)+'</span>'}).join('')}</div><button id="up" class="pill">${upcoming.length?'Next meeting':'This month'}</button>`;
for(let [key,delta] of [['prev',-1],['next',1]])$('#'+key).onclick=()=>{cursor.setUTCMonth(cursor.getUTCMonth()+delta);paint();$('#'+key).focus()};
$('#up').onclick=()=>{chosen=upcoming[0];cursor=new Date((chosen?.date||today()).slice(0,7)+'-01T12:00:00Z');paint();eventBox.scrollIntoView()};
all('[data-day]').forEach(b=>b.onclick=()=>{chosen=upcoming.find(e=>e.date===b.dataset.day);paint();eventBox.scrollIntoView()})
}paint()
}
all('[data-filter]').forEach(b=>b.onclick=()=>{all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));all('[data-kind]').forEach(x=>x.hidden=b.dataset.filter!=='All'&&x.dataset.kind!==b.dataset.filter)});
if($('#find'))$('#find').oninput=e=>{let q=e.target.value.trim().toLowerCase().replace(/fitness|promotion/g,'pathway'),n=0;all('.resource').forEach(x=>{x.hidden=!x.textContent.toLowerCase().includes(q);if(!x.hidden)n++});$('#found').textContent=n?n+' matching resource'+(n===1?'':'s'):'No results. Try “report”, “FA” or “laws”.'};
if($('#count')){let boxes=all('.check input');function refresh(){let n=boxes.filter(x=>x.checked).length;$('#count').textContent=n+' of '+boxes.length+' complete';$('progress').value=n}boxes.forEach(x=>x.onchange=refresh);$('#reset').onclick=()=>{boxes.forEach(x=>x.checked=false);refresh()};$('[data-print]').onclick=()=>window.print();$('#save').onclick=()=>save('Referee-reflection.txt','text/plain',all('textarea').map(x=>x.labels[0].innerText+'\n'+x.value).join('\n\n'))}
if($('#enquiry'))$('#enquiry').onsubmit=e=>{e.preventDefault();let o=$('#topic').selectedOptions[0],to=o.value.includes('@')?o.value:o.value+'@grimsbyra.co.uk';$('#draft').textContent='If your email app doesn’t open, use '+to+'. Nothing has been sent yet.';location.href='mailto:'+to+'?subject='+encodeURIComponent(o.textContent)+'&body='+encodeURIComponent($('#message').value)};
let game=$('#game');
if(game){let n=0,score=0;function ask(){
let ix=(index+n*7)%scenarios.length,[law,q,opts,right,why]=scenarios[ix],list=opts.split('|');
game.innerHTML=`<small>Question ${n+1} of 5 · Score ${score}</small><h3>${esc(q)}</h3><div class="pad">${list.map((x,i)=>`<button class="choice">${'ABC'[i]}.　${esc(x)}</button>`).join('')}</div><div id="result"></div>`;
all('.choice').forEach((b,i)=>b.onclick=()=>{let ok=i===right;if(ok)score++;all('.choice').forEach((x,j)=>{x.disabled=true;if(j===right)x.classList.add('yes');else if(x===b)x.classList.add('no')});
$('#result').innerHTML=`<strong>${ok?'Correct':'The call is '+esc(list[right])} · ${score}/${n+1}</strong><p>${esc(why)} <a href="https://www.theifab.com/laws/latest/${laws[law]}/" target="_blank" rel="noopener">IFAB Law ${law} ↗</a></p><p id="votes" class="muted"></p><button class="btn" id="advance">${n===4?'See result':'Next decision →'}</button>`;
$('#advance').onclick=()=>{if(++n<5)ask();else{game.innerHTML=`<small>Round complete</small><h2>${score} out of 5</h2><p>${score===5?'Five correct calls. Bring a challenge for the next session.':'Try the round again or bring a tricky call to the next meeting.'}</p><button class="btn" id="again">Play again</button>`;$('#again').onclick=()=>{score=0;n=0;ask()}}};
if(n===0){
let el=$('#votes');try{
let key='gra-weekly-poll',saved=JSON.parse(localStorage.getItem(key)||'null'),totals=saved?.week===week?saved.totals:[0,0,0];totals[i]++;
localStorage.setItem(key,JSON.stringify({week,totals}));let total=totals.reduce((a,b)=>a+b,0);
el.textContent='This device · '+total+' opening '+(total===1?'answer':'answers')+' this week · '+totals.map((v,j)=>'ABC'[j]+' '+Math.round(v*100/total)+'%').join(' · ');
let clear=document.createElement('button');clear.className='pill';clear.textContent='Clear local votes';clear.onclick=()=>{localStorage.removeItem(key);el.textContent='Local results cleared.'};el.append(document.createElement('br'),clear)
}catch{el.textContent='This round is private to this page.'}
}
if(!solo&&n===0&&typeof pollEnabled!=='undefined'&&pollEnabled){let el=$('#votes');fetch('/api/vote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({week,answer:i})}).then(r=>r.json()).then(x=>{if(x.counts?.length===3){let total=x.counts.reduce((a,b)=>a+b,0);el.textContent='All visitors · '+total+' responses · '+x.counts.map((v,j)=>'ABC'[j]+' '+Math.round(v*100/total)+'%').join(' · ')}}).catch(()=>{})}
})}ask()}
}
// START
init();
