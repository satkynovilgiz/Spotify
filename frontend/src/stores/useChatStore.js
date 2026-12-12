import { create } from "zustand";
import { axiosInstance } from "@/lib/axios";
import { socket } from "@/lib/socket";

export const useChatStore = create((set, get) => ({
  socket,
  isConnected: false,
  userId: null,

  users: [],
  isLoading: false,
  error: null,

  messages: [],
  selectedUser: null,

  onlineUsers: new Set(),
  userActivities: new Map(),

  setSelectedUser: (user) => set({ selectedUser: user }),

  fetchUsers: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get("/users");
      set({ users: response.data });
    } catch (error) {
      set({ error: error.response?.data?.message || error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchMessages: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get(`/users/messages/${userId}`);
      set({ messages: response.data });
    } catch (error) {
      set({ error: error.response?.data?.message || error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  connectSocket: (userId) => {
    if (!userId || get().isConnected) return;

    set({ userId });
    socket.auth = { userId };
    socket.connect();
    socket.emit("user_connected", userId);

    socket.on("users_online", (users) => {
      set({ onlineUsers: new Set(users) });
    });

    socket.on("user_connected", (connectedUserId) => {
      set((state) => ({ onlineUsers: new Set([...state.onlineUsers, connectedUserId]) }));
    });

    socket.on("user_disconnected", (disconnectedUserId) => {
      set((state) => {
        const next = new Set(state.onlineUsers);
        next.delete(disconnectedUserId);
        return { onlineUsers: next };
      });
    });

    socket.on("activities", (activities) => {
      set({ userActivities: new Map(activities) });
    });

    socket.on("activity_updated", ({ userId: activityUserId, activity }) => {
      set((state) => {
        const next = new Map(state.userActivities);
        next.set(activityUserId, activity);
        return { userActivities: next };
      });
    });

    socket.on("receive_message", (message) => {
      set((state) => ({ messages: [...state.messages, message] }));
    });

    socket.on("message_sent", (message) => {
      set((state) => ({ messages: [...state.messages, message] }));
    });

    set({ isConnected: true });
  },

  disconnectSocket: () => {
    if (!get().isConnected) return;
    socket.off();
    socket.disconnect();
    set({ isConnected: false, userId: null, onlineUsers: new Set(), userActivities: new Map() });
  },

  sendMessage: (receiverId, senderId, content) => {
    if (!get().isConnected) return;
    socket.emit("send_message", { senderId, receiverId, content });
  },
}));
