import { v4 as uuidv4 } from 'uuid';
import { Playlist } from './musicData';

export const playlists: Playlist[] = [
  {
    id: uuidv4(),
    name: "Summer Vibes 2024",
    description: "Perfect tracks for summer adventures",
    coverImage: "/src/assets/album-1.jpg",
    songs: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: "Workout Motivation",
    description: "High-energy tracks to fuel your workouts",
    coverImage: "/src/assets/album-2.jpg",
    songs: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: "Chill Evening",
    description: "Relaxing music for winding down",
    coverImage: "/src/assets/album-3.jpg",
    songs: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export function createPlaylist(name: string, description?: string, coverImage?: string): Playlist {
  const now = new Date().toISOString();
  const newPlaylist: Playlist = {
    id: uuidv4(),
    name,
    description,
    coverImage,
    songs: [],
    createdAt: now,
    updatedAt: now
  };

  playlists.push(newPlaylist);
  return newPlaylist;
}

export function addSongToPlaylist(playlistId: string, songId: string): Playlist | null {
  const playlist = playlists.find(p => p.id === playlistId);
  if (!playlist) return null;

  if (!playlist.songs.includes(songId)) {
    playlist.songs.push(songId);
    playlist.updatedAt = new Date().toISOString();
  }

  return playlist;
}

export function removeSongFromPlaylist(playlistId: string, songId: string): Playlist | null {
  const playlist = playlists.find(p => p.id === playlistId);
  if (!playlist) return null;

  const songIndex = playlist.songs.indexOf(songId);
  if (songIndex > -1) {
    playlist.songs.splice(songIndex, 1);
    playlist.updatedAt = new Date().toISOString();
  }

  return playlist;
}
