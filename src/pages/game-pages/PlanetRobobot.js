import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

// images
import GamesHeroImage from "../../components/images/Robobot_Memories.png";

function PlanetRobobot() {
  return (
    <>
      <Header />
      <main className="page-wrapper">
        <div className="hero-section">
          <div className="hero-image-frame">
            <img className="hero-section-image" src={GamesHeroImage} alt="" />
          </div>
          <h1 className="hero-title">Kirby: Planet Robobot</h1>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default PlanetRobobot;
