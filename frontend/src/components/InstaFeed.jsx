import { useEffect, useState } from "react";
import { club } from "../data/club";
import axiosClient from "../utils/axiosClient";

const InstaFeed = ({ limit }) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axiosClient.get("/instagram")
      .then((res) => setPosts(res.data.posts || []))
      .catch((err) => console.error("Instagram feed failed:", err));
  }, []);

  return (
    <div className="text-center">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.slice(0, limit).map((post) => (
          <a key={post.id} href={post.link} target="_blank" rel="noopener noreferrer">
            <img
              src={post.image}
              alt={post.caption.slice(0, 100) || "Instagram post"}
              loading="lazy"
              className="w-full aspect-square object-cover rounded-xl"
            />
          </a>
        ))}
      </div>
      <a href={club.instagram} target="_blank" rel="noopener noreferrer"
        className="inline-block mt-6 text-club-red font-head uppercase">
        Follow us on Instagram
      </a>
    </div>
  );
};

export default InstaFeed;
