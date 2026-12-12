import { useAuth, useClerk, useUser } from "@clerk/clerk-react";
import { IdentityContext } from "@/providers/IdentityContext";

/**
 * Real-auth identity backend. Must be rendered inside a <ClerkProvider>.
 */
export function ClerkIdentityProvider({ children }) {
  const { getToken, isLoaded, isSignedIn, signOut } = useAuth();
  const { user } = useUser();
  const clerk = useClerk();

  const value = {
    mode: "clerk",
    isLoaded,
    isSignedIn: Boolean(isSignedIn),
    userId: user?.id ?? null,
    firstName: user?.firstName ?? "",
    lastName: user?.lastName ?? "",
    fullName: user?.fullName ?? "",
    imageUrl: user?.imageUrl ?? "",
    getToken,
    openSignIn: () => clerk.openSignIn({ afterSignInUrl: "/auth-callback" }),
    signOut,
  };

  return <IdentityContext.Provider value={value}>{children}</IdentityContext.Provider>;
}
