const categoryRows=[["\uc560\uc815\ud45c\ud604", "\uce6d\ucc2c", "\uc120\ubb3c", "\ub370\uc774\ud2b8", "\ubc30\ub824", "\uc2a4\ud0a8\uc2ed", "\uae30\ud0c0", "\uc11c\uc6b4\ud568", "\uc5f0\ub77d \ubb38\uc81c", "\uc57d\uc18d \uc704\ubc18", "\ub2e4\ud23c", "\ubd88\ub9cc"], ["Affection", "Compliment", "Gift", "Date", "Thoughtfulness", "Physical affection", "Other", "Hurt feelings", "Communication", "Broken promise", "Argument", "Frustration"], ["\u611b\u60c5\u8868\u73fe", "\u8912\u3081\u8a00\u8449", "\u30d7\u30ec\u30bc\u30f3\u30c8", "\u30c7\u30fc\u30c8", "\u601d\u3044\u3084\u308a", "\u30b9\u30ad\u30f3\u30b7\u30c3\u30d7", "\u305d\u306e\u4ed6", "\u5bc2\u3057\u3055", "\u9023\u7d61\u306e\u3059\u308c\u9055\u3044", "\u7d04\u675f\u7834\u308a", "\u30b1\u30f3\u30ab", "\u4e0d\u6e80"]];function categoryKey(x){const n=categoryRows[li].indexOf(x);return n<0?x:categoryRows[0][n]}function categoryLabel(x){const n=categoryRows[0].indexOf(x);return n<0?x:categoryRows[li][n]}
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const fresh=()=>({version:1,profiles:[{name:'Chris',symbol:'CHR',photo:''},{name:'Juliet',symbol:'JUL',photo:''}],start:'',trades:[],items:[],role:0});const other=()=>1-s.role, name=i=>esc(s.profiles[i].name), sym=i=>esc(s.profiles[i].symbol), uid=()=>crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random(), now=()=>new Date().toISOString(), date=x=>new Date(x).toLocaleString('ko-KR'), money=x=>'$'+x.toFixed(4);function notify(t){$('toast').textContent=t;$('toast').style.display='block';setTimeout(()=>$('toast').style.display='none',2200)}
function avatar(i){let p=s.profiles[i];return `<div class="avatar">${p.photo&&/^data:image\/(png|jpeg|webp);base64,/.test(p.photo)?`<img src="${esc(p.photo)}">`:esc(p.name.slice(0,1))}</div>`}
function token(i){let m=market(i);return `<button type="button" class="card token-card" onclick="openChart(${i})" aria-label="${name(i)} 토큰 상세 차트 보기"><span class="token-card-head"><b>${name(i)} <small>${sym(i)}</small></b><span class="token-dot ${i?'rose':'blue'}"></span></span><span class="price">${money(m.price)}</span><small class="${m.price>=1?'up':'down'}">${m.price>=1?'+':''}${((m.price-1)*100).toFixed(2)}% · IPO 대비</small>${compactChart(i)}<small>4H · 도쿄 시간 (JST)</small><small class="token-hold">상대방 보유량 ${m.hold.toLocaleString()} / 100,000,000</small><span class="token-card-link">상세 차트 <span aria-hidden="true">›</span></span></button>`}const iconArt={"mail": "<rect x=\"9\" y=\"18\" width=\"46\" height=\"32\" rx=\"7\" fill=\"#fff1e4\"/><path d=\"M10 22 32 39 54 22M10 47 24 34M54 47 40 34\" fill=\"none\"/><path d=\"M32 40C15 29 27 22 32 30C37 22 49 29 32 40Z\" fill=\"#e995af\"/>", "court": "<path d=\"M15 49H49L53 55H11Z\" fill=\"#f6d5ac\"/><path d=\"M31 30 49 47\" stroke-width=\"7\"/><g transform=\"rotate(-38 28 25)\"><rect x=\"16\" y=\"15\" width=\"25\" height=\"20\" rx=\"5\" fill=\"#d8c7ed\"/><path d=\"M16 15V35M41 15V35\" stroke-width=\"4\"/></g><path d=\"M45 12C36 5 34 16 45 23C56 16 54 5 45 12Z\" fill=\"#efa6bc\"/>", "coupon": "<rect x=\"12\" y=\"28\" width=\"40\" height=\"27\" rx=\"5\" fill=\"#f8d9e4\"/><rect x=\"8\" y=\"21\" width=\"48\" height=\"11\" rx=\"4\" fill=\"#f9e6ba\"/><path d=\"M28 21V55H36V21\" fill=\"#e69bb5\"/><path d=\"M32 21C8 21 13 3 24 12L32 21C56 21 51 3 40 12Z\" fill=\"#e8b7d0\"/>", "secret": "<rect x=\"15\" y=\"27\" width=\"34\" height=\"28\" rx=\"9\" fill=\"#dcd0f2\"/><path d=\"M22 27V20a10 10 0 0 1 20 0v7\" fill=\"none\" stroke-width=\"4\"/><path d=\"M32 46C17 36 27 30 32 37C37 30 47 36 32 46Z\" fill=\"#ef9db7\"/>", "peace": "<path d=\"M8 35Q17 18 31 34L38 28Q47 24 56 36L43 50Q37 56 30 49L18 44Z\" fill=\"#f7d8bc\"/><path d=\"M8 35 17 27 25 40 16 47Z\" fill=\"#d8c9ef\"/><path d=\"M56 36 47 28 39 41 48 48Z\" fill=\"#efb4c9\"/><path d=\"M32 25C13 13 26 5 32 15C38 5 51 13 32 25Z\" fill=\"#e99bb5\"/>", "capsule": "<g transform=\"rotate(35 32 32)\"><rect x=\"20\" y=\"8\" width=\"24\" height=\"48\" rx=\"12\" fill=\"#e4d8f5\"/><path d=\"M20 32H44V44A12 12 0 0 1 20 44Z\" fill=\"#f4b6cd\"/><path d=\"M32 27C20 19 28 14 32 20C36 14 44 19 32 27Z\" fill=\"#fff5ed\"/></g>", "memory": "<rect x=\"13\" y=\"13\" width=\"37\" height=\"43\" rx=\"4\" transform=\"rotate(8 32 32)\" fill=\"#e1d3f0\"/><rect x=\"10\" y=\"9\" width=\"37\" height=\"43\" rx=\"4\" transform=\"rotate(-8 28 30)\" fill=\"#fff7e9\"/><path d=\"M15 38 25 25 33 34 40 27 44 39Z\" fill=\"#c7dfd3\"/><circle cx=\"35\" cy=\"19\" r=\"5\" fill=\"#f3d49c\"/><path d=\"M43 51C27 41 38 34 43 42C48 34 59 41 43 51Z\" fill=\"#e99bb5\"/>", "report": "<rect x=\"13\" y=\"12\" width=\"39\" height=\"44\" rx=\"7\" fill=\"#fff3dc\"/><path d=\"M22 8V17M43 8V17\" stroke-width=\"4\"/><path d=\"M14 23H51\"/><rect x=\"21\" y=\"38\" width=\"6\" height=\"11\" rx=\"2\" fill=\"#d4c5ed\"/><rect x=\"30\" y=\"32\" width=\"6\" height=\"17\" rx=\"2\" fill=\"#e9a4bd\"/><rect x=\"39\" y=\"27\" width=\"6\" height=\"22\" rx=\"2\" fill=\"#b8d9cc\"/>", "home": "<path d=\"M9 30 32 10 55 30 49 30V54H15V30Z\" fill=\"#f3c6d6\"/><path d=\"M25 54V41Q32 32 39 41V54\" fill=\"#fff4e8\"/><path d=\"M32 31C18 22 27 17 32 23C37 17 46 22 32 31Z\" fill=\"#d985a6\"/>", "trade": "<path d=\"M32 52C-1 30 13 8 32 23C51 8 65 30 32 52Z\" fill=\"#f0b5cb\"/><path d=\"M13 34H23L29 26 36 40 42 31H52\" fill=\"none\" stroke=\"#fff9f2\" stroke-width=\"3\"/>", "history": "<rect x=\"12\" y=\"10\" width=\"40\" height=\"45\" rx=\"7\" fill=\"#e0d1f2\"/><path d=\"M22 10V55M28 43H44M28 48H40\"/><path d=\"M36 35C18 24 30 17 36 25C42 17 54 24 36 35Z\" fill=\"#eea5be\"/>", "settings": "<path d=\"M32 8 38 14 47 13 49 22 56 28 52 36 54 45 45 48 39 56 31 52 23 56 17 48 8 45 10 36 6 28 13 22 15 13 24 14Z\" fill=\"#dcd0f2\"/><path d=\"M32 43C9 29 24 18 32 29C40 18 55 29 32 43Z\" fill=\"#f2afc6\"/>"};function art(k){return `<svg class="love-icon" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="#a66f88" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="30" fill="#fff5f6" stroke="none"/>${iconArt[k]||iconArt.mail}</svg>`;}
function trades(){return [0,1].flatMap(i=>market(i).rows).sort((a,b)=>b.at.localeCompare(a.at))}
function tradeEntry(t){if(t.caseId)return eventRow(t);let hidden=t.reveal&&Date.now()<Date.parse(t.reveal)&&s.role!==t.actor;return `<div class="entry"><div class="row"><b class="${t.side==='BUY'?'up':'down'}">${t.side} · ${t.qty.toLocaleString()} ${sym(t.token)}</b><small>${money(t.price)}</small></div><p>${name(t.actor)} → ${name(t.token)} · ${esc(categoryLabel(t.category))}</p><p>${hidden?'🔒 공개 날짜를 기다리는 비밀 편지':esc(t.legacy&&t.note==='기존 비밀 기록 · 원래 기기에서 확인'?loc(t.note,'Private entry · see original device','非公開の記録・元の端末で確認'):t.note)}</p><small>${chartDate(t.at)}</small></div>`}
function home(){let days=s.start?Math.max(1,Math.floor((Date.now()-Date.parse(s.start+'T00:00:00'))/86400000)+1):null;return `<section class="hero"><div class="eyebrow">LOVE EXCHANGE</div><h2>Buy love. Hold forever.</h2><div class="couple"><div>${avatar(0)}<b>${name(0)}</b></div><div><div class="heart">♥</div><b>${days?days+(days===1?' day':' days'):'&nbsp;'}</b></div><div>${avatar(1)}<b>${name(1)}</b></div></div><small>${s.start?'사랑을 매수하고, 평생 보유하세요.':'설정에서 우리의 시작일을 기록해요'}</small></section>${banner()}<div class="grid">${token(0)}${token(1)}</div><div class="actions"><button class="primary" onclick="go('trade')">러브 트레이딩</button></div><h2 class="sectiontitle">Little things, big love.</h2><div class="tiles">${features.map(([p,e,t,d])=>`<button class="tile" onclick="go('${p}')"><span>${art(p)}</span>${t}<small>${d}</small></button>`).join('')}</div><div class="card"><h3>최근 우리의 이야기</h3>${trades().slice(0,3).map(t=>tradeEntry(t)).join('')||'<div class="empty">첫 마음을 기록해 보세요 ♡</div>'}</div>`}
function tradeForm(){let i=other(),m=market(i);return `<h2 class="sectiontitle">러브 트레이딩</h2><div class="trade-chart-links"><button onclick="openChart(s.role)">내 토큰 차트 ›</button><button onclick="openChart(other())">연인의 토큰 차트 ›</button></div><div class="grid marketgrid">${token(i)}<div class="card"><h3>${name(i)}에게 마음 전하기</h3><div class="tabs"><button class="${side==='BUY'?'selected':''}" onclick="side='BUY';render()">♡ BUY 좋아요</button><button class="${side==='SELL'?'selected':''}" onclick="side='SELL';render()">☁ SELL 서운해요</button></div><label>수량 (1–2,000)</label><input id="qty" type="number" min="1" max="2000" value="100" oninput="estimate()"><div class="actions">${[50,100,500,1000].map(q=>`<button onclick="$('qty').value=${q};estimate()">${q}</button>`).join('')}</div><label>카테고리</label><select id="cat">${(side==='BUY'?['애정표현','칭찬','선물','데이트','배려','스킨십','기타']:['서운함','연락 문제','약속 위반','다툼','불만','기타']).map(x=>`<option>${x}</option>`).join('')}</select><label>Love Note · 이유</label><textarea id="note" placeholder="오늘의 마음을 적어주세요"></textarea><div class="row" style="margin-top:12px"><small>예상 가격</small><b id="estimate"></b></div><button class="primary" style="width:100%;margin-top:14px" onclick="execute()">${side+' '+sym(i)}</button></div></div><div class="card"><h3>거래 기록</h3>${m.rows.slice().reverse().map(t=>tradeEntry(t)).join('')||'<div class="empty">아직 거래가 없어요.</div>'}</div>`}
function estimate(){let q=Number($('qty').value),m=market(other());$('estimate').textContent=Number.isInteger(q)&&q>0&&q<=2000?money(Math.max(.01,m.price*(1+(side==='BUY'?1:-1)*q/10000))):'—'}async function photoData(f){if(!f)return '';if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>10000000)throw Error('10MB 이하 이미지 파일을 선택하세요.');let bmp=await createImageBitmap(f),c=document.createElement('canvas'),ratio=Math.min(1,700/Math.max(bmp.width,bmp.height));c.width=Math.max(1,Math.round(bmp.width*ratio));c.height=Math.max(1,Math.round(bmp.height*ratio));c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);bmp.close();return c.toDataURL('image/jpeg',.75)}
function report(){let start=new Date();start.setHours(0,0,0,0);start.setDate(start.getDate()-(start.getDay()+6)%7);let end=new Date(start);end.setDate(end.getDate()+7);let last=new Date(end);last.setDate(last.getDate()-1);let month=start.toLocaleDateString('ko-KR')+' – '+last.toLocaleDateString('ko-KR'),a=trades().filter(t=>!t.caseId&&Date.parse(t.at)>=+start&&Date.parse(t.at)<+end),buy=a.filter(t=>t.side==='BUY'),sell=a.filter(t=>t.side==='SELL');return `<h2 class="sectiontitle">Weekly Love Report</h2><div class="hero"><div class="eyebrow">${month} · OUR LOVE REPORT</div><h2>Little moments add up.</h2><div class="heart">♥</div><p>이번 주 ${a.length}개의 마음을 기록했어요.</p></div><div class="grid"><div class="card"><h3>♡ BUY</h3><div class="price">${buy.length}</div>${buy.reduce((n,t)=>n+t.qty,0)} tokens</div><div class="card"><h3>☁ SELL</h3><div class="price">${sell.length}</div>${sell.reduce((n,t)=>n+t.qty,0)} tokens</div></div><div class="card"><h3>이번 주 가장 큰 거래</h3>${[...a].sort((a,b)=>b.qty-a.qty).slice(0,3).map(t=>tradeEntry(t)).join('')||'<div class="empty">아직 거래가 없어요.</div>'}</div>`}const enc=new TextEncoder(),dec=new TextDecoder(),b64=a=>btoa(Array.from(new Uint8Array(a),x=>String.fromCharCode(x)).join('')),un64=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));async function key(pass,salt){let k=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:250000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}async function exportData(data=s){try{let pass=$('pass').value;if(pass.length<8)throw Error('8자 이상의 암호를 입력하세요.');let salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(pass,salt),enc.encode(JSON.stringify(data))),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'cj-encrypted-v1',salt:b64(salt),iv:b64(iv),data:b64(cipher)})],{type:'application/json'}));a.download='love-market-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}catch(e){alert(uiError(e))}}
function navigation(){$('nav').innerHTML=[['home','⌂','Home'],['trade','♡','Trade'],['mail','✉','Mail'],['history','◷','History'],['settings','⚙','Settings']].map(([p,e,t])=>`<button class="${(page===p||page==='chartDetail'&&chartOrigin===p)?'active':''}" onclick="go('${p}')"><span>${art(p)}</span>${t}</button>`).join('');}
;
async function connect(){
 if(!window.CJ_CONFIG?.projectId)throw Error('Firebase 연결 준비 중이에요. 기존 기록은 이 브라우저에 그대로 남아 있어요.')
 const sdk='https://www.gstatic.com/firebasejs/11.10.0/firebase-'
 const [A,B,C,D]=await Promise.all(['app','auth','functions','firestore'].map(n=>import(sdk+n+'.js')))
 const app=A.initializeApp(CJ_CONFIG),auth=B.getAuth(app),fn=C.httpsCallable(C.getFunctions(app,'asia-northeast3'),'love')
 await auth.authStateReady()
 if(!auth.currentUser)await B.signInAnonymously(auth)
 const user=auth.currentUser
 api=async(a,p={})=>(await fn({a,p})).data
 if(!juror){
  account=async mode=>{
   if(mode==='logout'){await B.signOut(auth);location.replace(location.pathname);return}
   const email=$('email').value.trim(),pw=$('pw').value
   if(mode==='link')await B.linkWithCredential(user,B.EmailAuthProvider.credential(email,pw))
   else await B.signInWithEmailAndPassword(auth,email,pw)
   location.reload()
  }
  member=!user.isAnonymous
  D.onSnapshot(D.doc(D.getFirestore(app),'cjSignals',user.uid),()=>refresh(),error=>problem(error))
 }
 await refresh()
}

;
// V4.2 — time buckets from real persisted trade timestamps. No synthetic trades.
const chartPeriods=['1H','4H','1D','1W','1M'],chartLabels={'1H':'1시간','4H':'4시간','1D':'1일','1W':'1주일','1M':'1개월'}
const chartDate=x=>new Date(x).toLocaleString('ko',{timeZone:'Asia/Tokyo'})
const CHOUR=3600000,CDAY=24*CHOUR,CJST=9*CHOUR
function bucketStart(ms,p){
 const d=new Date(ms+CJST)
 if(p==='1M')return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),1)-CJST
 if(p==='1W'){d.setUTCHours(0,0,0,0);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return +d-CJST}
 const step=p==='1H'?CHOUR:p==='4H'?4*CHOUR:CDAY
 return Math.floor((ms+CJST)/step)*step-CJST
}
function bucketShift(ms,p,n){
 if(p==='1M'){const d=new Date(ms+CJST);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)-CJST}
 return ms+n*(p==='1H'?CHOUR:p==='4H'?4*CHOUR:p==='1W'?7*CDAY:CDAY)
}
function candleWindow(rows,p,now,end=null,count=18){
 const sorted=rows.filter(r=>Number.isFinite(Date.parse(r.at))&&Number.isFinite(r.price)&&r.price>0&&Date.parse(r.at)<=now).slice().sort((a,b)=>Date.parse(a.at)-Date.parse(b.at)||(a.seq||0)-(b.seq||0))
 const current=bucketStart(now,p)
 end=end==null?current:Math.min(current,bucketStart(end,p))
 const first=sorted.length?bucketStart(Date.parse(sorted[0].at),p):current
 const start=bucketShift(end,p,1-count)
 let previous=sorted.length&&Number.isFinite(sorted[0].before)?sorted[0].before:1,index=0
 while(index<sorted.length&&Date.parse(sorted[index].at)<start)previous=sorted[index++].price
 const candles=[]
 for(let at=start;at<=end;at=bucketShift(at,p,1)){
  const until=bucketShift(at,p,1),events=[]
  while(index<sorted.length&&Date.parse(sorted[index].at)<until)events.push(sorted[index++])
  if(at<first){candles.push({at,until,empty:true,events:[],volume:0,buy:0,sell:0,court:0});continue}
  const open=previous,prices=[open,...events.flatMap(e=>[Number.isFinite(e.before)?e.before:previous,e.price])]
  const close=events.at(-1)?.price??open
  const buy=events.reduce((v,e)=>v+(!e.caseId&&e.side==='BUY'?(Number(e.qty)||0):0),0)
  const sell=events.reduce((v,e)=>v+(!e.caseId&&e.side==='SELL'?(Number(e.qty)||0):0),0)
  candles.push({at,until,open,high:Math.max(...prices),low:Math.min(...prices),close,volume:buy+sell,buy,sell,court:events.filter(e=>e.caseId).length,events})
  previous=close
 }
 return {candles,start,end,current,first,earlier:sorted.length>0&&first<start,later:end<current}
}
const dateJ=ms=>new Date(ms+CJST)
function axisTime(ms,p){
 const d=dateJ(ms),m=d.getUTCMonth()+1,day=d.getUTCDate(),h=String(d.getUTCHours()).padStart(2,'0')
 return p==='1H'||p==='4H'?m+'/'+day+' '+h+':00':p==='1M'?String(d.getUTCFullYear()).slice(-2)+'.'+m:m+'/'+day
}
function fullBucket(ms,p){
 const d=dateJ(ms),fmt=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Tokyo',year:'numeric',month:'short',day:'numeric',...(p==='1H'||p==='4H'?{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}:{})})
 return p==='1M'?d.getUTCFullYear()+'년 '+(d.getUTCMonth()+1)+'월':fmt.format(ms)
}
const chartNumber=n=>n>=1000000?n.toExponential(1):n>=1000?n.toFixed(0):n.toFixed(3)
let chartToken=0,chartPeriod='1D',chartEnd=null,chartSelected=null,chartOrigin='home',chartPage=0
function candleGraphic(data,p,mini=false,selected=null){
 const c=data.candles,n=c.length,W=mini?160:340,H=mini?104:260,left=6,right=mini?37:58,plot=W-left-right,top=12,bottom=mini?73:158,vtop=mini?0:187,vbottom=mini?0:223
 const known=c.filter(x=>!x.empty)
 const vals=known.flatMap(x=>[x.low,x.high]),lo0=vals.length?Math.min(...vals):1,hi0=vals.length?Math.max(...vals):1
 const pad=Math.max((hi0-lo0)*.12,hi0*.007,.0001),lo=Math.max(0,lo0-pad),hi=hi0+pad,y=v=>bottom-(v-lo)/(hi-lo)*(bottom-top)
 const dx=plot/n,x=i=>left+(i+.5)*dx,actualMaxVol=Math.max(0,...c.map(v=>v.volume)),maxVol=Math.max(1,actualMaxVol)
 let g=''
 for(let j=0;j<4;j++){const py=top+(bottom-top)*j/3,v=hi-(hi-lo)*j/3;g+='<line x1="'+left+'" y1="'+py+'" x2="'+(W-right)+'" y2="'+py+'" class="cg-grid"/><text x="'+(W-right+4)+'" y="'+(py+3)+'" class="cg-axis">'+chartNumber(v)+'</text>'}
 if(!mini)g+='<text x="6" y="180" class="cg-axis">거래량</text><text x="'+(W-right+4)+'" y="192" class="cg-axis">'+chartNumber(actualMaxVol).replace(/\.000$/,'')+'</text><line x1="6" y1="'+vbottom+'" x2="'+(W-right)+'" y2="'+vbottom+'" class="cg-grid"/>'
 for(let i=0;i<n;i++){
  const a=c[i],cx=x(i),cls=a.empty?'flat':a.close>a.open?'up':a.close<a.open?'down':'flat'
  if(selected===a.at&&!mini)g+='<rect x="'+(cx-dx/2)+'" y="4" width="'+dx+'" height="225" rx="4" class="cg-selection"/>'
  if(!a.empty){
   const w=Math.max(3,Math.min(dx*.55,13)),bodyY=Math.min(y(a.open),y(a.close)),h=Math.max(1.5,Math.abs(y(a.open)-y(a.close)))
   g+='<g class="cg-'+cls+'"><line x1="'+cx+'" x2="'+cx+'" y1="'+y(a.high)+'" y2="'+y(a.low)+'"/><rect x="'+(cx-w/2)+'" y="'+bodyY+'" width="'+w+'" height="'+h+'" rx="1.4"/></g>'
   if(a.court)g+='<circle cx="'+cx+'" cy="'+Math.max(5,y(a.high)-5)+'" r="2.7" class="cg-court"/>'
   if(!mini&&a.volume)g+='<rect x="'+(cx-w/2)+'" y="'+(vbottom-(vbottom-vtop)*a.volume/maxVol)+'" width="'+w+'" height="'+((vbottom-vtop)*a.volume/maxVol)+'" rx="1" class="cg-vol cg-'+cls+'"/>'
  }
  if(!mini&&!a.empty)g+='<rect class="cg-hit" data-candle="'+a.at+'" role="button" tabindex="0" aria-label="'+esc(fullBucket(a.at,p))+' 캔들 보기" x="'+(cx-dx/2)+'" y="4" width="'+dx+'" height="225" onclick="pickCandle('+a.at+')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();pickCandle('+a.at+')}" />'
 }
 const marks=mini?[0,n-1]:[0,Math.floor((n-1)/3),Math.floor((n-1)*2/3),n-1]
 for(const i of marks){const xpos=i===0?left:i===n-1?W-right:x(i),anchor=i===0?'start':i===n-1?'end':'middle';g+='<text x="'+xpos+'" y="'+(mini?91:245)+'" text-anchor="'+anchor+'" class="cg-axis">'+axisTime(c[i].at,p)+'</text>'}
 return '<svg class="time-chart '+(mini?'mini':'full')+'" viewBox="0 0 '+W+' '+H+'" '+(mini?'role="img" aria-label="4시간봉 토큰 가격"':'aria-label="시간별 캔들 가격 및 거래량"')+'>'+g+'</svg>'
}
function compactChart(i){
 const rows=market(i).rows,data=candleWindow(rows,'4H',time(),null,12)
 return candleGraphic(data,'4H',true)
}
function openChart(i){
 if(![0,1].includes(i)||!s?.profiles||busy)return
 if(page!=='chartDetail'&&hasDraft()&&!confirm('작성 중인 내용은 저장되지 않아요. 차트를 볼까요?'))return
 chartOrigin=page==='trade'?'trade':'home';chartToken=i;chartPeriod='1D';chartEnd=null;chartSelected=null;chartPage=0;go('chartDetail')
}
function switchChart(i){if(![0,1].includes(i)||busy)return;chartToken=i;chartEnd=null;chartSelected=null;chartPage=0;renderChartOnly()}
function setChartPeriod(p){if(!chartPeriods.includes(p)||busy)return;chartPeriod=p;chartEnd=null;chartSelected=null;renderChartOnly()}
function chartMove(dir){
 const data=candleWindow(market(chartToken).rows,chartPeriod,time(),chartEnd)
 if(dir<0&&data.earlier)chartEnd=bucketShift(data.end,chartPeriod,-18)
 else if(dir>0&&data.later){const next=bucketShift(data.end,chartPeriod,18);chartEnd=next>=data.current?null:next}
 else return
 chartSelected=null;renderChartOnly()
}
function pickCandle(at){const keyboard=document.activeElement?.getAttribute?.('data-candle')!==null&&document.activeElement?.hasAttribute?.('data-candle');chartSelected=at;renderChartOnly();if(keyboard)document.querySelector('[data-candle="'+at+'"]')?.focus({preventScroll:true})}
function shiftCandle(dir){
 const data=candleWindow(market(chartToken).rows,chartPeriod,time(),chartEnd),known=data.candles.filter(c=>!c.empty)
 const i=known.findIndex(c=>c.at===chartSelected),next=known[i+dir]
 if(next)pickCandle(next.at)
}
function renderChartOnly(){if(page==='chartDetail'&&s?.profiles)render()}
function chartHistoryPage(dir){chartPage=Math.max(0,chartPage+dir);renderChartOnly()}
function detailChart(){
 const i=chartToken,m=market(i),data=candleWindow(m.rows,chartPeriod,time(),chartEnd),known=data.candles.filter(c=>!c.empty),selected=known.find(c=>c.at===chartSelected)||known.at(-1)
 chartSelected=selected?.at??null
 const ix=known.indexOf(selected),delta=(m.price-1)*100,history=m.rows.slice().reverse(),pages=Math.max(1,Math.ceil(history.length/20));chartPage=Math.min(chartPage,pages-1)
 const tabs='<div class="chart-switch" aria-label="토큰 선택">'+[0,1].map(j=>'<button class="chart-token '+(j===i?'chosen':'')+'" aria-pressed="'+(j===i)+'" onclick="switchChart('+j+')"><span class="token-dot '+(j?'rose':'blue')+'"></span><b>'+name(j)+'</b><small>'+(j===s.role?'내 토큰':'연인의 토큰')+' · '+sym(j)+'</small></button>').join('')+'</div>'
 const periods='<div class="chart-periods" aria-label="캔들 시간 단위">'+chartPeriods.map(p=>'<button aria-pressed="'+(p===chartPeriod)+'" class="'+(p===chartPeriod?'chosen':'')+'" onclick="setChartPeriod(\''+p+'\')">'+p+'</button>').join('')+'</div>'
 const ohlc=selected?'<div class="candle-values">'+[['시가',selected.open],['고가',selected.high],['저가',selected.low],['종가',selected.close]].map(([k,v])=>'<div><small>'+k+'</small><b>'+money(v)+'</b></div>').join('')+'</div><div class="vol-summary"><span>거래량 <b>'+selected.volume.toLocaleString()+'</b></span><small>BUY '+selected.buy.toLocaleString()+' · SELL '+selected.sell.toLocaleString()+'</small></div>':''
 const records=selected?.events.slice().reverse().map(tradeEntry).join('')||empty('이 시간에는 기록된 마음이 없어요.')
 return '<div class="detail-heading"><button class="chart-back" onclick="go(chartOrigin)" aria-label="이전 화면">‹</button><h2>Love Chart</h2></div>'+tabs+card('<div class="chart-price-head"><div><small>'+sym(i)+' · 가상 토큰</small><div class="price">'+money(m.price)+'</div><small class="'+(delta>=0?'up':'down')+'">'+pct(delta)+' · IPO 대비</small></div><span class="pill">'+(i===s.role?'내 토큰':'연인의 토큰')+'</span></div>'+periods+'<div class="chart-caption"><small>'+chartLabels[chartPeriod]+' 봉 · 도쿄 시간 (JST)</small><small>● Love Court</small></div>'+candleGraphic(data,chartPeriod,false,chartSelected)+'<div class="chart-range"><button onclick="chartMove(-1)" '+(!data.earlier?'disabled':'')+'>‹ 이전</button><small>'+axisTime(data.start,chartPeriod)+' – '+axisTime(data.end,chartPeriod)+'</small><button onclick="chartMove(1)" '+(!data.later?'disabled':'')+'>다음 ›</button></div><small class="chart-legend"><span class="legend-up">● 상승</span> <span class="legend-down">● 하락</span> <span>— 변동 없음</span> · 빈 구간은 거래 전</small>')+card('<div class="row"><h3>이 시간의 마음</h3><div class="chart-arrows"><button aria-label="이전 캔들" onclick="shiftCandle(-1)" '+(ix<=0?'disabled':'')+'>‹</button><button aria-label="다음 캔들" onclick="shiftCandle(1)" '+(ix>=known.length-1?'disabled':'')+'>›</button></div></div><b class="bucket-date">'+(selected?fullBucket(selected.at,chartPeriod):'기록 없음')+'</b>'+ohlc+'<small>캔들을 터치하면 해당 시간의 Note를 확인할 수 있어요.</small>'+records)+(i!==s.role?card(btn('이 토큰 거래하기',"go('trade')",'primary')):'')+card('<div class="row"><h3>전체 거래 기록</h3><small>'+history.length+'건</small></div>'+(history.slice(chartPage*20,chartPage*20+20).map(tradeEntry).join('')||empty('아직 거래가 없어요.'))+(pages>1?'<div class="chart-range"><button onclick="chartHistoryPage(-1)" '+(!chartPage?'disabled':'')+'>‹ 이전</button><small>'+(chartPage+1)+' / '+pages+'</small><button onclick="chartHistoryPage(1)" '+(chartPage>=pages-1?'disabled':'')+'>다음 ›</button></div>':''))
}

;
function memoryFeed(){
 const posts=s.items.filter(x=>x.type==='memory').sort((a,b)=>b.at.localeCompare(a.at))
 return title('memory')+btn('＋ 추억 남기기',"editMemoryUI('new')",'primary')+
 (posts.map(memoryPost).join('')||card(empty('둘만의 첫 추억을 남겨 보세요.')))
}
function memoryPost(x){
 const id=x.id,likes=x.hearts||[],liked=likes.includes(s.role),list=x.comments||[]
 const by=(v)=>`<div class="mem-by">${avatar(v.actor)}<div><b>${name(v.actor)}</b><small>${date(v.at)}${v.edited?' · 수정 '+date(v.edited):''}</small></div></div>`
 const comment=v=>`<div class="mem-comment ${v.parent?'nested':''}">${by(v)}<p>${esc(v.text)}</p><div class="mem-controls">
 ${v.parent?'':btn('답글',`editMemoryUI('reply','${id}','${v.id}')`)}
 ${v.actor===s.role?btn('수정',`editMemoryUI('editComment','${id}','${v.id}')`)+btn('삭제',`await removeMemoryUI('${id}','${v.id}')`,'danger'):''}</div></div>`
 return `<article class="card mem-post" id="memory-${id}"><div class="row">${by(x)}
 ${x.actor===s.role?`<details id="menu-${id}"><summary aria-label="게시물 메뉴">···</summary>${btn('수정',`editMemoryUI('editMemory','${id}')`)}${btn('삭제',`await removeMemoryUI('${id}')`,'danger')}</details>`:''}</div>
 <small class="mem-day">${esc(displayDay(x.when))}의 추억</small><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p>
 ${x.photo?`<img class="mem-image" alt="추억 사진" src="${esc(x.photo)}">`:''}
 <div class="mem-actions"><button class="mem-heart" aria-pressed="${liked}" aria-label="${liked?'좋아요 취소':'좋아요'}" onclick="act(()=>memorySave('heart',{id:'${id}',on:${!liked}}))"><svg viewBox="0 0 24 24" width="22" aria-hidden="true"><path d="M12 21C-6 9 5 -2 12 6C19 -2 30 9 12 21Z" stroke="currentColor" stroke-width="1.7" fill="${liked?'currentColor':'none'}"/></svg>${likes.length}</button>
 ${btn('댓글 '+list.length,`editMemoryUI('comment','${id}')`)}<small>${likes.length?likes.map(name).join(' · ')+' 님이 좋아해요':''}</small></div>
 ${list.filter(v=>!v.parent).map(v=>comment(v)+list.filter(r=>r.parent===v.id).map(comment).join('')).join('')}
 ${btn('댓글 남기기',`editMemoryUI('comment','${id}')`,'mem-write')}</article>`
}
async function memorySave(action,p){
 if(!s.linked)throw Error('연인과 먼저 연결해 주세요.')
 await send(action,p)
 const dialog=$('editor')
 if(dialog.open)dialog.close()
 await refresh(true)
}
async function removeMemoryUI(id,cid){
 if(confirm(cid?'이 댓글을 삭제할까요? 달린 답글은 남아요.':'이 추억과 사진, 댓글, 좋아요가 두 사람 모두에게서 삭제돼요. 삭제할까요?'))
 await memorySave(cid?'deleteComment':'deleteMemory',cid?{id,cid}:{id})
}
function editMemoryUI(mode,id,cid){
 const x=s.items.find(v=>v.id===id),v=x?.comments?.find(t=>t.id===cid),post=mode==='new'||mode==='editMemory'
 const dialog=$('editor')
 const heading={new:'추억 남기기',editMemory:'추억 수정',comment:'댓글 남기기',reply:'답글 쓰기',editComment:'댓글 수정'}[mode]
 dialog.innerHTML=`<form id="memory-form"><h3 id="editHeading">${heading}</h3>
 ${post?input('mem-title','제목',x?.title||'')+input('mem-when','추억 날짜',x?.when||kst(),10,'date'):mode==='reply'?`<div class="quote">${name(v.actor)} · ${esc(v.text)}</div>`:''}
 <label for="mem-body">${post?'이야기':'내용'}</label><textarea id="mem-body" required maxlength="${post?3000:500}">${esc((post?x?.body:mode==='editComment'?v.text:'')||'')}</textarea>
 ${post?`${x?.photo?`<img class="mem-image" src="${esc(x.photo)}" alt="기존 사진"><label class="check"><input id="mem-remove" type="checkbox">기존 사진 삭제</label>`:''}<label for="mem-file">${x?.photo?'사진 교체':'사진 추가'}</label><input id="mem-file" type="file" accept="image/jpeg,image/png,image/webp">`:''}
 <div class="actions"><button type="button" id="mem-cancel">취소</button><button type="submit" class="primary">저장</button></div></form>`
 const form=$('memory-form'),cancel=$('mem-cancel')
 cancel.onclick=()=>{if(!busy)dialog.close()}
 dialog.oncancel=e=>{if(busy)e.preventDefault()}
 dialog.onclose=()=>{if(!dialog.open)dialog.replaceChildren()}
 if($('mem-remove')){
  $('mem-remove').onchange=()=>{if($('mem-remove').checked)$('mem-file').value=''}
  $('mem-file').onchange=()=>{if($('mem-file').files.length)$('mem-remove').checked=false}
 }
 form.onsubmit=e=>{
  e.preventDefault()
  act(async()=>{
   const text=val('mem-body')
   if(!text)throw Error('내용을 입력해 주세요.')
   if(post){
    const data={title:val('mem-title'),when:val('mem-when'),body:text}
    if(!data.title||!data.when)throw Error('제목과 날짜를 입력해 주세요.')
    if(id){data.id=id;data.revision=x.revision||0}
    if($('mem-remove')?.checked)data.photo=null
    else if($('mem-file').files.length)data.photo=await photoData($('mem-file').files[0])
    await memorySave(id?'editMemory':'memory',data)
   }else if(mode==='editComment')await memorySave(mode,{id,cid,text})
   else await memorySave('comment',{id,text,parent:cid||null})
  })
 }
 dialog.showModal()
}

;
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
function problem(e){$('status').textContent=uiError(e)||'다시 시도해 주세요.'}
async function act(f){if(busy)return;busy=true;$('status').textContent='';try{await f()}catch(e){alert(uiError(e))}finally{busy=false}}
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
function eventRow(t){return `<div class="entry"><b>Love Court · ${sym(t.token)}</b><p>${money(t.before)} → ${money(t.price)} (${pct(t.actual)})</p><small>${chartDate(t.at)} · 시스템 가격 조정</small>${btn('판결 보기',`go('court');$('case${t.caseId}')?.scrollIntoView()`)}</div>`}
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
 $('languageTop').hidden=!!s?.profiles&&!juror
 $('who').hidden=$('nav').hidden=!!juror||!s?.profiles
 if(juror){$('app').innerHTML=guest?trial(guest,true):empty('초대권 확인 중…');return}
 if(!s?.profiles){$('app').innerHTML=welcome();if(pair&&[0,1].includes(s.invitedRole))selectRole(s.invitedRole);return}
 $('who').textContent=s.profiles[s.role].name;navigation()
 const view={home,capsule:capsuleRoom,memory:memoryFeed,trade:tradeForm,chartDetail:detailChart,history:()=>card('<h3>Trade History</h3>'+ (trades().map(t=>tradeEntry(t)).join('')||empty('아직 거래가 없어요.'))),court,settings,report,archive}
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
 if(next.newUser&&s?.profiles){$('podLetter')?.close();page='home';keys={};link=''}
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
 if(juror||!ready){$('app').innerHTML=card(`<p>${esc(uiError(e))}</p>${btn('다시 시도','location.reload()')} ${juror?homeBtn:old?btn('기존 기기 기록 보기',"$('app').innerHTML=archive()"):''}`);guest=null}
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
function execute(){act(()=>change('trade',{side,qty:+val('qty'),note:val('note'),category:categoryKey(val('cat'))}))}
const kst=(n=0)=>new Date(time()+32400000+n*86400000).toISOString().slice(0,10)
function letters(){
 const mail=page==='mail',coupon=page==='coupon',mem=page==='memory'
 let list=s.items.filter(x=>x.type===page).sort((a,b)=>b.at.localeCompare(a.at))
 const expired=x=>!x.used&&x.end<=time()
 const row=x=>`<article class="entry"><small>${name(x.actor)} → ${name(x.to)} · ${date(x.at)}</small><p><b>${esc(x.title)}</b></p><p>${x.locked?'공개일에 열리는 편지':esc(x.body)}</p>${x.photo?`<img class="photo" src="${esc(x.photo)}">`:''}${x.when?`<small>${coupon?'유효기간 · ':''}${esc(page==='capsule'?date(x.when):displayDay(x.when))}${coupon?' 23:59 KST':''}</small>`:''}${coupon?`<p class="accent">${x.used?'사용 완료 · '+date(x.used):expired(x)?'기간 만료':'미사용'}</p>${!x.used&&!expired(x)&&s.role===x.to?btn('쿠폰 사용하기',`if(confirm('지금 사용할까요?')){tab=1;await change('redeem',{id:'${x.id}'})}`):''}`:''}${mail?btn('답장 쓰기',"$('title').value='Re: '+this.parentElement.querySelector('b').textContent.slice(0,75);$('body').focus()"):''}</article>`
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
 return card(languageMenu())+card(`<h3>나의 프로필</h3><small>나의 역할 · ${roleNames[s.role]}</small>${input('me','애칭',p.name,24)}${input('symbol','토큰 심볼',p.symbol,8)}<label>프로필 사진</label><input id="photo" type="file" accept="image/*">${input('start','연애 시작일',s.start,12,'date')}<label>색상 테마</label><select id="theme"><option value="sky">Sky Blue</option><option value="rose" ${s.theme==='rose'?'selected':''}>Rose Pink</option></select>${btn('저장하기','await profile()','primary')}${login()}<small>브라우저를 지우거나 휴대폰을 바꾸기 전에 이메일로 계정을 보관해 주세요.</small>`)+card(`<h3>기록 관리</h3>${input('pass','백업 암호 · 8자 이상','',128,'password')}${btn('내 기록 암호화 내보내기','await exportData()')}${btn('이전 기기 기록',"go('archive')")}<div class="actions">${btn('연결 해제',`if(confirm('양쪽 모두 이 거래소에 다시 접근할 수 없어요. 진행 중인 재판도 취소돼요. 백업을 마쳤나요?'))await change('leave',{},'home')`,'danger')}</div>`)
}
async function profile(){const p={name:val('me'),symbol:val('symbol'),theme:val('theme'),start:val('start'),photo:await photoData($('photo').files[0])||s.profiles[s.role].photo};await change('profile',p,'home')}
function archive(){
 const items=old?.items||[],rows=old?.trades||[]
 return card(`<h3>이 기기의 v3 보관함</h3><small>예전 계정은 신원 확인이 불가능해요. 편지·쿠폰·사진·사건·약속은 이 기기에만 보관해요. 기존 백업은 v3 형식만 불러올 수 있어요.</small>${input('pass','기존 백업 암호','',128,'password')}<input id="file" type="file" accept=".json">${btn('v3 백업 열기','await importOld()')}${old?btn('v3 원본 내보내기','await exportData(old)'):''}<p>거래 ${rows.length}건 · 기타 기록 ${items.length}건</p>${s?.linked&&rows.length&&!s.trades.length?btn('현재 커플에 거래 기록 복원',"await restore()",'primary'):''}${homeBtn}${[...rows,...items].map(x=>`<details><summary>${esc(x.title||categoryLabel(x.category))} · ${date(x.at)}</summary><p>${esc(x.note||x.body)}</p>${(x.replies||[]).map(r=>esc(r.text)).join('<br>')}${/^data:image\/jpeg;base64,/.test(x.photo)?`<img class="photo" src="${esc(x.photo)}">`:''}</details>`).join('')}`)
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
else connect().catch(e=>{$('app').innerHTML=card(esc(uiError(e))+'<br>'+btn('다시 시도','location.reload()')+(old?btn('기존 기록 보기', "$('app').innerHTML=archive()") :''))})

