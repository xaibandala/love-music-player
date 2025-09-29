import { Hero } from "@/components/Hero";
import { AlbumCard } from "@/components/AlbumCard";
import album1 from "@/assets/album-1.jpg";
import album2 from "@/assets/album-2.jpg";
import album3 from "@/assets/album-3.jpg";

const newReleases = [
  { image: album1, title: "Midnight Dreams", artist: "The Electric Collective", songId: "1" },
  { image: album2, title: "Vintage Vibes", artist: "Retro Sound", songId: "2" },
  { image: album3, title: "Jazz Nights", artist: "Smooth Quartet", songId: "3" },
  { image: album1, title: "Neon Lights", artist: "Synth Wave", songId: "1" },
  { image: album2, title: "Acoustic Stories", artist: "Folk Revival", songId: "2" },
];

const trendingTracks = [
  { image: album2, title: "Golden Hour", artist: "Indie Folk Band", songId: "2" },
  { image: album3, title: "City Lights", artist: "Urban Jazz", songId: "3" },
  { image: album1, title: "Electric Dreams", artist: "Future Beats", songId: "1" },
  { image: album3, title: "Smooth Operator", artist: "Jazz Lounge", songId: "3" },
];

const popularPlaylists = [
  { image: album1, title: "Chill Vibes", artist: "Curated by Music", songId: "1" },
  { image: album2, title: "Workout Hits", artist: "Energy Boost", songId: "2" },
  { image: album3, title: "Focus Flow", artist: "Concentration", songId: "3" },
  { image: album1, title: "Road Trip", artist: "Adventure Mix", songId: "1" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 space-y-12 pb-8">
        {/* New Releases */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">New Releases</h2>
            <button className="text-primary hover:text-primary/80 font-medium transition-smooth">
              Show all
            </button>
          </div>
          <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
            {newReleases.map((album, index) => (
              <AlbumCard
                key={index}
                image={album.image}
                title={album.title}
                artist={album.artist}
                songId={album.songId}
                size="md"
              />
            ))}
          </div>
        </section>

        {/* Trending Tracks */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Trending Now</h2>
            <button className="text-primary hover:text-primary/80 font-medium transition-smooth">
              Show all
            </button>
          </div>
          <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
            {trendingTracks.map((track, index) => (
              <AlbumCard
                key={index}
                image={track.image}
                title={track.title}
                artist={track.artist}
                songId={track.songId}
                size="md"
              />
            ))}
          </div>
        </section>

        {/* Popular Playlists */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Popular Playlists</h2>
            <button className="text-primary hover:text-primary/80 font-medium transition-smooth">
              Show all
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {popularPlaylists.map((playlist, index) => (
              <AlbumCard
                key={index}
                image={playlist.image}
                title={playlist.title}
                artist={playlist.artist}
                songId={playlist.songId}
                size="md"
              />
            ))}
          </div>
        </section>

        {/* Quick Access */}
        <section className="bg-gradient-hero rounded-2xl p-8 shadow-music-soft">
          <h2 className="text-2xl font-bold text-foreground mb-4">Quick Access</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-card rounded-xl p-4 shadow-music-soft card-hover cursor-pointer">
              <div className="text-primary mb-2">♫</div>
              <p className="font-medium text-foreground">Recently Played</p>
              <p className="text-sm text-muted-foreground">12 songs</p>
            </div>
            <div className="bg-card rounded-xl p-4 shadow-music-soft card-hover cursor-pointer">
              <div className="text-primary mb-2">♥</div>
              <p className="font-medium text-foreground">Liked Songs</p>
              <p className="text-sm text-muted-foreground">43 songs</p>
            </div>
            <div className="bg-card rounded-xl p-4 shadow-music-soft card-hover cursor-pointer">
              <div className="text-primary mb-2">📱</div>
              <p className="font-medium text-foreground">Downloaded</p>
              <p className="text-sm text-muted-foreground">8 albums</p>
            </div>
            <div className="bg-card rounded-xl p-4 shadow-music-soft card-hover cursor-pointer">
              <div className="text-primary mb-2">🎵</div>
              <p className="font-medium text-foreground">My Playlists</p>
              <p className="text-sm text-muted-foreground">5 playlists</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}