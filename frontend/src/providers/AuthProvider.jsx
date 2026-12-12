import { useEffect, useRef, useState } from "react";
import { useAuth, useUser } from "@clerk/clerk-react";
import { attachAuthInterceptor, axiosInstance } from "@/lib/axios";
import { useAuthStore } from "@/stores/useAuthStore";
import { useChatStore } from "@/stores/useChatStore";

/**
 * Bridges Clerk auth state into the rest of the app:
 *  - attaches a bearer token to every axios request
 *  - syncs the signed-in user into our own database (auth callback)
 *  - loads admin status
 *  - connects/disconnects the realtime chat socket
 */
export function AuthProvider({ children }) {
  const { getToken, isLoaded: isAuthLoaded, isSignedIn, userId } = useAuth();
  const { user } = useUser();
  const [isInitialized, setIsInitialized] = useState(false);
  const didSyncRef = useRef(false);

  useEffect(() => {
    attachAuthInterceptor(() => getToken());
  }, [getToken]);

  useEffect(() => {
    if (!isAuthLoaded) return;

    const init = async () => {
      try {
        if (isSignedIn && user && !didSyncRef.current) {
          didSyncRef.current = true;
          await axiosInstance.post("/auth/callback", {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            imageUrl: user.imageUrl,
          });
          await useAuthStore.getState().checkAdminStatus();
          useChatStore.getState().connectSocket(user.id);
        }

        if (!isSignedIn) {
          didSyncRef.current = false;
          useAuthStore.getState().reset();
          useChatStore.getState().disconnectSocket();
        }
      } catch (error) {
        console.error("Error in auth setup:", error);
      } finally {
        setIsInitialized(true);
      }
    };

    init();
  }, [isAuthLoaded, isSignedIn, user]);

  useEffect(() => {
    return () => {
      if (userId) useChatStore.getState().disconnectSocket();
    };
  }, [userId]);

  if (!isAuthLoaded || !isInitialized) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-black">
        <div className="size-10 animate-spin rounded-full border-4 border-zinc-700 border-t-brand" />
      </div>
    );
  }

  return children;
}
