import { Outlet } from "react-router-dom";
import { Navigation } from "./Navigation";
import { MiniPlayer } from "./MiniPlayer";

export function Layout() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pb-24">
        <Outlet />
      </main>
      <MiniPlayer />
    </div>
  );
}