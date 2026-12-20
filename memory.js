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
 <small class="mem-day">${esc(x.when)}의 추억</small><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p>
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
