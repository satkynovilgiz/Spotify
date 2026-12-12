import { createContext, useContext } from "react";

/**
 * Abstracts "who is the current user" over two backends:
 *  - ClerkIdentityProvider: real Clerk auth (used when a publishable key is set)
 *  - DemoIdentityProvider: a fixed local user, used when no Clerk key is
 *    configured, so the app is still browsable without a Clerk account.
 *
 * Components should read identity through useIdentity() instead of calling
 * Clerk's hooks directly, so they work the same way in both modes.
 */
export const IdentityContext = createContext(null);

export function useIdentity() {
  const context = useContext(IdentityContext);
  if (!context) {
    throw new Error("useIdentity must be used within an IdentityProvider");
  }
  return context;
}
