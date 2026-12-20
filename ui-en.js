const categoryRows=[["\uc560\uc815\ud45c\ud604", "\uce6d\ucc2c", "\uc120\ubb3c", "\ub370\uc774\ud2b8", "\ubc30\ub824", "\uc2a4\ud0a8\uc2ed", "\uae30\ud0c0", "\uc11c\uc6b4\ud568", "\uc5f0\ub77d \ubb38\uc81c", "\uc57d\uc18d \uc704\ubc18", "\ub2e4\ud23c", "\ubd88\ub9cc"], ["Affection", "Compliment", "Gift", "Date", "Thoughtfulness", "Physical affection", "Other", "Hurt feelings", "Communication", "Broken promise", "Argument", "Frustration"], ["\u611b\u60c5\u8868\u73fe", "\u8912\u3081\u8a00\u8449", "\u30d7\u30ec\u30bc\u30f3\u30c8", "\u30c7\u30fc\u30c8", "\u601d\u3044\u3084\u308a", "\u30b9\u30ad\u30f3\u30b7\u30c3\u30d7", "\u305d\u306e\u4ed6", "\u5bc2\u3057\u3055", "\u9023\u7d61\u306e\u3059\u308c\u9055\u3044", "\u7d04\u675f\u7834\u308a", "\u30b1\u30f3\u30ab", "\u4e0d\u6e80"]];function categoryKey(x){const n=categoryRows[li].indexOf(x);return n<0?x:categoryRows[0][n]}function categoryLabel(x){const n=categoryRows[0].indexOf(x);return n<0?x:categoryRows[li][n]}
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const fresh=()=>({version:1,profiles:[{name:'Chris',symbol:'CHR',photo:''},{name:'Juliet',symbol:'JUL',photo:''}],start:'',trades:[],items:[],role:0});const other=()=>1-s.role, name=i=>esc(s.profiles[i].name), sym=i=>esc(s.profiles[i].symbol), uid=()=>crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random(), now=()=>new Date().toISOString(), date=x=>new Date(x).toLocaleString('en-US'), money=x=>'$'+x.toFixed(4);function notify(t){$('toast').textContent=t;$('toast').style.display='block';setTimeout(()=>$('toast').style.display='none',2200)}
function avatar(i){let p=s.profiles[i];return `<div class="avatar">${p.photo&&/^data:image\/(png|jpeg|webp);base64,/.test(p.photo)?`<img src="${esc(p.photo)}">`:esc(p.name.slice(0,1))}</div>`}
function token(i){let m=market(i);return `<button type="button" class="card token-card" onclick="openChart(${i})" aria-label="${name(i)}  token chart"><span class="token-card-head"><b>${name(i)} <small>${sym(i)}</small></b><span class="token-dot ${i?'rose':'blue'}"></span></span><span class="price">${money(m.price)}</span><small class="${m.price>=1?'up':'down'}">${m.price>=1?'+':''}${((m.price-1)*100).toFixed(2)}% · since launch</small>${compactChart(i)}<small>4H · Tokyo Time (JST)</small><small class="token-hold">Partner holds ${m.hold.toLocaleString()} / 100,000,000</small><span class="token-card-link">View chart <span aria-hidden="true">›</span></span></button>`}const iconArt={"mail": "<rect x=\"9\" y=\"18\" width=\"46\" height=\"32\" rx=\"7\" fill=\"#fff1e4\"/><path d=\"M10 22 32 39 54 22M10 47 24 34M54 47 40 34\" fill=\"none\"/><path d=\"M32 40C15 29 27 22 32 30C37 22 49 29 32 40Z\" fill=\"#e995af\"/>", "court": "<path d=\"M15 49H49L53 55H11Z\" fill=\"#f6d5ac\"/><path d=\"M31 30 49 47\" stroke-width=\"7\"/><g transform=\"rotate(-38 28 25)\"><rect x=\"16\" y=\"15\" width=\"25\" height=\"20\" rx=\"5\" fill=\"#d8c7ed\"/><path d=\"M16 15V35M41 15V35\" stroke-width=\"4\"/></g><path d=\"M45 12C36 5 34 16 45 23C56 16 54 5 45 12Z\" fill=\"#efa6bc\"/>", "coupon": "<rect x=\"12\" y=\"28\" width=\"40\" height=\"27\" rx=\"5\" fill=\"#f8d9e4\"/><rect x=\"8\" y=\"21\" width=\"48\" height=\"11\" rx=\"4\" fill=\"#f9e6ba\"/><path d=\"M28 21V55H36V21\" fill=\"#e69bb5\"/><path d=\"M32 21C8 21 13 3 24 12L32 21C56 21 51 3 40 12Z\" fill=\"#e8b7d0\"/>", "secret": "<rect x=\"15\" y=\"27\" width=\"34\" height=\"28\" rx=\"9\" fill=\"#dcd0f2\"/><path d=\"M22 27V20a10 10 0 0 1 20 0v7\" fill=\"none\" stroke-width=\"4\"/><path d=\"M32 46C17 36 27 30 32 37C37 30 47 36 32 46Z\" fill=\"#ef9db7\"/>", "peace": "<path d=\"M8 35Q17 18 31 34L38 28Q47 24 56 36L43 50Q37 56 30 49L18 44Z\" fill=\"#f7d8bc\"/><path d=\"M8 35 17 27 25 40 16 47Z\" fill=\"#d8c9ef\"/><path d=\"M56 36 47 28 39 41 48 48Z\" fill=\"#efb4c9\"/><path d=\"M32 25C13 13 26 5 32 15C38 5 51 13 32 25Z\" fill=\"#e99bb5\"/>", "capsule": "<g transform=\"rotate(35 32 32)\"><rect x=\"20\" y=\"8\" width=\"24\" height=\"48\" rx=\"12\" fill=\"#e4d8f5\"/><path d=\"M20 32H44V44A12 12 0 0 1 20 44Z\" fill=\"#f4b6cd\"/><path d=\"M32 27C20 19 28 14 32 20C36 14 44 19 32 27Z\" fill=\"#fff5ed\"/></g>", "memory": "<rect x=\"13\" y=\"13\" width=\"37\" height=\"43\" rx=\"4\" transform=\"rotate(8 32 32)\" fill=\"#e1d3f0\"/><rect x=\"10\" y=\"9\" width=\"37\" height=\"43\" rx=\"4\" transform=\"rotate(-8 28 30)\" fill=\"#fff7e9\"/><path d=\"M15 38 25 25 33 34 40 27 44 39Z\" fill=\"#c7dfd3\"/><circle cx=\"35\" cy=\"19\" r=\"5\" fill=\"#f3d49c\"/><path d=\"M43 51C27 41 38 34 43 42C48 34 59 41 43 51Z\" fill=\"#e99bb5\"/>", "report": "<rect x=\"13\" y=\"12\" width=\"39\" height=\"44\" rx=\"7\" fill=\"#fff3dc\"/><path d=\"M22 8V17M43 8V17\" stroke-width=\"4\"/><path d=\"M14 23H51\"/><rect x=\"21\" y=\"38\" width=\"6\" height=\"11\" rx=\"2\" fill=\"#d4c5ed\"/><rect x=\"30\" y=\"32\" width=\"6\" height=\"17\" rx=\"2\" fill=\"#e9a4bd\"/><rect x=\"39\" y=\"27\" width=\"6\" height=\"22\" rx=\"2\" fill=\"#b8d9cc\"/>", "home": "<path d=\"M9 30 32 10 55 30 49 30V54H15V30Z\" fill=\"#f3c6d6\"/><path d=\"M25 54V41Q32 32 39 41V54\" fill=\"#fff4e8\"/><path d=\"M32 31C18 22 27 17 32 23C37 17 46 22 32 31Z\" fill=\"#d985a6\"/>", "trade": "<path d=\"M32 52C-1 30 13 8 32 23C51 8 65 30 32 52Z\" fill=\"#f0b5cb\"/><path d=\"M13 34H23L29 26 36 40 42 31H52\" fill=\"none\" stroke=\"#fff9f2\" stroke-width=\"3\"/>", "history": "<rect x=\"12\" y=\"10\" width=\"40\" height=\"45\" rx=\"7\" fill=\"#e0d1f2\"/><path d=\"M22 10V55M28 43H44M28 48H40\"/><path d=\"M36 35C18 24 30 17 36 25C42 17 54 24 36 35Z\" fill=\"#eea5be\"/>", "settings": "<path d=\"M32 8 38 14 47 13 49 22 56 28 52 36 54 45 45 48 39 56 31 52 23 56 17 48 8 45 10 36 6 28 13 22 15 13 24 14Z\" fill=\"#dcd0f2\"/><path d=\"M32 43C9 29 24 18 32 29C40 18 55 29 32 43Z\" fill=\"#f2afc6\"/>"};function art(k){return `<svg class="love-icon" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="#a66f88" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="30" fill="#fff5f6" stroke="none"/>${iconArt[k]||iconArt.mail}</svg>`;}
function trades(){return [0,1].flatMap(i=>market(i).rows).sort((a,b)=>b.at.localeCompare(a.at))}
function tradeEntry(t){if(t.caseId)return eventRow(t);let hidden=t.reveal&&Date.now()<Date.parse(t.reveal)&&s.role!==t.actor;return `<div class="entry"><div class="row"><b class="${t.side==='BUY'?'up':'down'}">${t.side} · ${t.qty.toLocaleString()} ${sym(t.token)}</b><small>${money(t.price)}</small></div><p>${name(t.actor)} → ${name(t.token)} · ${esc(categoryLabel(t.category))}</p><p>${hidden?'🔒 Sealed until the opening date':esc(t.legacy&&t.note==='기존 비밀 기록 · 원래 기기에서 확인'?loc(t.note,'Private entry · see original device','非公開の記録・元の端末で確認'):t.note)}</p><small>${chartDate(t.at)}</small></div>`}
function home(){let days=s.start?Math.max(1,Math.floor((Date.now()-Date.parse(s.start+'T00:00:00'))/86400000)+1):null;return `<section class="hero"><div class="eyebrow">LOVE EXCHANGE</div><h2>Buy love. Hold forever.</h2><div class="couple"><div>${avatar(0)}<b>${name(0)}</b></div><div><div class="heart">♥</div><b>${days?days+(days===1?' day':' days'):'&nbsp;'}</b></div><div>${avatar(1)}<b>${name(1)}</b></div></div><small>${s.start?'Invest in love. Hold it for a lifetime.':'Set your anniversary in Settings'}</small></section>${banner()}<div class="grid">${token(0)}${token(1)}</div><div class="actions"><button class="primary" onclick="go('trade')">Love Trading</button></div><h2 class="sectiontitle">Little things, big love.</h2><div class="tiles">${features.map(([p,e,t,d])=>`<button class="tile" onclick="go('${p}')"><span>${art(p)}</span>${t}<small>${d}</small></button>`).join('')}</div><div class="card"><h3>Our latest moments</h3>${trades().slice(0,3).map(t=>tradeEntry(t)).join('')||'<div class="empty">Record your first moment ♡</div>'}</div>`}
function tradeForm(){let i=other(),m=market(i);return `<h2 class="sectiontitle">Love Trading</h2><div class="trade-chart-links"><button onclick="openChart(s.role)">My chart ›</button><button onclick="openChart(other())">Partner chart ›</button></div><div class="grid marketgrid">${token(i)}<div class="card"><h3>${name(i)} · Share your feelings</h3><div class="tabs"><button class="${side==='BUY'?'selected':''}" onclick="side='BUY';render()">♡ BUY Love it</button><button class="${side==='SELL'?'selected':''}" onclick="side='SELL';render()">☁ SELL Feeling hurt</button></div><label>Quantity (1–2,000)</label><input id="qty" type="number" min="1" max="2000" value="100" oninput="estimate()"><div class="actions">${[50,100,500,1000].map(q=>`<button onclick="$('qty').value=${q};estimate()">${q}</button>`).join('')}</div><label>Category</label><select id="cat">${(side==='BUY'?['Affection','Compliment','Gift','Date','Thoughtfulness','Physical affection','Other']:['Hurt feelings','Communication','Broken promise','Argument','Frustration','Other']).map(x=>`<option>${x}</option>`).join('')}</select><label>Love Note · Reason</label><textarea id="note" placeholder="How do you feel today"></textarea><div class="row" style="margin-top:12px"><small>Estimated price</small><b id="estimate"></b></div><button class="primary" style="width:100%;margin-top:14px" onclick="execute()">${side+' '+sym(i)}</button></div></div><div class="card"><h3>Trade history</h3>${m.rows.slice().reverse().map(t=>tradeEntry(t)).join('')||'<div class="empty">No trades yet.</div>'}</div>`}
function estimate(){let q=Number($('qty').value),m=market(other());$('estimate').textContent=Number.isInteger(q)&&q>0&&q<=2000?money(Math.max(.01,m.price*(1+(side==='BUY'?1:-1)*q/10000))):'—'}async function photoData(f){if(!f)return '';if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>10000000)throw Error('Choose an image up to 10 MB.');let bmp=await createImageBitmap(f),c=document.createElement('canvas'),ratio=Math.min(1,700/Math.max(bmp.width,bmp.height));c.width=Math.max(1,Math.round(bmp.width*ratio));c.height=Math.max(1,Math.round(bmp.height*ratio));c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);bmp.close();return c.toDataURL('image/jpeg',.75)}
function report(){let start=new Date();start.setHours(0,0,0,0);start.setDate(start.getDate()-(start.getDay()+6)%7);let end=new Date(start);end.setDate(end.getDate()+7);let last=new Date(end);last.setDate(last.getDate()-1);let month=start.toLocaleDateString('en-US')+' – '+last.toLocaleDateString('en-US'),a=trades().filter(t=>!t.caseId&&Date.parse(t.at)>=+start&&Date.parse(t.at)<+end),buy=a.filter(t=>t.side==='BUY'),sell=a.filter(t=>t.side==='SELL');return `<h2 class="sectiontitle">Weekly Love Report</h2><div class="hero"><div class="eyebrow">${month} · OUR LOVE REPORT</div><h2>Little moments add up.</h2><div class="heart">♥</div><p>This week · ${a.length} moments recorded.</p></div><div class="grid"><div class="card"><h3>♡ BUY</h3><div class="price">${buy.length}</div>${buy.reduce((n,t)=>n+t.qty,0)} tokens</div><div class="card"><h3>☁ SELL</h3><div class="price">${sell.length}</div>${sell.reduce((n,t)=>n+t.qty,0)} tokens</div></div><div class="card"><h3>Biggest trade this week</h3>${[...a].sort((a,b)=>b.qty-a.qty).slice(0,3).map(t=>tradeEntry(t)).join('')||'<div class="empty">No trades yet.</div>'}</div>`}const enc=new TextEncoder(),dec=new TextDecoder(),b64=a=>btoa(Array.from(new Uint8Array(a),x=>String.fromCharCode(x)).join('')),un64=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));async function key(pass,salt){let k=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:250000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}async function exportData(data=s){try{let pass=$('pass').value;if(pass.length<8)throw Error('8 characters minimum for your password.');let salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(pass,salt),enc.encode(JSON.stringify(data))),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'cj-encrypted-v1',salt:b64(salt),iv:b64(iv),data:b64(cipher)})],{type:'application/json'}));a.download='love-market-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}catch(e){alert(uiError(e))}}
function navigation(){$('nav').innerHTML=[['home','⌂','Home'],['trade','♡','Trade'],['mail','✉','Mail'],['history','◷','History'],['settings','⚙','Settings']].map(([p,e,t])=>`<button class="${(page===p||page==='chartDetail'&&chartOrigin===p)?'active':''}" onclick="go('${p}')"><span>${art(p)}</span>${t}</button>`).join('');}
;
async function connect(){
 if(!window.CJ_CONFIG?.projectId)throw Error('Firebase is getting ready. Your records are still in this browser.')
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
const chartPeriods=['1H','4H','1D','1W','1M'],chartLabels={'1H':'1h ','4H':'4h ','1D':'1 day','1W':'1 week','1M':'1 month'}
const chartDate=x=>new Date(x).toLocaleString('en',{timeZone:'Asia/Tokyo'})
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
 const d=dateJ(ms),fmt=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tokyo',year:'numeric',month:'short',day:'numeric',...(p==='1H'||p==='4H'?{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}:{})})
 return p==='1M'?new Intl.DateTimeFormat('en-US',{year:'numeric',month:'long',timeZone:'Asia/Tokyo'}).format(ms):fmt.format(ms)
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
 if(!mini)g+='<text x="6" y="180" class="cg-axis">Volume</text><text x="'+(W-right+4)+'" y="192" class="cg-axis">'+chartNumber(actualMaxVol).replace(/\.000$/,'')+'</text><line x1="6" y1="'+vbottom+'" x2="'+(W-right)+'" y2="'+vbottom+'" class="cg-grid"/>'
 for(let i=0;i<n;i++){
  const a=c[i],cx=x(i),cls=a.empty?'flat':a.close>a.open?'up':a.close<a.open?'down':'flat'
  if(selected===a.at&&!mini)g+='<rect x="'+(cx-dx/2)+'" y="4" width="'+dx+'" height="225" rx="4" class="cg-selection"/>'
  if(!a.empty){
   const w=Math.max(3,Math.min(dx*.55,13)),bodyY=Math.min(y(a.open),y(a.close)),h=Math.max(1.5,Math.abs(y(a.open)-y(a.close)))
   g+='<g class="cg-'+cls+'"><line x1="'+cx+'" x2="'+cx+'" y1="'+y(a.high)+'" y2="'+y(a.low)+'"/><rect x="'+(cx-w/2)+'" y="'+bodyY+'" width="'+w+'" height="'+h+'" rx="1.4"/></g>'
   if(a.court)g+='<circle cx="'+cx+'" cy="'+Math.max(5,y(a.high)-5)+'" r="2.7" class="cg-court"/>'
   if(!mini&&a.volume)g+='<rect x="'+(cx-w/2)+'" y="'+(vbottom-(vbottom-vtop)*a.volume/maxVol)+'" width="'+w+'" height="'+((vbottom-vtop)*a.volume/maxVol)+'" rx="1" class="cg-vol cg-'+cls+'"/>'
  }
  if(!mini&&!a.empty)g+='<rect class="cg-hit" data-candle="'+a.at+'" role="button" tabindex="0" aria-label="'+esc(fullBucket(a.at,p))+' View candle" x="'+(cx-dx/2)+'" y="4" width="'+dx+'" height="225" onclick="pickCandle('+a.at+')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();pickCandle('+a.at+')}" />'
 }
 const marks=mini?[0,n-1]:[0,Math.floor((n-1)/3),Math.floor((n-1)*2/3),n-1]
 for(const i of marks){const xpos=i===0?left:i===n-1?W-right:x(i),anchor=i===0?'start':i===n-1?'end':'middle';g+='<text x="'+xpos+'" y="'+(mini?91:245)+'" text-anchor="'+anchor+'" class="cg-axis">'+axisTime(c[i].at,p)+'</text>'}
 return '<svg class="time-chart '+(mini?'mini':'full')+'" viewBox="0 0 '+W+' '+H+'" '+(mini?'role="img" aria-label="4-hour token prices"':'aria-label="Candlestick prices and volume"')+'>'+g+'</svg>'
}
function compactChart(i){
 const rows=market(i).rows,data=candleWindow(rows,'4H',time(),null,12)
 return candleGraphic(data,'4H',true)
}
function openChart(i){
 if(![0,1].includes(i)||!s?.profiles||busy)return
 if(page!=='chartDetail'&&hasDraft()&&!confirm('Your draft will be lost. Open the chart?'))return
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
 const tabs='<div class="chart-switch" aria-label="Choose a token">'+[0,1].map(j=>'<button class="chart-token '+(j===i?'chosen':'')+'" aria-pressed="'+(j===i)+'" onclick="switchChart('+j+')"><span class="token-dot '+(j?'rose':'blue')+'"></span><b>'+name(j)+'</b><small>'+(j===s.role?'My token':'Partner token')+' · '+sym(j)+'</small></button>').join('')+'</div>'
 const periods='<div class="chart-periods" aria-label="Candle interval">'+chartPeriods.map(p=>'<button aria-pressed="'+(p===chartPeriod)+'" class="'+(p===chartPeriod?'chosen':'')+'" onclick="setChartPeriod(\''+p+'\')">'+p+'</button>').join('')+'</div>'
 const ohlc=selected?'<div class="candle-values">'+[['Open',selected.open],['High',selected.high],['Low',selected.low],['Close',selected.close]].map(([k,v])=>'<div><small>'+k+'</small><b>'+money(v)+'</b></div>').join('')+'</div><div class="vol-summary"><span>Volume <b>'+selected.volume.toLocaleString()+'</b></span><small>BUY '+selected.buy.toLocaleString()+' · SELL '+selected.sell.toLocaleString()+'</small></div>':''
 const records=selected?.events.slice().reverse().map(tradeEntry).join('')||empty('No moments in this interval.')
 return '<div class="detail-heading"><button class="chart-back" onclick="go(chartOrigin)" aria-label="Back">‹</button><h2>Love Chart</h2></div>'+tabs+card('<div class="chart-price-head"><div><small>'+sym(i)+' · Virtual token</small><div class="price">'+money(m.price)+'</div><small class="'+(delta>=0?'up':'down')+'">'+pct(delta)+' · since launch</small></div><span class="pill">'+(i===s.role?'My token':'Partner token')+'</span></div>'+periods+'<div class="chart-caption"><small>'+chartLabels[chartPeriod]+'  candles · Tokyo Time (JST)</small><small>● Love Court</small></div>'+candleGraphic(data,chartPeriod,false,chartSelected)+'<div class="chart-range"><button onclick="chartMove(-1)" '+(!data.earlier?'disabled':'')+'>‹ Earlier</button><small>'+axisTime(data.start,chartPeriod)+' – '+axisTime(data.end,chartPeriod)+'</small><button onclick="chartMove(1)" '+(!data.later?'disabled':'')+'>Later ›</button></div><small class="chart-legend"><span class="legend-up">● Up</span> <span class="legend-down">● Down</span> <span>— Flat</span> · Blank before first trade</small>')+card('<div class="row"><h3>Moments in this interval</h3><div class="chart-arrows"><button aria-label="Previous candle" onclick="shiftCandle(-1)" '+(ix<=0?'disabled':'')+'>‹</button><button aria-label="Next candle" onclick="shiftCandle(1)" '+(ix>=known.length-1?'disabled':'')+'>›</button></div></div><b class="bucket-date">'+(selected?fullBucket(selected.at,chartPeriod):'No records')+'</b>'+ohlc+'<small>Tap a candle to see notes from that interval.</small>'+records)+(i!==s.role?card(btn('Trade this token',"go('trade')",'primary')):'')+card('<div class="row"><h3>All trades</h3><small>'+history.length+' entries</small></div>'+(history.slice(chartPage*20,chartPage*20+20).map(tradeEntry).join('')||empty('No trades yet.'))+(pages>1?'<div class="chart-range"><button onclick="chartHistoryPage(-1)" '+(!chartPage?'disabled':'')+'>‹ Earlier</button><small>'+(chartPage+1)+' / '+pages+'</small><button onclick="chartHistoryPage(1)" '+(chartPage>=pages-1?'disabled':'')+'>Later ›</button></div>':''))
}

;
function memoryFeed(){
 const posts=s.items.filter(x=>x.type==='memory').sort((a,b)=>b.at.localeCompare(a.at))
 return title('memory')+btn('＋ Add a memory',"editMemoryUI('new')",'primary')+
 (posts.map(memoryPost).join('')||card(empty('Save your first memory together.')))
}
function memoryPost(x){
 const id=x.id,likes=x.hearts||[],liked=likes.includes(s.role),list=x.comments||[]
 const by=(v)=>`<div class="mem-by">${avatar(v.actor)}<div><b>${name(v.actor)}</b><small>${date(v.at)}${v.edited?' · Edited '+date(v.edited):''}</small></div></div>`
 const comment=v=>`<div class="mem-comment ${v.parent?'nested':''}">${by(v)}<p>${esc(v.text)}</p><div class="mem-controls">
 ${v.parent?'':btn('Reply',`editMemoryUI('reply','${id}','${v.id}')`)}
 ${v.actor===s.role?btn('Edit',`editMemoryUI('editComment','${id}','${v.id}')`)+btn('Delete',`await removeMemoryUI('${id}','${v.id}')`,'danger'):''}</div></div>`
 return `<article class="card mem-post" id="memory-${id}"><div class="row">${by(x)}
 ${x.actor===s.role?`<details id="menu-${id}"><summary aria-label="Post menu">···</summary>${btn('Edit',`editMemoryUI('editMemory','${id}')`)}${btn('Delete',`await removeMemoryUI('${id}')`,'danger')}</details>`:''}</div>
 <small class="mem-day">${esc(displayDay(x.when))} · Memory</small><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p>
 ${x.photo?`<img class="mem-image" alt="Memory photo" src="${esc(x.photo)}">`:''}
 <div class="mem-actions"><button class="mem-heart" aria-pressed="${liked}" aria-label="${liked?'Unlike':'Love it'}" onclick="act(()=>memorySave('heart',{id:'${id}',on:${!liked}}))"><svg viewBox="0 0 24 24" width="22" aria-hidden="true"><path d="M12 21C-6 9 5 -2 12 6C19 -2 30 9 12 21Z" stroke="currentColor" stroke-width="1.7" fill="${liked?'currentColor':'none'}"/></svg>${likes.length}</button>
 ${btn('Comments '+list.length,`editMemoryUI('comment','${id}')`)}<small>${likes.length?likes.map(name).join(' · ')+'  liked this':''}</small></div>
 ${list.filter(v=>!v.parent).map(v=>comment(v)+list.filter(r=>r.parent===v.id).map(comment).join('')).join('')}
 ${btn('Add a comment',`editMemoryUI('comment','${id}')`,'mem-write')}</article>`
}
async function memorySave(action,p){
 if(!s.linked)throw Error('Connect with your partner first.')
 await send(action,p)
 const dialog=$('editor')
 if(dialog.open)dialog.close()
 await refresh(true)
}
async function removeMemoryUI(id,cid){
 if(confirm(cid?'Delete this comment? Replies will stay.':'This will remove the memory, photo, comments and likes for both of you. Delete it?'))
 await memorySave(cid?'deleteComment':'deleteMemory',cid?{id,cid}:{id})
}
function editMemoryUI(mode,id,cid){
 const x=s.items.find(v=>v.id===id),v=x?.comments?.find(t=>t.id===cid),post=mode==='new'||mode==='editMemory'
 const dialog=$('editor')
 const heading={new:'Add a memory',editMemory:'Edit memory',comment:'Add a comment',reply:'Write a reply',editComment:'Edit comment'}[mode]
 dialog.innerHTML=`<form id="memory-form"><h3 id="editHeading">${heading}</h3>
 ${post?input('mem-title','Title',x?.title||'')+input('mem-when','Memory date',x?.when||kst(),10,'date'):mode==='reply'?`<div class="quote">${name(v.actor)} · ${esc(v.text)}</div>`:''}
 <label for="mem-body">${post?'Story':'Message'}</label><textarea id="mem-body" required maxlength="${post?3000:500}">${esc((post?x?.body:mode==='editComment'?v.text:'')||'')}</textarea>
 ${post?`${x?.photo?`<img class="mem-image" src="${esc(x.photo)}" alt="Current photo"><label class="check"><input id="mem-remove" type="checkbox">Remove photo</label>`:''}<label for="mem-file">${x?.photo?'Replace photo':'Add photo'}</label><input id="mem-file" type="file" accept="image/jpeg,image/png,image/webp">`:''}
 <div class="actions"><button type="button" id="mem-cancel">Cancel</button><button type="submit" class="primary">Save</button></div></form>`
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
   if(!text)throw Error('Enter a message.')
   if(post){
    const data={title:val('mem-title'),when:val('mem-when'),body:text}
    if(!data.title||!data.when)throw Error('Enter a title and date.')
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
const features=[['mail',0,'Love Letter','Send a little love'],['court',0,'Love Court','Ask your friends'],['coupon',0,'Love Coupons','A gift for two'],['capsule',0,'Love Capsule','A letter to the future'],['memory',0,'Love History','Our memories'],['report',0,'Love Report','Weekly report']]
const url=new URL(location.href),params=new URLSearchParams(url.hash.slice(1)),juror=url.searchParams.get('court'),pair=params.get('pair'),invite=params.get('invite'),root=url.origin+url.pathname
let s,page='home',api,account,member,side='BUY',busy=false,version=0,tab=0,offset=0,guest,old,request,prev='',link='',keys={},ready=false
const time=()=>Date.now()+offset,rnd=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>b.toString(16).padStart(2,'0')).join('')
const val=i=>$(i)?.value.trim()||'',input=(i,l,v='',max=80,t='text')=>`<label for="${i}">${l}</label><input id="${i}" type="${t}" maxlength="${max}" value="${esc(v)}">`
const body=(label,n=500)=>`<label for="body">${label}</label><textarea id="body" maxlength="${n}"></textarea>`
const btn=(label,action,cl='')=>`<button class="${cl}" onclick="act(async()=>{${action}})">${label}</button>`
const card=x=>`<section class="card">${x}</section>`,empty=x=>`<div class="empty">${x}</div>`
const title=k=>`<h2 class="sectiontitle">${art(k)}${features.find(f=>f[0]===k)[2]}</h2>`
const homeBtn=btn('Home',"location.replace(location.pathname)")
function problem(e){$('status').textContent=uiError(e)||'Please try again.'}
async function act(f){if(busy)return;busy=true;$('status').textContent='';try{await f()}catch(e){alert(uiError(e))}finally{busy=false}}
async function send(a,p={}){
 const key=JSON.stringify([a,p]);if(key!==prev){request=rnd();prev=key}
 const out=await api(a,{...p,request});prev='';return out
}
async function change(a,p={},dest=page){
 if(!s?.linked&&!['profile','leave'].includes(a))throw Error('Connect with your partner first.')
 await send(a,p);page=dest;await refresh(true);notify('Saved ♡')
}
function market(i){
 const rows=s.trades.filter(t=>t.token===i)
 return {rows,points:[1,...rows.map(t=>t.price)],price:rows.at(-1)?.price??1,hold:10000+rows.reduce((a,t)=>a+(t.caseId?0:t.side==='BUY'?t.qty:-t.qty),0)}
}
function eventRow(t){return `<div class="entry"><b>Love Court · ${sym(t.token)}</b><p>${money(t.before)} → ${money(t.price)} (${pct(t.actual)})</p><small>${chartDate(t.at)} · Automatic price adjustment</small>${btn('View verdict',`go('court');$('case${t.caseId}')?.scrollIntoView()`)}</div>`}
function go(k){page=k;tab=0;render();scrollTo(0,0)}
function hasDraft(){
 return ['note','title','body','me','symbol','start','theme','partner','email','pw','pass'].some(id=>{
  const e=$(id);return e&&(e.tagName==='SELECT'?e.selectedIndex!==Math.max(0,Array.from(e.options).findIndex(o=>o.defaultSelected)):e.value!==e.defaultValue)
 })||!!document.querySelector('#app input[type=file]')?.files?.length
}
function logoHome(){
 if(busy)return
 if((juror||pair&&!s?.profiles||page!=='home')&&hasDraft()&&!confirm('Your draft will be lost. Go home?'))return
 if(juror||pair&&!s?.profiles){if(confirm('Leave this invitation and go home?'))location.replace(root);return}
 if(!s?.profiles&&s?.newUser&&!$('me')){if(hasDraft()&&!confirm('Your draft will be lost. Go home?'))return;render()}
 if(s?.profiles&&page!=='home'){page='home';tab=0;render();const app=$('app');if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)app.animate?.([{opacity:.65,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'ease-out'})}
 window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
}
function render(){
 document.documentElement.classList.toggle('sky',(s?.theme==='sky'||s?.newUser&&s.invitedRole===0)&&!juror)
 $('languageTop').hidden=!!s?.profiles&&!juror
 $('who').hidden=$('nav').hidden=!!juror||!s?.profiles
 if(juror){$('app').innerHTML=guest?trial(guest,true):empty('Checking invitation…');return}
 if(!s?.profiles){$('app').innerHTML=welcome();if(pair&&[0,1].includes(s.invitedRole))selectRole(s.invitedRole);return}
 $('who').textContent=s.profiles[s.role].name;navigation()
 const view={home,capsule:capsuleRoom,memory:memoryFeed,trade:tradeForm,chartDetail:detailChart,history:()=>card('<h3>Trade History</h3>'+ (trades().map(t=>tradeEntry(t)).join('')||empty('No trades yet.'))),court,settings,report,archive}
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
 if(keep&&document.querySelector('main input[type=file]')?.files?.length){$('status').textContent='New activity arrived. Save your photo to refresh.';return}
 render();ready=true
 for(const [i,v,b] of fields)if($(i)&&!['theme','symbol','start','me'].includes(i)){$(i).value=v;$(i).checked=b}
 if(keep){for(const i of opened)if($(i))$(i).open=true;$(focus)?.focus({preventScroll:true});if($('qty'))estimate()}
 }catch(e){
 if(n!==version)return
 if(juror||!ready){$('app').innerHTML=card(`<p>${esc(uiError(e))}</p>${btn('Retry','location.reload()')} ${juror?homeBtn:old?btn('View records on this device',"$('app').innerHTML=archive()"):''}`);guest=null}
 else problem(e)
 }
}
function login(){return `<details id="login"><summary>${member?'Sign out on this device':'Link email or sign in'}</summary>${member?btn('Sign out',"await account('logout')"):input('email','Email','','128','email')+input('pw','Password','','128','password')+`<div class="actions">${s.profiles?btn('Link this account',"await account('link')"):''}${btn('Sign in',"await account('login')")}</div>`}</details>`}
const roleNames=['Chris','Juliet'],roleThemes=['Sky Blue','Rose Pink']
function rolePicker(){
 if(pair)return `<div class="invite-role ${s.invitedRole===1?'rose':'blue'}"><small>Your role</small><b>${roleNames[s.invitedRole]||'Checking'}</b><span>${roleThemes[s.invitedRole]||''}</span></div>`
 return `<fieldset class="role-field"><legend>Who are you?</legend><div class="role-options">${roleNames.map((name,i)=>`<label class="role-choice ${i?'rose':'blue'}"><input type="radio" name="coupleRole" id="role${i}" value="${i}" onchange="selectRole(${i})"><span class="role-face">${roleArt(i)}</span><strong>${name}</strong><span>${i?'Girlfriend':'Boyfriend'}</span><small>${roleThemes[i]}</small></label>`).join('')}</div></fieldset>`
}
function roleArt(i){return i?'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 28C6 11 15 4 24 4s18 7 15 24l3 9H6z" fill="#b96a86"/><circle cx="24" cy="22" r="11" fill="#ffeadc"/><path d="M12 20Q12 7 24 9T36 20Q30 18 26 12Q20 19 12 20" fill="#b96a86"/><path d="M10 44Q11 33 24 33T38 44" fill="#e9a5bb"/><path d="M21 25q3 3 6 0" fill="none" stroke="#a56c6c" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="22" r="12" fill="#ffeadc"/><path d="M12 22Q8 6 23 5Q39 4 37 23L32 16Q26 18 20 13L14 23Z" fill="#6e859b"/><path d="M9 44Q11 33 24 33T39 44" fill="#91bfe2"/><path d="M21 25q3 3 6 0" fill="none" stroke="#a56c6c" stroke-linecap="round"/></svg>'}
function selectRole(i){
 document.documentElement.classList.toggle('sky',i===0)
 if($('me'))$('me').placeholder=roleNames[i]
 if($('partner'))$('partner').placeholder=roleNames[1-i]
}
function introArt(){return `<svg class="intro-art" viewBox="0 0 320 172" role="img" aria-label="Two hearts on a shared chart">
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
function welcome(){return (pair?`<section class="hero welcome invite-welcome">${art('mail')}<div class="eyebrow">OUR LITTLE LOVE MARKET</div><h2>Together, at last.</h2><p>Join your partner using your nickname.</p><small>Track your moments together with virtual points.</small></section>`:`<section class="hero welcome intro"><div class="eyebrow">OUR LITTLE LOVE MARKET</div>${introArt()}<h2>What’s our love<br>worth today?</h2><p>From butterflies and gratitude to hurt feelings.<br>Share how you feel<br>and watch your story unfold on a chart.</p><div class="intro-actions"><span>♡ Share feelings</span><span>↗ Save memories</span></div><small>Just for the two of you. No real money involved.</small></section>`)+card(rolePicker()+input('me','Your nickname · optional',s.name||'',24)+(pair?'':input('partner','Partner nickname · optional','',24))+btn('Start our Love Market','await start()','primary')+login()+(pair?homeBtn:'')+(old?btn('Previous records',"$('app').innerHTML=archive()") :''))}
async function start(){
 const selected=document.querySelector('input[name=coupleRole]:checked'),role=pair?s.invitedRole:selected?Number(selected.value):null
 if(![0,1].includes(role))throw Error('Choose Chris or Juliet first.')
 await send(pair?'join':'start',{name:val('me')||roleNames[role],partner:val('partner')||roleNames[1-role],key:pair,role});location.replace(location.pathname)
}
function share(l){return `<div class="actions">${btn('Copy link',`await copyLink('${l}')`)}${btn('Share',`await shareLink('${l}')`)}</div>`}
async function copyLink(l){try{await navigator.clipboard.writeText(l);notify('Copied')}catch{prompt('Copy this link',l)}}
async function shareLink(l){if(navigator.share)await navigator.share({url:l});else await copyLink(l)}
function banner(){
 if(!s.linked)return `<section class="notice"><b>Invite your partner</b><p>Browse until you connect. Only one person can accept. A new link invalidates the old one.</p>${link?share(link):''}${btn(link?'Replace invitation':'Create 24-hour invite',"link=root+'#pair='+(await send('pair')).key;render()")}</section>`
 const k=s.cases.find(x=>['voting','awaiting_response'].includes(x.status))
 return (k?btn(`Love Court · ${state(k)} <span data-end="${k.end}"></span>`,"go('court')",'primary'):'')+(old?.trades?.length&&!s.trades.length?btn('Restore records before your first trade',"go('archive')",'primary'):'')
}
function execute(){act(()=>change('trade',{side,qty:+val('qty'),note:val('note'),category:categoryKey(val('cat'))}))}
const kst=(n=0)=>new Date(time()+32400000+n*86400000).toISOString().slice(0,10)
function letters(){
 const mail=page==='mail',coupon=page==='coupon',mem=page==='memory'
 let list=s.items.filter(x=>x.type===page).sort((a,b)=>b.at.localeCompare(a.at))
 const expired=x=>!x.used&&x.end<=time()
 const row=x=>`<article class="entry"><small>${name(x.actor)} → ${name(x.to)} · ${date(x.at)}</small><p><b>${esc(x.title)}</b></p><p>${x.locked?'Opens on the scheduled date':esc(x.body)}</p>${x.photo?`<img class="photo" src="${esc(x.photo)}">`:''}${x.when?`<small>${coupon?'Valid until · ':''}${esc(page==='capsule'?date(x.when):displayDay(x.when))}${coupon?' 23:59 KST':''}</small>`:''}${coupon?`<p class="accent">${x.used?'Redeemed · '+date(x.used):expired(x)?'Expired':'Available'}</p>${!x.used&&!expired(x)&&s.role===x.to?btn('Redeem coupon',`if(confirm('Redeem now?')){tab=1;await change('redeem',{id:'${x.id}'})}`):''}`:''}${mail?btn('Reply',"$('title').value='Re: '+this.parentElement.querySelector('b').textContent.slice(0,75);$('body').focus()"):''}</article>`
 const tabs=`<div class="tabs">${['Available coupons','Redeemed coupons'].map((l,i)=>btn(l,`tab=${i};render()`,tab===i?'selected':'')).join('')}</div>`
 const dates=mem?input('when','Memory date',kst(),20,'date')+'<input type="file" id="photo" accept="image/*">':coupon?input('when','Expires · Korea time',kst(30),20,'date')+`<div class="actions">${[7,30,90].map(n=>btn(n+' days',`$('when').value=kst(${n})`)).join('')}</div>`:mail?'':input('when','Open on','',32,'datetime-local')
 return title(page)+(coupon?tabs:'')+card(input('title',coupon?'Coupon name':'Title')+body(coupon?'Details':'Your message',coupon?500:3000)+dates+btn(mail?'Send':coupon?'Create coupon':'Save','await compose()','primary'))+
 card('<h3>'+(mail?'Inbox':coupon?tab?'Redeemed coupons':'Available coupons':'Our entries')+'</h3>'+(list.filter(x=>!coupon||(tab?x.used:!x.used&&!expired(x))).map(row).join('')||empty('Nothing here yet.'))+(coupon&&!tab&&list.some(expired)?'<h3>Expired</h3>'+list.filter(expired).map(row).join(''):''))
}
async function compose(){
 const a=page,p={title:val('title'),body:val('body'),when:val('when')}
 if(a==='capsule')p.when=new Date(p.when).toISOString()
 if(a==='memory')p.photo=await photoData($('photo').files[0])
 tab=0;await change(a,p)
}

const labels=['Chris','Juliet','Draw'],pct=x=>(x>0?'+':'')+x.toFixed(2)+'%',running=k=>['voting','awaiting_response'].includes(k.status)
const state=k=>({awaiting_response:'Awaiting reply',voting:'Voting',declined:'Declined',expired:'Reply expired',cancelled:'Cancelled',insufficient_votes:'Too few votes',resolved:k.winner<0?'Draw':(juror?labels[k.winner]:name(k.winner))+' wins'})[k.status]
const legacyCaution=`<div class="notice">Keep it to everyday disagreements. Leave out names, workplaces, contact details, social handles and links. Do not submit violence, threats, stalking or sexual harm. Only invitees can view after both partners agree.<br>6 invites each · ends after 24 hours or 12 votes. At least 5 votes are needed, even if all come from one side. Including neutral votes, support of 55 / 65 / 75 / 90% or more changes the winner and loser prices by ±0.5 / 1 / 1.5 / 2% respectively.</div>`
const caution=legacyCaution.replace('6 invites each · ends after 24 hours or 12 votes. At least 5 votes are needed, even if all come from one side.','2 invites each · ends immediately at 4 votes. After 24 hours, 3 votes are enough.')
const consent=`<label class="check"><input type="checkbox" id="agree">I agree to share both statements with invitees, the voting rules and price changes up to ±2%.</label>`
function court(){
 const cases=s.cases.slice().sort((a,b)=>b.end-a.end),cur=cases.find(running)
 return title('court')+(cur?trial(cur):card(`<details id="filing"><summary>＋ New case</summary><small>2 cases per 7 days · 24 hours to reply</small>${caution}${input('title','Case title')}${body('What happened?')}${consent}${btn('Submit case',"await change('file',{title:val('title'),body:val('body'),consent:$('agree').checked})",'primary')}</details>`))+
 '<h2 class="sectiontitle">My Cases</h2>'+(cases.filter(k=>!running(k)).map(k=>trial(k)).join('')||empty('No past cases.'))
}
function seats(k){
 return `<h3>My invitations</h3><small>Send one link to each person. Anyone with a forwarded link can view it. Only the first voter can use it. Copies cannot be recalled. Reissue unused links on a new device.</small>${k.seats.map((v,i)=>{
 const key=k.id+i,l=keys[key]
 return `<div class="entry"><div class="row"><b>0${i+1} · ${v==='used'?'Voted':v==='ready'?'Issued':'Open'}</b>${v==='used'?'':btn(v==='ready'?'Reissue':'Invite a friend',`await issue('${k.id}',${i},false)`)}</div>${v==='ready'?(l?share(l):'')+btn('Revoke',`await issue('${k.id}',${i},true)`):''}</div>`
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
 const result=k.counts? [0,2,1].map(i=>{const n=k.total?100*k.counts[i]/k.total:0;return `<div class="row"><b>${i===2?'Draw':who(i)}</b><small>${k.counts[i]} votes · ${n.toFixed(1)}%</small></div><div class="bar"><i style="width:${n}%"></i></div>`}).join('')+k.events.map(e=>`<p>${who(e.token)} · ${money(e.before)} → ${money(e.price)} (${pct(e.actual)})</p>`).join(''):''
 let actions=''
 if(g){
 actions=k.choice!=null?`<b>My choice · ${labels[k.choice]} (Final)</b>${btn('Start our own',"location.replace(location.pathname)",'primary')}`:`<h3>Whose side do you understand better?</h3><small>Do not forward this link. Vote freely, regardless of who invited you. Your vote affects virtual token prices.</small><div class="tabs">${[0,2,1].map(i=>btn(i===2?'I understand both sides':labels[i],`await vote(${i})`)).join('')}</div>`
 }else{
 if(wait&&k.by!==s.role)actions=(k.capacity===4?caution:legacyCaution)+body('My side')+consent+btn('Accept and start voting',`await change('answer',{id:'${k.id}',body:val('body'),consent:$('agree').checked})`,'primary')+btn('Decline',`await change('decline',${ref})`)
 if(k.status==='voting')actions=seats(k)
 if(live&&k.status==='voting')actions+='<small>Individual votes stay private.</small>'; if(!live&&k.events.length)actions+=btn('View chart',"go('home')")
 if(k.visible||wait&&k.by===s.role)actions+=btn(wait?'Cancel case':'Stop sharing',`if(confirm('${live?'Cancel this case?':'Block outside access and keep the result?'}'))await change('withdraw',${ref})`,'danger')
 }
 return `<section class="card" id="case${k.id}">${nameplate}${text}${!wait?'Votes '+k.total+' / '+(k.capacity||12)+' · minimum  '+(k.capacity===4?3:5)+' votes':''}${result}${actions}<div class="actions">${btn('Report',`await flag('${k.id}')`)}</div></section>`
}
async function vote(i){if(confirm(labels[i]+'  — confirm your choice? You cannot change it after submission.')){await send('vote',{id:juror,key:invite,choice:i});await refresh(true)}}
async function flag(id){const reason=prompt('Why are you reporting this.');if(reason){await send(juror?'flag':'flagMember',{id,key:invite,reason});notify('Report received.')}}
function tick(){document.querySelectorAll('[data-end]').forEach(el=>{let n=Math.ceil((+el.dataset.end-time())/1000);el.textContent=n<=0?'Closing':Math.floor(n/3600)+'h  '+Math.floor(n%3600/60)+'m  '+n%60+'s left'})}
function settings(){
 const p=s.profiles[s.role]
 return card(languageMenu())+card(`<h3>My profile</h3><small>My role · ${roleNames[s.role]}</small>${input('me','Nickname',p.name,24)}${input('symbol','Token symbol',p.symbol,8)}<label>Profile photo</label><input id="photo" type="file" accept="image/*">${input('start','Together since',s.start,12,'date')}<label>Color theme</label><select id="theme"><option value="sky">Sky Blue</option><option value="rose" ${s.theme==='rose'?'selected':''}>Rose Pink</option></select>${btn('Save','await profile()','primary')}${login()}<small>Link your email before clearing browser data or changing phones.</small>`)+card(`<h3>Manage records</h3>${input('pass','Backup password · 8+ characters','',128,'password')}${btn('Export encrypted records','await exportData()')}${btn('Earlier device records',"go('archive')")}<div class="actions">${btn('Disconnect',`if(confirm('You will both lose access to this space. Open cases will also be cancelled. Have you backed up your records?'))await change('leave',{},'home')`,'danger')}</div>`)
}
async function profile(){const p={name:val('me'),symbol:val('symbol'),theme:val('theme'),start:val('start'),photo:await photoData($('photo').files[0])||s.profiles[s.role].photo};await change('profile',p,'home')}
function archive(){
 const items=old?.items||[],rows=old?.trades||[]
 return card(`<h3>Local v3 archive</h3><small>Old account identities cannot be verified. Letters, coupons, photos, cases and promises stay on this device. Only v3 backups can be imported.</small>${input('pass','Old backup password','',128,'password')}<input id="file" type="file" accept=".json">${btn('v3 Open backup','await importOld()')}${old?btn('v3 Export original','await exportData(old)'):''}<p>Trades ${rows.length} · Other entries ${items.length} entries</p>${s?.linked&&rows.length&&!s.trades.length?btn('Restore trades for this couple',"await restore()",'primary'):''}${homeBtn}${[...rows,...items].map(x=>`<details><summary>${esc(x.title||categoryLabel(x.category))} · ${date(x.at)}</summary><p>${esc(x.note||x.body)}</p>${(x.replies||[]).map(r=>esc(r.text)).join('<br>')}${/^data:image\/jpeg;base64,/.test(x.photo)?`<img class="photo" src="${esc(x.photo)}">`:''}</details>`).join('')}`)
}
async function importOld(){
 const o=JSON.parse(await $('file').files[0].text()),d=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(o.iv)},await key($('pass').value,un64(o.salt)),un64(o.data))))
 if(d.version!==1||!Array.isArray(d.trades)||!Array.isArray(d.items))throw Error('v3 backup could not be read.')
 const merge=(a,b)=>[...new Map([...b,...a].map(x=>[x.id,x])).values()]
 old=old?{...old,trades:merge(old.trades,d.trades),items:merge(old.items,d.items)}:d
 $('app').innerHTML=archive()
}
async function restore(){
 if(!confirm('Have you opened both v3 backups? Chris and Juliet keep their roles. Standard trade notes will be shared. Secret trade reasons are excluded. You can only restore once.'))return
 const rows=old.trades.slice().sort((a,b)=>a.at.localeCompare(b.at)||a.id.localeCompare(b.id)).map(x=>({...x,note:x.reveal?'Private':x.note}))
 await change('restore',{rows},'home')
}
try{old=JSON.parse(localStorage.getItem('cj-love-v1'))}catch{}
setInterval(tick,1000)
let lastChartMinute=-1
setInterval(()=>{const minute=Math.floor(time()/60000);if(page==='home'&&s?.profiles&&!document.hidden&&!busy&&minute!==lastChartMinute){lastChartMinute=minute;render()}else if(page==='chartDetail'&&s?.profiles&&!document.hidden&&!busy&&minute!==lastChartMinute){lastChartMinute=minute;renderChartOnly()}},15000)
setInterval(()=>{if(!document.hidden&&api&&(juror||page==='coupon'))refresh()},15000)
window.addEventListener('online',()=>refresh(true))
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js')
if(/secret|peace/i.test(url.searchParams.get('page')||url.hash.split('=')[0]))$('app').innerHTML=card('This feature has been retired.'+homeBtn)
else connect().catch(e=>{$('app').innerHTML=card(esc(uiError(e))+'<br>'+btn('Retry','location.reload()')+(old?btn('View old records', "$('app').innerHTML=archive()") :''))})

