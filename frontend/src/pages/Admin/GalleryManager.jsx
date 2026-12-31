// import { useEffect, useState } from "react";
// import axiosClient from "../../utils/axiosClient";

// const MAX_FILE_BYTES = 9 * 1024 * 1024; // shrink() threshold; Cloudinary limit is 10 MB
// const message = (err) => err.response?.data?.message || err.message;

// // photos over Cloudinary's 10 MB limit are resized in the browser before uploading
// const shrink = async (file) => {
//   if (file.size <= MAX_FILE_BYTES) return file;

//   const image = await createImageBitmap(file);
//   const scale = Math.min(1, 2400 / Math.max(image.width, image.height));
//   const canvas = document.createElement("canvas");
//   canvas.width = Math.round(image.width * scale);
//   canvas.height = Math.round(image.height * scale);
//   canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
//   image.close();

//   const blob = await new Promise((resolve) =>
//     canvas.toBlob(resolve, "image/jpeg", 0.85)
//   );
//   if (!blob) throw new Error(`Could not resize ${file.name}`);
//   return new File([blob], file.name.replace(/\.\w+$/, ".jpg"), {
//     type: "image/jpeg",
//   });
// };

// const GalleryManager = () => {
//   const [photos, setPhotos] = useState([]);
//   const [caption, setCaption] = useState("");
//   const [note, setNote] = useState("");
//   const [isError, setIsError] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [busy, setBusy] = useState(false);
//   const [deletingId, setDeletingId] = useState(null);

//   const showNote = (text, error = false) => {
//     setNote(text);
//     setIsError(error);
//   };

//   useEffect(() => {
//     let cancelled = false;
//     setLoading(true);
//     axiosClient
//       .get("/gallery")
//       .then((res) => {
//         if (!cancelled) setPhotos(res.data.photos || []);
//       })
//       .catch((err) => {
//         if (!cancelled) showNote(message(err), true);
//       })
//       .finally(() => {
//         if (!cancelled) setLoading(false);
//       });
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   const uploadOne = async (file) => {
//     const photo = await shrink(file);
//     const { data } = await axiosClient.post("/gallery/sign");
//     const body = new FormData();
//     body.append("file", photo);
//     Object.entries(data.fields).forEach(([key, value]) =>
//       body.append(key, value)
//     );

//     const res = await fetch(
//       `https://api.cloudinary.com/v1_1/${data.cloudName}/image/upload`,
//       { method: "POST", body }
//     );
//     const image = await res.json();
//     if (!res.ok) throw new Error(image.error?.message || "Upload failed");

//     const saved = await axiosClient.post("/gallery", {
//       publicId: image.public_id,
//       version: image.version,
//       signature: image.signature,
//       caption,
//     });
//     setPhotos((list) => [saved.data.photo, ...list]);
//   };

//   const upload = async (e) => {
//     e.preventDefault();
//     const form = e.currentTarget;
//     const files = [...form.elements.photos.files];
//     if (files.length === 0) return;

//     // Reject non-images up front; oversized images are handled by shrink()
//     const notImage = files.find((f) => !f.type.startsWith("image/"));
//     if (notImage) {
//       showNote(`${notImage.name} is not an image file.`, true);
//       return;
//     }

//     setBusy(true);
//     showNote("");
//     try {
//       for (const [i, file] of files.entries()) {
//         showNote(`Uploading ${i + 1} of ${files.length}…`);
//         await uploadOne(file);
//       }
//       showNote("Upload complete.");
//       setCaption("");
//       form.reset();
//     } catch (err) {
//       showNote(message(err), true);
//     } finally {
//       setBusy(false);
//     }
//   };

//   const remove = async (id) => {
//     if (!window.confirm("Delete this photo?")) return;
//     setDeletingId(id);
//     try {
//       await axiosClient.delete(`/gallery/${id}`);
//       setPhotos((list) => list.filter((p) => p._id !== id));
//       showNote("Photo deleted.");
//     } catch (err) {
//       showNote(message(err), true);
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   return (
//     <div className="space-y-6">
//       <h2 className="font-head font-bold uppercase text-3xl text-club-red">
//         Gallery photos
//       </h2>

//       <form
//         onSubmit={upload}
//         className="rounded-xl border border-gray-200 p-6 space-y-3 max-w-xl"
//       >
//         <input
//           type="file"
//           name="photos"
//           accept="image/*"
//           multiple
//           required
//           disabled={busy}
//           className="block w-full text-sm cursor-pointer file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-club-red file:px-5 file:py-2 file:font-bold file:text-white disabled:opacity-60"
//         />
//         <input
//           value={caption}
//           onChange={(e) => setCaption(e.target.value)}
//           maxLength={120}
//           disabled={busy}
//           placeholder="Caption (optional, used for all selected photos)"
//           className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-club-red focus:ring-2 focus:ring-club-red/20 transition disabled:opacity-60"
//         />
//         <button
//           type="submit"
//           disabled={busy}
//           className="bg-club-red text-white rounded-full px-6 py-2 font-semibold hover:opacity-90 disabled:opacity-60 transition"
//         >
//           {busy ? "Uploading…" : "Upload"}
//         </button>
//         {note && (
//           <p
//             role={isError ? "alert" : "status"}
//             className={`text-sm ${isError ? "text-club-red" : "text-gray-700"}`}
//           >
//             {note}
//           </p>
//         )}
//       </form>

//       {loading ? (
//         <p className="text-sm text-gray-500">Loading gallery…</p>
//       ) : photos.length === 0 ? (
//         <p className="text-sm text-gray-500">
//           No photos yet. Upload your first one above.
//         </p>
//       ) : (
//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {photos.map((p) => (
//             <figure
//               key={p._id}
//               className="bg-white rounded-xl shadow overflow-hidden"
//             >
//               <img
//                 src={p.url}
//                 alt={p.caption || "Gallery photo"}
//                 loading="lazy"
//                 className="w-full aspect-video object-cover"
//               />
//               <figcaption className="p-3 flex items-center justify-between gap-2 text-sm">
//                 <span className="truncate">{p.caption}</span>
//                 <button
//                   type="button"
//                   onClick={() => remove(p._id)}
//                   disabled={deletingId === p._id}
//                   className="text-red-600 font-semibold hover:underline disabled:opacity-50"
//                 >
//                   {deletingId === p._id ? "Deleting…" : "Delete"}
//                 </button>
//               </figcaption>
//             </figure>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default GalleryManager;

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axiosClient from "../../utils/axiosClient";

const MAX_FILE_BYTES = 9 * 1024 * 1024; // shrink() threshold; Cloudinary limit is 10 MB
const MAX_VIDEO_BYTES = 40 * 1024 * 1024; // larger videos fail to convert on the free Cloudinary plan
const isVideo = (file) => file.type.startsWith("video/");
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
    const type = isVideo(file) ? "video" : "image";
    const media = type === "video" ? file : await shrink(file);
    const { data } = await axiosClient.post("/gallery/sign", { type });
    const body = new FormData();
    body.append("file", media);
    Object.entries(data.fields).forEach(([key, value]) =>
      body.append(key, value)
    );

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${data.cloudName}/${type}/upload`,
      { method: "POST", body }
    );
    const image = await res.json();
    if (!res.ok) throw new Error(image.error?.message || "Upload failed");

    const saved = await axiosClient.post("/gallery", {
      publicId: image.public_id,
      version: image.version,
      signature: image.signature,
      caption,
      type,
    });
    setPhotos((list) => [saved.data.photo, ...list]);
  };

  const upload = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const files = [...form.elements.photos.files];
    if (files.length === 0) return;

    // Reject non-images up front; oversized images are handled by shrink()
    const wrong = files.find((f) => !f.type.startsWith("image/") && !isVideo(f));
    if (wrong) {
      showNote(`${wrong.name} is not a photo or video.`, true);
      return;
    }
    const big = files.find((f) => isVideo(f) && f.size > MAX_VIDEO_BYTES);
    if (big) {
      showNote(`${big.name} is larger than 40 MB. Trim or compress it, then try again.`, true);
      return;
    }

    setBusy(true);
    showNote("");
    try {
      for (const [i, file] of files.entries()) {
        showNote(`Uploading ${i + 1} of ${files.length}…${isVideo(file) ? " Videos can take a few minutes." : ""}`);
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
    if (!window.confirm("Delete this item?")) return;
    setDeletingId(id);
    try {
      await axiosClient.delete(`/gallery/${id}`);
      setPhotos((list) => list.filter((p) => p._id !== id));
      showNote("Deleted.");
    } catch (err) {
      showNote(message(err), true);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-head uppercase tracking-[0.25em] text-xs text-club-red">
            Manage
          </p>
          <h2 className="mt-1 font-head font-extrabold uppercase text-3xl text-[#71140B]">
            Gallery photos and videos
          </h2>
        </div>
        <span className="rounded-full bg-gray-100 px-4 py-1.5 text-sm text-gray-600">
          {photos.length} {photos.length === 1 ? "item" : "items"}
        </span>
      </div>

      {/* Upload form */}
      <motion.form
        onSubmit={upload}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-6 space-y-4 max-w-2xl shadow-sm"
      >
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-club-red to-[#20A24A]" />

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Choose photos or videos (videos up to 40 MB)
          </label>
          <input
            type="file"
            name="photos"
            accept="image/*,video/mp4,video/quicktime,video/webm"
            multiple
            required
            disabled={busy}
            className="block w-full text-sm cursor-pointer rounded-xl border border-dashed border-gray-300 bg-white p-3 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-gradient-to-r file:from-club-red file:to-[#8f180f] file:px-5 file:py-2 file:font-bold file:text-white disabled:opacity-60"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Caption <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            maxLength={120}
            disabled={busy}
            placeholder="Used for all selected files"
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none focus:border-club-red focus:ring-2 focus:ring-club-red/20 transition disabled:opacity-60 bg-white"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={busy}
            className="rounded-full bg-gradient-to-r from-club-red to-[#8f180f] text-white px-6 py-2.5 font-bold hover:opacity-90 disabled:opacity-60 shadow-md hover:shadow-lg transition inline-flex items-center gap-2"
          >
            {busy && (
              <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
            )}
            {busy ? "Uploading…" : "Upload"}
          </button>
        </div>

        {note && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            role={isError ? "alert" : "status"}
            className={`text-sm font-medium ${
              isError ? "text-club-red" : "text-[#0f6b2e]"
            }`}
          >
            {note}
          </motion.p>
        )}
      </motion.form>

      {/* Gallery grid */}
      {loading ? (
        <div className="flex items-center gap-3 text-gray-500">
          <span className="h-4 w-4 rounded-full border-2 border-club-red border-t-transparent animate-spin" />
          Loading gallery…
        </div>
      ) : photos.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
          <p className="text-5xl mb-3">🖼️</p>
          <p className="text-gray-600 font-medium">Nothing uploaded yet.</p>
          <p className="text-sm text-gray-500">Upload your first one above.</p>
        </div>
      ) : (
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence>
            {photos.map((p) => (
              <motion.figure
                key={p._id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                whileHover={{ y: -5 }}
                className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-200 overflow-hidden transition-shadow"
              >
                <div className="relative overflow-hidden">
                  {p.type === "video" ? (
                    <video src={p.url} poster={p.poster} controls playsInline preload="none" className="w-full aspect-video bg-black" />
                  ) : (
                    <img
                      src={p.url}
                      alt={p.caption || "Gallery photo"}
                      loading="lazy"
                      className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <figcaption className="p-3 flex items-center justify-between gap-2 text-sm">
                  <span className="truncate text-gray-700">
                    {p.caption || "Untitled"}
                  </span>
                  <button
                    type="button"
                    onClick={() => remove(p._id)}
                    disabled={deletingId === p._id}
                    className="shrink-0 text-red-600 font-semibold hover:underline disabled:opacity-50"
                  >
                    {deletingId === p._id ? "Deleting…" : "Delete"}
                  </button>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default GalleryManager;