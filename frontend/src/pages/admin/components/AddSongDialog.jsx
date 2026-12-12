import { useState } from "react";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
import { axiosInstance } from "@/lib/axios";
import { useMusicStore } from "@/stores/useMusicStore";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { Input, Label, Select } from "@/components/ui/Input";

const EMPTY_FORM = { title: "", artist: "", albumId: "", duration: "" };

export function AddSongDialog() {
  const { albums, fetchSongs } = useMusicStore();
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [audioFile, setAudioFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setAudioFile(null);
    setImageFile(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!audioFile || !imageFile) {
      toast.error("Please select both an audio file and an image file");
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("artist", form.artist);
      formData.append("duration", form.duration);
      if (form.albumId) formData.append("albumId", form.albumId);
      formData.append("audioFile", audioFile);
      formData.append("imageFile", imageFile);

      await axiosInstance.post("/admin/songs", formData);
      toast.success("Song added successfully");
      await fetchSongs();
      resetForm();
      setOpen(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add song");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Button onClick={() => setOpen(true)} className="gap-2 bg-brand text-black hover:bg-brand">
        <Plus className="size-4" />
        Add Song
      </Button>

      <Dialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) resetForm();
        }}
        title="Add New Song"
        description="Upload an audio file, a cover image, and the song's details."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input
              required
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            />
          </div>

          <div>
            <Label>Artist</Label>
            <Input
              required
              value={form.artist}
              onChange={(e) => setForm((f) => ({ ...f, artist: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Duration (seconds)</Label>
              <Input
                required
                type="number"
                min="1"
                value={form.duration}
                onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
              />
            </div>
            <div>
              <Label>Album (optional)</Label>
              <Select
                value={form.albumId}
                onChange={(e) => setForm((f) => ({ ...f, albumId: e.target.value }))}
              >
                <option value="">None</option>
                {albums.map((album) => (
                  <option key={album._id} value={album._id}>
                    {album.title}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div>
            <Label>Audio File</Label>
            <Input
              required
              type="file"
              accept="audio/*"
              onChange={(e) => setAudioFile(e.target.files?.[0] ?? null)}
            />
          </div>

          <div>
            <Label>Cover Image</Label>
            <Input
              required
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Uploading..." : "Add Song"}
            </Button>
          </div>
        </form>
      </Dialog>
    </>
  );
}
