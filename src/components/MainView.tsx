import React from "react";
import ArtistCard from "./ArtistBox";
import AlbumCard from "./AlbumBox";
import TrackCard from "./MediaCard";

type MainViewProps = {
  currentView: "top" | "search";
  artists: any[];
  albums: any[];
  tracks: any[];
  isLoading: boolean;
  error: string | null;
};

const getImageUrl = (item: any, size = "extralarge") => {
  if (!item?.image || item.image.every((img: any) => !img["#text"])) {
    return "";
  }
  const sizedImage = item.image.find((img: any) => img.size === size);
  return sizedImage
    ? sizedImage["#text"]
    : item.image[item.image.length - 1]["#text"];
};

const MainView = ({
  currentView,
  artists,
  albums,
  tracks,
  isLoading,
  error,
}: MainViewProps) => {
  return (
    <div className="app-main">
      {isLoading && <div className="loading-spinner" />}

      {error && <div className="error-message">{error}</div>}

      {artists.length > 0 && (
        <section className="artists-section">
          <h2>{currentView === "top" ? "Hot right now" : "Artists"}</h2>
          <div className="artists-grid">
            {artists.map((artist) => (
              <ArtistCard
                key={artist.name}
                name={artist.name}
                imageUrl={getImageUrl(artist)}
              />
            ))}
          </div>
        </section>
      )}

      {currentView === "search" && albums.length > 0 && (
        <section className="albums-section">
          <h2>Albums</h2>
          <div className="albums-grid">
            {albums.map((album) => (
              <AlbumCard
                key={`${album.name}-${album.artist}`}
                name={album.name}
                artist={album.artist}
                imageUrl={getImageUrl(album)}
              />
            ))}
          </div>
        </section>
      )}

      {tracks.length > 0 && (
        <section className="tracks-section">
          <h2>{currentView === "top" ? "Popular tracks" : "Tracks"}</h2>
          <div className="tracks-grid">
            {tracks.map((track) => (
              <TrackCard
                key={`${track.name}-${typeof track.artist === "object" ? track.artist.name : track.artist}`}
                name={track.name}
                artist={typeof track.artist === "object" ? track.artist.name : track.artist}
                imageUrl={getImageUrl(track, "large")}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default MainView;
