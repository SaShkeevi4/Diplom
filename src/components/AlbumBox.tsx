import React, { FC } from "react";

type AlbumBoxProps = {
  name: string;
  artist: string;
  imageUrl: string;
};

const AlbumBox: FC<AlbumBoxProps> = (props) => {
  const { name, artist, imageUrl } = props;

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.style.background = "#eee";
    event.currentTarget.src =
      "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
  };

  return (
    <div className="album-card">
      <img
        src={imageUrl}
        alt={name}
        className="album-image"
        onError={handleImageError}
      />
      <div className="album-name">{name}</div>
      <div className="album-artist">{artist}</div>
    </div>
  );
};

export default AlbumBox;
