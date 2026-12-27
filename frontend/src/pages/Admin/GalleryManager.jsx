import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";

const message = (err) => err.response?.data?.message || err.message;

const GalleryManager = () => {
  const [photos, setPhotos] = useState([]);
  const [caption, setCaption] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    axiosClient.get("/gallery")
      .then((res) => setPhotos(res.data.photos || []))
      .catch((err) => setNote(message(err)));
  }, []);

  const uploadOne = async (file) => {
    if (file.size > 10 * 1024 * 1024) throw new Error(`${file.name} is larger than 10 MB`);

    const { data } = await axiosClient.post("/gallery/sign");
    const body = new FormData();
    body.append("file", file);
    Object.entries(data.fields).forEach(([key, value]) => body.append(key, value));

    const res = await fetch(`https://api.cloudinary.com/v1_1/${data.cloudName}/image/upload`, { method: "POST", body });
    const image = await res.json();
    if (!res.ok) throw new Error(image.error?.message || "Upload failed");

    const saved = await axiosClient.post("/gallery", {
      publicId: image.public_id, version: image.version, signature: image.signature, caption,
    });
    setPhotos((list) => [saved.data.photo, ...list]);
  };

  const upload = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const files = [...form.elements.photos.files];
    setBusy(true);
    try {
      for (const [i, file] of files.entries()) {
        setNote(`Uploading ${i + 1} of ${files.length}…`);
        await uploadOne(file);
      }
      setNote("Upload complete.");
      setCaption("");
      form.reset();
    } catch (err) {
      setNote(message(err));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this photo?")) return;
    try {
      await axiosClient.delete(`/gallery/${id}`);
      setPhotos((list) => list.filter((p) => p._id !== id));
      setNote("Photo deleted.");
    } catch (err) {
      setNote(message(err));
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="font-head font-bold uppercase text-3xl text-club-red">Gallery photos</h2>

      <form onSubmit={upload} className="rounded-xl border border-gray-200 p-6 space-y-3 max-w-xl">
        <input type="file" name="photos" accept="image/*" multiple required className="block w-full text-sm" />
        <input value={caption} onChange={(e) => setCaption(e.target.value)} maxLength={120}
          placeholder="Caption (optional, used for all selected photos)"
          className="w-full border border-gray-300 rounded-lg px-4 py-2" />
        <button disabled={busy} className="bg-club-red text-white rounded-full px-6 py-2 font-semibold disabled:opacity-60">
          {busy ? "Uploading…" : "Upload"}
        </button>
        {note && <p role="status" className="text-sm text-gray-700">{note}</p>}
      </form>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {photos.map((p) => (
          <figure key={p._id} className="bg-white rounded-xl shadow overflow-hidden">
            <img src={p.url} alt={p.caption || "Gallery photo"} loading="lazy" className="w-full aspect-video object-cover" />
            <figcaption className="p-3 flex items-center justify-between gap-2 text-sm">
              <span className="truncate">{p.caption}</span>
              <button onClick={() => remove(p._id)} className="text-red-600 font-semibold">Delete</button>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
};

export default GalleryManager;
