import { useState } from "react";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  Repeat, 
  Heart, 
  Volume2, 
  List,
  ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useAudioPlayerContext } from "@/contexts/AudioPlayerContext";
import album1 from "@/assets/album-1.jpg";

export default function NowPlaying() {
  const [isLiked, setIsLiked] = useState(false);
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    isShuffled,
    repeatMode,
    progress,
    togglePlayPause,
    skipToNext,
    skipToPrevious,
    seekTo,
    setVolume: updateVolume,
    toggleShuffle,
    cycleRepeatMode,
    formatTime,
  } = useAudioPlayerContext();

  if (!currentSong) {
    return (
      <div className="min-h-screen bg-background pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Play className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">No song playing</h3>
          <p className="text-muted-foreground">Select a song from your library to start listening</p>
        </div>
      </div>
    );
  }

  const handleSeek = (value: number[]) => {
    const newTime = (value[0] / 100) * duration;
    seekTo(newTime);
  };

  const handleVolumeChange = (value: number[]) => {
    updateVolume(value[0]);
  };

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" size="sm">
            <ChevronDown className="w-5 h-5 mr-2" />
            Back
          </Button>
          <div className="text-center">
            <p className="text-sm text-muted-foreground uppercase tracking-wider">
              Playing from playlist
            </p>
            <p className="font-medium text-foreground">Summer Vibes 2024</p>
          </div>
          <Button variant="ghost" size="sm">
            <List className="w-5 h-5" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Album Art */}
          <div className="flex justify-center">
            <div className="album-art w-80 h-80 md:w-96 md:h-96 shadow-music-strong">
              <img 
                src={currentSong.coverImage || album1} 
                alt={currentSong.title} 
                className={`rounded-2xl ${isPlaying ? 'animate-pulse' : ''}`}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-8">
            {/* Track Info */}
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                {currentSong.title}
              </h1>
              <p className="text-xl text-muted-foreground">{currentSong.artist}</p>
            </div>

            {/* Progress */}
            <div className="space-y-2">
              <Slider
                value={[progress]}
                onValueChange={handleSeek}
                max={100}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Main Controls */}
            <div className="flex items-center justify-center space-x-6">
              <Button
                variant="ghost"
                size="lg"
                onClick={toggleShuffle}
                className={isShuffled ? "text-primary" : "text-muted-foreground"}
              >
                <Shuffle className="w-6 h-6" />
              </Button>

              <Button 
                variant="ghost" 
                size="lg" 
                className="text-muted-foreground hover:text-foreground"
                onClick={skipToPrevious}
              >
                <SkipBack className="w-8 h-8" />
              </Button>

              <Button
                onClick={togglePlayPause}
                size="lg"
                className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-music-medium"
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8" />
                ) : (
                  <Play className="w-8 h-8 ml-1" />
                )}
              </Button>

              <Button 
                variant="ghost" 
                size="lg" 
                className="text-muted-foreground hover:text-foreground"
                onClick={skipToNext}
              >
                <SkipForward className="w-8 h-8" />
              </Button>

              <Button
                variant="ghost"
                size="lg"
                onClick={cycleRepeatMode}
                className={repeatMode !== "off" ? "text-primary" : "text-muted-foreground"}
              >
                <Repeat className="w-6 h-6" />
                {repeatMode === "one" && (
                  <span className="absolute top-2 right-2 text-xs">1</span>
                )}
              </Button>
            </div>

            {/* Secondary Controls */}
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsLiked(!isLiked)}
                className={isLiked ? "text-primary" : "text-muted-foreground"}
              >
                <Heart className="w-5 h-5" fill={isLiked ? "currentColor" : "none"} />
              </Button>

              <div className="flex items-center space-x-3 flex-1 max-w-32 ml-6">
                <Volume2 className="w-5 h-5 text-muted-foreground" />
                <Slider
                  value={[volume]}
                  onValueChange={handleVolumeChange}
                  max={100}
                  step={1}
                  className="flex-1"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Up Next */}
        <div className="mt-12 bg-gradient-hero rounded-2xl p-6 shadow-music-soft">
          <h3 className="text-xl font-semibold text-foreground mb-4">Up Next</h3>
          <div className="space-y-3">
            {[
              { title: "Electric Nights", artist: "Synth Wave", duration: "4:12" },
              { title: "Neon Dreams", artist: "Future Beats", duration: "3:45" },
              { title: "Digital Love", artist: "Cyber Sound", duration: "4:30" },
            ].map((track, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 p-3 rounded-xl hover:bg-card transition-smooth cursor-pointer group"
              >
                <div className="w-12 h-12 bg-gradient-music rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">{index + 2}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate group-hover:text-primary transition-smooth">
                    {track.title}
                  </p>
                  <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
                </div>
                <div className="text-muted-foreground text-sm">{track.duration}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}