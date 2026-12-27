import { useEffect, useState } from "react";
import { club } from "../data/club";
import axiosClient from "../utils/axiosClient";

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

  if (loading) {
    return (
      <>
        <style>{`
          @keyframes instaShimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .insta-skeleton {
            position: relative;
            width: 100%;
            aspect-ratio: 1 / 1;
            border-radius: 1rem;
            overflow: hidden;
            background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 50%, #f3f4f6 100%);
          }
          .insta-skeleton::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent);
            animation: instaShimmer 1.5s infinite;
          }
        `}</style>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4" aria-busy="true">
          {Array.from({ length: limit }).map((_, i) => (
            <div key={i} className="insta-skeleton" />
          ))}
        </div>
      </>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 italic mb-4">{error}</p>
        <a
          href={club.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-club-red font-head uppercase tracking-wider text-sm hover:gap-3 transition-all"
        >
          View on Instagram <span aria-hidden>→</span>
        </a>
      </div>
    );
  }

  if (!posts.length) return null;

  return (
    <>
      <style>{`
        @keyframes instaFadeUp {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .insta-tile {
          animation: instaFadeUp 0.6s ease-out both;
        }
        .insta-tile .insta-img {
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .insta-tile:hover .insta-img {
          transform: scale(1.1);
        }
        .insta-tile .insta-scrim {
          opacity: 0;
          transition: opacity 0.5s ease;
        }
        .insta-tile:hover .insta-scrim {
          opacity: 1;
        }
        .insta-tile .insta-caption {
          transform: translateY(1rem);
          opacity: 0;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease;
        }
        .insta-tile:hover .insta-caption {
          transform: translateY(0);
          opacity: 1;
        }
        .insta-tile .insta-badge {
          opacity: 0;
          transform: scale(0.75);
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease;
        }
        .insta-tile:hover .insta-badge {
          opacity: 1;
          transform: scale(1);
        }
        .insta-follow-btn .insta-arrow {
          transition: transform 0.3s ease;
        }
        .insta-follow-btn:hover .insta-arrow {
          transform: translateX(4px);
        }
      `}</style>

      <div className="text-center">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {posts.slice(0, limit).map((post, index) => {
            const caption = post.caption?.slice(0, 100) || "Instagram post";
            return (
              <a
                key={post.id}
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ animationDelay: `${index * 60}ms` }}
                className="insta-tile group relative block overflow-hidden rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-club-red focus-visible:ring-offset-2"
              >
                <div className="relative w-full aspect-square overflow-hidden">
                  <img
                    src={post.image}
                    alt={caption}
                    loading="lazy"
                    className="insta-img w-full h-full object-cover"
                  />
                  <div className="insta-scrim absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
                  <div className="insta-caption absolute inset-x-0 bottom-0 p-4">
                    <p className="text-white text-xs sm:text-sm font-medium line-clamp-2 text-left drop-shadow">
                      {caption}
                    </p>
                  </div>
                  <div className="insta-badge absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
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
                </div>
              </a>
            );
          })}
        </div>

        <a
          href={club.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="insta-follow-btn group inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full bg-club-red text-white font-head uppercase tracking-wider text-sm shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
            aria-hidden
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
          Follow on Instagram
          <span aria-hidden className="insta-arrow">→</span>
        </a>
      </div>
    </>
  );
};

export default InstaFeed;