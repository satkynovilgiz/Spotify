/**
 * Shown instead of a blank screen when required env vars aren't configured
 * yet, so local setup issues are visible in the browser instead of just
 * failing silently (or throwing) with nothing on screen.
 */
export function SetupNotice({ missing }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-6 text-white">
      <div className="max-w-md rounded-lg border border-zinc-800 bg-zinc-900 p-6">
        <h1 className="mb-2 text-xl font-bold text-brand">Almost there</h1>
        <p className="mb-4 text-sm text-text-subdued">
          This app can't start yet because some required environment variables
          are missing from <code className="rounded bg-black px-1">frontend/.env</code>:
        </p>
        <ul className="mb-4 list-inside list-disc text-sm text-white">
          {missing.map((name) => (
            <li key={name}>
              <code className="rounded bg-black px-1">{name}</code>
            </li>
          ))}
        </ul>
        <p className="text-sm text-text-subdued">
          Fill in the value(s), then restart the dev server (
          <code className="rounded bg-black px-1">npm run dev</code>) and reload this page.
        </p>
      </div>
    </div>
  );
}
