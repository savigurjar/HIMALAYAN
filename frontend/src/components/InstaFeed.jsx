import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { club } from "../data/club";
import axiosClient from "../utils/axiosClient";

/* ---------- animation variants ---------- */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const tile = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const InstaFeed = ({ limit = 6 }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchPosts = async () => {
      try {
        setLoading(true);
        const res = await axiosClient.get("/instagram");
        if (isMounted) setPosts(res.data?.posts ?? []);
      } catch (err) {
        console.error("Instagram feed failed:", err);
        if (isMounted) setError("Unable to load Instagram posts.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchPosts();
    return () => {
      isMounted = false;
    };
  }, []);

  /* ---------- Section header (always shown) ---------- */
  const SectionHeader = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="mb-10 text-center"
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-[#B92013]/10 text-[#B92013] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
        <Instagram className="w-4 h-4" />
        @{club.instagram?.split("/").filter(Boolean).pop() || "himalayanfckinnaur"}
      </span>
      <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-[#71140B]">
        Latest from Instagram
      </h2>
      <p className="mt-2 text-gray-600 max-w-xl mx-auto">
        Matchday moments, training highlights and behind-the-scenes from the
        mountains of Kinnaur.
      </p>
      <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#B92013] to-[#20A24A]" />
    </motion.div>
  );

  /* ---------- Loading skeleton ---------- */
  if (loading) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <SectionHeader />
        <div
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
          aria-busy="true"
        >
          {Array.from({ length: limit }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0.6 }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.08,
              }}
              className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100"
            >
              <motion.div
                animate={{ x: ["-100%", "100%"] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.08,
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent w-1/2"
              />
            </motion.div>
          ))}
        </div>
      </section>
    );
  }

  /* ---------- Error ---------- */
  if (error) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <SectionHeader />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <p className="text-gray-500 italic mb-4">{error}</p>
          <a
            href={club.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-club-red font-head uppercase tracking-wider text-sm hover:gap-3 transition-all"
          >
            View on Instagram
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </section>
    );
  }

  if (!posts.length) return null;

  /* ---------- Feed ---------- */
  return (
    // <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
    <section className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <SectionHeader />

      <div className="text-center">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
        >
          {posts.slice(0, limit).map((post) => {
            const caption = post.caption?.slice(0, 100) || "Instagram post";
            // videos and reels play here; the link below opens them on Instagram
            if (post.video) {
              return (
                <motion.div key={post.id} variants={tile} className="overflow-hidden rounded-2xl bg-black shadow-sm">
                  <video
                    src={post.video}
                    poster={post.image}
                    controls
                    playsInline
                    preload="none"
                    aria-label={caption}
                    className="w-full aspect-square object-contain"
                  />
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-2 text-xs font-semibold uppercase tracking-wider text-white/90 hover:underline"
                  >
                    View on Instagram →
                  </a>
                </motion.div>
              );
            }

            return (
              <motion.a
                key={post.id}
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                variants={tile}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                className="group relative block overflow-hidden rounded-2xl shadow-sm hover:shadow-2xl transition-shadow duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-club-red focus-visible:ring-offset-2"
              >
                {/* gradient ring on hover */}
                <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-[#B92013] via-[#20A24A] to-[#71140B] opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

                <div className="relative w-full aspect-square overflow-hidden rounded-2xl">
                  <img
                    src={post.image}
                    alt={caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-110"
                  />

                  {post.isVideo && (
                    <span className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white">
                      ▶ Watch on Instagram
                    </span>
                  )}

                  {/* scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* caption */}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    <p className="text-white text-xs sm:text-sm font-medium line-clamp-2 text-left drop-shadow-lg">
                      {caption}
                    </p>
                  </div>

                  {/* top-right arrow badge */}
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 shadow-lg">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4 text-club-red"
                      aria-hidden
                    >
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </div>

                  {/* subtle top sheen */}
                  <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </motion.a>
            );
          })}
        </motion.div>

        {/* Follow button */}
        <motion.a
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.5 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          href={club.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full text-white font-head uppercase tracking-wider text-sm shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
        >
          {/* animated gradient background */}
          <span className="absolute inset-0 bg-gradient-to-r from-[#B92013] via-[#8f180f] to-[#B92013] bg-[length:200%_100%] animate-[instaGradient_4s_linear_infinite]" />
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="relative w-4 h-4"
            aria-hidden
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
          <span className="relative">Follow on Instagram</span>
          <span
            aria-hidden
            className="relative transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </motion.a>

        {/* keyframes for gradient animation */}
        <style>{`
          @keyframes instaGradient {
            0% { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
          }
        `}</style>
      </div>
    </section>
  );
};

export default InstaFeed;