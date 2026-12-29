import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const LABELS = ["Front", "Back"];

// Flipkart-style photo switcher: arrows, Front/Back buttons and swipe.
// The buttons call preventDefault so it also works inside a <Link> card.
const JerseySlider = ({ images = [], alt, swipe = true }) => {
  const [index, setIndex] = useState(0);
  const startX = useRef(null);

  if (!images.length) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center rounded-xl bg-gray-50 text-xs text-gray-400">
        [Photo]
      </div>
    );
  }

  const go = (e, next) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex((next + images.length) % images.length);
  };

  const onTouchEnd = (e) => {
    if (!swipe || startX.current === null) return;
    const diff = e.changedTouches[0].clientX - startX.current;
    startX.current = null;
    if (Math.abs(diff) > 40) {
      setIndex((i) => (i + (diff < 0 ? 1 : -1) + images.length) % images.length);
    }
  };

  const arrow =
    "absolute top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-gray-800 shadow hover:text-club-red";

  return (
    <div>
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-50"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex h-full transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`${alt} ${LABELS[i] || i + 1}`}
              loading="lazy"
              className="h-full w-full shrink-0 object-cover"
            />
          ))}
        </div>

        {images.length > 1 && (
          <>
            <button type="button" aria-label="Previous photo" className={`${arrow} left-1.5`} onClick={(e) => go(e, index - 1)}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" aria-label="Next photo" className={`${arrow} right-1.5`} onClick={(e) => go(e, index + 1)}>
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-2 flex justify-center gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-pressed={index === i}
              onClick={(e) => go(e, i)}
              className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold ${
                index === i
                  ? "border-club-red bg-club-red text-white"
                  : "border-gray-300 bg-white text-gray-600"
              }`}
            >
              {LABELS[i] || i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default JerseySlider;
