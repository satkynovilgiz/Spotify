import { Outlet } from "react-router-dom";
import { Topbar } from "@/layout/components/Topbar";
import { LeftSidebar } from "@/layout/components/LeftSidebar";
import { FriendsActivity } from "@/layout/components/FriendsActivity";
import { PlaybackControls } from "@/layout/components/PlaybackControls";

export function MainLayout() {
  return (
    <div className="flex h-screen flex-col bg-black text-white">
      <Topbar />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <LeftSidebar />

        <main className="min-h-0 flex-1 overflow-y-auto scrollbar-thin">
          <Outlet />
        </main>

        <FriendsActivity />
      </div>

      <PlaybackControls />
    </div>
  );
}
