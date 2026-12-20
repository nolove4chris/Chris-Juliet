const languageCodes=['ko','en','ja']
function detectLanguage(){
 let saved
 try{saved=localStorage.getItem('cj-language')}catch{}
 if(languageCodes.includes(saved))return saved
 const preferred=(navigator.languages?.[0]||navigator.language||'en').toLowerCase().split('-')[0]
 return languageCodes.includes(preferred)?preferred:'en'
}
const uiLang=detectLanguage(),li=languageCodes.indexOf(uiLang),loc=(...v)=>v[li]
document.documentElement.lang=uiLang
function languageMenu(){
 return '<label class="language-setting">'+loc('언어','Language','言語')+'<select onchange="setLanguage(this)">'+languageCodes.map((code,i)=>'<option value="'+code+'" '+(uiLang===code?'selected':'')+'>'+['한국어','English','日本語'][i]+'</option>').join('')+'</select></label>'
}
function setLanguage(el){
 if(!languageCodes.includes(el.value)||el.value===uiLang)return
 if(typeof hasDraft==='function'&&hasDraft()&&!confirm(loc('언어를 바꾸면 저장하지 않은 내용이 사라져요. 계속할까요?','Changing language will discard unsaved changes. Continue?','未保存の内容は失われます。言語を変更しますか？'))){el.value=uiLang;return}
 try{localStorage.setItem('cj-language',el.value)}catch{el.value=uiLang;alert(loc('브라우저 저장 권한을 확인해 주세요.','Allow browser storage to save your language.','ブラウザの保存設定を確認してください。'));return}
 location.reload()
}
function uiError(e){
 const msg=e.message||''
 const code=e.code||''
 if(code.startsWith('auth/')){
 if(code==='auth/email-already-in-use')return loc('이미 사용 중인 이메일이에요.','That email is already in use.','このメールアドレスは使用中です。')
 if(code==='auth/weak-password')return loc('더 긴 비밀번호를 입력해 주세요.','Choose a longer password.','もっと長いパスワードを入力してください。')
 if(code==='auth/network-request-failed')return loc('네트워크 연결을 확인해 주세요.','Check your connection.','通信環境を確認してください。')
 return loc('인증에 실패했어요. 이메일과 비밀번호를 확인해 주세요.','Sign-in failed. Check your email and password.','認証できませんでした。メールアドレスとパスワードをご確認ください。')+' ('+code+')'
 }
 if(li===0)return msg
 const messages=[
 ['이미 연결된 계정','This account is already connected.','すでに連携済みのアカウントです。'],
 ['초대장','This invitation is expired or has already been used.','招待は期限切れか使用済みです。'],
 ['초대권','This invitation is no longer available.','この招待は利用できません。'],
 ['투표했','You already voted or voting has closed.','投票済み、または投票が終了しています。'],
 ['재판이에요','This case is closed or no longer shared.','この案件は終了または公開停止されています。'],
 ['연인과','Connect with your partner first.','先にパートナーとつながってください。'],
 ['작성자만','Only the author can make changes.','変更できるのは投稿者だけです。'],
 ['댓글과 답글','Up to 200 comments and replies per post.','コメントと返信は合計200件までです。'],
 ['내 댓글','You can only edit your own comments.','自分のコメントのみ変更できます。'],
 ['원래 댓글','The original comment was deleted.','元のコメントは削除されました。'],
 ['수정된 글','This post changed. Reopen it to edit.','投稿が更新されました。開き直してください。'],
 ['찾을 수 없는 추억','This memory is no longer available.','この思い出は見つかりません。'],
 ['JPEG','Choose a smaller JPEG photo.','小さいJPEG画像を選んでください。'],
 ['용량','Reduce the photo or comment size.','画像やコメントのサイズを小さくしてください。'],
 ['글자 수','Check text lengths and required fields.','文字数と必須項目をご確認ください。'],
 ['보유량','Check your token balance.','保有数をご確認ください。'],
 ['유효기간','Check the expiration date.','有効期限をご確認ください。'],
 ['쿠폰','This coupon is unavailable.','このクーポンは利用できません。'],
 ['첫 거래','Restore once before trading, up to 400 records.','初取引前に一度だけ、最大400件まで復元できます。'],
 ['개인정보','Remove personal details, links and serious incidents.','個人情報・リンク・深刻な被害の内容を除いてください。'],
 ['최근 7일','One active case at a time, up to two in seven days.','進行中は1件まで、7日間で合計2件までです。'],
 ['마감','Voting is closing or has ended.','集計中または投票終了です。'],
 ['날짜','Check the date.','日付をご確認ください。'],
 ['링크','Invalid link.','無効なリンクです。'],
 ['권한','Access denied or request expired.','権限がないかリクエストが期限切れです。'],
 ['로그인','Sign in first.','ログインしてください。']
 ]
 return messages.find(row=>msg.includes(row[0]))?.[li]||(/[가-힣]/.test(msg)||code.startsWith('functions/')?loc('다시 시도해 주세요.','Please check your entries and try again.','入力内容を確認して再度お試しください。'):msg)
}
document.getElementById('languageTop').innerHTML=languageMenu()
document.querySelector('#app .empty').textContent=loc('우리의 거래소를 열고 있어요…','Opening your Love Market…','ふたりの取引所を開いています…')
document.getElementById('brandHome').ariaLabel=loc('Chris & Juliet 홈','Chris & Juliet home','Chris & Juliet ホーム')
const bundle=document.createElement('script')
bundle.src='./ui-'+uiLang+'.js?v=4.4'
bundle.onerror=()=>{document.getElementById('app').textContent=loc('언어 파일을 불러올 수 없어요. 새로고침해 주세요.','Could not load the language file. Please refresh.','言語ファイルを読み込めません。再読み込みしてください。')}
document.body.appendChild(bundle)
function displayDay(value){return /^\d{4}-\d{2}-\d{2}$/.test(value)?new Date(value+'T00:00:00Z').toLocaleDateString(uiLang,{timeZone:'UTC'}):value}
