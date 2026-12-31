import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { gallery } from "../data/club";

// photos (or videos) uploaded from the Admin Panel; photos also include images listed in club.js
const useGallery = (type = "image") => {
  const [uploaded, setUploaded] = useState([]);

  useEffect(() => {
    axiosClient.get("/gallery")
      .then((res) => setUploaded(res.data.photos || []))
      .catch((err) => console.error("Gallery failed:", err));
  }, []);

  const items = uploaded.filter((p) => (p.type || "image") === type);
  if (type === "video") return items;

  return [
    ...items.map((p) => ({ image: p.url, caption: p.caption })),
    ...gallery.filter((g) => g.image),
  ];
};

export default useGallery;
