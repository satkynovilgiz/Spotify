import { Play } from "lucide-react";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { SectionGridSkeleton } from "@/pages/home/components/SectionGridSkeleton";

export function SectionGrid({ title, songs, isLoading }) {
  const { currentSong, isPlaying, playAlbum, togglePlay } = usePlayerStore();

  if (isLoading) {
    return (
      <section className="mb-8">
        <h2 className="mb-4 text-xl font-bold text-white">{title}</h2>
        <SectionGridSkeleton />
      </section>
    );
  }

  if (songs.length === 0) return null;

  const handlePlay = (song, index) => {
    if (currentSong?._id === song._id) togglePlay();
    else playAlbum(songs, index);
  };

  return (
    <section className="mb-8">
      <h2 className="mb-4 text-xl font-bold text-white">{title}</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {songs.map((song, index) => {
          const isCurrentSong = currentSong?._id === song._id;

          return (
            <div
              key={song._id}
              className="group relative rounded-md bg-base-card p-4 transition-colors hover:bg-base-card-hover"
            >
              <div className="relative mb-3 aspect-square overflow-hidden rounded-md shadow-lg">
                <img
                  src={song.imageUrl}
                  alt={song.title}
                  className="size-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => handlePlay(song, index)}
                  className="absolute bottom-2 right-2 flex size-10 translate-y-2 items-center justify-center rounded-full bg-brand text-black opacity-0 shadow-lg transition-all group-hover:translate-y-0 group-hover:opacity-100 hover:scale-105"
                  aria-label={`Play ${song.title}`}
                >
                  <Play
                    className="size-5"
                    fill="currentColor"
                    style={{ display: isCurrentSong && isPlaying ? "none" : "block" }}
                  />
                  {isCurrentSong && isPlaying && (
                    <span className="flex gap-0.5">
                      <span className="h-3 w-0.5 animate-pulse bg-black" />
                      <span className="h-4 w-0.5 animate-pulse bg-black" />
                      <span className="h-2 w-0.5 animate-pulse bg-black" />
                    </span>
                  )}
                </button>
              </div>
              <p className="truncate text-sm font-semibold text-white">{song.title}</p>
              <p className="truncate text-xs text-text-subdued">{song.artist}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
