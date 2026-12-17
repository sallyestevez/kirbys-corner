import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import KirbyGames from "../../components/KirbyGames";
import GameData from "../../components/game-components/GameData";

// images
import GamesHeroImage from "../../components/images/header-imgs/Chasing_Our_Dreams.png";

function Games() {
  return (
    <>
      <Header />
      <main className="page-wrapper">
        <div className="hero-section">
          <div className="hero-image-frame">
            <img className="hero-section-image" src={GamesHeroImage} alt="" />
          </div>
          <h1 className="hero-title">Kirby Games</h1>
        </div>
        <div className="kirby-games-section">
          <KirbyGames item={GameData} />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Games;
