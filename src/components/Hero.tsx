import { Play, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBanner from "@/assets/hero-banner.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl mx-4 mt-20 mb-8 shadow-music-medium">
      <div className="absolute inset-0">
        <img 
          src={heroBanner} 
          alt="Featured playlist" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
      </div>
      
      <div className="relative z-10 p-8 md:p-12 max-w-2xl">
        <div className="space-y-2 mb-6">
          <p className="text-white/80 text-sm font-medium uppercase tracking-wider">
            Featured Playlist
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Summer Vibes 2024
          </h1>
          <p className="text-white/90 text-lg max-w-md">
            The perfect soundtrack for your sunny adventures. 50 handpicked tracks that capture the essence of summer.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button 
            size="lg" 
            className="bg-white text-black hover:bg-white/90 font-semibold px-8 py-3 rounded-full shadow-music-medium transition-smooth"
          >
            <Play className="w-5 h-5 mr-2 ml-0.5" />
            Play
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm font-semibold px-8 py-3 rounded-full"
          >
            <Shuffle className="w-5 h-5 mr-2" />
            Shuffle
          </Button>
        </div>

        <div className="mt-8 flex items-center space-x-4 text-white/70 text-sm">
          <span>50 songs</span>
          <span>•</span>
          <span>3h 20m</span>
          <span>•</span>
          <span>Updated weekly</span>
        </div>
      </div>
    </section>
  );
}