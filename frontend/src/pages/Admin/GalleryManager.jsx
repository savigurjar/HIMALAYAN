import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";

const MAX_FILE_BYTES = 9 * 1024 * 1024; // shrink() threshold; Cloudinary limit is 10 MB
const message = (err) => err.response?.data?.message || err.message;

// photos over Cloudinary's 10 MB limit are resized in the browser before uploading
const shrink = async (file) => {
  if (file.size <= MAX_FILE_BYTES) return file;

  const image = await createImageBitmap(file);
  const scale = Math.min(1, 2400 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();

  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.85)
  );
  if (!blob) throw new Error(`Could not resize ${file.name}`);
  return new File([blob], file.name.replace(/\.\w+$/, ".jpg"), {
    type: "image/jpeg",
  });
};

const GalleryManager = () => {
  const [photos, setPhotos] = useState([]);
  const [caption, setCaption] = useState("");
  const [note, setNote] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const showNote = (text, error = false) => {
    setNote(text);
    setIsError(error);
  };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    axiosClient
      .get("/gallery")
      .then((res) => {
        if (!cancelled) setPhotos(res.data.photos || []);
      })
      .catch((err) => {
        if (!cancelled) showNote(message(err), true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const uploadOne = async (file) => {
    const photo = await shrink(file);
    const { data } = await axiosClient.post("/gallery/sign");
    const body = new FormData();
    body.append("file", photo);
    Object.entries(data.fields).forEach(([key, value]) =>
      body.append(key, value)
    );

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${data.cloudName}/image/upload`,
      { method: "POST", body }
    );
    const image = await res.json();
    if (!res.ok) throw new Error(image.error?.message || "Upload failed");

    const saved = await axiosClient.post("/gallery", {
      publicId: image.public_id,
      version: image.version,
      signature: image.signature,
      caption,
    });
    setPhotos((list) => [saved.data.photo, ...list]);
  };

  const upload = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const files = [...form.elements.photos.files];
    if (files.length === 0) return;

    // Reject non-images up front; oversized images are handled by shrink()
    const notImage = files.find((f) => !f.type.startsWith("image/"));
    if (notImage) {
      showNote(`${notImage.name} is not an image file.`, true);
      return;
    }

    setBusy(true);
    showNote("");
    try {
      for (const [i, file] of files.entries()) {
        showNote(`Uploading ${i + 1} of ${files.length}…`);
        await uploadOne(file);
      }
      showNote("Upload complete.");
      setCaption("");
      form.reset();
    } catch (err) {
      showNote(message(err), true);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this photo?")) return;
    setDeletingId(id);
    try {
      await axiosClient.delete(`/gallery/${id}`);
      setPhotos((list) => list.filter((p) => p._id !== id));
      showNote("Photo deleted.");
    } catch (err) {
      showNote(message(err), true);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="font-head font-bold uppercase text-3xl text-club-red">
        Gallery photos
      </h2>

      <form
        onSubmit={upload}
        className="rounded-xl border border-gray-200 p-6 space-y-3 max-w-xl"
      >
        <input
          type="file"
          name="photos"
          accept="image/*"
          multiple
          required
          disabled={busy}
          className="block w-full text-sm cursor-pointer file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-club-red file:px-5 file:py-2 file:font-bold file:text-white disabled:opacity-60"
        />
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          maxLength={120}
          disabled={busy}
          placeholder="Caption (optional, used for all selected photos)"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-club-red focus:ring-2 focus:ring-club-red/20 transition disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={busy}
          className="bg-club-red text-white rounded-full px-6 py-2 font-semibold hover:opacity-90 disabled:opacity-60 transition"
        >
          {busy ? "Uploading…" : "Upload"}
        </button>
        {note && (
          <p
            role={isError ? "alert" : "status"}
            className={`text-sm ${isError ? "text-club-red" : "text-gray-700"}`}
          >
            {note}
          </p>
        )}
      </form>

      {loading ? (
        <p className="text-sm text-gray-500">Loading gallery…</p>
      ) : photos.length === 0 ? (
        <p className="text-sm text-gray-500">
          No photos yet. Upload your first one above.
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {photos.map((p) => (
            <figure
              key={p._id}
              className="bg-white rounded-xl shadow overflow-hidden"
            >
              <img
                src={p.url}
                alt={p.caption || "Gallery photo"}
                loading="lazy"
                className="w-full aspect-video object-cover"
              />
              <figcaption className="p-3 flex items-center justify-between gap-2 text-sm">
                <span className="truncate">{p.caption}</span>
                <button
                  type="button"
                  onClick={() => remove(p._id)}
                  disabled={deletingId === p._id}
                  className="text-red-600 font-semibold hover:underline disabled:opacity-50"
                >
                  {deletingId === p._id ? "Deleting…" : "Delete"}
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
};

export default GalleryManager;