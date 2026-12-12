import { useEffect } from "react";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";
import { useMusicStore } from "@/stores/useMusicStore";
import { formatDuration } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";

export function SongsTable() {
  const { songs, albums, fetchSongs, deleteSong, isLoading } = useMusicStore();

  useEffect(() => {
    fetchSongs();
  }, [fetchSongs]);

  const albumTitleById = Object.fromEntries(albums.map((album) => [album._id, album.title]));

  const handleDelete = async (song) => {
    if (!window.confirm(`Delete "${song.title}"?`)) return;
    try {
      await deleteSong(song._id);
      toast.success("Song deleted");
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (isLoading) return <p className="p-4 text-sm text-text-subdued">Loading songs...</p>;
  if (songs.length === 0) return <p className="p-4 text-sm text-text-subdued">No songs yet.</p>;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Song</TableHead>
          <TableHead>Artist</TableHead>
          <TableHead>Album</TableHead>
          <TableHead>Duration</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {songs.map((song) => (
          <TableRow key={song._id}>
            <TableCell>
              <div className="flex items-center gap-3">
                <img src={song.imageUrl} alt={song.title} className="size-10 rounded object-cover" />
                <span className="font-medium text-white">{song.title}</span>
              </div>
            </TableCell>
            <TableCell className="text-text-subdued">{song.artist}</TableCell>
            <TableCell className="text-text-subdued">
              {albumTitleById[song.albumId] || "—"}
            </TableCell>
            <TableCell className="text-text-subdued">{formatDuration(song.duration)}</TableCell>
            <TableCell className="text-right">
              <Button
                variant="destructive"
                size="icon"
                onClick={() => handleDelete(song)}
                aria-label={`Delete ${song.title}`}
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
