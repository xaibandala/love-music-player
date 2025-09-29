import { v4 as uuidv4 } from 'uuid';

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
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  coverImage: string;
  releaseDate: string;
  songs: string[]; // Array of song IDs
  genre?: string;
}

export interface Artist {
  id: string;
  name: string;
  image: string;
  bio?: string;
  genres?: string[];
  albums: string[]; // Array of album IDs
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  coverImage?: string;
  songs: string[]; // Array of song IDs
  createdAt: string;
  updatedAt: string;
}

// Sample data
export const songs: Song[] = [
  {
    id: uuidv4(),
    title: "Midnight Dreams",
    artist: "The Electric Collective",
    album: "Neon Nights",
    duration: 200,
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    coverImage: "/src/assets/album-1.jpg",
    genre: "Electronic",
    releaseDate: "2024-01-15"
  },
  {
    id: uuidv4(),
    title: "Electric Nights",
    artist: "Synth Wave",
    album: "Digital Pulse",
    duration: 252,
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    coverImage: "/src/assets/album-2.jpg",
    genre: "Synthwave",
    releaseDate: "2024-02-20"
  },
  {
    id: uuidv4(),
    title: "Neon Dreams",
    artist: "Future Beats",
    album: "Cyber Sound",
    duration: 185,
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    coverImage: "/src/assets/album-3.jpg",
    genre: "Electronic",
    releaseDate: "2024-03-10"
  },
  {
    id: uuidv4(),
    title: "Golden Hour",
    artist: "Indie Folk Band",
    album: "Sunset Sessions",
    duration: 210,
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    coverImage: "/src/assets/album-2.jpg",
    genre: "Indie Folk",
    releaseDate: "2024-01-25"
  },
  {
    id: uuidv4(),
    title: "City Lights",
    artist: "Urban Jazz",
    album: "Metropolitan",
    duration: 195,
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
    coverImage: "/src/assets/album-3.jpg",
    genre: "Jazz",
    releaseDate: "2024-02-05"
  }
];

export const albums: Album[] = [
  {
    id: uuidv4(),
    title: "Neon Nights",
    artist: "The Electric Collective",
    coverImage: "/src/assets/album-1.jpg",
    releaseDate: "2024-01-15",
    songs: songs.filter(s => s.album === "Neon Nights").map(s => s.id),
    genre: "Electronic"
  },
  {
    id: uuidv4(),
    title: "Digital Pulse",
    artist: "Synth Wave",
    coverImage: "/src/assets/album-2.jpg",
    releaseDate: "2024-02-20",
    songs: songs.filter(s => s.album === "Digital Pulse").map(s => s.id),
    genre: "Synthwave"
  },
  {
    id: uuidv4(),
    title: "Cyber Sound",
    artist: "Future Beats",
    coverImage: "/src/assets/album-3.jpg",
    releaseDate: "2024-03-10",
    songs: songs.filter(s => s.album === "Cyber Sound").map(s => s.id),
    genre: "Electronic"
  }
];

export const artists: Artist[] = [
  {
    id: uuidv4(),
    name: "The Electric Collective",
    image: "/src/assets/album-1.jpg",
    bio: "Electronic music pioneers pushing the boundaries of sound",
    genres: ["Electronic", "Synthwave"],
    albums: albums.filter(a => a.artist === "The Electric Collective").map(a => a.id)
  },
  {
    id: uuidv4(),
    name: "Synth Wave",
    image: "/src/assets/album-2.jpg",
    bio: "Retro-futuristic soundscapes and nostalgic vibes",
    genres: ["Synthwave", "Electronic"],
    albums: albums.filter(a => a.artist === "Synth Wave").map(a => a.id)
  },
  {
    id: uuidv4(),
    name: "Future Beats",
    image: "/src/assets/album-3.jpg",
    bio: "Cutting-edge electronic music for the digital age",
    genres: ["Electronic", "Future Bass"],
    albums: albums.filter(a => a.artist === "Future Beats").map(a => a.id)
  }
];
