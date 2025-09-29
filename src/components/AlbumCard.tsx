import { Play } from "lucide-react";
import { useState } from "react";
import { useAudioPlayerContext } from "@/contexts/AudioPlayerContext";

interface AlbumCardProps {
  image: string;
  title: string;
  artist: string;
  size?: "sm" | "md" | "lg";
  songId?: string;
}

export function AlbumCard({ image, title, artist, size = "md", songId }: AlbumCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { playSong, playlist } = useAudioPlayerContext();

  const sizeClasses = {
    sm: "w-32",
    md: "w-40", 
    lg: "w-48",
  };

  const handlePlay = () => {
    if (songId) {
      const song = playlist.find(s => s.id === songId);
      if (song) {
        playSong(song);
      }
    } else {
      // Play first song as default
      if (playlist.length > 0) {
        playSong(playlist[0]);
      }
    }
  };

  return (
    <div
      className={`${sizeClasses[size]} group cursor-pointer`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative album-art mb-3">
        <img src={image} alt={title} className="rounded-xl shadow-music-soft" />
        
        {/* Play Button Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center transition-all duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <button 
            onClick={handlePlay}
            className="p-3 rounded-full bg-primary text-primary-foreground hover:scale-110 transition-smooth shadow-music-medium"
          >
            <Play className="w-6 h-6 ml-0.5" />
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="font-medium text-foreground truncate group-hover:text-primary transition-smooth">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground truncate">{artist}</p>
      </div>
    </div>
  );
}