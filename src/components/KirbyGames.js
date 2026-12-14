import React from "react";
import LearnMoreButton from "./LearnMoreButton";

function KirbyGame({ item }) {
  return (
    <div className="kirby-game-section">
      {item.map((game) => {
        return (
          <div className="kirby-game" key={game.id}>
            <div className="kirby-game-image">
              <img src={game.image} alt={game.alt} loading="lazy" />
            </div>
            <div className="game-text">
              <h3 className="game-title">{game.title}</h3>
              <p>{game.tagline}</p>
              <LearnMoreButton to={`/games/${game.id}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default KirbyGame;
