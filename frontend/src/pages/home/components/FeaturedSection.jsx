import { Play } from "lucide-react";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { Skeleton } from "@/components/ui/Skeleton";

function FeaturedSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="flex items-center gap-4 rounded-md bg-base-card p-2">
          <Skeleton className="size-16 shrink-0 rounded" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}

export function FeaturedSection({ songs, isLoading }) {
  const { currentSong, isPlaying, playAlbum, togglePlay } = usePlayerStore();

  if (isLoading) return <FeaturedSkeleton />;
  if (songs.length === 0) return null;

  const handlePlay = (song, index) => {
    if (currentSong?._id === song._id) togglePlay();
    else playAlbum(songs, index);
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {songs.map((song, index) => {
        const isCurrentSong = currentSong?._id === song._id;

        return (
          <button
            key={song._id}
            type="button"
            onClick={() => handlePlay(song, index)}
            className="group flex items-center gap-4 overflow-hidden rounded-md bg-base-card/70 text-left transition-colors hover:bg-base-card-hover"
          >
            <img
              src={song.imageUrl}
              alt={song.title}
              className="size-16 shrink-0 object-cover"
            />
            <span className="min-w-0 flex-1 truncate pr-2 font-medium text-white">
              {song.title}
            </span>
            <span className="mr-3 flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-black opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
              <Play
                className="size-4"
                fill="currentColor"
                style={{ display: isCurrentSong && isPlaying ? "none" : "block" }}
              />
            </span>
          </button>
        );
      })}
    </div>
  );
}
