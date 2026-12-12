import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

export function NotFoundPage() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 bg-black text-center text-white">
      <h1 className="text-6xl font-black text-brand">404</h1>
      <p className="text-text-subdued">This page couldn't be found.</p>
      <Link to="/">
        <Button>Back to Home</Button>
      </Link>
    </div>
  );
}
