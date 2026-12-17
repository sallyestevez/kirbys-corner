import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

// components
import FeaturedCharacters from "../../components/character-components/FeaturedCharacters";

// images
import GamesHeroImage from "../../components/images/header-imgs/Robobot_Memories.png";
import Haltmann from "../../components/images/planet-robobot-imgs/Haltmann.png";
import Susie from "../../components/images/planet-robobot-imgs/Susie.png";
import StarDream from "../../components/images/planet-robobot-imgs/Star_Dream.png";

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
        <div className="featured-characters-section">
          <h3 className="featured-characters-title">Featured Characters</h3>
          <FeaturedCharacters
            character_id={"haltmann"}
            character_img={Haltmann}
            character_img_alt={"Haltmann from Kirby: Planet Robobot"}
            character_name={"Haltmann"}
          />
          <FeaturedCharacters
            character_id={"susie"}
            character_img={Susie}
            character_img_alt={"Susie from Kirby: Planet Robobot"}
            character_name={"Susie"}
          />
          <FeaturedCharacters
            character_id={"star-dream"}
            character_img={StarDream}
            character_img_alt={"Star Dream from Kirby: Planet Robobot"}
            character_name={"Star Dream"}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default PlanetRobobot;
