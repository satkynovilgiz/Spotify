import { useEffect } from "react";
import { useMusicStore } from "@/stores/useMusicStore";
import { AddAlbumDialog } from "@/pages/admin/components/AddAlbumDialog";
import { AlbumsTable } from "@/pages/admin/components/AlbumsTable";

export function AlbumsTabContent() {
  const { fetchAlbums } = useMusicStore();

  useEffect(() => {
    fetchAlbums();
  }, [fetchAlbums]);

  return (
    <div className="rounded-lg border border-base-border bg-base-elevated p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Albums</h2>
        <AddAlbumDialog />
      </div>
      <AlbumsTable />
    </div>
  );
}
