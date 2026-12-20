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
