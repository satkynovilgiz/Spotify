import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Pause, Play } from "lucide-react";
import { useMusicStore } from "@/stores/useMusicStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { formatDuration } from "@/lib/utils";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";

export function AlbumPage() {
  const { albumId } = useParams();
  const { currentAlbum, fetchAlbumById, isLoading } = useMusicStore();
  const { currentSong, isPlaying, playAlbum, setCurrentSong, togglePlay } = usePlayerStore();

  useEffect(() => {
    if (albumId) fetchAlbumById(albumId);
  }, [albumId, fetchAlbumById]);

  if (isLoading || !currentAlbum) {
    return (
      <div className="p-6">
        <div className="mb-6 flex items-end gap-6">
          <Skeleton className="size-52 shrink-0 rounded" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const songs = currentAlbum.songs || [];
  const isAlbumPlaying = songs.some((song) => song._id === currentSong?._id) && isPlaying;

  const handlePlayAlbum = () => {
    if (isAlbumPlaying) {
      togglePlay();
      return;
    }
    const startIndex = songs.findIndex((song) => song._id === currentSong?._id);
    playAlbum(songs, startIndex !== -1 ? startIndex : 0);
  };

  const handlePlaySong = (song, index) => {
    if (currentSong?._id === song._id) togglePlay();
    else {
      setCurrentSong(song);
      playAlbum(songs, index);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-col items-center gap-6 sm:flex-row sm:items-end">
        <img
          src={currentAlbum.imageUrl}
          alt={currentAlbum.title}
          className="size-52 shrink-0 rounded object-cover shadow-xl"
        />
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-text-subdued">Album</p>
          <h1 className="my-2 text-4xl font-black text-white sm:text-6xl">{currentAlbum.title}</h1>
          <p className="text-sm text-text-subdued">
            {currentAlbum.artist} · {currentAlbum.releaseYear} · {songs.length} songs
          </p>
        </div>
      </div>

      <div className="mb-4">
        <Button
          onClick={handlePlayAlbum}
          disabled={songs.length === 0}
          className="size-14 rounded-full bg-brand text-black hover:bg-brand"
        >
          {isAlbumPlaying ? (
            <Pause className="size-6" fill="currentColor" />
          ) : (
            <Play className="size-6" fill="currentColor" />
          )}
        </Button>
      </div>

      <div className="rounded-md bg-base-highlight/40">
        <div className="grid grid-cols-[1.5rem_1fr_6rem] gap-4 border-b border-base-border px-4 py-2 text-xs text-text-subdued sm:grid-cols-[1.5rem_1fr_1fr_6rem]">
          <span>#</span>
          <span>Title</span>
          <span className="hidden sm:block">Artist</span>
          <span className="text-right">Duration</span>
        </div>

        {songs.map((song, index) => {
          const isCurrentSong = currentSong?._id === song._id;

          return (
            <button
              key={song._id}
              type="button"
              onClick={() => handlePlaySong(song, index)}
              className="grid w-full grid-cols-[1.5rem_1fr_6rem] items-center gap-4 px-4 py-2 text-left hover:bg-white/10 sm:grid-cols-[1.5rem_1fr_1fr_6rem]"
            >
              <span className={isCurrentSong ? "text-brand" : "text-text-subdued"}>
                {isCurrentSong && isPlaying ? "♪" : index + 1}
              </span>
              <span className="flex min-w-0 items-center gap-3">
                <img src={song.imageUrl} alt={song.title} className="size-10 rounded object-cover" />
                <span className="min-w-0 truncate font-medium text-white">{song.title}</span>
              </span>
              <span className="hidden truncate text-sm text-text-subdued sm:block">{song.artist}</span>
              <span className="text-right text-sm text-text-subdued">
                {formatDuration(song.duration)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
