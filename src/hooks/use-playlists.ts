import { useState, useCallback } from "react";

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  coverImage?: string;
  songCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// Mock data for initial playlists
const initialPlaylists: Playlist[] = [
  {
    id: "1",
    name: "Liked Songs",
    description: "Your favorite tracks all in one place",
    songCount: 43,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "2", 
    name: "My Playlist #1",
    description: "A collection of chill vibes",
    songCount: 12,
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },
  {
    id: "3",
    name: "Chill Vibes",
    description: "Perfect for relaxing moments",
    songCount: 25,
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-01-12"),
  },
];

export function usePlaylists() {
  const [playlists, setPlaylists] = useState<Playlist[]>(initialPlaylists);

  const createPlaylist = useCallback((data: { name: string; description?: string }) => {
    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      name: data.name,
      description: data.description,
      songCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setPlaylists(prev => [newPlaylist, ...prev]);
    return newPlaylist;
  }, []);

  const updatePlaylist = useCallback((id: string, updates: Partial<Playlist>) => {
    setPlaylists(prev => 
      prev.map(playlist => 
        playlist.id === id 
          ? { ...playlist, ...updates, updatedAt: new Date() }
          : playlist
      )
    );
  }, []);

  const deletePlaylist = useCallback((id: string) => {
    setPlaylists(prev => prev.filter(playlist => playlist.id !== id));
  }, []);

  const getPlaylist = useCallback((id: string) => {
    return playlists.find(playlist => playlist.id === id);
  }, [playlists]);

  return {
    playlists,
    createPlaylist,
    updatePlaylist,
    deletePlaylist,
    getPlaylist,
  };
}