import { Play, Pause, SkipBack, SkipForward, Heart } from "lucide-react";
import { useState } from "react";
import { useAudioPlayerContext } from "@/contexts/AudioPlayerContext";
import { useNavigate } from "react-router-dom";
import album1 from "@/assets/album-1.jpg";

export function MiniPlayer() {
  const [isLiked, setIsLiked] = useState(false);
  const navigate = useNavigate();
  const { 
    currentSong, 
    isPlaying, 
    progress, 
    togglePlayPause, 
    skipToNext, 
    skipToPrevious 
  } = useAudioPlayerContext();

  if (!currentSong) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 md:bottom-4 md:left-4 md:right-4 bg-player-background/95 backdrop-blur-xl border border-player-border rounded-none md:rounded-xl shadow-music-medium z-40">
      <div className="flex items-center justify-between p-3 md:p-4">
        {/* Track Info */}
        <div 
          className="flex items-center space-x-3 flex-1 min-w-0 cursor-pointer"
          onClick={() => navigate("/now-playing")}
        >
          <div className="album-art w-12 h-12 flex-shrink-0">
            <img src={currentSong.coverImage || album1} alt="Current track" className="rounded-lg" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-foreground truncate hover:text-primary transition-smooth">
              {currentSong.title}
            </p>
            <p className="text-sm text-muted-foreground truncate">{currentSong.artist}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-2 md:space-x-4">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2 rounded-full transition-smooth ${
              isLiked ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Heart className="w-4 h-4" fill={isLiked ? "currentColor" : "none"} />
          </button>

          <div className="hidden md:flex items-center space-x-2">
            <button 
              onClick={skipToPrevious}
              className="p-2 rounded-full hover:bg-muted transition-smooth"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              onClick={togglePlayPause}
              className="p-3 rounded-full bg-primary text-primary-foreground hover:scale-105 transition-smooth shadow-music-soft"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 ml-0.5" />
              )}
            </button>
            <button 
              onClick={skipToNext}
              className="p-2 rounded-full hover:bg-muted transition-smooth"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile play/pause */}
          <button
            onClick={togglePlayPause}
            className="md:hidden p-2 rounded-full bg-primary text-primary-foreground transition-smooth"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-music h-1">
        <div className="progress-music-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}