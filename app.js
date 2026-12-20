const $=s=>document.querySelector(s),V=$('#v'),L='ABCD';
const D={qs:[],mats:[],cards:[],notes:[],plan:[],exam:'',wrong:[],st:{},ss:{},tg:350,ck:{}};
let S;try{S=JSON.parse(localStorage.sp)||{}}catch(e){S={}}S={...D,...S};
const save=()=>localStorage.sp=JSON.stringify(S);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=ms=>{const s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const T=[['p','Practice'],['y','Study'],['c','Cards'],['g','Progress'],['b','Bank'],['d','Plan'],['k','Calc'],['e','Comp Eng'],['n','Notes']],R={};
let tab='p',Z=null,tick=null,P={on:0};
const go=t=>{tab=t;render()};
function render(){$('#nav').innerHTML=T.map(([k,n])=>`<button class="${k==tab?'on':''}" onclick="go('${k}')">${n}</button>`).join('');R[tab]()}

/* Practice (CBT) */
R.p=()=>{if(Z)return quiz();
const subs=[...new Set(S.qs.map(q=>q.s))];
V.innerHTML=`<h2>CBT practice</h2><label>Subject<select id=ps><option value="">All subjects</option>${subs.map(s=>`<option>${esc(s)}</option>`).join('')}</select></label>
<label>Number of questions<input id=pn type=number value=10 min=1></label><label>Minutes<input id=pm type=number value=15 min=1></label>
<label class=r><input id=pw type=checkbox> Mistakes only (${S.wrong.length})</label>
<button class=b onclick=start()>Start test</button><p class=m>${S.qs.length} questions in your bank</p><h3>Unlimited drill</h3><p class=m>New calculation questions every time, with worked solutions. Uses the question count and minutes above.</p><label>Subject<select id=gs><option>Mixed</option><option>Maths</option><option>Physics</option><option>Chemistry</option></select></label><button class=b onclick=drill()>Start drill</button>`};
function start(){const sub=$('#ps').value,mo=$('#pw').checked;
let l=S.qs.filter(q=>(!sub||q.s==sub)&&(!mo||S.wrong.includes(q.id)));
if(!l.length)return alert('No questions match. Add some in the Bank tab.');
l=l.sort(()=>Math.random()-.5).slice(0,+$('#pn').value||10);
Z={l,i:0,a:l.map(()=>-1),end:Date.now()+(+$('#pm').value||15)*6e4,done:0};
tick=setInterval(()=>{const r=Z?Math.max(0,Z.end-Date.now()):0,e=$('#tm');if(e)e.textContent=fmt(r);if(Z&&!Z.done&&!r)finish()},500);render()}
function quiz(){if(Z.done)return result();const q=Z.l[Z.i];
V.innerHTML=`<div class=top><b>${Z.i+1} of ${Z.l.length}</b><b id=tm>${fmt(Math.max(0,Z.end-Date.now()))}</b></div><p class=q>${esc(q.q)}</p>
${q.o.map((o,k)=>`<button class="o ${Z.a[Z.i]==k?'sel':''}" onclick="Z.a[Z.i]=${k};render()">${L[k]}. ${esc(o)}</button>`).join('')}
<div class=row><button onclick="Z.i=Math.max(0,Z.i-1);render()">Previous</button>${Z.i<Z.l.length-1?'<button onclick="Z.i++;render()">Next</button>':'<button class=b onclick=finish()>Submit</button>'}</div>`}
function finish(){if(!Z||Z.done)return;Z.done=1;clearInterval(tick);let sc=0;
Z.l.forEach((q,i)=>{const t=S.st[q.t]||(S.st[q.t]={r:0,w:0}),u=S.ss[q.s]||(S.ss[q.s]={r:0,w:0});
if(Z.a[i]===q.a){sc++;t.r++;u.r++;S.wrong=S.wrong.filter(x=>x!==q.id)}else{t.w++;u.w++;if(q.id[0]!='g'&&!S.wrong.includes(q.id))S.wrong.push(q.id)}});
Z.sc=sc;save();render()}
function result(){const n=Z.l.length;
V.innerHTML=`<h2>Score: ${Z.sc}/${n} (${Math.round(Z.sc/n*100)}%)</h2>${Z.l.map((q,i)=>{const ok=Z.a[i]===q.a;
return `<div class="card ${ok?'ok':'no'}"><p>${esc(q.q)}</p><small>Your answer: ${Z.a[i]<0?'none':L[Z.a[i]]+'. '+esc(q.o[Z.a[i]])}<br>Correct: ${L[q.a]}. ${esc(q.o[q.a])}${q.e?'<br>'+esc(q.e):''}</small></div>`}).join('')}
<button class=b onclick="Z=null;render()">Finish review</button>`}

/* Question bank */
R.b=()=>{V.innerHTML=`<h2>Question bank</h2>
<details><summary>Add one question</summary><input id=bs placeholder=Subject><input id=bt placeholder=Topic><textarea id=bq placeholder="Question"></textarea>
${[0,1,2,3].map(k=>`<input id=bo${k} placeholder="Option ${L[k]}">`).join('')}
<label>Correct answer<select id=ba>${[...L].map((c,k)=>`<option value=${k}>${c}</option>`).join('')}</select></label><input id=be placeholder="Explanation (optional)"><button class=b onclick=addQ()>Save question</button></details>
<details><summary>Paste questions or a weekly pack</summary><small>One per line: Subject|Topic|Question|A|B|C|D|Answer letter|Explanation</small><textarea id=bk rows=6></textarea><button class=b onclick=bulk()>Import</button></details>
<input id=bf placeholder="Search questions" oninput=listQ()><div id=bl></div>
<h3>Backup</h3><p class=m>Your data lives on this phone. Back it up now and then.</p>
<div class=row><button onclick=exp()>Save backup</button><button onclick="$('#ri').click()">Restore</button></div><input id=ri type=file hidden onchange=imp(this)>`;listQ()};
function listQ(){const f=($('#bf').value||'').toLowerCase();
$('#bl').innerHTML=S.qs.filter(q=>(q.q+q.s+q.t).toLowerCase().includes(f)).slice(0,50).map(q=>`<div class=li><span>${esc(q.q)}<br><small>${esc(q.s)} / ${esc(q.t)}</small></span><button onclick="delQ('${q.id}')">✕</button></div>`).join('')}
function addQ(){const o=[0,1,2,3].map(k=>$('#bo'+k).value.trim()),q=$('#bq').value.trim();
if(!q||o.some(x=>!x))return alert('Enter the question and all four options.');
S.qs.push({id:uid(),s:$('#bs').value.trim()||'General',t:$('#bt').value.trim()||'General',q,o,a:+$('#ba').value,e:$('#be').value.trim()});save();render()}
function bulk(){const raw=$('#bk').value.trim();if(raw[0]=='{'){try{toast(merge(JSON.parse(raw))+' new questions added');render()}catch(e){alert('That pack could not be read.')}return}let n=0;raw.split('\n').forEach(r=>{const p=r.split('|').map(x=>x.trim());if(p.length<8)return;const a=L.indexOf(p[7].toUpperCase());if(a<0||!p[2])return;
S.qs.push({id:uid(),s:p[0]||'General',t:p[1]||'General',q:p[2],o:p.slice(3,7),a,e:p[8]||''});n++});alert(n+' questions added.');save();render()}
function delQ(id){S.qs=S.qs.filter(q=>q.id!=id);S.wrong=S.wrong.filter(x=>x!=id);save();listQ()}
function exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='study-pro-backup.json';a.click()}
function imp(el){const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d.qs)throw 0;S=d;save();render();alert('Restored.')}catch(e){alert('That file is not a Study Pro backup.')}};r.readAsText(f)}

/* Flashcards */
const IV=[0,1,3,7,14,30];
R.c=()=>{const due=S.cards.filter(c=>c.d<=Date.now()),c=due[0];
V.innerHTML=`<h2>Flashcards</h2><p class=m>${due.length} due, ${S.cards.length} in total</p>
${c?`<div class="card big" onclick="$('#rb').hidden=false;$('#ans').hidden=false"><p>${esc(c.f)}</p><p id=ans hidden><b>${esc(c.b)}</b></p></div><small>Tap the card to see the answer</small>
<div id=rb class=row hidden><button onclick="rate('${c.id}',0)">Again</button><button onclick="rate('${c.id}',1)">Good</button><button onclick="rate('${c.id}',2)">Easy</button></div>`:'<p>No cards due. Add some below or come back later.</p>'}
<details><summary>Add a card</summary><input id=cf placeholder="Front (question or term)"><input id=cb placeholder="Back (answer)"><button class=b onclick=addC()>Save card</button></details>
<details><summary>All cards</summary>${S.cards.map(c=>`<div class=li><span>${esc(c.f)}</span><button onclick="delC('${c.id}')">✕</button></div>`).join('')}</details>`};
function addC(){const f=$('#cf').value.trim(),b=$('#cb').value.trim();if(!f||!b)return alert('Fill in both sides.');S.cards.push({id:uid(),f,b,k:0,d:0});save();render()}
function delC(id){S.cards=S.cards.filter(c=>c.id!=id);save();render()}
function rate(id,r){const c=S.cards.find(x=>x.id==id);c.k=r?Math.min(5,c.k+(r==2?2:1)):0;c.d=Date.now()+(c.k?IV[c.k]*864e5:6e4);save();render()}

/* Progress + mistake notebook */
R.g=()=>{const t=Object.entries(S.st).map(([k,v])=>[k,v.r,v.w,Math.round(v.r/(v.r+v.w)*100)]).sort((a,b)=>a[3]-b[3]);
const w=S.wrong.map(id=>S.qs.find(q=>q.id==id)).filter(Boolean);
V.innerHTML=`<h2>Progress</h2><p class=m>Weakest topics first</p>${t.length?t.map(x=>`<div class=li><span>${esc(x[0])}</span><b class="${x[3]<50?'bad':''}">${x[3]}% (${x[1]}/${x[1]+x[2]})</b></div>`).join(''):'<p>Take a practice test to see your topics here.</p>'}
<h3>Mistake notebook (${w.length})</h3>${w.map(q=>`<div class=card><p>${esc(q.q)}</p><small>${L[q.a]}. ${esc(q.o[q.a])}${q.e?'<br>'+esc(q.e):''}</small></div>`).join('')}
${w.length?'<button class=b onclick="go(\'p\');$(\'#pw\').checked=true">Retry my mistakes</button>':''}`};

/* Plan: exam countdown, focus timer, timetable */
const DY=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
R.d=()=>{const left=S.exam?Math.ceil((new Date(S.exam)-Date.now())/864e5):null,td=(new Date().getDay()+6)%7;
const pl=[...S.plan].sort((a,b)=>a.day-b.day||a.tm.localeCompare(b.tm));
V.innerHTML=`<h2>Plan</h2><label>Exam date<input type=date value="${S.exam}" onchange="S.exam=this.value;save();render()"></label>${left!=null?`<p class=big2>${left>0?left+' days to go':'Exam date has passed'}</p>`:''}
<div class=card><b>Focus timer</b><div class=big2 id=pt>${fmt(P.on?Math.max(0,P.end-Date.now()):15e5)}</div><div class=row><button onclick="pom(25)">Study 25</button><button onclick="pom(5)">Break 5</button><button onclick="pom(0)">Stop</button></div></div>
<h3>Timetable</h3>${pl.map(p=>`<div class=li><span>${DY[p.day]} ${esc(p.tm)}: ${esc(p.task)} ${p.day==td?'<span class=today>today</span>':''}</span><button onclick="delP('${p.id}')">✕</button></div>`).join('')||'<p class=m>No study slots yet.</p>'}
<details><summary>Add a study slot</summary><select id=pd>${DY.map((d,k)=>`<option value=${k} ${k==td?'selected':''}>${d}</option>`).join('')}</select><input id=pt2 type=time value="18:00"><input id=pk placeholder="What will you study?"><button class=b onclick=addP()>Save slot</button></details>
<small>Alerts only work while the app is open.</small>`};
function pom(m){clearInterval(P.iv);if(!m){P={on:0};return render()}
P={on:1,end:Date.now()+m*6e4};P.iv=setInterval(()=>{const r=P.end-Date.now(),e=$('#pt');if(e)e.textContent=fmt(Math.max(0,r));
if(r<=0){clearInterval(P.iv);P.on=0;navigator.vibrate&&navigator.vibrate([300,100,300]);alert('Time is up!');render()}},500);render()}
function addP(){const task=$('#pk').value.trim();if(!task)return alert('Enter what you will study.');S.plan.push({id:uid(),day:+$('#pd').value,tm:$('#pt2').value||'18:00',task});save();render()}
function delP(id){S.plan=S.plan.filter(p=>p.id!=id);save();render()}

/* Notes and formulas */
R.n=()=>{V.innerHTML=`<h2>Notes and formulas</h2><input id=nf placeholder="Search notes" oninput=listN()><div id=nl></div>
<details><summary>Add a note</summary><input id=nt placeholder=Title><textarea id=nb rows=5 placeholder="Content"></textarea><button class=b onclick=addN()>Save note</button></details>`;listN()};
function listN(){const f=($('#nf').value||'').toLowerCase();
$('#nl').innerHTML=S.notes.filter(n=>(n.t+n.b).toLowerCase().includes(f)).map(n=>`<div class=card><b>${esc(n.t)}</b><button style="float:right" onclick="delN('${n.id}')">✕</button><p style="white-space:pre-wrap">${esc(n.b)}</p></div>`).join('')}
function addN(){const t=$('#nt').value.trim();if(!t)return alert('Add a title.');S.notes.unshift({id:uid(),t,b:$('#nb').value});save();render()}
function delN(id){S.notes=S.notes.filter(n=>n.id!=id);save();listN()}

/* Study materials */
R.y=()=>{const subs=[...new Set(S.mats.map(m=>m.s))];
V.innerHTML=`<h2>Study materials</h2>${subs.map(s=>`<h3>${esc(s)}</h3>${S.mats.filter(m=>m.s==s).map(m=>`<div class=li style="cursor:pointer" onclick="openM('${m.id}')"><span>${esc(m.t)}</span><span>›</span></div>`).join('')}`).join('')}`};
function openM(id){const m=S.mats.find(x=>x.id==id);
V.innerHTML=`<div class=row><button onclick="render()">Back</button><button onclick="print()">Save as PDF</button></div><h2>${esc(m.t)}</h2><p class=m>${esc(m.s)}</p><div style="white-space:pre-wrap">${esc(m.b)}</div>`}

/* Calculator */
const K={d:1,e:''},F={sin:x=>Math.sin(K.d?x*Math.PI/180:x),cos:x=>Math.cos(K.d?x*Math.PI/180:x),tan:x=>Math.tan(K.d?x*Math.PI/180:x),log:Math.log10,ln:Math.log,sqrt:Math.sqrt};
R.k=()=>{const ks=['sin(','cos(','tan(','log(','ln(','√(','π','^','(',')','C','⌫','7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+'];
V.innerHTML=`<h2>Calculator</h2><div class=card><small>${K.d?'Degrees':'Radians'}</small><div class=big2 id=cd style="text-align:right;word-break:break-all">${esc(K.e)||'0'}</div></div><div class=kp>${ks.map(k=>`<button onclick="key('${k}')">${k}</button>`).join('')}</div><button onclick="K.d=!K.d;render()">Switch degrees / radians</button>`};
function key(k){if(k=='C')K.e='';else if(k=='⌫')K.e=K.e.replace(/(sin\(|cos\(|tan\(|log\(|ln\(|√\(|.)$/,'');
else if(k=='='){try{K.e=String(+ev(K.e).toPrecision(10))}catch(e){K.e='Error'}}else{if(K.e=='Error')K.e='';K.e+=k}$('#cd').textContent=K.e||'0'}
function ev(e){const s=e.replace(/\s/g,'');if(!/^(?:[0-9.+\-*\/()^]|π|sin|cos|tan|log|ln|√)+$/.test(s))throw 0;
const r=Function('F','return '+s.replace(/π/g,'Math.PI').replace(/\^/g,'**').replace(/√/g,'F.sqrt').replace(/(sin|cos|tan|log|ln)/g,'F.$1'))(F);if(!isFinite(r))throw 0;return r}

/* Computer Engineering */
const CK=['Register for JAMB UTME with English, Maths, Physics and Chemistry','Choose OAU Computer Engineering as first choice','Confirm the O-level requirements on the OAU admission page','Go through the whole Maths syllabus once','Go through the whole Physics syllabus once','Take one full timed test every week'];
R.e=()=>{const need=Math.round(S.tg/4),pc=s=>{const u=S.ss[s];return u?Math.round(u.r/(u.r+u.w)*100):null};
V.innerHTML=`<h2>Road to Computer Engineering</h2><p class=m>Obafemi Awolowo University, Ile-Ife</p>
<label>Target UTME score (out of 400)<input type=number value=${S.tg} onchange="S.tg=+this.value||350;save();render()"></label><p>That is about <b>${need}</b> out of 100 in each subject.</p>
${['Maths','Physics','Chemistry','English'].map(s=>{const p=pc(s);return `<div class=li><span>${s}</span><b class="${p!=null&&p<need?'bad':''}">${p==null?'no tests yet':p+'%'}</b></div>`}).join('')}
<h3>Why these subjects</h3><p>Computer Engineering is built on Maths and Physics. Circuits, digital logic, signals and programming all use them. Binary numbers and Ohm's law in this app are your first taste of the course.</p>
<h3>Checklist</h3>${CK.map((c,i)=>`<label class=r><input type=checkbox ${S.ck[i]?'checked':''} onchange="S.ck[${i}]=this.checked;save()"> ${c}</label>`).join('')}
<p class=m>Cut-off marks change every year. Check JAMB and OAU official notices before you fix your target.</p>`};

/* Updates */
function toast(m){const d=document.createElement('div');d.className='t';d.textContent=m;document.body.append(d);setTimeout(()=>d.remove(),4000)}
function merge(k){let n=0;(k.qs||[]).forEach(q=>{if(!S.qs.some(x=>x.id==q.id)){S.qs.push(q);n++}});
(k.mats||[]).forEach(m=>{const i=S.mats.findIndex(x=>x.id==m.id);i<0?S.mats.push(m):S.mats[i]=m});save();return n}
merge(PACK);
fetch('updates.json',{cache:'no-store'}).then(r=>r.json()).then(k=>{const n=merge(k);if(n)toast(n+' new questions added')}).catch(()=>{});

if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
render();
