import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";
import { useMusicStore } from "@/stores/useMusicStore";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";

export function AlbumsTable() {
  const { albums, deleteAlbum, isLoading } = useMusicStore();

  const handleDelete = async (album) => {
    if (!window.confirm(`Delete "${album.title}" and all of its songs?`)) return;
    try {
      await deleteAlbum(album._id);
      toast.success("Album deleted");
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (isLoading) return <p className="p-4 text-sm text-text-subdued">Loading albums...</p>;
  if (albums.length === 0) return <p className="p-4 text-sm text-text-subdued">No albums yet.</p>;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Album</TableHead>
          <TableHead>Artist</TableHead>
          <TableHead>Release Year</TableHead>
          <TableHead>Songs</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {albums.map((album) => (
          <TableRow key={album._id}>
            <TableCell>
              <div className="flex items-center gap-3">
                <img
                  src={album.imageUrl}
                  alt={album.title}
                  className="size-10 rounded object-cover"
                />
                <span className="font-medium text-white">{album.title}</span>
              </div>
            </TableCell>
            <TableCell className="text-text-subdued">{album.artist}</TableCell>
            <TableCell className="text-text-subdued">{album.releaseYear}</TableCell>
            <TableCell className="text-text-subdued">{album.songs?.length ?? 0}</TableCell>
            <TableCell className="text-right">
              <Button
                variant="destructive"
                size="icon"
                onClick={() => handleDelete(album)}
                aria-label={`Delete ${album.title}`}
              >
                <Trash2 className="size-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
