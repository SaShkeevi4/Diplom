// Last.fm API Service
const LAST_FM_API_KEY = '545a61fe742063a7c1d40955465ce8d4';
const LAST_FM_BASE_ENDPOINT = 'https://ws.audioscrobbler.com/2.0/';

interface ApiRequestParams {
  [key: string]: string | number;
}

interface ApiResponse {
  [key: string]: any;
}

/**
 * Performs a request to Last.fm API
 */
async function callLastFmApi(parameters: ApiRequestParams): Promise<ApiResponse> {
  const searchParams = new URLSearchParams({
    ...parameters,
    api_key: LAST_FM_API_KEY,
    format: 'json'
  } as Record<string, string>);

  try {
    const apiResponse = await fetch(`${LAST_FM_BASE_ENDPOINT}?${searchParams}`);
    
    if (!apiResponse.ok) {
      throw new Error(`API request failed with status: ${apiResponse.status}`);
    }
    
    return await apiResponse.json();
  } catch (apiError) {
    console.error('Last.fm API call failed:', apiError);
    throw apiError;
  }
}

/**
 * Fetches popular artists from charts
 */
async function fetchPopularArtists(artistCount: number = 12): Promise<ApiResponse> {
  return callLastFmApi({
    method: 'chart.gettopartists',
    limit: artistCount
  });
}

/**
 * Fetches popular tracks from charts
 */
async function fetchPopularTracks(trackCount: number = 18): Promise<ApiResponse> {
  return callLastFmApi({
    method: 'chart.gettoptracks',
    limit: trackCount
  });
}

/**
 * Searches for artists by name
 */
async function findArtists(searchTerm: string, resultLimit: number = 6): Promise<ApiResponse> {
  return callLastFmApi({
    method: 'artist.search',
    artist: searchTerm,
    limit: resultLimit
  });
}

/**
 * Searches for albums by title
 */
async function findAlbums(searchTerm: string, resultLimit: number = 8): Promise<ApiResponse> {
  return callLastFmApi({
    method: 'album.search',
    album: searchTerm,
    limit: resultLimit
  });
}

/**
 * Searches for tracks by title
 */
async function findTracks(searchTerm: string, resultLimit: number = 12): Promise<ApiResponse> {
  return callLastFmApi({
    method: 'track.search',
    track: searchTerm,
    limit: resultLimit
  });
}

// Main API service object
const lastFmService = {
  getPopularArtists: fetchPopularArtists,
  getPopularTracks: fetchPopularTracks,
  searchForArtists: findArtists,
  searchForAlbums: findAlbums,
  searchForTracks: findTracks
};

export default lastFmService;