import { useState } from "react";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
import { axiosInstance } from "@/lib/axios";
import { useMusicStore } from "@/stores/useMusicStore";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";

const EMPTY_FORM = { title: "", artist: "", releaseYear: "" };
const CURRENT_YEAR = new Date().getFullYear();

export function AddAlbumDialog() {
  const { fetchAlbums } = useMusicStore();
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setImageFile(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!imageFile) {
      toast.error("Please select a cover image");
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("artist", form.artist);
      formData.append("releaseYear", form.releaseYear);
      formData.append("imageFile", imageFile);

      await axiosInstance.post("/admin/albums", formData);
      toast.success("Album added successfully");
      await fetchAlbums();
      resetForm();
      setOpen(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add album");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline" className="gap-2">
        <Plus className="size-4" />
        Add Album
      </Button>

      <Dialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) resetForm();
        }}
        title="Add New Album"
        description="Create an album, then add songs to it."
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

          <div>
            <Label>Release Year</Label>
            <Input
              required
              type="number"
              min="1900"
              max={CURRENT_YEAR}
              value={form.releaseYear}
              onChange={(e) => setForm((f) => ({ ...f, releaseYear: e.target.value }))}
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
              {isSubmitting ? "Uploading..." : "Add Album"}
            </Button>
          </div>
        </form>
      </Dialog>
    </>
  );
}
