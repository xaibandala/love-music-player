import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { playlists, createPlaylist, addSongToPlaylist, removeSongFromPlaylist } from '../data/playlistData';

export const playlistRouter = express.Router();

// Get all playlists
playlistRouter.get('/', (req, res) => {
  try {
    res.json(playlists);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch playlists' });
  }
});

// Get playlist by ID
playlistRouter.get('/:id', (req, res) => {
  try {
    const playlist = playlists.find(p => p.id === req.params.id);
    if (!playlist) {
      return res.status(404).json({ error: 'Playlist not found' });
    }
    res.json(playlist);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch playlist' });
  }
});

// Create new playlist
playlistRouter.post('/', (req, res) => {
  try {
    const { name, description, coverImage } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Playlist name is required' });
    }

    const newPlaylist = createPlaylist(name, description, coverImage);
    res.status(201).json(newPlaylist);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create playlist' });
  }
});

// Add song to playlist
playlistRouter.post('/:id/songs', (req, res) => {
  try {
    const { songId } = req.body;
    const playlistId = req.params.id;

    if (!songId) {
      return res.status(400).json({ error: 'Song ID is required' });
    }

    const updatedPlaylist = addSongToPlaylist(playlistId, songId);
    if (!updatedPlaylist) {
      return res.status(404).json({ error: 'Playlist not found' });
    }

    res.json(updatedPlaylist);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add song to playlist' });
  }
});

// Remove song from playlist
playlistRouter.delete('/:id/songs/:songId', (req, res) => {
  try {
    const { id: playlistId, songId } = req.params;

    const updatedPlaylist = removeSongFromPlaylist(playlistId, songId);
    if (!updatedPlaylist) {
      return res.status(404).json({ error: 'Playlist or song not found' });
    }

    res.json(updatedPlaylist);
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove song from playlist' });
  }
});

// Delete playlist
playlistRouter.delete('/:id', (req, res) => {
  try {
    const playlistIndex = playlists.findIndex(p => p.id === req.params.id);
    if (playlistIndex === -1) {
      return res.status(404).json({ error: 'Playlist not found' });
    }

    playlists.splice(playlistIndex, 1);
    res.json({ message: 'Playlist deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete playlist' });
  }
});
