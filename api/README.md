# Apple Beats API

A RESTful API server for the Apple Beats music streaming application built with Express.js and TypeScript.

## Features

- 🎵 Music management (songs, albums, artists)
- 📝 Playlist management
- 🔍 Search functionality
- 📊 Pagination support
- 🔒 CORS and security middleware
- 📱 Frontend integration ready

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Security**: Helmet, CORS
- **Development**: Nodemon, tsx

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the API directory:
   ```bash
   cd api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3001`

## API Endpoints

### Health Check
- `GET /api/health` - Check API status

### Music Endpoints
- `GET /api/music/songs` - Get all songs (supports pagination & search)
- `GET /api/music/songs/:id` - Get song by ID
- `GET /api/music/albums` - Get all albums
- `GET /api/music/albums/:id` - Get album by ID
- `GET /api/music/artists` - Get all artists
- `GET /api/music/artists/:id` - Get artist by ID

### Playlist Endpoints
- `GET /api/playlists` - Get all playlists
- `GET /api/playlists/:id` - Get playlist by ID
- `POST /api/playlists` - Create new playlist
- `POST /api/playlists/:id/songs` - Add song to playlist
- `DELETE /api/playlists/:id/songs/:songId` - Remove song from playlist
- `DELETE /api/playlists/:id` - Delete playlist

## Query Parameters

### Songs Endpoint
- `limit` (number): Number of songs to return (default: 50)
- `offset` (number): Number of songs to skip (default: 0)
- `search` (string): Search term for title, artist, or album

Example:
```
GET /api/music/songs?limit=10&offset=20&search=electronic
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3001` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:8082` |
| `NODE_ENV` | Environment mode | `development` |

## Project Structure

```
api/
├── src/
│   ├── routes/
│   │   ├── music.ts      # Music-related endpoints
│   │   └── playlists.ts  # Playlist-related endpoints
│   ├── data/
│   │   ├── musicData.ts  # Sample music data
│   │   └── playlistData.ts # Playlist management
│   └── server.ts         # Main server file
├── package.json
├── tsconfig.json
└── .env
```

## Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server

### Adding New Endpoints

1. Create route file in `src/routes/`
2. Import and use in `src/server.ts`
3. Add TypeScript interfaces to `src/data/musicData.ts`

## Frontend Integration

The API is designed to work seamlessly with the Apple Beats frontend:

1. Set `VITE_API_URL=http://localhost:3001/api` in frontend `.env`
2. Import and use the `apiService` from `@/lib/api`
3. All endpoints return JSON with consistent structure

## Error Handling

The API includes comprehensive error handling:

- 400: Bad Request (invalid input)
- 404: Not Found (resource doesn't exist)
- 500: Internal Server Error (server issues)

All errors return JSON with an `error` field containing the error message.

## Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Input validation**: Request validation
- **Error sanitization**: Safe error messages

## Contributing

1. Follow TypeScript best practices
2. Add proper error handling
3. Include JSDoc comments for functions
4. Test endpoints with frontend integration

## License

MIT License - see LICENSE file for details
