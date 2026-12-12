import { ShieldCheck } from "lucide-react";

export function Header() {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex size-10 items-center justify-center rounded-lg bg-brand text-black">
        <ShieldCheck className="size-6" />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
        <p className="text-sm text-text-subdued">Manage your music catalog</p>
      </div>
    </div>
  );
}
