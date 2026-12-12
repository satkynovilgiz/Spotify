import { Link } from "react-router-dom";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { LayoutDashboard } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { Button } from "@/components/ui/Button";

export function Topbar() {
  const { isAdmin } = useAuthStore();

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-base-border bg-base-elevated/80 px-4 backdrop-blur">
      <Link to="/" className="flex items-center gap-2">
        <span className="flex size-7 items-center justify-center rounded-full bg-brand text-sm font-bold text-black">
          S
        </span>
        <span className="text-sm font-bold text-white">Spotify Clone</span>
      </Link>

      <div className="flex items-center gap-3">
        {isAdmin && (
          <Link to="/admin">
            <Button variant="outline" size="sm" className="gap-2">
              <LayoutDashboard className="size-4" />
              Admin Dashboard
            </Button>
          </Link>
        )}

        <SignedOut>
          <SignInButton mode="modal">
            <Button size="sm">Sign in</Button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </header>
  );
}
