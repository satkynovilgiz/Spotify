import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";
import "./index.css";
import App from "./App.jsx";
import { SetupNotice } from "./components/SetupNotice.jsx";

const clerkPublishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
const missingEnvVars = [];

if (!clerkPublishableKey) missingEnvVars.push("VITE_CLERK_PUBLISHABLE_KEY");

const root = createRoot(document.getElementById("root"));

// Render a visible, actionable message instead of letting ClerkProvider
// throw on a missing/invalid key and leaving a blank page.
if (missingEnvVars.length > 0) {
  console.warn(`Missing required env vars: ${missingEnvVars.join(", ")}`);
  root.render(
    <StrictMode>
      <SetupNotice missing={missingEnvVars} />
    </StrictMode>
  );
} else {
  root.render(
    <StrictMode>
      <ClerkProvider
        publishableKey={clerkPublishableKey}
        afterSignOutUrl="/"
        signInFallbackRedirectUrl="/auth-callback"
        signUpFallbackRedirectUrl="/auth-callback"
      >
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ClerkProvider>
    </StrictMode>
  );
}
