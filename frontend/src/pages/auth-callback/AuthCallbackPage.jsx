import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

/**
 * Landing spot after Clerk sign-in/sign-up. The actual sync with our
 * backend happens in AuthProvider; this page just waits for that and
 * bounces back home.
 */
export function AuthCallbackPage() {
  const { isLoaded, isSignedIn } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoaded) navigate("/", { replace: true });
  }, [isLoaded, isSignedIn, navigate]);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-black">
      <div className="size-10 animate-spin rounded-full border-4 border-zinc-700 border-t-brand" />
    </div>
  );
}
