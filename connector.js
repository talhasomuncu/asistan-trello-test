'use strict';
const button = async t => {
  const board = await t.board('name');
  if (board.name !== 'Asistan Test') return [];
  return [{text:'Asistan Test', callback: async t => {
    const current = await t.board('name');
    if (current.name === 'Asistan Test') return t.boardBar({url:'./panel.html', title:'Asistan Test', height:220, resizable:true});
  }}];
};
window.TrelloPowerUp.initialize({'board-buttons':button});