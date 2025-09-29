import { useState, useEffect } from "react";
import { Search as SearchIcon, TrendingUp, Clock, Music, Play, ExternalLink } from "lucide-react";
import { AlbumCard } from "@/components/AlbumCard";
import { youtubeService } from '@/lib/youtube';
import { useAudioPlayerContext } from '@/contexts/AudioPlayerContext';
import { Song } from '@/lib/api';

interface YouTubeVideoResult {
  id: string;
  title: string;
  thumbnail: string;
  channelTitle: string;
  description: string;
}

const recentSearches = [
  "The Electric Collective",
  "Jazz nights",
  "Summer Vibes",
];

const trendingSearches = [
  "Lo-fi Hip Hop",
  "Indie Rock 2024",
  "Electronic Dance",
  "Acoustic Sessions",
  "Vintage Jazz",
];

export default function Search() {
  const { playSong } = useAudioPlayerContext();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<YouTubeVideoResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setIsSearching(query.length > 0);

    if (query.length > 0) {
      setIsLoading(true);
      setError(null);

      try {
        const results = await youtubeService.searchMusic(query, 10);
        const formattedResults: YouTubeVideoResult[] = results.map(video => ({
          id: video.id.videoId,
          title: video.snippet.title,
          thumbnail: video.snippet.thumbnails.medium.url,
          channelTitle: video.snippet.channelTitle,
          description: video.snippet.description
        }));
        setSearchResults(formattedResults);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to search music');
        setSearchResults([]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handlePlayVideo = (videoId: string, title: string, channelTitle: string, thumbnail: string) => {
    const song: Song = {
      id: videoId,
      title: title,
      artist: channelTitle,
      album: "YouTube",
      duration: 0, // Will be updated when audio loads
      audioUrl: `https://www.youtube.com/watch?v=${videoId}`,
      coverImage: thumbnail,
      isYouTube: true,
      videoId: videoId,
      thumbnail: thumbnail
    };
    
    playSong(song);
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-6">Search</h1>

          {/* Search Input */}
          <div className="relative max-w-2xl">
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="What do you want to listen to?"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-input rounded-full text-lg border-0 focus:ring-2 focus:ring-primary transition-smooth shadow-music-soft"
            />
          </div>
        </div>

        {!isSearching ? (
          <div className="space-y-8">
            {/* Recent Searches */}
            <section>
              <div className="flex items-center mb-4">
                <Clock className="w-5 h-5 text-muted-foreground mr-2" />
                <h2 className="text-xl font-semibold text-foreground">Recent Searches</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(search)}
                    className="px-4 py-2 bg-muted rounded-full text-muted-foreground hover:bg-muted-hover hover:text-foreground transition-smooth"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </section>

            {/* Trending Searches */}
            <section>
              <div className="flex items-center mb-4">
                <TrendingUp className="w-5 h-5 text-muted-foreground mr-2" />
                <h2 className="text-xl font-semibold text-foreground">Trending</h2>
              </div>
              <div className="space-y-2">
                {trendingSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(search)}
                    className="flex items-center space-x-4 p-3 rounded-xl hover:bg-muted transition-smooth w-full text-left group"
                  >
                    <div className="w-12 h-12 bg-gradient-music rounded-lg flex items-center justify-center">
                      <Music className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground group-hover:text-primary transition-smooth">
                        {search}
                      </p>
                      <p className="text-sm text-muted-foreground">Trending search</p>
                    </div>
                    <div className="text-muted-foreground text-sm">#{index + 1}</div>
                  </button>
                ))}
              </div>
            </section>

            {/* Browse Categories */}
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">Browse Categories</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[
                  { name: "Pop", color: "bg-gradient-to-br from-pink-500 to-purple-500" },
                  { name: "Rock", color: "bg-gradient-to-br from-red-500 to-orange-500" },
                  { name: "Hip Hop", color: "bg-gradient-to-br from-green-500 to-blue-500" },
                  { name: "Jazz", color: "bg-gradient-to-br from-yellow-500 to-red-500" },
                  { name: "Electronic", color: "bg-gradient-to-br from-cyan-500 to-purple-500" },
                  { name: "Classical", color: "bg-gradient-to-br from-indigo-500 to-pink-500" },
                  { name: "Country", color: "bg-gradient-to-br from-orange-500 to-yellow-500" },
                  { name: "R&B", color: "bg-gradient-to-br from-purple-500 to-pink-500" },
                ].map((category, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(category.name)}
                    className={`${category.color} rounded-xl p-6 text-white font-semibold text-lg text-left hover:scale-105 transition-smooth shadow-music-soft`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Search Results */}
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Results for "{searchQuery}"
              </h2>

              {isLoading && (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <span className="ml-2 text-muted-foreground">Searching...</span>
                </div>
              )}

              {error && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6">
                  <p className="text-destructive">{error}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Make sure you have set up your YouTube API key in the .env file.
                  </p>
                </div>
              )}

              {!isLoading && !error && searchResults.length === 0 && (
                <div className="text-center py-12">
                  <Music className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No results found. Try a different search term.</p>
                </div>
              )}

              {!isLoading && !error && searchResults.length > 0 && (
                <>
                  {/* Top Result */}
                  {searchResults[0] && (
                    <div className="bg-gradient-hero rounded-2xl p-6 mb-6 shadow-music-soft">
                      <p className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                        Top Result
                      </p>
                      <div className="flex items-center space-x-4">
                        <div className="album-art w-20 h-20">
                          <img src={searchResults[0].thumbnail} alt={searchResults[0].title} className="rounded-xl w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-foreground mb-1">{searchResults[0].title}</h3>
                          <p className="text-muted-foreground">{searchResults[0].channelTitle} • Music Video</p>
                          <div className="flex space-x-2 mt-2">
                            <button
                              onClick={() => handlePlayVideo(searchResults[0].id, searchResults[0].title, searchResults[0].channelTitle, searchResults[0].thumbnail)}
                              className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-smooth"
                            >
                              <Play className="w-4 h-4" />
                              <span>Play</span>
                            </button>
                            <button
                              onClick={() => window.open(youtubeService.getVideoUrl(searchResults[0].id), '_blank')}
                              className="flex items-center space-x-2 px-4 py-2 bg-muted text-muted-foreground rounded-full hover:bg-muted-hover transition-smooth"
                            >
                              <ExternalLink className="w-4 h-4" />
                              <span>Open in YouTube</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* All Results */}
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {searchResults.map((result, index) => (
                      <div key={result.id} className="group cursor-pointer" onClick={() => handlePlayVideo(result.id, result.title, result.channelTitle, result.thumbnail)}>
                        <div className="relative">
                          <img
                            src={result.thumbnail}
                            alt={result.title}
                            className="w-full aspect-square object-cover rounded-lg mb-2 group-hover:scale-105 transition-transform duration-200"
                          />
                          <button className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                            <Play className="w-4 h-4 text-white" />
                          </button>
                        </div>
                        <h4 className="font-medium text-sm text-foreground truncate">{result.title}</h4>
                        <p className="text-xs text-muted-foreground truncate">{result.channelTitle}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
