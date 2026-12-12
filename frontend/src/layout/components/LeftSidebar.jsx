import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Home, Library, MessageCircle, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMusicStore } from "@/stores/useMusicStore";
import { useAuthStore } from "@/stores/useAuthStore";
import { Skeleton } from "@/components/ui/Skeleton";

const navLinkClasses = ({ isActive }) =>
  cn(
    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-base-card-hover text-white" : "text-text-subdued hover:text-white"
  );

export function LeftSidebar() {
  const { albums, fetchAlbums, isLoading } = useMusicStore();
  const { isAdmin } = useAuthStore();

  useEffect(() => {
    fetchAlbums();
  }, [fetchAlbums]);

  return (
    <aside className="hidden h-full w-[260px] shrink-0 flex-col gap-2 overflow-hidden p-2 md:flex">
      <div className="rounded-lg bg-base-elevated p-3">
        <nav className="flex flex-col gap-1">
          <NavLink to="/" className={navLinkClasses} end>
            <Home className="size-5" />
            Home
          </NavLink>
          <NavLink to="/chat" className={navLinkClasses}>
            <MessageCircle className="size-5" />
            Messages
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin" className={navLinkClasses}>
              <ShieldCheck className="size-5" />
              Admin Dashboard
            </NavLink>
          )}
        </nav>
      </div>

      <div className="flex min-h-0 flex-1 flex-col rounded-lg bg-base-elevated p-3">
        <div className="mb-2 flex items-center gap-2 px-1 text-text-subdued">
          <Library className="size-5" />
          <span className="text-sm font-semibold">Your Library</span>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto scrollbar-thin">
          {isLoading ? (
            <div className="space-y-2 p-2">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Skeleton className="size-10 shrink-0" />
                  <div className="flex-1 space-y-1">
                    <Skeleton className="h-3 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            albums.map((album) => (
              <NavLink
                key={album._id}
                to={`/albums/${album._id}`}
                className="flex items-center gap-3 rounded-md p-2 hover:bg-white/5"
              >
                <img
                  src={album.imageUrl}
                  alt={album.title}
                  className="size-10 shrink-0 rounded object-cover"
                />
                <div className="min-w-0 flex-1 text-left">
                  <p className="truncate text-sm font-medium text-white">{album.title}</p>
                  <p className="truncate text-xs text-text-subdued">Album · {album.artist}</p>
                </div>
              </NavLink>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}
