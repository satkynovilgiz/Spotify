import { IdentityContext } from "@/providers/IdentityContext";

// Must match DEMO_USER_ID in src/index.js on the backend.
const DEMO_USER = {
  id: "demo-user",
  firstName: "Demo",
  lastName: "User",
  fullName: "Demo User",
  imageUrl: "",
};

/**
 * Fallback identity backend used when no Clerk publishable key is
 * configured. Pretends a single user is always signed in, so the app's
 * UI, player and (locally running) admin dashboard are all browsable
 * without creating a Clerk account first.
 */
export function DemoIdentityProvider({ children }) {
  const value = {
    mode: "demo",
    isLoaded: true,
    isSignedIn: true,
    userId: DEMO_USER.id,
    firstName: DEMO_USER.firstName,
    lastName: DEMO_USER.lastName,
    fullName: DEMO_USER.fullName,
    imageUrl: DEMO_USER.imageUrl,
    getToken: async () => null,
    openSignIn: () => {},
    signOut: async () => {},
  };

  return <IdentityContext.Provider value={value}>{children}</IdentityContext.Provider>;
}
