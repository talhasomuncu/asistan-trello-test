'use strict';
(async () => {
  const status = document.getElementById('status');
  try {
    if (window.parent === window) throw new Error('outside Trello');
    const t = window.TrelloPowerUp.iframe();
    const board = await t.board('id', 'name');
    if (board.name !== 'Asistan Test') {
      status.textContent = 'Bu deneme yalnızca Asistan Test panosunda çalışır.';
      return;
    }
    const cards = await t.cards('name');
    if (cards.length !== 1) {
      status.textContent = 'Bu deneme için panoda tam bir örnek kart olmalı.';
      return;
    }
    status.textContent = 'Örnek kart okundu: ' + cards[0].name;
    const button = document.getElementById('local-test');
    const answer = document.getElementById('answer');
    button.hidden = false;
    button.onclick = () => {
      button.disabled = true;
      answer.textContent = 'Yerel onay penceresi bekleniyor…';
      sendTrelloTest(board.id, cards[0].name, text => {
        answer.textContent = text;
        button.disabled = false;
      });
    };
  } catch {
    status.textContent = 'Trello bağlamı yok. Paneli Asistan Test panosundaki düğmeyle aç.';
  }
})();