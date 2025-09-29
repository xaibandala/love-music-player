import { useState } from "react";
import { AlbumCard } from "@/components/AlbumCard";
import { CreatePlaylistModal } from "@/components/CreatePlaylistModal";
import { Button } from "@/components/ui/button";
import { Search, Grid, List, Filter, Plus } from "lucide-react";
import { usePlaylists } from "@/hooks/use-playlists";
import album1 from "@/assets/album-1.jpg";
import album2 from "@/assets/album-2.jpg";
import album3 from "@/assets/album-3.jpg";

const tabs = ["All", "Playlists", "Artists", "Albums", "Downloaded"];

const staticLibraryItems = [
  { id: "artist-1", image: album1, title: "The Electric Collective", artist: "Artist • 3 albums", type: "artist" as const },
  { id: "album-1", image: album2, title: "Vintage Vibes", artist: "Retro Sound • 2023", type: "album" as const },
  { id: "album-2", image: album3, title: "Jazz Nights", artist: "Smooth Quartet • 2024", type: "album" as const },
];

export default function Library() {
  const [activeTab, setActiveTab] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { playlists, createPlaylist } = usePlaylists();

  // Combine playlists with other library items and filter based on search and tab
  const allLibraryItems = [
    ...playlists.map(playlist => ({
      id: playlist.id,
      image: album1, // Default image for now
      title: playlist.name,
      artist: `${playlist.songCount} songs`,
      type: "playlist" as const,
      createdAt: playlist.createdAt,
    })),
    ...staticLibraryItems,
  ];

  const filteredItems = allLibraryItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.artist.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTab = activeTab === "All" || 
                      (activeTab === "Playlists" && item.type === "playlist") ||
                      (activeTab === "Artists" && item.type === "artist") ||
                      (activeTab === "Albums" && item.type === "album");
    
    return matchesSearch && matchesTab;
  });

  const handleCreatePlaylist = (playlistData: { name: string; description?: string }) => {
    createPlaylist(playlistData);
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">Your Library</h1>
          <div className="flex items-center space-x-2">
            <Button
              onClick={() => setIsCreateModalOpen(true)}
              size="sm"
              className="mr-2"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Playlist
            </Button>
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search your library..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-input rounded-full border-0 focus:ring-2 focus:ring-primary transition-smooth"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-smooth ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        {filteredItems.length === 0 && searchQuery ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No results found</h3>
            <p className="text-muted-foreground">Try searching with different keywords</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredItems.map((item, index) => (
              <AlbumCard
                key={item.id || index}
                image={item.image}
                title={item.title}
                artist={item.artist}
                size="sm"
              />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredItems.map((item, index) => (
              <div
                key={item.id || index}
                className="flex items-center space-x-4 p-3 rounded-xl hover:bg-muted transition-smooth cursor-pointer group"
              >
                <div className="album-art w-12 h-12">
                  <img src={item.image} alt={item.title} className="rounded-lg" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate group-hover:text-primary transition-smooth">
                    {item.title}
                  </p>
                  <p className="text-sm text-muted-foreground truncate">{item.artist}</p>
                </div>
                <div className="text-muted-foreground capitalize text-sm">
                  {item.type}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-12 bg-gradient-hero rounded-2xl p-6 shadow-music-soft">
          <h3 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="h-12 justify-start"
              onClick={() => setIsCreateModalOpen(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Playlist
            </Button>
            <Button variant="outline" className="h-12 justify-start">
              <span className="mr-2">📥</span>
              Import Music
            </Button>
            <Button variant="outline" className="h-12 justify-start">
              <span className="mr-2">📱</span>
              Download All
            </Button>
            <Button variant="outline" className="h-12 justify-start">
              <span className="mr-2">🔄</span>
              Sync Library
            </Button>
          </div>
        </div>

        {/* Create Playlist Modal */}
        <CreatePlaylistModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onCreatePlaylist={handleCreatePlaylist}
        />
      </div>
    </div>
  );
}