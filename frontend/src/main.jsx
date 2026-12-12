import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";
import "./index.css";
import App from "./App.jsx";
import { ClerkIdentityProvider } from "./providers/ClerkIdentityProvider.jsx";
import { DemoIdentityProvider } from "./providers/DemoIdentityProvider.jsx";

const clerkPublishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
const isDemoMode = !clerkPublishableKey;

if (isDemoMode) {
  console.warn(
    "VITE_CLERK_PUBLISHABLE_KEY is not set - running in DEMO MODE with a fake signed-in " +
      "user and no real authentication. Set it in frontend/.env for real Clerk sign-in."
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {isDemoMode ? (
      <BrowserRouter>
        <DemoIdentityProvider>
          <App />
        </DemoIdentityProvider>
      </BrowserRouter>
    ) : (
      <ClerkProvider
        publishableKey={clerkPublishableKey}
        afterSignOutUrl="/"
        signInFallbackRedirectUrl="/auth-callback"
        signUpFallbackRedirectUrl="/auth-callback"
      >
        <BrowserRouter>
          <ClerkIdentityProvider>
            <App />
          </ClerkIdentityProvider>
        </BrowserRouter>
      </ClerkProvider>
    )}
  </StrictMode>
);
