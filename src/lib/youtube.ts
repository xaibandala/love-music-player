interface YouTubeVideo {
  id: {
    videoId: string;
  };
  snippet: {
    title: string;
    description: string;
    thumbnails: {
      default: { url: string; width: number; height: number };
      medium: { url: string; width: number; height: number };
      high: { url: string; width: number; height: number };
    };
    channelTitle: string;
    publishedAt: string;
  };
}

interface YouTubeSearchResponse {
  items: YouTubeVideo[];
  nextPageToken?: string;
  prevPageToken?: string;
  pageInfo: {
    totalResults: number;
    resultsPerPage: number;
  };
}

class YouTubeService {
  private apiKey: string;
  private baseUrl = 'https://www.googleapis.com/youtube/v3';

  constructor() {
    this.apiKey = import.meta.env.VITE_YOUTUBE_API_KEY || '';
    if (!this.apiKey) {
      console.warn('YouTube API key not found. Please add VITE_YOUTUBE_API_KEY to your .env file');
    }
  }

  async searchMusic(query: string, maxResults: number = 10): Promise<YouTubeVideo[]> {
    if (!this.apiKey) {
      throw new Error('YouTube API key not configured. Please add VITE_YOUTUBE_API_KEY to your .env file');
    }

    try {
      const response = await fetch(
        `${this.baseUrl}/search?` +
        new URLSearchParams({
          part: 'snippet',
          q: `${query} music`,
          type: 'video',
          videoCategoryId: '10', // Music category
          maxResults: maxResults.toString(),
          key: this.apiKey,
          order: 'relevance'
        })
      );

      if (!response.ok) {
        throw new Error(`YouTube API error: ${response.status}`);
      }

      const data: YouTubeSearchResponse = await response.json();
      return data.items;
    } catch (error) {
      console.error('Error searching YouTube:', error);
      throw error;
    }
  }

  getVideoUrl(videoId: string): string {
    return `https://www.youtube.com/watch?v=${videoId}`;
  }

  getEmbedUrl(videoId: string): string {
    return `https://www.youtube.com/embed/${videoId}`;
  }

  getThumbnailUrl(videoId: string, quality: 'default' | 'medium' | 'high' = 'medium'): string {
    return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
  }
}

export const youtubeService = new YouTubeService();
