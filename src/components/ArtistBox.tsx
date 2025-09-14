import React from "react";

type ArtistBoxProps = {
  name: string;
  imageUrl: string;
};

const ArtistBox = ({ name, imageUrl }: ArtistBoxProps) => {
  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.style.background = "#eee";
    event.currentTarget.src =
      "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
  };

  return (
    <div className="artist-card">
      <img
        src={imageUrl}
        alt={name}
        className="artist-image"
        onError={handleImageError}
      />
      <div className="artist-name">{name}</div>
    </div>
  );
};

export default ArtistBox;
