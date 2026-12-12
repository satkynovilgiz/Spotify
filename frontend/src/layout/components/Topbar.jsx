import { Link } from "react-router-dom";
import { UserButton } from "@clerk/clerk-react";
import { LayoutDashboard } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useIdentity } from "@/providers/IdentityContext";
import { Button } from "@/components/ui/Button";

export function Topbar() {
  const { isAdmin } = useAuthStore();
  const { mode, isSignedIn, openSignIn } = useIdentity();

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-base-border bg-base-elevated/80 px-4 backdrop-blur">
      <Link to="/" className="flex items-center gap-2">
        <span className="flex size-7 items-center justify-center rounded-full bg-brand text-sm font-bold text-black">
          S
        </span>
        <span className="text-sm font-bold text-white">Spotify Clone</span>
      </Link>

      <div className="flex items-center gap-3">
        {mode === "demo" && (
          <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-400">
            Demo Mode · no real sign-in
          </span>
        )}

        {isAdmin && (
          <Link to="/admin">
            <Button variant="outline" size="sm" className="gap-2">
              <LayoutDashboard className="size-4" />
              Admin Dashboard
            </Button>
          </Link>
        )}

        {mode === "clerk" &&
          (isSignedIn ? (
            <UserButton afterSignOutUrl="/" />
          ) : (
            <Button size="sm" onClick={openSignIn}>
              Sign in
            </Button>
          ))}
      </div>
    </header>
  );
}
