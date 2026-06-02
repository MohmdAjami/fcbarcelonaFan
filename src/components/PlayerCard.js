import React from 'react';

function PlayerCard({ player }) {
  return (
    <div className="player-card">
      <div className="player-img">
        <img 
          src={`https://placehold.co/300x300/${player.imgColor}/FFD700?text=${player.name.split(' ')[0]}`} 
          alt={player.name} 
        />
      </div>
      <div className="player-info">
        <h3>{player.name}</h3>
        <p className="player-number">{player.number}</p>
        <p className="player-position">{player.position}</p>
        <p className="player-years">{player.years}</p>
        <p className="player-stats">{player.stats}</p>
      </div>
    </div>
  );
}

export default PlayerCard;