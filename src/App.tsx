import React, { useState, useEffect } from 'react';
import './index.css';
import lastFmService from './services/lastfm';
import TopNavigation from './components/TopNavigation';
import MainView from './components/MainView';
import BottomNavigation from './components/BottomNavigation';

interface MusicItem {
  id?: string;
  name: string;
  artist?: string | { name: string };
  image?: Array<{ '#text': string; size: string }>;
  [key: string]: any;
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'top' | 'search'>('top');
  const [artists, setArtists] = useState<MusicItem[]>([]);
  const [albums, setAlbums] = useState<MusicItem[]>([]);
  const [tracks, setTracks] = useState<MusicItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadPopularContent = async () => {
    try {
      setIsLoading(true);
      setErrorMessage(null);
      setAlbums([]);

      const [popularArtistsResponse, popularTracksResponse] = await Promise.all([
        lastFmService.getPopularArtists(),
        lastFmService.getPopularTracks()
      ]);

      setArtists(popularArtistsResponse?.artists?.artist || []);
      setTracks(popularTracksResponse?.tracks?.track || []);
      setCurrentView('top');
    } catch (error) {
      console.error('Error loading popular content:', error);
      setErrorMessage('Failed to load content. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      await loadPopularContent();
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage(null);

      const [artistsResults, albumsResults, tracksResults] = await Promise.all([
        lastFmService.searchForArtists(searchQuery),
        lastFmService.searchForAlbums(searchQuery),
        lastFmService.searchForTracks(searchQuery)
      ]);

      setArtists(artistsResults?.results?.artistmatches?.artist || []);
      setAlbums(albumsResults?.results?.albummatches?.album || []);
      setTracks(tracksResults?.results?.trackmatches?.track || []);
      setCurrentView('search');
    } catch (error) {
      console.error('Search error:', error);
      setErrorMessage('Search failed. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPopularContent();
  }, []);

  return (
    <div className="app-container">
      <TopNavigation 
        onSearch={handleSearch} 
        onLogoClick={loadPopularContent} 
      />
      <MainView
        currentView={currentView}
        artists={artists}
        albums={albums}
        tracks={tracks}
        isLoading={isLoading}
        error={errorMessage}
      />
      <BottomNavigation />
    </div>
  );
};

export default App;