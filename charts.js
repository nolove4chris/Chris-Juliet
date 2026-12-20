// V4.2 — time buckets from real persisted trade timestamps. No synthetic trades.
const chartPeriods=['1H','4H','1D','1W','1M'],chartLabels={'1H':'1시간','4H':'4시간','1D':'1일','1W':'1주일','1M':'1개월'}
const CHOUR=3600000,CDAY=24*CHOUR,CKST=9*CHOUR
function bucketStart(ms,p){
 const d=new Date(ms+CKST)
 if(p==='1M')return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),1)-CKST
 if(p==='1W'){d.setUTCHours(0,0,0,0);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return +d-CKST}
 const step=p==='1H'?CHOUR:p==='4H'?4*CHOUR:CDAY
 return Math.floor((ms+CKST)/step)*step-CKST
}
function bucketShift(ms,p,n){
 if(p==='1M'){const d=new Date(ms+CKST);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)-CKST}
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
const dateK=ms=>new Date(ms+CKST)
function axisTime(ms,p){
 const d=dateK(ms),m=d.getUTCMonth()+1,day=d.getUTCDate(),h=String(d.getUTCHours()).padStart(2,'0')
 return p==='1H'||p==='4H'?m+'/'+day+' '+h+':00':p==='1M'?String(d.getUTCFullYear()).slice(-2)+'.'+m:m+'/'+day
}
function fullBucket(ms,p){
 const d=dateK(ms),fmt=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'short',day:'numeric',...(p==='1H'||p==='4H'?{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}:{})})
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
 return '<div class="detail-heading"><button class="chart-back" onclick="go(chartOrigin)" aria-label="이전 화면">‹</button><h2>Love Chart</h2></div>'+tabs+card('<div class="chart-price-head"><div><small>'+sym(i)+' · 가상 토큰</small><div class="price">'+money(m.price)+'</div><small class="'+(delta>=0?'up':'down')+'">'+pct(delta)+' · IPO 대비</small></div><span class="pill">'+(i===s.role?'내 토큰':'연인의 토큰')+'</span></div>'+periods+'<div class="chart-caption"><small>'+chartLabels[chartPeriod]+' 봉 · KST (UTC+9)</small><small>● Love Court</small></div>'+candleGraphic(data,chartPeriod,false,chartSelected)+'<div class="chart-range"><button onclick="chartMove(-1)" '+(!data.earlier?'disabled':'')+'>‹ 이전</button><small>'+axisTime(data.start,chartPeriod)+' – '+axisTime(data.end,chartPeriod)+'</small><button onclick="chartMove(1)" '+(!data.later?'disabled':'')+'>다음 ›</button></div><small class="chart-legend"><span class="legend-up">● 상승</span> <span class="legend-down">● 하락</span> <span>— 변동 없음</span> · 빈 구간은 거래 전</small>')+card('<div class="row"><h3>이 시간의 마음</h3><div class="chart-arrows"><button aria-label="이전 캔들" onclick="shiftCandle(-1)" '+(ix<=0?'disabled':'')+'>‹</button><button aria-label="다음 캔들" onclick="shiftCandle(1)" '+(ix>=known.length-1?'disabled':'')+'>›</button></div></div><b class="bucket-date">'+(selected?fullBucket(selected.at,chartPeriod):'기록 없음')+'</b>'+ohlc+'<small>캔들을 터치하면 해당 시간의 Note를 확인할 수 있어요.</small>'+records)+(i!==s.role?card(btn('이 토큰 거래하기',"go('trade')",'primary')):'')+card('<div class="row"><h3>전체 거래 기록</h3><small>'+history.length+'건</small></div>'+(history.slice(chartPage*20,chartPage*20+20).map(tradeEntry).join('')||empty('아직 거래가 없어요.'))+(pages>1?'<div class="chart-range"><button onclick="chartHistoryPage(-1)" '+(!chartPage?'disabled':'')+'>‹ 이전</button><small>'+(chartPage+1)+' / '+pages+'</small><button onclick="chartHistoryPage(1)" '+(chartPage>=pages-1?'disabled':'')+'>다음 ›</button></div>':''))
}
