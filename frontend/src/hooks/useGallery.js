import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { gallery } from "../data/club";

// photos uploaded from the Admin Panel, plus any images listed in club.js
const useGallery = () => {
  const [uploaded, setUploaded] = useState([]);

  useEffect(() => {
    axiosClient.get("/gallery")
      .then((res) => setUploaded(res.data.photos || []))
      .catch((err) => console.error("Gallery failed:", err));
  }, []);

  return [
    ...uploaded.map((p) => ({ image: p.url, caption: p.caption })),
    ...gallery.filter((g) => g.image),
  ];
};

export default useGallery;
