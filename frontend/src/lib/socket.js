import { io } from "socket.io-client";

// Same-origin in both dev (proxied by Vite, see vite.config.js) and prod
// (the backend serves the frontend build), so no explicit URL is needed.
export const socket = io(import.meta.env.VITE_SOCKET_URL || "/", {
  autoConnect: false,
  withCredentials: true,
});
