function sendTrelloTest(board, card, report) {
  const local = 'http://127.0.0.1:47831';
  const id = crypto.randomUUID();
  let popup, timer;
  const stop=()=>{clearTimeout(timer);window.removeEventListener('message',read);};
  const read=e=>{
    if(e.origin!==local || e.source!==popup || !e.data) return;
    if(e.data.kind==='asistan-test-ready'){
      popup.postMessage({kind:'asistan-test-request',id,board,card},local);
    } else if(e.data.kind==='asistan-test-result' && e.data.id===id){
      stop();report(e.data.answer || e.data.error || 'Sonuc yok.');
    }
  };
  window.addEventListener('message',read);
  popup=window.open(local+'/test','_blank','popup,width=550,height=310');
  if(!popup){stop();report('Chrome bu test penceresini acamadi.');return;}
  timer=setTimeout(()=>{stop();report('Yerel test zaman asimina ugradi.');},180000);
}