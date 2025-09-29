const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  audioUrl: string;
  coverImage: string;
  genre?: string;
  releaseDate?: string;
  isYouTube?: boolean;
  videoId?: string;
  thumbnail?: string;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  coverImage: string;
  releaseDate: string;
  songs: string[];
  genre?: string;
}

export interface Artist {
  id: string;
  name: string;
  image: string;
  bio?: string;
  genres?: string[];
  albums: string[];
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  coverImage?: string;
  songs: string[];
  createdAt: string;
  updatedAt: string;
}

class ApiService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Songs
  async getSongs(params?: { limit?: number; offset?: number; search?: string }): Promise<{
    songs: Song[];
    total: number;
    limit: number;
    offset: number;
  }> {
    const searchParams = new URLSearchParams();
    if (params?.limit) searchParams.set('limit', params.limit.toString());
    if (params?.offset) searchParams.set('offset', params.offset.toString());
    if (params?.search) searchParams.set('search', params.search);

    const query = searchParams.toString();
    return this.request(`/music/songs${query ? `?${query}` : ''}`);
  }

  async getSong(id: string): Promise<Song> {
    return this.request(`/music/songs/${id}`);
  }

  // Albums
  async getAlbums(): Promise<Album[]> {
    return this.request('/music/albums');
  }

  async getAlbum(id: string): Promise<Album> {
    return this.request(`/music/albums/${id}`);
  }

  // Artists
  async getArtists(): Promise<Artist[]> {
    return this.request('/music/artists');
  }

  async getArtist(id: string): Promise<Artist> {
    return this.request(`/music/artists/${id}`);
  }

  // Playlists
  async getPlaylists(): Promise<Playlist[]> {
    return this.request('/playlists');
  }

  async getPlaylist(id: string): Promise<Playlist> {
    return this.request(`/playlists/${id}`);
  }

  async createPlaylist(data: { name: string; description?: string; coverImage?: string }): Promise<Playlist> {
    return this.request('/playlists', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async addSongToPlaylist(playlistId: string, songId: string): Promise<Playlist> {
    return this.request(`/playlists/${playlistId}/songs`, {
      method: 'POST',
      body: JSON.stringify({ songId }),
    });
  }

  async removeSongFromPlaylist(playlistId: string, songId: string): Promise<Playlist> {
    return this.request(`/playlists/${playlistId}/songs/${songId}`, {
      method: 'DELETE',
    });
  }

  async deletePlaylist(id: string): Promise<{ message: string }> {
    return this.request(`/playlists/${id}`, {
      method: 'DELETE',
    });
  }

  // Health check
  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    return this.request('/health');
  }
}

export const apiService = new ApiService();
