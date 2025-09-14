import React from "react";

type TrackCardProps = {
  name: string;
  artist: string;
  imageUrl: string;
};

const TrackCard = ({ name, artist, imageUrl }: TrackCardProps) => {
  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.style.background = "#eee";
    event.currentTarget.src =
      "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
  };

  return (
    <div className="track-card">
      <img
        src={imageUrl}
        alt={name}
        className="track-image"
        onError={handleImageError}
      />
      <div className="track-info">
        <div className="track-title">{name}</div>
        <div className="track-artist">{artist || "Unknown artist"}</div>
      </div>
    </div>
  );
};

export default TrackCard;
