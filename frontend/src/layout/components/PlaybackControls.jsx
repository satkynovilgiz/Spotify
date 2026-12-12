import { useEffect, useRef, useState } from "react";
import { Pause, Play, SkipBack, SkipForward, Volume1, VolumeX } from "lucide-react";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { formatDuration } from "@/lib/utils";

export function PlaybackControls() {
  const audioRef = useRef(null);
  const previousSongIdRef = useRef(null);
  const { currentSong, isPlaying, togglePlay, playNext, playPrevious } = usePlayerStore();

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(75);

  // Play/pause in sync with the store.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) audio.play().catch(() => {});
    else audio.pause();
  }, [isPlaying]);

  // Load a new source whenever the song actually changes.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    if (previousSongIdRef.current !== currentSong._id) {
      audio.src = currentSong.audioUrl;
      audio.currentTime = 0;
      setCurrentTime(0);
      previousSongIdRef.current = currentSong._id;
      if (isPlaying) audio.play().catch(() => {});
    }
  }, [currentSong, isPlaying]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
  }, [volume]);

  const handleSeek = (event) => {
    const value = Number(event.target.value);
    setCurrentTime(value);
    if (audioRef.current) audioRef.current.currentTime = value;
  };

  return (
    <footer className="h-[90px] shrink-0 border-t border-base-border bg-base-elevated px-4">
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={playNext}
      />

      <div className="grid h-full grid-cols-3 items-center gap-4">
        <div className="flex min-w-0 items-center gap-3">
          {currentSong && (
            <>
              <img
                src={currentSong.imageUrl}
                alt={currentSong.title}
                className="size-14 shrink-0 rounded object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">{currentSong.title}</p>
                <p className="truncate text-xs text-text-subdued">{currentSong.artist}</p>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={playPrevious}
              disabled={!currentSong}
              className="text-text-subdued hover:text-white disabled:opacity-50"
              aria-label="Previous"
            >
              <SkipBack className="size-5" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              disabled={!currentSong}
              className="flex size-8 items-center justify-center rounded-full bg-white text-black hover:scale-105 disabled:opacity-50"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <button
              type="button"
              onClick={playNext}
              disabled={!currentSong}
              className="text-text-subdued hover:text-white disabled:opacity-50"
              aria-label="Next"
            >
              <SkipForward className="size-5" />
            </button>
          </div>

          <div className="flex w-full max-w-md items-center gap-2 text-xs text-text-subdued">
            <span className="w-10 text-right">{formatDuration(currentTime)}</span>
            <input
              type="range"
              className="player-slider w-full"
              min={0}
              max={duration || 0}
              value={currentTime}
              onChange={handleSeek}
              disabled={!currentSong}
            />
            <span className="w-10">{formatDuration(duration)}</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          {volume === 0 ? (
            <VolumeX className="size-4 text-text-subdued" />
          ) : (
            <Volume1 className="size-4 text-text-subdued" />
          )}
          <input
            type="range"
            className="player-slider w-24"
            min={0}
            max={100}
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
          />
        </div>
      </div>
    </footer>
  );
}
