import React from "react";

function FeaturedCharacters({
  character_id,
  character_img,
  character_img_alt,
  character_name,
}) {
  return (
    <div className="featured-character" key={character_id}>
      <img
        className="featured-character-image"
        src={character_img}
        alt={character_img_alt}
        loading="lazy"
      />
      <h3 className="character-name">{character_name}</h3>
    </div>
  );
}

export default FeaturedCharacters;
