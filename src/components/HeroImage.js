import React from "react";
import HomeHeroImage from "./images/header-imgs/A_Dream_Above_The_Clouds.png";

function HeroImage() {
  return (
    <div className="hero-section">
      <div className="hero-image-frame">
        <img className="hero-section-image" src={HomeHeroImage} alt="" />
      </div>
      <h1 className="hero-title">Kirby's Corner</h1>
    </div>
  );
}

export default HeroImage;
