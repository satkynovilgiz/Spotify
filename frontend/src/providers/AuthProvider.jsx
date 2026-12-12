import { useEffect, useRef, useState } from "react";
import { useIdentity } from "@/providers/IdentityContext";
import { attachAuthInterceptor, axiosInstance } from "@/lib/axios";
import { useAuthStore } from "@/stores/useAuthStore";
import { useChatStore } from "@/stores/useChatStore";

/**
 * Bridges identity (Clerk or demo-mode, see IdentityContext) into the rest
 * of the app:
 *  - attaches a bearer token to every axios request (real mode only)
 *  - syncs the signed-in user into our own database (real mode only)
 *  - loads admin status
 *  - connects/disconnects the realtime chat socket
 */
export function AuthProvider({ children }) {
  const identity = useIdentity();
  const { mode, getToken, isLoaded, isSignedIn, userId, firstName, lastName, imageUrl } = identity;
  const [isInitialized, setIsInitialized] = useState(false);
  const didSyncRef = useRef(false);

  useEffect(() => {
    attachAuthInterceptor(() => getToken());
  }, [getToken]);

  useEffect(() => {
    if (!isLoaded) return;

    const init = async () => {
      try {
        if (isSignedIn && userId && !didSyncRef.current) {
          didSyncRef.current = true;

          if (mode === "clerk") {
            await axiosInstance.post("/auth/callback", {
              id: userId,
              firstName,
              lastName,
              imageUrl,
            });
          }

          await useAuthStore.getState().checkAdminStatus();
          useChatStore.getState().connectSocket(userId);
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
  }, [isLoaded, isSignedIn, userId, firstName, lastName, imageUrl, mode]);

  useEffect(() => {
    return () => {
      if (userId) useChatStore.getState().disconnectSocket();
    };
  }, [userId]);

  if (!isLoaded || !isInitialized) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-black">
        <div className="size-10 animate-spin rounded-full border-4 border-zinc-700 border-t-brand" />
      </div>
    );
  }

  return children;
}
