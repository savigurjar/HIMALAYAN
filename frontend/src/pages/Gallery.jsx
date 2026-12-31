import { useEffect, useState } from "react";
import { Photo } from "../components/ui";
import { club } from "../data/club";
import useGallery from "../hooks/useGallery";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const Gallery = () => {
  const photos = useGallery();
  const [activeIndex, setActiveIndex] = useState(null);
  const videos = club.videos || [];        // YouTube IDs from club.js
  const clips = useGallery("video");       // uploaded from the Admin Panel

  // keyboard controls + scroll lock when lightbox open
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((i) => (i + 1) % photos.length);
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, photos.length]);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-club-red to-[#6e130b] text-white">
        <div className="max-w-6xl mx-auto px-4 py-14 text-center">
          <p className="font-head uppercase tracking-[0.3em] text-xs text-white/80">
            Moments from the pitch
          </p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold">Gallery</h1>
          <p className="mt-3 text-white/85 max-w-xl mx-auto">
            Photos and videos from Himalayan FC Kinnaur — training, matches and
            the mountains that surround us.
          </p>
        </div>
      </section>

      {/* Photos */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-[#71140B] mb-6">
          Photos
        </h2>

        {photos.length === 0 ? (
          <p className="text-gray-500">Photos coming soon.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((g, i) => (
              <figure
                key={i}
                onClick={() => setActiveIndex(i)}
                className="cursor-pointer group"
              >
                <div className="overflow-hidden rounded-xl">
                  <Photo
                    src={g.image}
                    alt={g.caption || "Club photo"}
                    className="w-full aspect-video object-cover"
                  />
                </div>
                {g.caption && (
                  <figcaption className="mt-2 text-gray-600 text-sm">
                    {g.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* Videos */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-[#71140B] mb-6">
            Videos
          </h2>

          {videos.length === 0 && clips.length === 0 ? (
            <p className="text-gray-500">Videos coming soon.</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {clips.map((v) => (
                <figure key={v._id}>
                  <video
                    src={v.url}
                    poster={v.poster}
                    controls
                    playsInline
                    preload="none"
                    className="w-full aspect-video rounded-xl bg-black"
                  />
                  {v.caption && (
                    <figcaption className="mt-2 text-gray-600 text-sm">{v.caption}</figcaption>
                  )}
                </figure>
              ))}
              {videos.map((id, i) => (
                <iframe
                  key={id}
                  className="w-full aspect-video rounded-xl"
                  src={`https://www.youtube-nocookie.com/embed/${id}`}
                  title={`Club video ${i + 1}`}
                  allowFullScreen
                  loading="lazy"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {activeIndex !== null && photos[activeIndex] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setActiveIndex(null)}
        >
          <button
            className="absolute top-5 right-5 text-white bg-white/10 rounded-full p-2 hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(null);
            }}
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {photos.length > 1 && (
            <button
              className="absolute left-4 text-white bg-white/10 rounded-full p-3 hover:bg-white/20"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
              }}
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {photos.length > 1 && (
            <button
              className="absolute right-4 text-white bg-white/10 rounded-full p-3 hover:bg-white/20"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((i) => (i + 1) % photos.length);
              }}
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          <figure
            className="max-w-4xl w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[activeIndex].image}
              alt={photos[activeIndex].caption || "Club photo"}
              className="mx-auto max-h-[75vh] w-auto rounded-xl"
            />
            {photos[activeIndex].caption && (
              <figcaption className="mt-3 text-white/90">
                {photos[activeIndex].caption}
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </main>
  );
};

export default Gallery;