// Last.fm API Service
class LastFmApiService {
    static #API_KEY = '545a61fe742063a7c1d40955465ce8d4';
    static #BASE_URL = 'https://ws.audioscrobbler.com/2.0/';
  
    /**
     * Makes a request to the Last.fm API
     * @param {Object} params - API method parameters
     * @returns {Promise<Object>} API response data
     * @throws {Error} If the request fails
     */
    static async #makeApiRequest(params) {
      const urlParams = new URLSearchParams({
        ...params,
        api_key: this.#API_KEY,
        format: 'json'
      });
  
      const response = await fetch(`${this.#BASE_URL}?${urlParams}`);
      
      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }
      
      return await response.json();
    }
  
    /**
     * Get top artists chart
     * @param {number} limit - Number of results
     * @returns {Promise<Object>}
     */
    static async getTopArtists(limit = 12) {
      return this.#makeApiRequest({
        method: 'chart.gettopartists',
        limit
      });
    }
  
    /**
     * Get top tracks chart
     * @param {number} limit - Number of results
     * @returns {Promise<Object>}
     */
    static async getTopTracks(limit = 18) {
      return this.#makeApiRequest({
        method: 'chart.gettoptracks',
        limit
      });
    }
  
    /**
     * Search for artists
     * @param {string} query - Search query
     * @param {number} limit - Number of results
     * @returns {Promise<Object>}
     */
    static async searchArtists(query, limit = 6) {
      return this.#makeApiRequest({
        method: 'artist.search',
        artist: query,
        limit
      });
    }
  
    /**
     * Search for albums
     * @param {string} query - Search query
     * @param {number} limit - Number of results
     * @returns {Promise<Object>}
     */
    static async searchAlbums(query, limit = 8) {
      return this.#makeApiRequest({
        method: 'album.search',
        album: query,
        limit
      });
    }
  
    /**
     * Search for tracks
     * @param {string} query - Search query
     * @param {number} limit - Number of results
     * @returns {Promise<Object>}
     */
    static async searchTracks(query, limit = 12) {
      return this.#makeApiRequest({
        method: 'track.search',
        track: query,
        limit
      });
    }
  }
  
  // UI Renderer
  class UIRenderer {
    /**
     * Get image URL from Last.fm item
     * @param {Object} item - Item with image array
     * @param {string} size - Preferred image size
     * @returns {string} Image URL
     */
    static getImageUrl(item, size = 'extralarge') {
      if (!item?.image) return '';
      
      const image = item.image.find(img => img.size === size && img['#text']);
      return image?.['#text'] || item.image[item.image.length - 1]?.['#text'] || '';
    }
  
    /**
     * Create artist card HTML
     * @param {Object} artist - Artist data
     * @returns {string} HTML string
     */
    static #createArtistCard(artist) {
      const imageUrl = this.getImageUrl(artist);
      return `
        <div class="artist-card">
          <img src="${imageUrl}" alt="${artist.name}" 
               class="artist-image" 
               onerror="this.style.background='#eee'; this.src='data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';">
          <div class="artist-name">${artist.name}</div>
        </div>
      `;
    }
  
    /**
     * Create album card HTML
     * @param {Object} album - Album data
     * @returns {string} HTML string
     */
    static #createAlbumCard(album) {
      const imageUrl = this.getImageUrl(album);
      return `
        <div class="album-card">
          <img src="${imageUrl}" alt="${album.name}" 
               class="album-image" 
               onerror="this.style.background='#eee'; this.src='data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';">
          <div class="album-name">${album.name}</div>
          <div class="album-artist">${album.artist}</div>
        </div>
      `;
    }
  
    /**
     * Create track card HTML
     * @param {Object} track - Track data
     * @returns {string} HTML string
     */
    static #createTrackCard(track) {
      const imageUrl = this.getImageUrl(track, 'large');
      const artistName = typeof track.artist === 'object' ? track.artist.name : track.artist;
      
      return `
        <div class="track-card">
          <img src="${imageUrl}" alt="${track.name}" 
               class="track-image" 
               onerror="this.style.background='#eee'; this.src='data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';">
          <div class="track-info">
            <div class="track-title">${track.name}</div>
            <div class="track-artist">${artistName || 'Unknown artist'}</div>
          </div>
        </div>
      `;
    }
  
    /**
     * Render items to grid
     * @param {HTMLElement} container - Grid container element
     * @param {Array} items - Items to render
     * @param {Function} createCard - Card creation function
     */
    static renderGrid(container, items, createCard) {
      container.innerHTML = items.map(createCard).join('');
    }
  
    /**
     * Render artists grid
     * @param {HTMLElement} container - Grid container
     * @param {Array} artists - Artists array
     */
    static renderArtists(container, artists) {
      this.renderGrid(container, artists, this.#createArtistCard.bind(this));
    }
  
    /**
     * Render albums grid
     * @param {HTMLElement} container - Grid container
     * @param {Array} albums - Albums array
     */
    static renderAlbums(container, albums) {
      this.renderGrid(container, albums, this.#createAlbumCard.bind(this));
    }
  
    /**
     * Render tracks grid
     * @param {HTMLElement} container - Grid container
     * @param {Array} tracks - Tracks array
     */
    static renderTracks(container, tracks) {
      this.renderGrid(container, tracks, this.#createTrackCard.bind(this));
    }
  }
  
  // Main Application
  class MusicSearchApp {
    #elements = {};
    #currentView = 'top';
  
    constructor() {
      this.#initializeElements();
      this.#setupEventListeners();
    }
  
    /**
     * Initialize DOM elements
     */
    #initializeElements() {
      const selectors = {
        searchInput: '#searchInput',
        searchButton: '#searchButton',
        artistsGrid: '#artistsGrid',
        tracksGrid: '#tracksGrid',
        albumsGrid: '#albumsGrid',
        loadingSpinner: '#loadingSpinner',
        errorMessage: '#errorMessage',
        artistsSection: '#artistsSection',
        albumsSection: '#albumsSection',
        tracksSection: '#tracksSection',
        artistsSectionTitle: '#artistsSection h2',
        albumsSectionTitle: '#albumsSection h2',
        tracksSectionTitle: '#tracksSection h2',
        logo: '.logo'
      };
  
      for (const [key, selector] of Object.entries(selectors)) {
        this.#elements[key] = document.querySelector(selector);
      }
    }
  
    /**
     * Setup event listeners
     */
    #setupEventListeners() {
      this.#elements.searchButton.addEventListener('click', () => this.#handleSearch());
      
      this.#elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') this.#handleSearch();
      });
  
      this.#elements.logo.addEventListener('click', (e) => {
        e.preventDefault();
        if (this.#currentView === 'search') {
          this.#loadTopContent();
        }
      });
    }
  
    /**
     * Show loading state
     */
    #showLoading() {
      this.#elements.loadingSpinner.style.display = 'block';
    }
  
    /**
     * Hide loading state
     */
    #hideLoading() {
      this.#elements.loadingSpinner.style.display = 'none';
    }
  
    /**
     * Show error message
     * @param {string} message - Error message
     */
    #showError(message) {
      this.#elements.errorMessage.textContent = message;
      this.#elements.errorMessage.style.display = 'block';
    }
  
    /**
     * Hide error message
     */
    #hideError() {
      this.#elements.errorMessage.style.display = 'none';
    }
  
    /**
     * Clear all result grids
     */
    #clearResults() {
      this.#elements.artistsGrid.innerHTML = '';
      this.#elements.albumsGrid.innerHTML = '';
      this.#elements.tracksGrid.innerHTML = '';
    }
  
    /**
     * Set section titles for search results
     */
    #setSearchLayout() {
      this.#elements.artistsSectionTitle.textContent = 'Artists';
      this.#elements.albumsSectionTitle.textContent = 'Albums';
      this.#elements.tracksSectionTitle.textContent = 'Tracks';
      this.#elements.albumsSection.style.display = 'block';
    }
  
    /**
     * Set section titles for top content
     */
    #setTopContentLayout() {
      this.#elements.artistsSectionTitle.textContent = 'Hot right now';
      this.#elements.tracksSectionTitle.textContent = 'Popular tracks';
      this.#elements.albumsSection.style.display = 'none';
    }
  
    /**
     * Get search query from input
     * @returns {string} Trimmed search query
     */
    #getSearchQuery() {
      return this.#elements.searchInput.value.trim();
    }
  
    /**
     * Handle search operation
     */
    async #handleSearch() {
      const query = this.#getSearchQuery();
  
      if (!query) {
        await this.#loadTopContent();
        return;
      }
  
      try {
        this.#showLoading();
        this.#clearResults();
        this.#hideError();
        this.#setSearchLayout();
  
        const [artistsResponse, albumsResponse, tracksResponse] = await Promise.all([
          LastFmApiService.searchArtists(query),
          LastFmApiService.searchAlbums(query),
          LastFmApiService.searchTracks(query)
        ]);
  
        const artists = artistsResponse?.results?.artistmatches?.artist || [];
        const albums = albumsResponse?.results?.albummatches?.album || [];
        const tracks = tracksResponse?.results?.trackmatches?.track || [];
  
        UIRenderer.renderArtists(this.#elements.artistsGrid, artists);
        UIRenderer.renderAlbums(this.#elements.albumsGrid, albums);
        UIRenderer.renderTracks(this.#elements.tracksGrid, tracks);
  
        this.#elements.artistsSection.style.display = artists.length ? 'block' : 'none';
        this.#elements.albumsSection.style.display = albums.length ? 'block' : 'none';
        this.#elements.tracksSection.style.display = tracks.length ? 'block' : 'none';
  
        this.#currentView = 'search';
  
      } catch (error) {
        console.error('Search error:', error);
        this.#showError('Search failed. Please check your connection and try again.');
      } finally {
        this.#hideLoading();
      }
    }
  
    /**
     * Load top artists and tracks
     */
    async #loadTopContent() {
      try {
        this.#showLoading();
        this.#hideError();
        this.#clearResults();
        this.#setTopContentLayout();
  
        const [artistsResponse, tracksResponse] = await Promise.all([
          LastFmApiService.getTopArtists(),
          LastFmApiService.getTopTracks()
        ]);
  
        const artists = artistsResponse?.artists?.artist || [];
        const tracks = tracksResponse?.tracks?.track || [];
  
        UIRenderer.renderArtists(this.#elements.artistsGrid, artists);
        UIRenderer.renderTracks(this.#elements.tracksGrid, tracks);
  
        this.#elements.artistsSection.style.display = artists.length ? 'block' : 'none';
        this.#elements.tracksSection.style.display = tracks.length ? 'block' : 'none';
  
        this.#currentView = 'top';
  
      } catch (error) {
        console.error('Error loading top content:', error);
        this.#showError('Failed to load content. Please try again later.');
      } finally {
        this.#hideLoading();
      }
    }
  
    /**
     * Initialize the application
     */
    async init() {
      await this.#loadTopContent();
    }
  }
  
  // Initialize application when DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    const app = new MusicSearchApp();
    app.init();
  });