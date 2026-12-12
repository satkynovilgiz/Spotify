import { create } from "zustand";
import { useChatStore } from "@/stores/useChatStore";

const broadcastActivity = (song, isPlaying) => {
  const { socket, isConnected, userId } = useChatStore.getState();
  if (!isConnected || !userId) return;

  const activity =
    isPlaying && song ? `Playing ${song.title} by ${song.artist}` : "Idle";
  socket.emit("update_activity", { userId, activity });
};

export const usePlayerStore = create((set, get) => ({
  currentSong: null,
  isPlaying: false,
  queue: [],
  currentIndex: -1,

  initializeQueue: (songs) => {
    set({
      queue: songs,
      currentSong: get().currentSong ?? songs[0] ?? null,
      currentIndex: get().currentIndex === -1 ? 0 : get().currentIndex,
    });
  },

  playAlbum: (songs, startIndex = 0) => {
    if (songs.length === 0) return;

    const song = songs[startIndex];
    set({ queue: songs, currentSong: song, currentIndex: startIndex, isPlaying: true });
    broadcastActivity(song, true);
  },

  setCurrentSong: (song) => {
    if (!song) return;

    const songIndex = get().queue.findIndex((s) => s._id === song._id);
    set({
      currentSong: song,
      isPlaying: true,
      currentIndex: songIndex !== -1 ? songIndex : get().currentIndex,
    });
    broadcastActivity(song, true);
  },

  togglePlay: () => {
    const willStartPlaying = !get().isPlaying;
    set({ isPlaying: willStartPlaying });
    broadcastActivity(get().currentSong, willStartPlaying);
  },

  playNext: () => {
    const { queue, currentIndex } = get();
    const nextIndex = currentIndex + 1;

    if (nextIndex < queue.length) {
      const nextSong = queue[nextIndex];
      set({ currentSong: nextSong, currentIndex: nextIndex, isPlaying: true });
      broadcastActivity(nextSong, true);
    } else {
      set({ isPlaying: false });
      broadcastActivity(null, false);
    }
  },

  playPrevious: () => {
    const { queue, currentIndex } = get();
    const prevIndex = currentIndex - 1;

    if (prevIndex >= 0) {
      const prevSong = queue[prevIndex];
      set({ currentSong: prevSong, currentIndex: prevIndex, isPlaying: true });
      broadcastActivity(prevSong, true);
    } else {
      set({ isPlaying: false });
      broadcastActivity(null, false);
    }
  },
}));
