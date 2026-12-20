// The server assigns each capsule a random SHA-256 ID. Using its prefix gives
// both partners the same palette, even on another device or after a reload.
const capsuleColors=[
 ['#ffd2e0','#ee799e','#ad436e'],['#d9edff','#7cb6eb','#426fa9'],
 ['#ece0ff','#b59ae6','#7755ab'],['#fff0c8','#f3ba55','#ae6929'],
 ['#cdf6e8','#63c9ae','#328575'],['#ffe1ce','#f79577','#b45741'],
 ['#ffdbef','#e48ec7','#a74a91'],['#dbe2ff','#91a2ea','#535fa4']
]
function capsulePalette(id){return capsuleColors[(parseInt(id.slice(0,8),16)>>>0)%capsuleColors.length]}
function capsulePicture(id,opened,key){
 const [light,mid,dark]=capsulePalette(id),uid='pod'+key
 const heart='<path d="M0 9C-20 -3 -7 -15 0 -7C7 -15 20 -3 0 9Z" fill="'+dark+'"/>'
 const lid=`<g><path d="M-24 0V-15A24 24 0 0 1 24 -15V0Z" fill="url(#${uid}lid)" stroke="${dark}" stroke-width="1.3"/><path d="M-16 -17Q-15 -27 -6 -31" stroke="white" opacity=".78" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-23 -5H23" stroke="white" opacity=".45" stroke-width="2"/></g>`
 const base=`<path d="M-24 0V16A24 24 0 0 0 24 16V0Z" fill="url(#${uid}base)" stroke="${dark}" stroke-width="1.3"/><path d="M-17 9V15" stroke="white" stroke-width="4" stroke-linecap="round"/>`
 return `<svg class="pod-art" viewBox="0 0 140 108" aria-hidden="true">
 <defs><linearGradient id="${uid}lid" x2="1" y2=".25"><stop stop-color="${mid}"/><stop offset=".3" stop-color="${light}"/><stop offset=".85" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
 <linearGradient id="${uid}base" x2="1" y2=".2"><stop stop-color="${light}"/><stop offset=".4" stop-color="#fffdf9"/><stop offset="1" stop-color="${light}"/></linearGradient></defs>
 <ellipse cx="70" cy="96" rx="40" ry="5" fill="${dark}" opacity=".12"/>
 <g fill="${mid}"><path d="M23 26l2 7 6 2-6 2-2 7-2-7-6-2 6-2zM116 48l1.6 5 5 2-5 1.5-1.6 6-2-6-5-1.5 5-2Z"/><circle cx="105" cy="24" r="2.3"/></g>
 ${opened?`<g transform="translate(96 81) rotate(54) scale(.82)">${lid}<ellipse rx="24" ry="5" fill="${dark}"/><ellipse rx="20" ry="3" fill="${light}"/></g>
 <g transform="translate(51 55)">${base}<ellipse rx="24" ry="6" fill="${dark}"/>
 <g transform="rotate(-9)"><rect x="-18" y="-33" width="36" height="36" rx="4" fill="#fffdf7" stroke="${mid}" stroke-width="1.5"/><path d="M-11 -10H11M-11 -5H6" stroke="${mid}" stroke-width="2" stroke-linecap="round"/><g transform="translate(0 -21) scale(.64)">${heart}</g></g>
 <path d="M-24 0Q0 12 24 0" fill="none" stroke="${mid}" stroke-width="3"/></g>`:`<g transform="translate(70 52) rotate(34)">${base}${lid}<rect x="-25" y="-2" width="50" height="5" rx="2.5" fill="${light}" stroke="${dark}" stroke-width="1.2"/><g transform="translate(0 17) scale(.72)">${heart}</g></g>`}
 </svg>`
}
function capsuleDate(x){
 return new Intl.DateTimeFormat(uiLang,{year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(x.when))
}
function capsuleOpen(x){return x.locked===false&&Date.parse(x.when)<=time()}
function capsuleRoom(){
 const all=s.items.filter(x=>x.type==='capsule').sort((a,b)=>b.at.localeCompare(a.at))
 const create=loc('캡슐 만들기','Create capsule','カプセルを作る')
 const cards=all.map((x,i)=>{
  const open=capsuleOpen(x),waiting=!open&&Date.parse(x.when)<=time(),[light,mid,dark]=capsulePalette(x.id)
  const status=open?loc('메시지 읽기','Read message','手紙を読む'):waiting?loc('열리는 중…','Opening…','開封中…'):loc('공개 예정','Sealed','開封待ち')
  return `<button type="button" class="pod-card ${open?'pod-open':''}" style="--pod-light:${light};--pod-ink:${dark}" data-id="${esc(x.id)}" onclick="readCapsule(this.dataset.id)" ${!open?'disabled':''}>${capsulePicture(x.id,open,i)}<strong>${esc(x.title)}</strong><small>${name(x.actor)}</small><time datetime="${esc(x.when)}">${capsuleDate(x)}</time><span>${status}${open?' ›':''}</span></button>`
 }).join('')
 return title('capsule')+card(input('title',loc('제목','Title','タイトル'))+body(loc('미래에 전할 메시지','Message for the future','未来へ届けるメッセージ'),3000)+input('when',loc('공개 날짜와 시간','Open date and time','開封日時'),'',32,'datetime-local')+btn(create,'await makeCapsule()','primary'))+
 `<section id="podShelf"><h3>${loc('우리의 캡슐','Our capsules','ふたりのカプセル')} <small>${all.length}</small></h3>${all.length?'<div class="pod-grid">'+cards+'</div>':empty(loc('첫 캡슐에 미래의 우리에게 보낼 편지를 담아 보세요.','Write a letter to your future selves.','未来のふたりに手紙を書いてみよう。'))}</section>`
}
async function makeCapsule(){
 const when=new Date(val('when'))
 if(!val('title')||!val('body'))throw Error(loc('제목과 메시지를 입력해 주세요.','Enter a title and message.','タイトルとメッセージを入力してください。'))
 if(!Number.isFinite(+when)||+when<=time())throw Error(loc('현재보다 늦은 공개 시간을 선택해 주세요.','Choose a time in the future.','未来の開封日時を選んでください。'))
 await change('capsule',{title:val('title'),body:val('body'),when:when.toISOString()})
 $('podShelf')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})
}
function readCapsule(id){
 const x=s?.items?.find(t=>t.type==='capsule'&&t.id===id)
 if(!x||!capsuleOpen(x)||page!=='capsule')return
 const box=$('podLetter')
 box.innerHTML=`<div style="--pod-light:${capsulePalette(x.id)[0]}">${capsulePicture(x.id,true,'letter')}<h3 id="podTitle">${esc(x.title)}</h3><small>${name(x.actor)} → ${name(x.to)} · ${capsuleDate(x)}</small><p>${esc(x.body)}</p><button class="primary" onclick="this.closest('dialog').close()">${loc('닫기','Close','閉じる')}</button></div>`
 box.onclose=()=>box.replaceChildren()
 box.showModal()
}
let nextPodCheck=0
function checkCapsules(){
 if(page!=='capsule'||!s?.profiles||busy||document.hidden||!api||Date.now()<nextPodCheck)return
 if(s.items.some(x=>x.type==='capsule'&&x.locked&&Date.parse(x.when)<=time())){
  nextPodCheck=Date.now()+30000
  refresh()
 }
}
setInterval(checkCapsules,5000)
document.addEventListener('visibilitychange',checkCapsules)
