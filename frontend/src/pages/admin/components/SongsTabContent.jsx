import { AddSongDialog } from "@/pages/admin/components/AddSongDialog";
import { SongsTable } from "@/pages/admin/components/SongsTable";

export function SongsTabContent() {
  return (
    <div className="rounded-lg border border-base-border bg-base-elevated p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Songs</h2>
        <AddSongDialog />
      </div>
      <SongsTable />
    </div>
  );
}
