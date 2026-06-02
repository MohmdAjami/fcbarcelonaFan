import React from 'react';
import PlayerCard from '../components/PlayerCard';

const players = [
  { id: 1, name: 'Lionel Messi', number: '#10', position: 'Forward', years: '2004 – 2021', stats: '778 appearances · 672 goals\n6 Ballon d\'Or (at Barça)\n10 La Liga titles · 4 UCL titles', imgColor: 'A50044' },
  { id: 2, name: 'Xavi Hernández', number: '#6', position: 'Midfielder', years: '1998 – 2015', stats: '767 appearances · 85 goals\nMaster of midfield control\n8 La Liga titles · 4 UCL titles', imgColor: '004D98' },
  { id: 3, name: 'Andrés Iniesta', number: '#8', position: 'Midfielder', years: '2002 – 2018', stats: '674 appearances · 57 goals\n2010 World Cup winner\n9 La Liga titles · 4 UCL titles', imgColor: 'A50044' },
  { id: 4, name: 'Carles Puyol', number: '#5', position: 'Defender (Captain)', years: '1999 – 2014', stats: '593 appearances · 18 goals\nLegendary captain and leader\n6 La Liga titles · 3 UCL titles', imgColor: '004D98' },
];

function PlayersPage() {
  return (
    <div className="container">
      <h2 className="page-title">Legendary Players</h2>
      <p className="page-intro">These icons shaped the history of FC Barcelona with their extraordinary talent and dedication.</p>
      <div className="player-cards">
        {players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
}

export default PlayersPage;