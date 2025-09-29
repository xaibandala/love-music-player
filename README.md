# Apple Beats Clone

A modern music streaming application inspired by Apple Music, built with React, TypeScript, and Tailwind CSS.

## Features

- 🎵 **Music Player**: Full-featured audio player with play/pause, skip, shuffle, and repeat controls
- 📱 **Responsive Design**: Optimized for desktop and mobile devices
- 🎨 **Modern UI**: Clean, Apple-inspired design with smooth animations
- 🔍 **Search**: Find your favorite songs, artists, and albums
- 📚 **Library**: Browse your music collection
- 🎧 **Now Playing**: Full-screen player with album art and controls
- 📝 **Playlists**: Create and manage custom playlists
- 🔌 **API Integration**: RESTful API backend for data management

## Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Radix UI** - Component library
- **React Router** - Navigation
- **React Query** - Data fetching

### Backend (API)
- **Node.js** - Runtime
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **CORS** - Cross-origin support

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Frontend Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:8082](http://localhost:8082) in your browser

### API Setup

1. Navigate to the API directory:
   ```bash
   cd api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the API server:
   ```bash
   npm run dev
   ```

4. The API will be available at [http://localhost:3001](http://localhost:3001)

### Environment Configuration

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3001/api
```

## Project Structure

```
├── api/                    # Backend API server
│   ├── src/
│   │   ├── routes/         # API route handlers
│   │   ├── data/           # Sample data and models
│   │   └── server.ts       # Main server file
│   ├── package.json
│   └── README.md
├── src/
│   ├── components/         # Reusable UI components
│   ├── contexts/           # React contexts
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions and API client
│   ├── pages/              # Page components
│   └── assets/             # Static assets
├── public/                 # Public assets
└── package.json
```

## Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### API
- `npm run dev` - Start API development server
- `npm run build` - Build API for production
- `npm run start` - Start API production server

## API Endpoints

### Music
- `GET /api/music/songs` - Get all songs
- `GET /api/music/albums` - Get all albums
- `GET /api/music/artists` - Get all artists

### Playlists
- `GET /api/playlists` - Get all playlists
- `POST /api/playlists` - Create new playlist
- `GET /api/playlists/:id` - Get playlist by ID
- `POST /api/playlists/:id/songs` - Add song to playlist
- `DELETE /api/playlists/:id/songs/:songId` - Remove song from playlist

## Key Components

- **AudioPlayerContext**: Manages global audio player state
- **useAudioPlayer**: Custom hook for audio player functionality
- **AlbumCard**: Displays album information with play button
- **NowPlaying**: Full-screen player interface
- **Hero**: Landing page hero section

## Development

### Adding New Features

1. Create components in `src/components/`
2. Add pages in `src/pages/`
3. Update routing in `src/App.tsx`
4. Add API endpoints in `api/src/routes/`

### Styling

The project uses Tailwind CSS with custom design tokens:

- Colors: Primary, secondary, muted, etc.
- Shadows: Music-themed shadow utilities
- Animations: Smooth transitions and hover effects

### State Management

- React Context for global audio player state
- React Query for server state management
- Local component state for UI interactions

## Contributing

1. Follow TypeScript best practices
2. Use meaningful component and variable names
3. Add proper error handling
4. Write clean, maintainable code
5. Test new features thoroughly

## License

MIT License - see LICENSE file for details
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/509593fd-7856-4300-b8c4-8227195608c9) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
