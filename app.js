const features=[['mail',0,'러브레터','마음을 전해요'],['court',0,'Love Court','친구에게 물어봐요'],['coupon',0,'러브 쿠폰','사랑의 선물'],['capsule',0,'Love Capsule','미래의 편지'],['memory',0,'Love History','우리의 추억'],['report',0,'Love Report','주간보고']]
const url=new URL(location.href),params=new URLSearchParams(url.hash.slice(1)),juror=url.searchParams.get('court'),pair=params.get('pair'),invite=params.get('invite'),root=url.origin+url.pathname
let s,page='home',api,account,member,side='BUY',busy=false,version=0,tab=0,offset=0,guest,old,request,prev='',link='',keys={},ready=false
const time=()=>Date.now()+offset,rnd=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>b.toString(16).padStart(2,'0')).join('')
const val=i=>$(i)?.value.trim()||'',input=(i,l,v='',max=80,t='text')=>`<label for="${i}">${l}</label><input id="${i}" type="${t}" maxlength="${max}" value="${esc(v)}">`
const body=(label,n=500)=>`<label for="body">${label}</label><textarea id="body" maxlength="${n}"></textarea>`
const btn=(label,action,cl='')=>`<button class="${cl}" onclick="act(async()=>{${action}})">${label}</button>`
const card=x=>`<section class="card">${x}</section>`,empty=x=>`<div class="empty">${x}</div>`
const title=k=>`<h2 class="sectiontitle">${art(k)}${features.find(f=>f[0]===k)[2]}</h2>`
const homeBtn=btn('홈으로',"location.replace(location.pathname)")
function problem(e){$('status').textContent=e.message||'다시 시도해 주세요.'}
async function act(f){if(busy)return;busy=true;$('status').textContent='';try{await f()}catch(e){alert(e.message)}finally{busy=false}}
async function send(a,p={}){
 const key=JSON.stringify([a,p]);if(key!==prev){request=rnd();prev=key}
 const out=await api(a,{...p,request});prev='';return out
}
async function change(a,p={},dest=page){
 if(!s?.linked&&!['profile','leave'].includes(a))throw Error('먼저 연인과 연결해 주세요.')
 await send(a,p);page=dest;await refresh(true);notify('반영했어요 ♡')
}
function market(i){
 const rows=s.trades.filter(t=>t.token===i)
 return {rows,points:[1,...rows.map(t=>t.price)],price:rows.at(-1)?.price??1,hold:10000+rows.reduce((a,t)=>a+(t.caseId?0:t.side==='BUY'?t.qty:-t.qty),0)}
}
function eventRow(t){return `<div class="entry"><b>Love Court · ${sym(t.token)}</b><p>${money(t.before)} → ${money(t.price)} (${pct(t.actual)})</p><small>${date(t.at)} · 시스템 가격 조정</small>${btn('판결 보기',`go('court');$('case${t.caseId}')?.scrollIntoView()`)}</div>`}
function go(k){page=k;tab=0;render();scrollTo(0,0)}
function hasDraft(){
 return ['note','title','body','me','symbol','start','theme','partner','email','pw','pass'].some(id=>{
  const e=$(id);return e&&(e.tagName==='SELECT'?e.selectedIndex!==Math.max(0,Array.from(e.options).findIndex(o=>o.defaultSelected)):e.value!==e.defaultValue)
 })||!!document.querySelector('#app input[type=file]')?.files?.length
}
function logoHome(){
 if(busy)return
 if((juror||pair&&!s?.profiles||page!=='home')&&hasDraft()&&!confirm('작성 중인 내용이 저장되지 않아요. 홈으로 이동할까요?'))return
 if(juror||pair&&!s?.profiles){if(confirm('초대 화면을 나가고 홈으로 이동할까요?'))location.replace(root);return}
 if(!s?.profiles&&s?.newUser&&!$('me')){if(hasDraft()&&!confirm('작성 중인 내용이 저장되지 않아요. 홈으로 이동할까요?'))return;render()}
 if(s?.profiles&&page!=='home'){page='home';tab=0;render();const app=$('app');if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)app.animate?.([{opacity:.65,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'ease-out'})}
 window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
}
function render(){
 document.documentElement.classList.toggle('sky',(s?.theme==='sky'||s?.newUser&&s.invitedRole===0)&&!juror)
 $('who').hidden=$('nav').hidden=!!juror||!s?.profiles
 if(juror){$('app').innerHTML=guest?trial(guest,true):empty('초대권 확인 중…');return}
 if(!s?.profiles){$('app').innerHTML=welcome();if(pair&&[0,1].includes(s.invitedRole))selectRole(s.invitedRole);return}
 $('who').textContent=s.profiles[s.role].name;navigation()
 const view={home,memory:memoryFeed,trade:tradeForm,chartDetail:detailChart,history:()=>card('<h3>Trade History</h3>'+ (trades().map(t=>tradeEntry(t)).join('')||empty('아직 거래가 없어요.'))),court,settings,report,archive}
 $('app').innerHTML=(page!=='home'&&!s.linked?banner():'')+(view[page]?view[page]():letters())
 if(!s.linked)document.querySelectorAll('#app .card button.primary').forEach(b=>{if(!['settings','archive'].includes(page))b.disabled=true})
 if($('qty'))estimate()
 tick()
}
async function refresh(force=false){
 if(!api)return
 const n=++version
 try{
 const next=juror?await api('view',{id:juror,key:invite}):await api('read')
 if(!juror&&pair&&next.newUser)next.invitedRole=(await api('pairInfo',{key:pair})).role
 if(n!==version)return
 if(juror){guest=next;offset=(next.now||Date.now())-Date.now()}
 else{
 if(next.newUser&&s?.profiles){page='home';keys={};link=''}
 if(pair&&next.newUser&&!ready)page='home'
 offset=(next.now||Date.now())-Date.now()
 s=next
 }
 $('status').textContent=''
 if(!force&&ready&&!juror&&s.newUser&&$('who').hidden&&$('me'))return
 const keep=!force&&ready&&!juror&&s.profiles&&page!=='home'&&page!=='history'&&page!=='report'
 const fields=keep?[...document.querySelectorAll('main input,main textarea,main select')].filter(x=>x.type!=='file').map(x=>[x.id,x.value,x.checked]):[]
 const focus=document.activeElement.id,opened=[...document.querySelectorAll('details[open]')].map(x=>x.id)
 if(keep&&document.querySelector('main input[type=file]')?.files?.length){$('status').textContent='새 기록이 도착했어요. 사진을 저장하면 갱신돼요.';return}
 render();ready=true
 for(const [i,v,b] of fields)if($(i)&&!['theme','symbol','start','me'].includes(i)){$(i).value=v;$(i).checked=b}
 if(keep){for(const i of opened)if($(i))$(i).open=true;$(focus)?.focus({preventScroll:true});if($('qty'))estimate()}
 }catch(e){
 if(n!==version)return
 if(juror||!ready){$('app').innerHTML=card(`<p>${esc(e.message)}</p>${btn('다시 시도','location.reload()')} ${juror?homeBtn:old?btn('기존 기기 기록 보기',"$('app').innerHTML=archive()"):''}`);guest=null}
 else problem(e)
 }
}
function login(){return `<details id="login"><summary>${member?'기기 로그아웃':'이메일로 계정 보관 · 로그인'}</summary>${member?btn('로그아웃',"await account('logout')"):input('email','이메일','','128','email')+input('pw','비밀번호','','128','password')+`<div class="actions">${s.profiles?btn('현재 계정 보관',"await account('link')"):''}${btn('기존 계정 로그인',"await account('login')")}</div>`}</details>`}
const roleNames=['Chris','Juliet'],roleThemes=['Sky Blue','Rose Pink']
function rolePicker(){
 if(pair)return `<div class="invite-role ${s.invitedRole===1?'rose':'blue'}"><small>초대받은 역할</small><b>${roleNames[s.invitedRole]||'확인 중'}</b><span>${roleThemes[s.invitedRole]||''}</span></div>`
 return `<fieldset class="role-field"><legend>나는 누구인가요?</legend><div class="role-options">${roleNames.map((name,i)=>`<label class="role-choice ${i?'rose':'blue'}"><input type="radio" name="coupleRole" id="role${i}" value="${i}" onchange="selectRole(${i})"><span class="role-face">${roleArt(i)}</span><strong>${name}</strong><span>${i?'여자친구':'남자친구'}</span><small>${roleThemes[i]}</small></label>`).join('')}</div></fieldset>`
}
function roleArt(i){return i?'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 28C6 11 15 4 24 4s18 7 15 24l3 9H6z" fill="#b96a86"/><circle cx="24" cy="22" r="11" fill="#ffeadc"/><path d="M12 20Q12 7 24 9T36 20Q30 18 26 12Q20 19 12 20" fill="#b96a86"/><path d="M10 44Q11 33 24 33T38 44" fill="#e9a5bb"/><path d="M21 25q3 3 6 0" fill="none" stroke="#a56c6c" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="22" r="12" fill="#ffeadc"/><path d="M12 22Q8 6 23 5Q39 4 37 23L32 16Q26 18 20 13L14 23Z" fill="#6e859b"/><path d="M9 44Q11 33 24 33T39 44" fill="#91bfe2"/><path d="M21 25q3 3 6 0" fill="none" stroke="#a56c6c" stroke-linecap="round"/></svg>'}
function selectRole(i){
 document.documentElement.classList.toggle('sky',i===0)
 if($('me'))$('me').placeholder=roleNames[i]
 if($('partner'))$('partner').placeholder=roleNames[1-i]
}
function introArt(){return `<svg class="intro-art" viewBox="0 0 320 172" role="img" aria-label="두 사람의 마음이 이어지는 사랑 차트 일러스트">
 <defs><linearGradient id="introFill" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#eeb6ca" stop-opacity=".52"/><stop offset="1" stop-color="#eeb6ca" stop-opacity="0"/></linearGradient><linearGradient id="coinRose" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff8ee"/><stop offset="1" stop-color="#f6a9c4"/></linearGradient><linearGradient id="coinSky" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6fcff"/><stop offset="1" stop-color="#a9d6ef"/></linearGradient></defs>
 <g stroke="#b77d99" opacity=".13" stroke-dasharray="3 5"><path d="M20 43H300M20 82H300M20 121H300"/></g>
 <path d="M20 135 53 110 85 119 118 80 149 87 182 45 214 61 247 30 300 13V150H20Z" fill="url(#introFill)"/>
 <path d="M20 135 53 110 85 119 118 80 149 87 182 45 214 61 247 30 300 13" fill="none" stroke="#d783a2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M20 145 53 134 85 139 118 114 149 122 182 94 214 102 247 65 300 48" fill="none" stroke="#86b7dc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
 <g transform="translate(118 80)"><circle r="17" fill="url(#coinRose)" stroke="#fff" stroke-width="2"/><path d="M0 -3C-11 -13 -14 1 0 10C14 1 11 -13 0 -3" fill="#c56a91"/></g>
 <g transform="translate(247 65)"><circle r="16" fill="url(#coinSky)" stroke="#fff" stroke-width="2"/><path d="M0 -3C-11 -13 -14 1 0 10C14 1 11 -13 0 -3" fill="#6ca0ca"/></g>
 <g transform="translate(182 45)"><circle r="5" fill="#d783a2" stroke="white" stroke-width="2"/></g><g transform="translate(300 13)"><circle r="5" fill="#d783a2" stroke="white" stroke-width="2"/></g>
 <g fill="#e1a0b7"><path d="M62 21l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/><path d="M277 96l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>
 </svg>`}
function welcome(){return (pair?`<section class="hero welcome invite-welcome">${art('mail')}<div class="eyebrow">OUR LITTLE LOVE MARKET</div><h2>Together, at last.</h2><p>초대받은 거래소에 내 이름으로 참여해요.</p><small>둘만의 사랑을 가상 포인트로 기록하는 공간이에요.</small></section>`:`<section class="hero welcome intro"><div class="eyebrow">OUR LITTLE LOVE MARKET</div>${introArt()}<h2>우리의 사랑은<br>오늘 얼마일까?</h2><p>설렘도, 고마움도, 작은 서운함도.<br>서로의 마음을 거래하고,<br>둘만의 사랑 차트를 만들어 보세요.</p><div class="intro-actions"><span>♡ 마음을 전하고</span><span>↗ 사랑을 기록하고</span></div><small>실제 돈이 아닌 우리만의 사랑 포인트예요.</small></section>`)+card(rolePicker()+input('me','나의 애칭 · 선택',s.name||'',24)+(pair?'':input('partner','연인의 애칭 · 선택','',24))+btn('우리의 사랑 거래소 시작하기','await start()','primary')+login()+(pair?homeBtn:'')+(old?btn('이전 기록 보관함',"$('app').innerHTML=archive()") :''))}
async function start(){
 const selected=document.querySelector('input[name=coupleRole]:checked'),role=pair?s.invitedRole:selected?Number(selected.value):null
 if(![0,1].includes(role))throw Error('Chris 또는 Juliet을 먼저 선택해 주세요.')
 await send(pair?'join':'start',{name:val('me')||roleNames[role],partner:val('partner')||roleNames[1-role],key:pair,role});location.replace(location.pathname)
}
function share(l){return `<div class="actions">${btn('링크 복사',`await copyLink('${l}')`)}${btn('공유',`await shareLink('${l}')`)}</div>`}
async function copyLink(l){try{await navigator.clipboard.writeText(l);notify('복사했어요')}catch{prompt('링크를 복사하세요',l)}}
async function shareLink(l){if(navigator.share)await navigator.share({url:l});else await copyLink(l)}
function banner(){
 if(!s.linked)return `<section class="notice"><b>연인을 초대해 주세요</b><p>연결 전에는 둘러보기만 가능해요. 초대장은 한 사람에게만 유효해요. 재발급 시 이전 링크는 만료돼요.</p>${link?share(link):''}${btn(link?'초대장 재발급':'24시간 초대장 만들기',"link=root+'#pair='+(await send('pair')).key;render()")}</section>`
 const k=s.cases.find(x=>['voting','awaiting_response'].includes(x.status))
 return (k?btn(`Love Court · ${state(k)} <span data-end="${k.end}"></span>`,"go('court')",'primary'):'')+(old?.trades?.length&&!s.trades.length?btn('기존 거래 복원 · 첫 거래 전에 확인',"go('archive')",'primary'):'')
}
function execute(){act(()=>change('trade',{side,qty:+val('qty'),note:val('note'),category:val('cat')}))}
const kst=(n=0)=>new Date(time()+32400000+n*86400000).toISOString().slice(0,10)
function letters(){
 const mail=page==='mail',coupon=page==='coupon',mem=page==='memory'
 let list=s.items.filter(x=>x.type===page).sort((a,b)=>b.at.localeCompare(a.at))
 const expired=x=>!x.used&&x.end<=time()
 const row=x=>`<article class="entry"><small>${name(x.actor)} → ${name(x.to)} · ${date(x.at)}</small><p><b>${esc(x.title)}</b></p><p>${x.locked?'공개일에 열리는 편지':esc(x.body)}</p>${x.photo?`<img class="photo" src="${esc(x.photo)}">`:''}${x.when?`<small>${coupon?'유효기간 · ':''}${esc(page==='capsule'?date(x.when):x.when)}${coupon?' 23:59 KST':''}</small>`:''}${coupon?`<p class="accent">${x.used?'사용 완료 · '+date(x.used):expired(x)?'기간 만료':'미사용'}</p>${!x.used&&!expired(x)&&s.role===x.to?btn('쿠폰 사용하기',`if(confirm('지금 사용할까요?')){tab=1;await change('redeem',{id:'${x.id}'})}`):''}`:''}${mail?btn('답장 쓰기',"$('title').value='Re: '+this.parentElement.querySelector('b').textContent.slice(0,75);$('body').focus()"):''}</article>`
 const tabs=`<div class="tabs">${['미사용 쿠폰','사용 쿠폰'].map((l,i)=>btn(l,`tab=${i};render()`,tab===i?'selected':'')).join('')}</div>`
 const dates=mem?input('when','추억 날짜',kst(),20,'date')+'<input type="file" id="photo" accept="image/*">':coupon?input('when','유효기간 · 한국 시간 기준',kst(30),20,'date')+`<div class="actions">${[7,30,90].map(n=>btn(n+'일',`$('when').value=kst(${n})`)).join('')}</div>`:mail?'':input('when','공개 날짜','',32,'datetime-local')
 return title(page)+(coupon?tabs:'')+card(input('title',coupon?'쿠폰 이름':'제목')+body(coupon?'상세 내용':'전하고 싶은 이야기',coupon?500:3000)+dates+btn(mail?'보내기':coupon?'쿠폰 등록':'기록하기','await compose()','primary'))+
 card('<h3>'+(mail?'받은 편지함 · Inbox':coupon?tab?'사용 쿠폰':'미사용 쿠폰':'우리의 기록')+'</h3>'+(list.filter(x=>!coupon||(tab?x.used:!x.used&&!expired(x))).map(row).join('')||empty('아직 비어 있어요.'))+(coupon&&!tab&&list.some(expired)?'<h3>기간 만료</h3>'+list.filter(expired).map(row).join(''):''))
}
async function compose(){
 const a=page,p={title:val('title'),body:val('body'),when:val('when')}
 if(a==='capsule')p.when=new Date(p.when).toISOString()
 if(a==='memory')p.photo=await photoData($('photo').files[0])
 tab=0;await change(a,p)
}

const labels=['Chris','Juliet','Draw'],pct=x=>(x>0?'+':'')+x.toFixed(2)+'%',running=k=>['voting','awaiting_response'].includes(k.status)
const state=k=>({awaiting_response:'답변 대기',voting:'투표 중',declined:'거절로 종료',expired:'응답 기한 만료',cancelled:'취소됨',insufficient_votes:'투표 부족',resolved:k.winner<0?'무승부':(juror?labels[k.winner]:name(k.winner))+' 승소'})[k.status]
const legacyCaution=`<div class="notice">가벼운 일상 이야기만 적어 주세요. 이름·회사·연락처·SNS·링크는 빼고, 폭력이나 협박, 스토킹, 성적 피해는 접수하지 마세요. 두 사람 모두 동의한 뒤에만 초대한 사람에게 공개돼요.<br>각자 6석 · 24시간 또는 12표 도달 시 마감. 한쪽 친구만 참여해도 5표부터 유효해요. 중립표를 포함해 55 / 65 / 75 / 90% 이상 지지 시 승자와 패자 가격이 각각 ±0.5 / 1 / 1.5 / 2% 움직여요.</div>`
const caution=legacyCaution.replace('각자 6석 · 24시간 또는 12표 도달 시 마감. 한쪽 친구만 참여해도 5표부터 유효해요.','각자 2석 · 4표가 모이면 즉시 마감해요. 24시간 후에는 3표부터 유효해요.')
const consent=`<label class="check"><input type="checkbox" id="agree">두 진술의 초대 공개와 투표 기준, 최대 ±2% 가격 변동에 동의해요.</label>`
function court(){
 const cases=s.cases.slice().sort((a,b)=>b.end-a.end),cur=cases.find(running)
 return title('court')+(cur?trial(cur):card(`<details id="filing"><summary>＋ 새 사건 접수</summary><small>최근 7일 2건까지 · 응답 기한 24시간</small>${caution}${input('title','사건 제목')}${body('무슨 일이 있었나요?')}${consent}${btn('사건 접수',"await change('file',{title:val('title'),body:val('body'),consent:$('agree').checked})",'primary')}</details>`))+
 '<h2 class="sectiontitle">My Cases</h2>'+(cases.filter(k=>!running(k)).map(k=>trial(k)).join('')||empty('지난 사건이 없어요.'))
}
function seats(k){
 return `<h3>내 초대석</h3><small>한 명에게 한 링크만 보내세요. 링크를 전달받은 사람도 볼 수 있고, 먼저 투표한 한 명만 사용할 수 있어요. 복사된 내용은 회수할 수 없어요. 다른 기기에서는 미사용 링크를 재발급하세요.</small>${k.seats.map((v,i)=>{
 const key=k.id+i,l=keys[key]
 return `<div class="entry"><div class="row"><b>0${i+1} · ${v==='used'?'투표 완료':v==='ready'?'발급됨':'빈자리'}</b>${v==='used'?'':btn(v==='ready'?'재발급':'친구 초대',`await issue('${k.id}',${i},false)`)}</div>${v==='ready'?(l?share(l):'')+btn('초대 취소',`await issue('${k.id}',${i},true)`):''}</div>`
 }).join('')}`
}
async function issue(id,n,remove){
 const res=await send(remove?'revoke':'issue',{id,n})
 keys[id+n]=remove?'':root+'?court='+id+'#invite='+res.key;await refresh(true)
}
function trial(k,g=false){
 const live=running(k),wait=k.status==='awaiting_response',who=i=>g?labels[i]:name(i),ref=`{id:'${k.id}'}`
 const nameplate=`<div class="eyebrow">LOVE COURT · #${k.id.slice(0,7).toUpperCase()}</div><h3 class="lead">${esc(k.title)}</h3><div class="row"><b class="pill">${state(k)}</b>${live?`<small data-end="${k.end}"></small>`:''}</div>`
 const text=k.statements.map((v,i)=>v?`<div class="quote"><b>${who(i)}</b><p>${esc(v)}</p></div>`:'').join('')
 const result=k.counts? [0,2,1].map(i=>{const n=k.total?100*k.counts[i]/k.total:0;return `<div class="row"><b>${i===2?'Draw':who(i)}</b><small>${k.counts[i]}표 · ${n.toFixed(1)}%</small></div><div class="bar"><i style="width:${n}%"></i></div>`}).join('')+k.events.map(e=>`<p>${who(e.token)} · ${money(e.before)} → ${money(e.price)} (${pct(e.actual)})</p>`).join(''):''
 let actions=''
 if(g){
 actions=k.choice!=null?`<b>내 선택 · ${labels[k.choice]} (확정)</b>${btn('우리도 시작하기',"location.replace(location.pathname)",'primary')}`:`<h3>어느 입장에 더 공감하나요?</h3><small>링크는 전달하지 마세요. 초대한 사람과 관계없이 자유롭게 선택해요. 이 투표는 가상의 토큰 가격에 영향을 줍니다.</small><div class="tabs">${[0,2,1].map(i=>btn(i===2?'둘 다 이해돼요':labels[i],`await vote(${i})`)).join('')}</div>`
 }else{
 if(wait&&k.by!==s.role)actions=(k.capacity===4?caution:legacyCaution)+body('내 입장')+consent+btn('수락하고 투표 시작',`await change('answer',{id:'${k.id}',body:val('body'),consent:$('agree').checked})`,'primary')+btn('거절하기',`await change('decline',${ref})`)
 if(k.status==='voting')actions=seats(k)
 if(live&&k.status==='voting')actions+='<small>배심원별 선택은 공개되지 않아요.</small>'; if(!live&&k.events.length)actions+=btn('차트 보기',"go('home')")
 if(k.visible||wait&&k.by===s.role)actions+=btn(wait?'접수 취소':'공개 철회',`if(confirm('${live?'사건을 취소할까요?':'정산은 유지하고 외부 열람을 차단할까요?'}'))await change('withdraw',${ref})`,'danger')
 }
 return `<section class="card" id="case${k.id}">${nameplate}${text}${!wait?'투표 '+k.total+' / '+(k.capacity||12)+'명 · 최소 '+(k.capacity===4?3:5)+'표':''}${result}${actions}<div class="actions">${btn('신고',`await flag('${k.id}')`)}</div></section>`
}
async function vote(i){if(confirm(labels[i]+' 선택을 확정할까요? 제출 후에는 변경할 수 없어요.')){await send('vote',{id:juror,key:invite,choice:i});await refresh(true)}}
async function flag(id){const reason=prompt('신고 사유를 적어 주세요.');if(reason){await send(juror?'flag':'flagMember',{id,key:invite,reason});notify('신고가 접수됐어요.')}}
function tick(){document.querySelectorAll('[data-end]').forEach(el=>{let n=Math.ceil((+el.dataset.end-time())/1000);el.textContent=n<=0?'마감 처리 중':Math.floor(n/3600)+'시간 '+Math.floor(n%3600/60)+'분 '+n%60+'초 남음'})}
function settings(){
 const p=s.profiles[s.role]
 return card(`<h3>나의 프로필</h3><small>나의 역할 · ${roleNames[s.role]}</small>${input('me','애칭',p.name,24)}${input('symbol','토큰 심볼',p.symbol,8)}<label>프로필 사진</label><input id="photo" type="file" accept="image/*">${input('start','연애 시작일',s.start,12,'date')}<label>색상 테마</label><select id="theme"><option value="sky">Sky Blue</option><option value="rose" ${s.theme==='rose'?'selected':''}>Rose Pink</option></select>${btn('저장하기','await profile()','primary')}${login()}<small>브라우저를 지우거나 휴대폰을 바꾸기 전에 이메일로 계정을 보관해 주세요.</small>`)+card(`<h3>기록 관리</h3>${input('pass','백업 암호 · 8자 이상','',128,'password')}${btn('내 기록 암호화 내보내기','await exportData()')}${btn('이전 기기 기록',"go('archive')")}<div class="actions">${btn('연결 해제',`if(confirm('양쪽 모두 이 거래소에 다시 접근할 수 없어요. 진행 중인 재판도 취소돼요. 백업을 마쳤나요?'))await change('leave',{},'home')`,'danger')}</div>`)
}
async function profile(){const p={name:val('me'),symbol:val('symbol'),theme:val('theme'),start:val('start'),photo:await photoData($('photo').files[0])||s.profiles[s.role].photo};await change('profile',p,'home')}
function archive(){
 const items=old?.items||[],rows=old?.trades||[]
 return card(`<h3>이 기기의 v3 보관함</h3><small>예전 계정은 신원 확인이 불가능해요. 편지·쿠폰·사진·사건·약속은 이 기기에만 보관해요. 기존 백업은 v3 형식만 불러올 수 있어요.</small>${input('pass','기존 백업 암호','',128,'password')}<input id="file" type="file" accept=".json">${btn('v3 백업 열기','await importOld()')}${old?btn('v3 원본 내보내기','await exportData(old)'):''}<p>거래 ${rows.length}건 · 기타 기록 ${items.length}건</p>${s?.linked&&rows.length&&!s.trades.length?btn('현재 커플에 거래 기록 복원',"await restore()",'primary'):''}${homeBtn}${[...rows,...items].map(x=>`<details><summary>${esc(x.title||x.category)} · ${date(x.at)}</summary><p>${esc(x.note||x.body)}</p>${(x.replies||[]).map(r=>esc(r.text)).join('<br>')}${/^data:image\/jpeg;base64,/.test(x.photo)?`<img class="photo" src="${esc(x.photo)}">`:''}</details>`).join('')}`)
}
async function importOld(){
 const o=JSON.parse(await $('file').files[0].text()),d=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(o.iv)},await key($('pass').value,un64(o.salt)),un64(o.data))))
 if(d.version!==1||!Array.isArray(d.trades)||!Array.isArray(d.items))throw Error('v3 백업을 확인하세요.')
 const merge=(a,b)=>[...new Map([...b,...a].map(x=>[x.id,x])).values()]
 old=old?{...old,trades:merge(old.trades,d.trades),items:merge(old.items,d.items)}:d
 $('app').innerHTML=archive()
}
async function restore(){
 if(!confirm('두 사람의 v3 백업을 모두 열었나요? 기존 Chris → 현재 Chris, Juliet → Juliet 순서로 일반 거래 메모까지 공유돼요. 비밀 거래 이유는 제외해요. 한 번만 복원할 수 있어요.'))return
 const rows=old.trades.slice().sort((a,b)=>a.at.localeCompare(b.at)||a.id.localeCompare(b.id)).map(x=>({...x,note:x.reveal?'비공개':x.note}))
 await change('restore',{rows},'home')
}
try{old=JSON.parse(localStorage.getItem('cj-love-v1'))}catch{}
setInterval(tick,1000)
let lastChartMinute=-1
setInterval(()=>{const minute=Math.floor(time()/60000);if(page==='home'&&s?.profiles&&!document.hidden&&!busy&&minute!==lastChartMinute){lastChartMinute=minute;render()}else if(page==='chartDetail'&&s?.profiles&&!document.hidden&&!busy&&minute!==lastChartMinute){lastChartMinute=minute;renderChartOnly()}},15000)
setInterval(()=>{if(!document.hidden&&api&&(juror||page==='coupon'))refresh()},15000)
window.addEventListener('online',()=>refresh(true))
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js')
if(/secret|peace/i.test(url.searchParams.get('page')||url.hash.split('=')[0]))$('app').innerHTML=card('종료된 기능이에요.'+homeBtn)
else connect().catch(e=>{$('app').innerHTML=card(esc(e.message)+'<br>'+btn('다시 시도','location.reload()')+(old?btn('기존 기록 보기', "$('app').innerHTML=archive()") :''))})

