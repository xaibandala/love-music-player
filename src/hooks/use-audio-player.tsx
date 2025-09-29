import { useState, useRef, useCallback, useEffect } from "react";
import { apiService, Song } from "@/lib/api";

interface AudioPlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  volume: number;
  isShuffled: boolean;
  repeatMode: "off" | "one" | "all";
  playlist: Song[];
  currentIndex: number;
}

export function useAudioPlayer() {
  const getAudioElement = () => document.getElementById('audio-player') as HTMLAudioElement;
  const [state, setState] = useState<AudioPlayerState>({
    currentSong: null,
    isPlaying: false,
    currentTime: 0,
    volume: 80,
    isShuffled: false,
    repeatMode: "off",
    playlist: [],
    currentIndex: -1,
  });

  const getYouTubeAudioUrl = async (videoId: string): Promise<string> => {
    try {
      // For YouTube videos, we need to use a direct audio URL
      // Using a common format that browsers can handle
      return `https://www.youtube.com/watch?v=${videoId}`;
    } catch (error) {
      console.error('Failed to get YouTube audio URL:', error);
      throw error;
    }
  };

  const playSong = useCallback(async (song: Song, playlist?: Song[]) => {
    const audio = getAudioElement();
    if (!audio) return;

    const newPlaylist = playlist || state.playlist;
    const songIndex = newPlaylist.findIndex(s => s.id === song.id);

    setState(prev => ({
      ...prev,
      currentSong: song,
      playlist: newPlaylist,
      currentIndex: songIndex,
      isPlaying: true,
    }));

    let audioUrl = song.audioUrl;
    if (song.isYouTube && song.videoId) {
      console.log('Playing YouTube video:', song.videoId);
      audioUrl = await getYouTubeAudioUrl(song.videoId);
    }

    console.log('Setting audio source to:', audioUrl);
    audio.src = audioUrl;
    
    audio.play().catch(error => {
      console.error('Playback failed:', error);
      setState(prev => ({ ...prev, isPlaying: false }));
    });
  }, [state.playlist]);

  const skipToNext = useCallback(() => {
    if (state.playlist.length === 0) return;

    let nextIndex: number;

    if (state.isShuffled) {
      nextIndex = Math.floor(Math.random() * state.playlist.length);
    } else {
      nextIndex = (state.currentIndex + 1) % state.playlist.length;
      if (nextIndex === 0 && state.repeatMode === "off") {
        // End of playlist
        setState(prev => ({ ...prev, isPlaying: false }));
        return;
      }
    }

    const nextSong = state.playlist[nextIndex];
    if (nextSong) {
      playSong(nextSong);
    }
  }, [state.currentIndex, state.playlist, state.isShuffled, state.repeatMode, playSong]);

  useEffect(() => {
    const audio = getAudioElement();
    if (!audio) return;

    const updateTime = () => setState(prev => ({ ...prev, currentTime: audio.currentTime }));
    const handleEnded = () => {
      if (state.repeatMode === "one") {
        audio.currentTime = 0;
        audio.play().catch(error => {
          console.log("Playback failed:", error);
          setState(prev => ({ ...prev, isPlaying: false }));
        });
      } else if (state.repeatMode === "all" || state.currentIndex < state.playlist.length - 1) {
        skipToNext();
      } else {
        setState(prev => ({ ...prev, isPlaying: false }));
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('ended', handleEnded);
    audio.volume = state.volume / 100;

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [state.repeatMode, state.currentIndex, state.playlist.length, skipToNext, state.volume]);

  useEffect(() => {
    const loadInitialPlaylist = async () => {
      try {
        const response = await apiService.getSongs({ limit: 20 });
        setState(prev => ({
          ...prev,
          playlist: response.songs
        }));
      } catch (error) {
        console.error('Failed to load initial playlist:', error);
      }
    };

    loadInitialPlaylist();
  }, []);


  const togglePlayPause = useCallback(() => {
    const audio = getAudioElement();
    if (!audio || !state.currentSong) return;

    if (state.isPlaying) {
      audio.pause();
      setState(prev => ({ ...prev, isPlaying: false }));
    } else {
      audio.play().catch(error => {
        console.log("Playback failed:", error);
      });
      setState(prev => ({ ...prev, isPlaying: true }));
    }
  }, [state.isPlaying, state.currentSong]);


  const skipToPrevious = useCallback(() => {
    if (state.playlist.length === 0) return;

    const prevIndex = state.currentIndex > 0
      ? state.currentIndex - 1
      : state.playlist.length - 1;

    const prevSong = state.playlist[prevIndex];
    if (prevSong) {
      playSong(prevSong);
    }
  }, [state.currentIndex, state.playlist, playSong]);

  const seekTo = useCallback((time: number) => {
    const audio = getAudioElement();
    if (!audio || !state.currentSong) return;

    audio.currentTime = time;
    setState(prev => ({ ...prev, currentTime: time }));
  }, [state.currentSong]);

  const setVolume = useCallback((volume: number) => {
    const audio = getAudioElement();
    if (!audio) return;

    const normalizedVolume = Math.max(0, Math.min(100, volume));
    audio.volume = normalizedVolume / 100;
    setState(prev => ({ ...prev, volume: normalizedVolume }));
  }, []);

  const toggleShuffle = useCallback(() => {
    setState(prev => ({ ...prev, isShuffled: !prev.isShuffled }));
  }, []);

  const cycleRepeatMode = useCallback(() => {
    setState(prev => ({
      ...prev,
      repeatMode: prev.repeatMode === "off"
        ? "all"
        : prev.repeatMode === "all"
        ? "one"
        : "off"
    }));
  }, []);

  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, []);

  return {
    // State
    currentSong: state.currentSong,
    isPlaying: state.isPlaying,
    currentTime: state.currentTime,
    volume: state.volume,
    isShuffled: state.isShuffled,
    repeatMode: state.repeatMode,
    playlist: state.playlist,

    // Actions
    playSong,
    togglePlayPause,
    skipToNext,
    skipToPrevious,
    seekTo,
    setVolume,
    toggleShuffle,
    cycleRepeatMode,
    formatTime,

    // Computed values
    progress: state.currentSong ? (state.currentTime / state.currentSong.duration) * 100 : 0,
    duration: state.currentSong?.duration || 0,
  };
}