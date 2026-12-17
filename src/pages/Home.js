import React from "react";

// components
import Header from "../components/Header";
import Footer from "../components/Footer";
import LearnMoreButton from "../components/LearnMoreButton";
import FeaturedGame from "../components/FeaturedGame";
import GameData from "../components/game-components/GameData";

// images
import HeroImage from "../components/HeroImage";
import KirbyImgHome from "../components/images/kirby-imgs/Kirby.png";

function Home() {
  return (
    <>
      <Header />
      <main className="page-wrapper">
        <HeroImage />
        <div className="meet-kirby-section">
          <div className="meet-kirby">
            <div className="meet-kirby-image">
              <img src={KirbyImgHome} alt="It's Kirby!" loading="lazy" />
            </div>
            <div className="meet-kirby-text">
              <h1 className="meet-kirby-title">Meet Kirby</h1>
              <p className="meet-kirby-blurb">
                He's pink. He's round. And he's puffy. He's been on countless
                adventures, and he's saved his planet, Pop Star, tons of times,
                too. He can inhale enemies and gain their powers. He's been
                around for over thirty years and is loved by all. His games are
                so sweet that he'll give you a sugar rush. And he's so cute that
                you can't help but smile.
              </p>
              <LearnMoreButton />
            </div>
          </div>
        </div>
        <h1 className="featured-game-section-title">Featured Games</h1>
        <FeaturedGame item={GameData} />
      </main>
      <Footer />
    </>
  );
}

export default Home;
