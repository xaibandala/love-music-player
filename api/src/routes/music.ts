import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { songs, albums, artists } from '../data/musicData';

export const musicRouter = express.Router();

// Get all songs
musicRouter.get('/songs', (req, res) => {
  try {
    const { limit = '50', offset = '0', search } = req.query;

    let filteredSongs = songs;

    // Search functionality
    if (search) {
      const searchTerm = search.toString().toLowerCase();
      filteredSongs = songs.filter(song =>
        song.title.toLowerCase().includes(searchTerm) ||
        song.artist.toLowerCase().includes(searchTerm) ||
        song.album.toLowerCase().includes(searchTerm)
      );
    }

    const limitNum = parseInt(limit.toString());
    const offsetNum = parseInt(offset.toString());

    const paginatedSongs = filteredSongs.slice(offsetNum, offsetNum + limitNum);

    res.json({
      songs: paginatedSongs,
      total: filteredSongs.length,
      limit: limitNum,
      offset: offsetNum
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch songs' });
  }
});

// Get song by ID
musicRouter.get('/songs/:id', (req, res) => {
  try {
    const song = songs.find(s => s.id === req.params.id);
    if (!song) {
      return res.status(404).json({ error: 'Song not found' });
    }
    res.json(song);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch song' });
  }
});

// Get all albums
musicRouter.get('/albums', (req, res) => {
  try {
    res.json(albums);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch albums' });
  }
});

// Get album by ID
musicRouter.get('/albums/:id', (req, res) => {
  try {
    const album = albums.find(a => a.id === req.params.id);
    if (!album) {
      return res.status(404).json({ error: 'Album not found' });
    }
    res.json(album);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch album' });
  }
});

// Get all artists
musicRouter.get('/artists', (req, res) => {
  try {
    res.json(artists);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch artists' });
  }
});

// Get artist by ID
musicRouter.get('/artists/:id', (req, res) => {
  try {
    const artist = artists.find(a => a.id === req.params.id);
    if (!artist) {
      return res.status(404).json({ error: 'Artist not found' });
    }
    res.json(artist);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch artist' });
  }
});
